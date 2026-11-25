import { expect } from 'vitest';
import { error_404 } from '../../errors/index.js';

// Hex digits of either case make a well-formed asset or policy id, so an id
// with an uppercase digit is not a 400. But an asset or a policy is found only
// from its lowercase hex, so such an id is a 404, even when its lowercase
// spelling names an asset on the chain. The asset is tMIN.

export default [
  {
    id: 'assets-asset-txs-t-min-in-lowercase-hex_4f2d6f04cce1',
    testName: 'assets/:asset/txs - tMIN in lowercase hex',
    endpoints: [
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494e/txs?count=1',
    ],
    response: ['6d8548ba5e135c8fdcbce16d0814bb6d2e10b80559cdc7ade67d7067c1c1784d'],
  },
  {
    id: 'assets-asset-asset-in-uppercase-or-mixed-case-hex_cd281acdaea7',
    testName: 'assets/:asset - asset in uppercase or mixed-case hex',
    endpoints: [
      'assets/F6F49B186751E61F1FB8C64E7504E771F968CEA9F4D11F5222B169E3744D494E',
      'assets/F6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494e',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744D494E',
    ],
    response: error_404,
  },
  {
    id: 'assets-asset-history-asset-in-uppercase-or-mixed-case-hex_e19b59f56040',
    testName: 'assets/:asset/history - asset in uppercase or mixed-case hex',
    endpoints: [
      'assets/F6F49B186751E61F1FB8C64E7504E771F968CEA9F4D11F5222B169E3744D494E/history',
      'assets/F6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494e/history',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744D494E/history',
    ],
    response: error_404,
  },
  {
    id: 'assets-asset-txs-asset-in-uppercase-or-mixed-case-hex_ce3f876efd7c',
    testName: 'assets/:asset/txs - asset in uppercase or mixed-case hex',
    endpoints: [
      'assets/F6F49B186751E61F1FB8C64E7504E771F968CEA9F4D11F5222B169E3744D494E/txs',
      'assets/F6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494e/txs',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744D494E/txs',
    ],
    response: error_404,
  },
  {
    id: 'assets-asset-transactions-asset-in-uppercase-or-mixed-case-hex_d68f47f7e372',
    testName: 'assets/:asset/transactions - asset in uppercase or mixed-case hex',
    endpoints: [
      'assets/F6F49B186751E61F1FB8C64E7504E771F968CEA9F4D11F5222B169E3744D494E/transactions',
      'assets/F6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494e/transactions',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744D494E/transactions',
    ],
    response: error_404,
  },
  {
    id: 'assets-asset-addresses-asset-in-uppercase-or-mixed-case-hex_d7df4ee7a7d8',
    testName: 'assets/:asset/addresses - asset in uppercase or mixed-case hex',
    endpoints: [
      'assets/F6F49B186751E61F1FB8C64E7504E771F968CEA9F4D11F5222B169E3744D494E/addresses',
      'assets/F6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494e/addresses',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744D494E/addresses',
    ],
    response: error_404,
  },
  {
    id: 'assets-asset-utxos-asset-in-uppercase-or-mixed-case-hex_8013a8773159',
    testName: 'assets/:asset/utxos - asset in uppercase or mixed-case hex',
    endpoints: [
      'assets/F6F49B186751E61F1FB8C64E7504E771F968CEA9F4D11F5222B169E3744D494E/utxos',
      'assets/F6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494e/utxos',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744D494E/utxos',
    ],
    response: error_404,
  },
  {
    id: 'assets-policy-policy-id-t-min-policy-in-lowercase-hex_37a7c88c2625',
    testName: 'assets/policy/:policy_id - tMIN policy in lowercase hex',
    endpoints: ['assets/policy/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3?count=1'],
    response: [
      {
        asset: 'f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e34333',
        quantity: expect.toBeAssetQuantity(),
      },
    ],
  },
  {
    id: 'assets-policy-policy-id-policy-in-uppercase-or-mixed-case-hex_0b74a4ef18de',
    testName: 'assets/policy/:policy_id - policy in uppercase or mixed-case hex',
    endpoints: [
      'assets/policy/F6F49B186751E61F1FB8C64E7504E771F968CEA9F4D11F5222B169E3',
      'assets/policy/F6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3',
    ],
    response: error_404,
  },
];
