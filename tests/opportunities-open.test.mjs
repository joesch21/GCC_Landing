import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const opportunitiesOpen = require('../api/opportunities/open.js');

test('open-opportunity feed excludes retired Genesis I at and after its deadline', () => {
  const feed = opportunitiesOpen.buildFeed(new Date('2026-09-18T05:00:00.000Z'));

  assert.equal(feed.schema_version, '1.0');
  assert.equal(feed.opportunities.length, 1);
  assert.equal(feed.opportunities[0].opportunity_id, 'GCC-AGENT-GRANTS-001');

  const boundary = opportunitiesOpen.buildFeed(new Date('2026-10-02T04:00:00.000Z'));
  assert.deepEqual(
    boundary.opportunities.map((item) => item.opportunity_id),
    ['GCC-AGENT-GRANTS-001'],
  );
});

test('rolling grant program remains open after the Genesis submission deadline', () => {
  const feed = opportunitiesOpen.buildFeed(new Date('2026-10-02T04:00:00.000Z'));
  assert.equal(feed.opportunities.length, 1);
  assert.equal(feed.opportunities[0].opportunity_id, 'GCC-AGENT-GRANTS-001');
  assert.equal(feed.opportunities[0].opportunity_type, 'grant_program');
  assert.equal(feed.opportunities[0].rolling, true);
  assert.equal(feed.opportunities[0].payment_authority, 'human_authorization_required');
});

test('discovery document points agents to the opportunity feed', () => {
  const discovery = require('../public/.well-known/gcc-agent.json');
  assert.equal(
    discovery.opportunities_url,
    'https://www.goldcondor.info/api/opportunities/open'
  );
});
