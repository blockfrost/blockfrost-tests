import { error_404 } from '../../errors/index.js';

// Hex digits of either case make a well-formed block hash, so a hash with an
// uppercase digit is not a 400. But a block is found from its lowercase hex
// alone, so such a hash is a 404, even when its lowercase spelling names a
// block on the chain, which `blocks/:hash_or_number` serves in
// `hash-or-number.ts`.

export default [
  {
    id: 'blocks-hash-or-number-block-in-uppercase-or-mixed-case-hex_580a5d19f414',
    testName: 'blocks/:hash_or_number - block in uppercase or mixed-case hex',
    endpoints: [
      'blocks/90AEAC71D8C48BFB8C1F0C540B2EC081FA429C5F106E669F56A2748246B8DD07',
      'blocks/90AEAC71D8C48BFB8C1F0C540B2EC081FA429C5F106E669F56A2748246B8DD07/next',
      'blocks/90AEAC71D8C48BFB8C1F0C540B2EC081FA429C5F106E669F56A2748246B8DD07/previous',
      'blocks/90AEAC71D8C48BFB8C1F0C540B2EC081FA429C5F106E669F56A2748246B8DD07/txs',
      'blocks/90AEAC71D8C48BFB8C1F0C540B2EC081FA429C5F106E669F56A2748246B8DD07/txs/cbor',
      'blocks/90AEAC71D8C48BFB8C1F0C540B2EC081FA429C5F106E669F56A2748246B8DD07/addresses',
      'blocks/90Aeac71d8c48bfb8c1f0c540b2ec081fa429c5f106e669f56a2748246b8dd07',
      'blocks/90aeac71d8c48bfb8c1f0c540b2ec081fa429c5f106e669f56a2748246b8dD07',
    ],
    response: error_404,
  },
];
