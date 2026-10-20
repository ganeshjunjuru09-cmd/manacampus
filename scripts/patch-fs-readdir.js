// Patches fs (both sync and async) to retry on EAGAIN.
// graceful-fs only retries on EMFILE/ENFILE, not EAGAIN, which occurs
// in this sandboxed environment during Next.js builds with many parallel
// readdir operations.

const fs = require('fs');

// --- Patch fs.readdir (callback-based, used by graceful-fs and enhanced-resolve) ---
const origReaddir = fs.readdir;
fs.readdir = function readdirWithRetry(path, options, cb) {
  if (typeof options === 'function') {
    cb = options;
    options = undefined;
  }
  let attempts = 0;
  function attempt() {
    origReaddir(path, options, function (err, files) {
      if (err && err.code === 'EAGAIN' && attempts < 20) {
        attempts++;
        setTimeout(attempt, 50 * attempts);
      } else if (typeof cb === 'function') {
        cb.call(this, err, files);
      }
    });
  }
  attempt();
};

// --- Patch fs.readdirSync (used by enhanced-resolve sync path) ---
const origReaddirSync = fs.readdirSync;
fs.readdirSync = function readdirSyncWithRetry(path, options) {
  for (let i = 0; i < 20; i++) {
    try {
      return origReaddirSync(path, options);
    } catch (err) {
      if (err.code === 'EAGAIN' && i < 19) {
        // Busy-wait briefly since this is sync
        const start = Date.now();
        while (Date.now() - start < 50 * (i + 1)) { /* spin */ }
        continue;
      }
      throw err;
    }
  }
};

// --- Patch fs.promises.readdir (used by Next.js recursive-readdir) ---
const origPromisesReaddir = fs.promises.readdir;
fs.promises.readdir = async function readdirPromiseWithRetry(path, options) {
  for (let i = 0; i < 20; i++) {
    try {
      return await origPromisesReaddir(path, options);
    } catch (err) {
      if (err.code === 'EAGAIN' && i < 19) {
        await new Promise((r) => setTimeout(r, 50 * (i + 1)));
        continue;
      }
      throw err;
    }
  }
};

// --- Patch fs.promises.opendir (used by next-app-loader) ---
const origPromisesOpendir = fs.promises.opendir;
fs.promises.opendir = async function opendirPromiseWithRetry(path, options) {
  for (let i = 0; i < 20; i++) {
    try {
      return await origPromisesOpendir(path, options);
    } catch (err) {
      if (err.code === 'EAGAIN' && i < 19) {
        await new Promise((r) => setTimeout(r, 50 * (i + 1)));
        continue;
      }
      throw err;
    }
  }
};

// --- Patch fs.opendir (callback-based) ---
const origOpendir = fs.opendir;
if (origOpendir) {
  fs.opendir = function opendirWithRetry(path, options, cb) {
    if (typeof options === 'function') {
      cb = options;
      options = undefined;
    }
    let attempts = 0;
    function attempt() {
      origOpendir(path, options, function (err, dir) {
        if (err && err.code === 'EAGAIN' && attempts < 20) {
          attempts++;
          setTimeout(attempt, 50 * attempts);
        } else if (typeof cb === 'function') {
          cb.call(this, err, dir);
        }
      });
    }
    attempt();
  };
}
