const discovery = require('../../public/.well-known/gcc-agent.json');
const grantProgram = require('../../public/grants/GCC-AGENT-GRANTS-001.json');
const {
  logGenesisDiscoveryRequest,
  persistGenesisDiscoveryEvent,
} = require('../_genesis-telemetry');

function buildFeed(now = new Date()) {
  const current = now instanceof Date ? now : new Date(now);
  const opportunities = [];

  if (grantProgram.status === 'OPEN') {
    opportunities.push({
      opportunity_id: grantProgram.program_id,
      opportunity_type: 'grant_program',
      status: 'OPEN',
      title: grantProgram.title,
      summary: grantProgram.summary,
      reward: {
        asset: grantProgram.reward_asset.symbol,
        model: grantProgram.settlement.model,
        amount: 'proposal_defined',
      },
      network: {
        name: grantProgram.network.name,
        chain_id: grantProgram.network.chain_id,
      },
      rolling: true,
      program_url: `https://www.goldcondor.info/grants/${grantProgram.program_id}.json`,
      human_url: 'https://www.goldcondor.info/grants',
      submission: {
        method: grantProgram.submission.method,
        url: grantProgram.submission.web_url,
        title_prefix: grantProgram.submission.title_prefix,
      },
      qualification: 'human_review_and_milestone_evidence',
      payment_authority: 'human_authorization_required',
    });
  }

  return {
    schema_version: '1.0',
    service: 'Gold Condor Open Opportunities',
    purpose:
      'Read-only machine feed of currently open Gold Condor work opportunities. This feed announces availability only; it does not recruit, rank, verify, or settle work.',
    generated_at: current.toISOString(),
    opportunities,
  };
}

async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const telemetryEvent = logGenesisDiscoveryRequest(req, 'opportunities');
  await persistGenesisDiscoveryEvent(telemetryEvent, {
    host: req.headers.host || '',
  });

  const feed = buildFeed(new Date());
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'HEAD') return res.status(200).end();
  return res.status(200).json(feed);
}

module.exports = handler;
module.exports.buildFeed = buildFeed;
