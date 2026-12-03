import { error_400_drep_id } from '../../errors/index.js';

// A DRep id Blockfrost cannot read is its 400, with the same message, on every
// route under `governance/dreps/:drep_id`.

export default [
  {
    id: 'governance-dreps-drep-id-malformed-drep-id_01ea1ca25860',
    testName: 'governance/dreps/:drep_id - malformed drep id',
    endpoints: [
      'governance/dreps/xyz',
      'governance/dreps/xyz/delegators',
      'governance/dreps/xyz/updates',
      'governance/dreps/xyz/votes',
      'governance/dreps/xyz/metadata',
      'governance/dreps/drep1xyz',
      'governance/dreps/drep1xyz/delegators',
      'governance/dreps/drep1xyz/updates',
      'governance/dreps/drep1xyz/votes',
      'governance/dreps/drep1xyz/metadata',
    ],
    response: error_400_drep_id,
  },
];
