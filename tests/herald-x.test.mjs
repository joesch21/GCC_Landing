import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildXDraft } from '../scripts/herald-x.mjs';

const source = fs.readFileSync(
  new URL('../scripts/herald-x.mjs', import.meta.url),
  'utf8'
);

test('X Stage 1 is structurally retired and write-disabled', () => {
  const draft = buildXDraft();

  assert.equal(draft.status, 'X_STAGE1_RETIRED');
  assert.equal(draft.stage, 1);
  assert.equal(draft.posting_enabled, false);
  assert.equal(draft.network_write_capability, false);
  assert.equal(draft.credentials_required, false);

  assert.doesNotMatch(source, /api\.x\.com/i);
  assert.doesNotMatch(source, /twitter\.com\/2\/tweets/i);
  assert.doesNotMatch(source, /X_CLIENT_SECRET|X_ACCESS_TOKEN|X_REFRESH_TOKEN/);
  assert.doesNotMatch(source, /Authorization:/);
  assert.doesNotMatch(source, /method:\s*['"]POST['"]/);
  assert.doesNotMatch(source, /fetch\s*\(/);
});

test('X Stage 1 produces no draft for retired Genesis I', () => {
  const draft = buildXDraft();

  assert.equal(draft.campaign, 'GCC-GENESIS-001');
  assert.equal(draft.status, 'X_STAGE1_RETIRED');
  assert.equal(draft.posts.length, 0);
  assert.equal(draft.posting_enabled, false);
  assert.equal(draft.network_write_capability, false);
});
