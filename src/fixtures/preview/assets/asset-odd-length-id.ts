import { error_400_assets, error_404 } from '../../errors/index.js';

// An asset id of a valid length with an odd count of hex digits names no
// asset. `assets/:asset` and `assets/:asset/history` take it for a valid shape
// and answer 404. Each other asset route rejects it with 400. The ids are tMIN
// with one digit more, tMIN with one digit less, and its policy id with one
// digit more.

export default [
  {
    id: 'assets-asset-asset-with-an-odd-count-of-hex-digits_1c36cb4f4beb',
    testName: 'assets/:asset - asset with an odd count of hex digits',
    endpoints: [
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494ea',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e30',
    ],
    response: error_404,
  },
  {
    id: 'assets-asset-history-asset-with-an-odd-count-of-hex-digits_917c368d6844',
    testName: 'assets/:asset/history - asset with an odd count of hex digits',
    endpoints: [
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494ea/history',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494/history',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e30/history',
    ],
    response: error_404,
  },
  {
    id: 'assets-asset-txs-asset-with-an-odd-count-of-hex-digits_95f7308f8e45',
    testName: 'assets/:asset/txs - asset with an odd count of hex digits',
    endpoints: [
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494ea/txs',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494/txs',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e30/txs',
    ],
    response: error_400_assets,
  },
  {
    id: 'assets-asset-transactions-asset-with-an-odd-count-of-hex-digits_40e54b80b893',
    testName: 'assets/:asset/transactions - asset with an odd count of hex digits',
    endpoints: [
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494ea/transactions',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494/transactions',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e30/transactions',
    ],
    response: error_400_assets,
  },
  {
    id: 'assets-asset-addresses-asset-with-an-odd-count-of-hex-digits_c2f2855bf4f7',
    testName: 'assets/:asset/addresses - asset with an odd count of hex digits',
    endpoints: [
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494ea/addresses',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494/addresses',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e30/addresses',
    ],
    response: error_400_assets,
  },
  {
    id: 'assets-asset-utxos-asset-with-an-odd-count-of-hex-digits_1511a65a9c4f',
    testName: 'assets/:asset/utxos - asset with an odd count of hex digits',
    endpoints: [
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494ea/utxos',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e3744d494/utxos',
      'assets/f6f49b186751e61f1fb8c64e7504e771f968cea9f4d11f5222b169e30/utxos',
    ],
    response: error_400_assets,
  },
];
