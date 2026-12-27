const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const feedTemplate = fs.readFileSync(path.join(__dirname, '..', 'feed.xml'), 'utf8');

test('main Atom feed aggregates every archive collection', () => {
  for (const collection of ['intentions', 'retrospectives', 'poems', 'writings']) {
    assert.match(feedTemplate, new RegExp(`site\\.${collection}\\b`));
  }
  assert.match(feedTemplate, /<feed xmlns="http:\/\/www\.w3\.org\/2005\/Atom">/);
  assert.match(feedTemplate, /<entry>/);
  assert.match(feedTemplate, /item\.url/);
  assert.match(feedTemplate, /xml_escape/);
});
