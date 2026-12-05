import {applyDecember} from './firmware-dec2026.mjs';
import base from './data/catalog.json' with { type: 'json' };
import firmware from './data/firmware-nov2026.json' with { type: 'json' };
import marketplace from './data/marketplace-nov2026.json' with { type: 'json' };

// Keep the original snapshot reproducible; layer the independently verified update.
export default {
  ...base,
  ...firmware.meta,
  firmware: '1.20.0',
  contentUpdated: '2026-12-05',
  blocks: [
    ...base.blocks.map(block => firmware.blockChanges[block.id] || block),
    ...firmware.added,
    ...marketplace,
  ].map(applyDecember),
};
