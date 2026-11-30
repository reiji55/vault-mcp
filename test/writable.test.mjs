import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assertWritable } from '../lib/paths.js';

test('ノートには書ける', () => {
  for (const p of ['CLAUDE.md', 'wiki/AI着想.md', 'daily/2026-11-18.md', 'raw/memo.txt', 'board.canvas']) {
    assert.doesNotThrow(() => assertWritable(p), p);
  }
});

test('.obsidian やドットで始まる場所には書けない', () => {
  for (const p of ['.obsidian/community-plugins.json', '.obsidian/plugins/x/main.js', '.trash/a.md', 'wiki/.hidden.md']) {
    assert.throws(() => assertWritable(p), /書き込めない/, p);
  }
});

test('ノート以外のファイルには書けない', () => {
  for (const p of ['scripts/run.js', 'a.html', 'x.sh', 'noext', 'note.md.js']) {
    assert.throws(() => assertWritable(p), /書き込めない/, p);
  }
});
