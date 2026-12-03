import { expect } from 'vitest';
import { error_400_metadata_label, error_404 } from '../../errors/index.js';

// Blockfrost reads a label as JavaScript's `BigInt` does and takes one from 0
// through the signed 64-bit maximum: any other text is its 400. It then looks
// the label up by its text, which finds it only in decimal digits, leading
// zeros included. A label in another spelling (a sign, or a hex, octal or
// binary prefix) is a 404.

export default [
  {
    id: 'metadata-txs-labels-label-malformed-or-out-of-range-label_8f9cd240192c',
    testName: 'metadata/txs/labels/:label - malformed or out of range label',
    endpoints: [
      'metadata/txs/labels/abc',
      'metadata/txs/labels/abc/cbor',
      'metadata/txs/labels/1.5',
      'metadata/txs/labels/1.5/cbor',
      'metadata/txs/labels/1e3',
      'metadata/txs/labels/1e3/cbor',
      'metadata/txs/labels/-1',
      'metadata/txs/labels/-1/cbor',
      'metadata/txs/labels/0x',
      'metadata/txs/labels/0x/cbor',
      'metadata/txs/labels/9223372036854775808',
      'metadata/txs/labels/9223372036854775808/cbor',
      'metadata/txs/labels/0x8000000000000000',
      'metadata/txs/labels/0x8000000000000000/cbor',
      'metadata/txs/labels/18446744073709551615',
      'metadata/txs/labels/18446744073709551615/cbor',
    ],
    response: error_400_metadata_label,
  },
  {
    id: 'metadata-txs-labels-label-label-spelt-otherwise-than-in-decimal-digits_45bbd2457577',
    testName: 'metadata/txs/labels/:label - label spelt otherwise than in decimal digits',
    endpoints: [
      'metadata/txs/labels/+5',
      'metadata/txs/labels/+5/cbor',
      'metadata/txs/labels/-0',
      'metadata/txs/labels/-0/cbor',
      'metadata/txs/labels/0x10',
      'metadata/txs/labels/0x10/cbor',
      'metadata/txs/labels/0X10',
      'metadata/txs/labels/0X10/cbor',
      'metadata/txs/labels/0o20',
      'metadata/txs/labels/0o20/cbor',
      'metadata/txs/labels/0b10000',
      'metadata/txs/labels/0b10000/cbor',
    ],
    response: error_404,
  },
  {
    id: 'metadata-txs-labels-label-the-largest-label_098da38c7767',
    testName: 'metadata/txs/labels/:label - the largest label',
    endpoints: [
      'metadata/txs/labels/9223372036854775807?count=1',
      'metadata/txs/labels/9223372036854775807/cbor?count=1',
    ],
    // a tx carries it on mainnet and preprod and none does on preview, so the
    // label answers its txs or a 404, but never the 400
    customExpect: async (response: unknown) => {
      if (!Array.isArray(response)) {
        expect(response).toStrictEqual(error_404);
      }
    },
  },
];
