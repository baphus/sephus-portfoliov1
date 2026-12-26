// Run: node --import tsx --test src/lib/clock.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cebuClock } from './clock';

test('cebuClock converts UTC to Asia/Manila (UTC+8)', () => {
  const midnight = cebuClock(new Date('2026-12-27T16:30:45Z'));
  assert.deepEqual({ hour: midnight.hour, minute: midnight.minute, second: midnight.second }, { hour: 0, minute: 30, second: 45 });

  const noon = cebuClock(new Date('2026-12-27T04:05:06Z'));
  assert.deepEqual({ hour: noon.hour, minute: noon.minute, second: noon.second }, { hour: 12, minute: 5, second: 6 });
});
