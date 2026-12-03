// MCAT Ascend desktop shell: starts the Node engine (SEA binary) as a sidecar on a local port,
// waits until it answers, then shows it in a native window. No console, no browser tab.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::fs::{self, File};
use std::io::{Read, Write};
use std::net::{SocketAddr, TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::sync::Mutex;
use std::time::{Duration, Instant};

use tauri::webview::{NewWindowResponse, WebviewWindowBuilder};
use tauri::{AppHandle, Manager, RunEvent, WebviewUrl};
use tauri_plugin_dialog::FilePath;
use tauri_plugin_dialog::{DialogExt, MessageDialogKind};
use tauri_plugin_notification::NotificationExt;

const PREFERRED_PORT: u16 = 4317;
const SIDECAR: &str = "mcat-ascend-engine";

struct Engine(Mutex<Option<Child>>);

fn user_home() -> Option<PathBuf> {
    std::env::var_os(if cfg!(windows) { "USERPROFILE" } else { "HOME" })
        .filter(|v| !v.is_empty())
        .map(PathBuf::from)
}

/// Where the engine keeps its data, vault and extension folder (its ASCEND_HOME).
/// 1. $ASCEND_HOME if set. 2. A folder the standalone exe already used (data/ascend.sqlite inside).
/// 3. The OS per-user app-data folder. See DECISIONS.md.
fn resolve_home() -> PathBuf {
    if let Some(v) = std::env::var_os("ASCEND_HOME").filter(|v| !v.is_empty()) {
        return PathBuf::from(v);
    }
    let home = user_home();
    if let Some(h) = &home {
        // The standalone build stores data beside the exe ("MCAT Ascend Data"), or falls back to these.
        let legacy = [
            h.join("MCAT Ascend"),
            h.join("Documents").join("MCAT Ascend"),
            h.join("Downloads").join("MCAT Ascend Data"),
            h.join("Desktop").join("MCAT Ascend Data"),
            h.join("Documents").join("MCAT Ascend Data"),
        ];
        if let Some(found) = legacy.into_iter().find(|p| p.join("data").join("ascend.sqlite").is_file()) {
            return found;
        }
    }
    let base = if cfg!(windows) {
        std::env::var_os("APPDATA").map(PathBuf::from).or_else(|| home.as_ref().map(|h| h.join("AppData").join("Roaming")))
    } else if cfg!(target_os = "macos") {
        home.as_ref().map(|h| h.join("Library").join("Application Support"))
    } else {
        std::env::var_os("XDG_DATA_HOME")
            .filter(|v| !v.is_empty())
            .map(PathBuf::from)
            .or_else(|| home.as_ref().map(|h| h.join(".local").join("share")))
    };
    base.unwrap_or_else(std::env::temp_dir).join("MCAT Ascend")
}

fn http_get_root(port: u16) -> Option<String> {
    let addr = SocketAddr::from(([127, 0, 0, 1], port));
    let mut s = TcpStream::connect_timeout(&addr, Duration::from_millis(400)).ok()?;
    s.set_read_timeout(Some(Duration::from_secs(2))).ok()?;
    s.set_write_timeout(Some(Duration::from_secs(2))).ok()?;
    write!(s, "GET / HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nConnection: close\r\n\r\n").ok()?;
    let mut out = String::new();
    let _ = s.read_to_string(&mut out);
    if out.starts_with("HTTP/1.1 200") { Some(out) } else { None }
}

fn is_ascend(port: u16) -> bool {
    http_get_root(port).is_some_and(|b| b.contains("MCAT Ascend"))
}

fn pick_port() -> Result<u16, String> {
    if TcpListener::bind(("127.0.0.1", PREFERRED_PORT)).is_ok() {
        return Ok(PREFERRED_PORT);
    }
    if is_ascend(PREFERRED_PORT) {
        return Err(format!(
            "MCAT Ascend is already running (port {PREFERRED_PORT}), for example the standalone MCAT-Ascend app or another copy of this app. Close it and open MCAT Ascend again."
        ));
    }
    let l = TcpListener::bind(("127.0.0.1", 0)).map_err(|e| format!("No free local port: {e}"))?;
    l.local_addr().map(|a| a.port()).map_err(|e| e.to_string())
}

fn sidecar_path() -> Result<PathBuf, String> {
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let name = if cfg!(windows) { format!("{SIDECAR}.exe") } else { SIDECAR.to_string() };
    let p = exe.parent().ok_or("no exe directory")?.join(name);
    if p.is_file() { Ok(p) } else { Err(format!("The engine is missing: {}", p.display())) }
}

fn spawn_engine(port: u16, home: &Path, shell_token: &str) -> Result<Child, String> {
    fs::create_dir_all(home).map_err(|e| format!("Cannot create the data folder {}: {e}", home.display()))?;
    let log = home.join("engine.log");
    let out = File::create(&log).map_err(|e| format!("Cannot write {}: {e}", log.display()))?;
    let err = out.try_clone().map_err(|e| e.to_string())?;
    let mut cmd = Command::new(sidecar_path()?);
    cmd.env("PORT", port.to_string())
        .env("ASCEND_NO_BROWSER", "1")
        .env("ASCEND_SHELL", "tauri")
        .env("ASCEND_HOME", home)
        .env("ASCEND_PARENT_PID", std::process::id().to_string())
        // Per-launch secret that lets this shell (and nothing else) read /api/notifications/due; the engine accepts it for that one route.
        .env("ASCEND_SHELL_TOKEN", shell_token)
        .stdin(Stdio::null())
        .stdout(Stdio::from(out))
        .stderr(Stdio::from(err));
    // macOS 27 traps (SIGTRAP in pthread_jit_write_protect_np) when V8 sets up its JIT memory at startup.
    // The engine is mostly idle I/O, so run it without the JIT on macOS; this skips that code path entirely.
    #[cfg(target_os = "macos")]
    cmd.env("NODE_OPTIONS", "--jitless");
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        cmd.creation_flags(0x0800_0000); // CREATE_NO_WINDOW: the engine is a console program
    }
    cmd.spawn().map_err(|e| format!("Could not start the engine: {e}"))
}

