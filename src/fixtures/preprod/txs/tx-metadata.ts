export default [
  {
    id: 'txs-tx-generic-shelley-with-metadata_99e620330752',
    testName: 'txs/:tx - generic shelley with metadata',
    endpoints: ['txs/0acadcce0e878b088bb7b856db7da4ef1fcd4505a5008becc13208440b3a601f/metadata'],
    response: [
      {
        label: '6862',
        json_metadata: {
          pools: [{ id: '8aa469088eaf5c38c3d4faf0d3516ca670cd6df5545fafea2f70258b', weight: 100 }],
        },
      },
    ],
  },
  // the metadatum under a label is a list, and `json_metadata` is that list
  {
    id: 'txs-hash-metadata-metadata-whose-top-level-is-a-list_d528471ec352',
    testName: 'txs/:hash/metadata - metadata whose top level is a list',
    endpoints: ['txs/4e90f5d95e0056122b7a561407aac5921c140303ecdb765dceac91dd847abfd0/metadata'],
    response: [
      {
        label: '1564',
        json_metadata: [
          2,
          [
            ['run-lite', ['BasicEscrow']],
            [
              [
                'run-lite-addr_test1qr8nx5dgqkdq04fg6dqke90025dmega9zcasz7veuf28f',
                'ztyjrapkzqdn4njpmpv5hcp8n9mu05yd4z7m5dztqk33wsstl2tte',
              ],
            ],
          ],
        ],
      },
    ],
  },
];
