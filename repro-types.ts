// Repro: TypeScript believes `ClientError` is a named export of @mondaydotcomorg/api.
// This compiles cleanly (no diagnostics), but the corresponding runtime import via
// Node native ESM fails — proving the types disagree with the CJS bundle Node loads.

import { ApiClient, ClientError } from '@mondaydotcomorg/api';

const client: ApiClient = new ApiClient({ token: 'fake' });
const err: typeof ClientError = ClientError;

console.log(client, err);
