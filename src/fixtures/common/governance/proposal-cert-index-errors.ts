import { error_400_cert_index } from '../../errors/index.js';

// Blockfrost checks that a certificate index is an integer before it looks
// the proposal up, so the 400 does not depend on the tx hash, on every route
// under `governance/proposals/:tx_hash/:cert_index`.

export default [
  {
    id: 'governance-proposals-tx-hash-cert-index-cert-index-not-an-integer_180db25a3f50',
    testName: 'governance/proposals/:tx_hash/:cert_index - cert index not an integer',
    endpoints: [
      'governance/proposals/0000000000000000000000000000000000000000000000000000000000000000/abc',
      'governance/proposals/0000000000000000000000000000000000000000000000000000000000000000/abc/metadata',
      'governance/proposals/0000000000000000000000000000000000000000000000000000000000000000/abc/parameters',
      'governance/proposals/0000000000000000000000000000000000000000000000000000000000000000/abc/withdrawals',
      'governance/proposals/0000000000000000000000000000000000000000000000000000000000000000/abc/votes',
    ],
    response: error_400_cert_index,
  },
];
