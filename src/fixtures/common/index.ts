import healthRoot from './health/root.js';
import healthClock from './health/clock.js';
import root from './root/root.js';
import blocksLatest from './blocks/latest/root.js';
import blocksLatestTxs from './blocks/latest/txs/index.js';
import blocksLatestTxsCbor from './blocks/latest/txs/cbor.js';
import epochsLatest from './epochs/latest.js';
import utilsTxsEvaluate from './utils/txs-evaluate.js';
import utilsTxsEvaluateUtxos from './utils/txs-evaluate-utxos.js';
import assetUtxos from './assets/asset-utxos.js';
import swapsAsset from './swaps/asset.js';
import governanceDreps from './governance/dreps.js';
import governanceDrepIdErrors from './governance/drep-id-errors.js';
import governanceProposalCertIndexErrors from './governance/proposal-cert-index-errors.js';
import metadataErrors from './metadata/errors.js';
import rootWrongMethod from './root/wrong-method.js';
import txSubmitContentType from './tx/submit-content-type.js';
import txsErrors from './txs/errors.js';

export const commonFixtures = {
  health: [...healthRoot, ...healthClock],
  root: [...root, ...rootWrongMethod],
  assets: [...assetUtxos],
  swaps: [...swapsAsset],
  blocks: [...blocksLatest, ...blocksLatestTxs, ...blocksLatestTxsCbor],
  epochs: [...epochsLatest],
  utils: [...utilsTxsEvaluate, ...utilsTxsEvaluateUtxos],
  governance: [...governanceDreps, ...governanceDrepIdErrors, ...governanceProposalCertIndexErrors],
  metadata: [...metadataErrors],
  tx: [...txSubmitContentType],
  txs: [...txsErrors],
};
