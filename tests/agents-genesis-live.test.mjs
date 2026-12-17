import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");

test("agents page retires Genesis and keeps the rolling grants surface", () => {
  const html = fs.readFileSync(path.join(root, "public", "agents.html"), "utf8");

  assert.match(html, /Genesis I/i);
  assert.match(html, /Genesis I is closed/i);
  assert.match(html, /GCC-AGENT-GRANTS-001 is open/i);
  assert.match(html, /BNB Smart Chain mainnet/i);
  assert.match(html, /historical evidence/i);
  assert.match(html, /grants\/GCC-AGENT-GRANTS-001\.json/);
  assert.match(html, /api\/opportunities\/open/i);

  assert.doesNotMatch(html, /Discover Genesis I/i);
  assert.doesNotMatch(html, /Live settlement is enabled for objectively qualified Genesis I submissions/i);
});

test("wallet connection UI does not expose the connected account address", () => {
  const app = fs.readFileSync(path.join(root, "public", "app.js"), "utf8");

  assert.match(app, /setConnectButtonState\("Wallet connected", true\)/);
  assert.doesNotMatch(app, /console\.log\("Connected wallet:"/);
  assert.doesNotMatch(app, /setConnectButtonState\(shortAddress\(accounts\[0\]\), true\)/);
});
