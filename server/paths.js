import path from 'node:path';

const APP_ROOT = path.join(import.meta.dirname, '..');

export const PRELOAD_PATH = path.join(APP_ROOT, 'preload.js');
export const INDEX_HTML_PATH = path.join(APP_ROOT, 'index.html');
