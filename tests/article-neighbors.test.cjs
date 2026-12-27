const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const articleLayout = fs.readFileSync(path.join(__dirname, '..', '_layouts', 'article.html'), 'utf8');

test('article neighbors render only when an adjacent entry exists', () => {
  assert.match(articleLayout, /current_index > 0/);
  assert.match(articleLayout, /current_index < last_index/);
  assert.match(articleLayout, /article-neighbors/);
});
