fn main() {
    // `pick_folder` is the only app command the page may call (see capabilities/folder-picker.json): the folder dialog for the vault path.
    tauri_build::try_build(
        tauri_build::Attributes::new().app_manifest(tauri_build::AppManifest::new().commands(&["pick_folder"])),
    )
    .expect("failed to run tauri-build");
}