fn tail(path: &Path) -> String {
    let s = fs::read_to_string(path).unwrap_or_default();
    let lines: Vec<&str> = s.lines().collect();
    lines[lines.len().saturating_sub(6)..].join("\n")
}

fn start_engine(app: &AppHandle, shell_token: &str) -> Result<u16, String> {
    let home = resolve_home();
    let port = pick_port()?;
    let child = spawn_engine(port, &home, shell_token)?;
    *app.state::<Engine>().0.lock().unwrap() = Some(child);
    let deadline = Instant::now() + Duration::from_secs(40);
    loop {
        if is_ascend(port) {
            return Ok(port);
        }
        if let Some(c) = app.state::<Engine>().0.lock().unwrap().as_mut() {
            if let Ok(Some(status)) = c.try_wait() {
                return Err(format!("The engine stopped ({status}).\n\n{}", tail(&home.join("engine.log"))));
            }
        }
        if Instant::now() > deadline {
            return Err(format!("The engine did not answer within 40 seconds.\n\n{}", tail(&home.join("engine.log"))));
        }
        std::thread::sleep(Duration::from_millis(150));
    }
}


/// Random per-launch secret (hex). RandomState is seeded from OS randomness; the time and pid are mixed in as well.
fn random_token() -> String {
    use std::hash::{BuildHasher, Hasher};
    let mut out = String::new();
    for _ in 0..4 {
        let mut h = std::collections::hash_map::RandomState::new().build_hasher();
        h.write_u128(std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_nanos()).unwrap_or(0));
        h.write_u32(std::process::id());
        out.push_str(&format!("{:016x}", h.finish()));
    }
    out
}

/// Joins an HTTP/1.1 chunked body ("<hex size>\r\n<data>\r\n ... 0\r\n\r\n"). Node answers with chunked encoding when it writes headers first.
fn dechunk(body: &str) -> String {
    let mut out = String::new();
    let mut rest = body;
    while let Some(i) = rest.find("\r\n") {
        let size = usize::from_str_radix(rest[..i].trim(), 16).unwrap_or(0);
        if size == 0 || rest.len() < i + 2 + size {
            break;
        }
        out.push_str(&rest[i + 2..i + 2 + size]);
        rest = rest[i + 2 + size..].trim_start_matches("\r\n");
    }
    out
}

/// GET a JSON route of the local engine (loopback only). None on any failure or non-200 answer.
fn engine_get_json(port: u16, path: &str, token: &str) -> Option<serde_json::Value> {
    let addr = SocketAddr::from(([127, 0, 0, 1], port));
    let mut s = TcpStream::connect_timeout(&addr, Duration::from_millis(500)).ok()?;
    s.set_read_timeout(Some(Duration::from_secs(5))).ok()?;
    s.set_write_timeout(Some(Duration::from_secs(2))).ok()?;
    write!(s, "GET {path} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nx-ascend-token: {token}\r\nConnection: close\r\n\r\n").ok()?;
    let mut raw = Vec::new();
    let _ = s.read_to_end(&mut raw);
    let text = String::from_utf8_lossy(&raw).into_owned();
    let (head, body) = text.split_once("\r\n\r\n")?;
    if !head.starts_with("HTTP/1.1 200") {
        return None;
    }
    let body = if head.to_ascii_lowercase().contains("transfer-encoding: chunked") { dechunk(body) } else { body.to_string() };
    serde_json::from_str(&body).ok()
}

