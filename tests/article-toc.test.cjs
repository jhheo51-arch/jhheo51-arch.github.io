const test = require('node:test');
const assert = require('node:assert/strict');
const { headingSlug, estimateReadingMinutes, buildTocItems } = require('../assets/js/article-toc.js');

test('headingSlug creates stable readable Korean and Latin fragments', () => {
  assert.equal(headingSlug('첫 번째 기록'), '첫-번째-기록');
  assert.equal(headingSlug('CRM: 다음 행동!'), 'crm-다음-행동');
});

test('estimateReadingMinutes counts whitespace separated words and returns at least one', () => {
  assert.equal(estimateReadingMinutes('짧은 글'), 1);
  assert.equal(estimateReadingMinutes(Array(441).fill('word').join(' ')), 3);
});

test('buildTocItems includes only h2 and h3 and preserves hierarchy', () => {
  const items = buildTocItems([
    { tagName: 'H1', textContent: '제목' },
    { tagName: 'H2', textContent: '시작' },
    { tagName: 'H3', textContent: '작은 이야기' },
    { tagName: 'H4', textContent: '제외' },
  ]);
  assert.deepEqual(items.map(({ level, title, id }) => [level, title, id]), [
    [2, '시작', '시작'],
    [3, '작은 이야기', '작은-이야기'],
  ]);
});

test('buildTocItems makes duplicate headings unique', () => {
  const items = buildTocItems([
    { tagName: 'H2', textContent: '다시 보기' },
    { tagName: 'H2', textContent: '다시 보기' },
  ]);
  assert.deepEqual(items.map(({ id }) => id), ['다시-보기', '다시-보기-2']);
});
