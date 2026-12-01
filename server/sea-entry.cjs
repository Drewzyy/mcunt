// Packaged entry: hide Node's "SQLite is experimental" notice from the console window, then start.
const emit = process.emitWarning;
process.emitWarning = (w, ...rest) => {
  const type = typeof rest[0] === 'string' ? rest[0] : rest[0]?.type;
  if (type === 'ExperimentalWarning' && /SQLite/.test(String(w))) return;
  return emit.call(process, w, ...rest);
};
require('./index.js');
