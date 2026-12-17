import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const discovery = require('../public/.well-known/gcc-agent.json');
const tender = require('../public/tenders/GCC-GENESIS-001.json');

const STAGE = 1;
const MAX_POST_LENGTH = 280;

function compactJson(value) {
  return JSON.stringify(value);
}

export function buildXDraft() {
  return {
    status: 'X_STAGE1_RETIRED',
    stage: STAGE,
    campaign: tender.tender_id,
    posting_enabled: false,
    network_write_capability: false,
    credentials_required: false,
    note:
      'Genesis I recruitment is retired. This historical campaign cannot produce a draft or publish.',
    posts: [],
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(buildXDraft()));
}
