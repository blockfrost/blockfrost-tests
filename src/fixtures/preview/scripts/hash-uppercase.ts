import { error_404 } from '../../errors/index.js';

// A script or a datum is found from its lowercase hex alone, so a hash with an
// uppercase digit is a 404, even when its lowercase spelling names a script
// (served in `hash.ts`) or a datum (served in `datum-hash.ts`).

export default [
  {
    id: 'scripts-script-hash-script-in-uppercase-or-mixed-case-hex_3396fe46078e',
    testName: 'scripts/:script_hash - script in uppercase or mixed-case hex',
    endpoints: [
      'scripts/6C969320597B755454FF3653AD09725D590C570827A129AEB4385526',
      'scripts/6C969320597B755454FF3653AD09725D590C570827A129AEB4385526/json',
      'scripts/6C969320597B755454FF3653AD09725D590C570827A129AEB4385526/cbor',
      'scripts/6C969320597B755454FF3653AD09725D590C570827A129AEB4385526/redeemers',
      'scripts/6C969320597B755454FF3653AD09725D590C570827A129AEB4385526/utxos',
      'scripts/6C969320597b755454ff3653ad09725d590c570827a129aeb4385526',
      'scripts/6c969320597b755454ff3653ad09725d590c570827a129aeB4385526',
    ],
    response: error_404,
  },
  {
    id: 'scripts-datum-datum-hash-datum-in-uppercase-or-mixed-case-hex_5907b6d2735b',
    testName: 'scripts/datum/:datum_hash - datum in uppercase or mixed-case hex',
    endpoints: [
      'scripts/datum/0041BF96B13F74BCF6FA9C12AA53A5A4BE5CE82D755B578D8CB8131331F5DE9A',
      'scripts/datum/0041BF96B13F74BCF6FA9C12AA53A5A4BE5CE82D755B578D8CB8131331F5DE9A/cbor',
      'scripts/datum/0041Bf96b13f74bcf6fa9c12aa53a5a4be5ce82d755b578d8cb8131331f5de9a',
    ],
    response: error_404,
  },
];
