const Module = require('node:module');
const path = require('node:path');

const originalLoad = Module._load;
const wasmNative = require.resolve('@rollup/wasm-node/dist/native.js');

Module._load = function patchedLoad(request, parent, isMain) {
  const isRollupNativeRequest = request === './native.js' || request.endsWith('.node') || request.startsWith('@rollup/rollup-');
  const isRollupPackage = parent?.filename?.includes(`${path.sep}node_modules${path.sep}.pnpm${path.sep}rollup@`);
  if (isRollupNativeRequest && isRollupPackage) {
    return originalLoad.call(this, wasmNative, parent, isMain);
  }
  return originalLoad.call(this, request, parent, isMain);
};
