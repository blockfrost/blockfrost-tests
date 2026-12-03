import { error_404 } from '../../../errors/index.js';

// Blockfrost finds a proposal from the lowercase hex of its tx alone, so a tx
// hash with an uppercase digit names no proposal, even when its lowercase
// spelling does. The routes answer what they answer for an unknown proposal:
// a 404, or an empty listing for its votes and withdrawals. The lowercase
// spellings are served in `hash-cert-index*.ts`.

export default [
  {
    id: 'governance-proposals-tx-hash-cert-index-proposal-tx-in-uppercase-or-mixed-case-hex_d795f7fa7bd9',
    testName:
      'governance/proposals/:tx_hash/:cert_index - proposal tx in uppercase or mixed-case hex',
    endpoints: [
      'governance/proposals/E61F151FCEF9E99DFF5C705F8D5DE18891F8D1D92D69FEF5FF608D2C29A7C133/0',
      'governance/proposals/E61F151FCEF9E99DFF5C705F8D5DE18891F8D1D92D69FEF5FF608D2C29A7C133/0/metadata',
      'governance/proposals/E61F151FCEF9E99DFF5C705F8D5DE18891F8D1D92D69FEF5FF608D2C29A7C133/0/parameters',
      'governance/proposals/E61f151fcef9e99dff5c705f8d5de18891f8d1d92d69fef5ff608d2c29a7c133/0',
    ],
    response: error_404,
  },
  {
    id: 'governance-proposals-tx-hash-cert-index-votes-proposal-tx-in-uppercase-hex_5c2dbb24f06b',
    testName: 'governance/proposals/:tx_hash/:cert_index/votes - proposal tx in uppercase hex',
    endpoints: [
      'governance/proposals/E61F151FCEF9E99DFF5C705F8D5DE18891F8D1D92D69FEF5FF608D2C29A7C133/0/votes',
    ],
    response: [],
  },
  {
    id: 'governance-proposals-tx-hash-cert-index-withdrawals-proposal-tx-in-uppercase-hex_ccfff39aca32',
    testName:
      'governance/proposals/:tx_hash/:cert_index/withdrawals - proposal tx in uppercase hex',
    endpoints: [
      'governance/proposals/0E58F693C8D701978625DF494CAA14A39527E4291A0FAA1A83BFFAC645396590/0/withdrawals',
    ],
    response: [],
  },
];
