const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const archiveLayout = fs.readFileSync(path.join(root, '_layouts', 'archive.html'), 'utf8');

test('archive index builds a separate linked shelf for each year with records', () => {
  assert.match(archiveLayout, /archive-year-shelves/);
  assert.match(archiveLayout, /assign archive_year = archive_year \| strip/);
  assert.match(archiveLayout, /archive_year\.size == 4/);
  assert.match(archiveLayout, /archive_year/);
  assert.match(archiveLayout, /records_in_year/);
  assert.match(archiveLayout, /\/archive\//);
});

test('2026 has its own archive page that filters the combined collections by year', () => {
  const yearPage = fs.readFileSync(path.join(root, 'archive', '2026.md'), 'utf8');
  const yearLayout = fs.readFileSync(path.join(root, '_layouts', 'archive-year.html'), 'utf8');

  assert.match(yearPage, /permalink:\s*\/archive\/2026\//);
  assert.match(yearPage, /archive_year:\s*["']?2026/);
  for (const collection of ['intentions', 'retrospectives', 'poems', 'writings']) {
    assert.match(yearLayout, new RegExp(`site\\.${collection}\\b`));
  }
  assert.match(yearLayout, /item_year\s*==\s*page\.archive_year/);
});
