import path from 'node:path';
import { exec } from 'node:child_process';
import { createApp, IS_SEA } from './app.js';
import { backup, getMeta, setMeta } from './db.js';

const port = +process.env.PORT || 4317;
const app = createApp(process.env.ASCEND_DATA ? { dataDir: process.env.ASCEND_DATA } : {});
// daily automatic backup on launch
if (getMeta(app.db, 'last_auto_backup') !== new Date().toISOString().slice(0, 10)) {
  backup(app.db, path.join(app.dataDir, 'backups'));
  setMeta(app.db, 'last_auto_backup', new Date().toISOString().slice(0, 10));
}
app.server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? `Port ${port} is busy. MCAT Ascend may already be running: open http://127.0.0.1:${port}` : e.message);
  setTimeout(() => process.exit(1), 8000);
});
app.startSync();
// Desktop shell: if the shell that launched this engine dies without stopping it, exit instead of holding the port and database.
const parentPid = +process.env.ASCEND_PARENT_PID;
if (parentPid) setInterval(() => { try { process.kill(parentPid, 0); } catch (e) { if (e.code === 'ESRCH') process.exit(0); } }, 3000);
app.server.listen(port, '127.0.0.1', () => {
  console.log(`MCAT Ascend running at http://127.0.0.1:${port}`);
  console.log(`Data: ${app.dataDir}`);
  console.log('Keep this window open while you study. Close it to quit.');
  if (IS_SEA && !process.env.ASCEND_NO_BROWSER) {
    const url = `http://127.0.0.1:${port}`;
    exec(process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open ${url}` : `xdg-open ${url}`);
  }
});
