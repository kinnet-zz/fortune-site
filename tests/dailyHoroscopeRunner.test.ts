import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

describe('daily horoscope Python runner', () => {
  it('passes the stdlib unittest suite', () => {
    const output = spawnSync('python3', ['-m', 'unittest', 'discover', '-s', 'tests', '-p', 'test_generate_daily_horoscopes.py', '-v'], {
      cwd: root,
      encoding: 'utf8',
      timeout: 15_000,
    });
    expect(output.status, output.stderr).toBe(0);
    expect(output.stderr).toContain('OK');
  });
});
