import { test } from 'node:test'; import assert from 'node:assert/strict';
import { saveError, banners, textOf } from '../harness/load.js';

test('a plain refusal is shown in both banners', async () => {
  const { message, reloads } = await saveError(new Error('Made-up refusal.'));
  assert.equal(reloads, 0);
  const b = banners(message);
  assert.equal(textOf(b.form).trim(), 'Made-up refusal.');
  assert.equal(textOf(b.second).trim(), 'Made-up refusal.');
});
