import { error_404 } from '../../errors/index.js';

// Blockfrost finds a transaction from its lowercase hex alone, so a hash with
// an uppercase digit is a 404, even when its lowercase spelling names a
// transaction on the chain, which `txs/:hash` serves in `tx.ts`.

export default [
  {
    id: 'txs-hash-tx-in-uppercase-or-mixed-case-hex_5dd3cb4d1016',
    testName: 'txs/:hash - tx in uppercase or mixed-case hex',
    endpoints: [
      'txs/C8DD5D6AAFCC846BA84608C21D4FC74A65A338D9219D189677FA649DAEBCD0E6',
      'txs/C8DD5D6AAFCC846BA84608C21D4FC74A65A338D9219D189677FA649DAEBCD0E6/utxos',
      'txs/C8DD5D6AAFCC846BA84608C21D4FC74A65A338D9219D189677FA649DAEBCD0E6/metadata',
      'txs/C8DD5D6AAFCC846BA84608C21D4FC74A65A338D9219D189677FA649DAEBCD0E6/cbor',
      'txs/C8dd5d6aafcc846ba84608c21d4fc74a65a338d9219d189677fa649daebcd0e6',
      'txs/c8dd5d6aafcc846ba84608c21d4fc74a65a338d9219d189677fa649daebcd0E6',
    ],
    response: error_404,
  },
];
