export default [
  {
    id: 'txs-tx-generic-shelley-with-metadata_8f0996523dbc',
    testName: 'txs/:tx - generic shelley with metadata',
    endpoints: ['txs/3f978ec7f6263fcb1f724b6ea1bc2dc0f49e22ea90f898cfcd6ec162ad62a813/metadata'],
    response: [
      {
        label: '721',
        json_metadata: {
          '6c969320597b755454ff3653ad09725d590c570827a129aeb4385526': {
            TestBudzPreview_22: {
              name: 'TESTBUDZPREVIEW No 22',
              image: 'ipfs://QmRhTTbUrPYEw3mJGGhQqQST9k86v1DPBiTTWJGKDJsVFw',
              Copyright: 'Vendi 2022',
              Collection: 'TestBudzPreview 2022',
            },
          },
        },
      },
    ],
  },
  // the metadatum under the label is a list, and `json_metadata` is that list
  {
    id: 'txs-hash-metadata-metadata-whose-top-level-is-a-list_58e500005a02',
    testName: 'txs/:hash/metadata - metadata whose top level is a list',
    endpoints: ['txs/3e0565c12e3a3762ca89a264c21d240475246d92f5d16a7a66e505a455912d5e/metadata'],
    response: [
      { label: '1564', json_metadata: [2, [['ts-sdk.documentation.example', { infoA: 5 }]]] },
    ],
  },
];
