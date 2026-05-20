// Repro: Node native ESM, importing { ApiClient, ClientError } from @mondaydotcomorg/api.
//
// Expected (per .d.ts): both bindings resolve.
// Actual: SyntaxError: Named export 'ClientError' not found. The requested module
//         '@mondaydotcomorg/api' is a CommonJS module, which may not support all
//         module.exports as named exports.
//
// Root cause: package.json has `main: dist/cjs/index.js` and no `exports` field,
// so Node ESM resolves the CJS bundle. The CJS bundle re-exports ApiClient,
// SeamlessApiClient, SeamlessApiClientError — but NOT ClientError. The ESM bundle
// and the .d.ts file both DO re-export ClientError (from graphql-request).

import { ApiClient, ClientError } from '@mondaydotcomorg/api';

console.log('ApiClient:', typeof ApiClient);
console.log('ClientError:', typeof ClientError);
