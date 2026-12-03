import { error_invalid_path } from '../../errors/index.js';

// Blockfrost answers a route asked with a method it does not serve as a path
// it does not serve.

export default [
  {
    id: 'get-route-asked-with-post-invalid-path_79c48d4353bf',
    testName: 'GET route asked with POST - invalid path',
    endpoints: [
      'health',
      'network',
      'blocks/latest',
      'epochs/latest',
      'governance/dreps',
      'txs/0000000000000000000000000000000000000000000000000000000000000000',
    ],
    postBody: '{}',
    headers: { 'Content-Type': 'application/json' },
    response: error_invalid_path,
  },
];