/// Once a minute ask the engine what is due and show it as native notifications. The engine owns the schedule, quiet hours, the daily
/// cap and the wording; this only displays what it hands over (and marks it delivered, so the web page never shows the same one).
fn spawn_notifier(app: AppHandle, port: u16, token: String) {
    std::thread::spawn(move || loop {
        std::thread::sleep(Duration::from_secs(60));
        let Some(v) = engine_get_json(port, "/api/notifications/due?via=shell", &token) else { continue };
        for item in v["items"].as_array().into_iter().flatten() {
            let title = item["title"].as_str().unwrap_or("MCAT Ascend");
            let body = item["body"].as_str().unwrap_or("");
            if let Err(e) = app.notification().builder().title(title).body(body).show() {
                eprintln!("notification not shown: {e}");
            }
        }
    });
}

fn is_local(url: &tauri::Url) -> bool {
    !matches!(url.scheme(), "http" | "https") || matches!(url.host_str(), Some("127.0.0.1") | Some("localhost"))
}

fn open_external(url: &str) {
    let _ = tauri_plugin_opener::open_url(url, None::<&str>);
}

fn fail(app: &AppHandle, msg: &str) {
    app.dialog()
        .message(msg)
        .title("MCAT Ascend could not start")
        .kind(MessageDialogKind::Error)
        .blocking_show();
    kill_engine(app);
    app.exit(1);
}

fn kill_engine(app: &AppHandle) {
    if let Some(mut c) = app.state::<Engine>().0.lock().unwrap().take() {
        let _ = c.kill();
        let _ = c.wait();
    }
}

/// Native "Choose folder…" dialog for the vault path. Callable only from the main window while it shows the local engine
/// (capabilities/folder-picker.json), and it only returns the chosen path: the engine validates and links it, as for a pasted path.
#[tauri::command]
async fn pick_folder(app: AppHandle) -> Option<String> {
    let mut dialog = app.dialog().file().set_title("Choose your Obsidian vault folder");
    if let Some(home) = user_home() {
        dialog = dialog.set_directory(home);
    }
    match dialog.blocking_pick_folder()? {
        FilePath::Path(p) => Some(p.to_string_lossy().into_owned()),
        other => other.into_path().ok().map(|p| p.to_string_lossy().into_owned()),
    }
}

/// A second launch lands here in the FIRST process: bring its window forward instead of showing an "already running" error.
fn focus_existing(app: &AppHandle) {
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.unminimize();
        let _ = w.show();
        let _ = w.set_focus();
    }
}

fn main() {
    let app = tauri::Builder::default()
        // Must be registered first so a second process exits before it starts another engine or touches the data folder.
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| focus_existing(app)))
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_notification::init())
        .invoke_handler(tauri::generate_handler![pick_folder])
        .manage(Engine(Mutex::new(None)))
        .setup(|app| {
            let handle = app.handle().clone();
            let shell_token = random_token();
            // The engine takes a moment to boot; keep the UI thread free and open the window when it answers.
            std::thread::spawn(move || match start_engine(&handle, &shell_token) {
                Ok(port) => {
                    spawn_notifier(handle.clone(), port, shell_token.clone());
                    let url: tauri::Url = format!("http://127.0.0.1:{port}/").parse().unwrap();
                    let built = WebviewWindowBuilder::new(&handle, "main", WebviewUrl::External(url))
                        .title("MCAT Ascend")
                        .inner_size(1280.0, 820.0)
                        .min_inner_size(900.0, 600.0)
                        .center()
                        // Let the page receive HTML5 file drops (drop-anywhere import). With Tauri's own handler on, Windows never fires them.
                        .disable_drag_drop_handler()
                        .on_navigation(|u| {
                            if is_local(u) { true } else { open_external(u.as_str()); false }
                        })
                        .on_new_window(|u, _features| {
                            open_external(u.as_str()); // target=_blank / window.open: always the system browser
                            NewWindowResponse::Deny
                        })
                        .build();
                    if let Err(e) = built {
                        fail(&handle, &format!("Could not open the window: {e}"));
                    }
                }
                Err(msg) => fail(&handle, &msg),
            });
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building MCAT Ascend");

    app.run(|handle, event| {
        if let RunEvent::Exit = event {
            kill_engine(handle);
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn dechunk_joins_chunks() {
        assert_eq!(dechunk("5\r\nhello\r\n6\r\n world\r\n0\r\n\r\n"), "hello world");
        assert_eq!(dechunk("a\r\n{\"items\":[]\r\n0\r\n\r\n").len(), 10);
        assert_eq!(dechunk("0\r\n\r\n"), "");
    }

    #[test]
    fn tokens_are_long_and_differ() {
        let (a, b) = (random_token(), random_token());
        assert_eq!(a.len(), 64);
        assert_ne!(a, b);
        assert!(a.chars().all(|c| c.is_ascii_hexdigit()));
    }
}
