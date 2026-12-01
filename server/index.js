import path from 'node:path';
import { createApp } from './app.js';
import { backup, getMeta, setMeta } from './db.js';

const port = +process.env.PORT || 4317;
const app = createApp(process.env.ASCEND_DATA ? { dataDir: process.env.ASCEND_DATA } : {});
// daily automatic backup on launch
if (getMeta(app.db, 'last_auto_backup') !== new Date().toISOString().slice(0, 10)) {
  backup(app.db, path.join(app.dataDir, 'backups'));
  setMeta(app.db, 'last_auto_backup', new Date().toISOString().slice(0, 10));
}
app.server.listen(port, '127.0.0.1', () => {
  console.log(`MCAT Ascend running at http://127.0.0.1:${port}`);
  console.log(`Vault: ${app.vaultDir}`);
});
