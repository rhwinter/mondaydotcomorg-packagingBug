// Repro: CommonJS importer — shows that `ClientError` is genuinely missing
// from the CJS build (not just hidden from Node's ESM static-analysis).
//
// Expected (per .d.ts): require() returns an object with both ApiClient and ClientError.
// Actual: ClientError is undefined.

const api = require('@mondaydotcomorg/api');

console.log('ApiClient:', typeof api.ApiClient);
console.log('ClientError:', typeof api.ClientError);
console.log('SeamlessApiClient:', typeof api.SeamlessApiClient);
console.log('SeamlessApiClientError:', typeof api.SeamlessApiClientError);
console.log('all *Client*/*Error* keys:', Object.keys(api).filter(k => /Client|Error/i.test(k)));
