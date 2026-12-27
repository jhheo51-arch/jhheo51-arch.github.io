(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ArticleToc = api;
  if (root && root.document) {
    const initialize = () => api.initialize(root.document);
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', initialize, { once: true });
    else initialize();
  }
}(typeof window !== 'undefined' ? window : globalThis, function () {
  function headingSlug(text) {
    return String(text || '').normalize('NFKC').toLocaleLowerCase('ko-KR').trim()
      .replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '') || 'section';
  }

  function estimateReadingMinutes(text) {
    const words = String(text || '').trim().split(/\s+/u).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 220));
  }

  function buildTocItems(headings) {
    const seen = new Map();
    return Array.from(headings || []).flatMap((heading) => {
      const level = Number(String(heading.tagName || '').replace(/^H/i, ''));
      if (level !== 2 && level !== 3) return [];
      const title = String(heading.textContent || '').trim();
      if (!title) return [];
      const base = headingSlug(title);
      const count = (seen.get(base) || 0) + 1;
      seen.set(base, count);
      return [{ level, title, id: count === 1 ? base : `${base}-${count}` }];
    });
  }

  function initialize(document) {
    const content = document.querySelector('.article-page .prose');
    const toc = document.querySelector('[data-article-toc]');
    const readingTime = document.querySelector('[data-reading-time]');
    if (content && readingTime) readingTime.textContent = `읽는 시간 약 ${estimateReadingMinutes(content.textContent)}분`;
    if (!content || !toc) return [];
    const headings = Array.from(content.querySelectorAll('h2, h3')).filter((heading) => String(heading.textContent || '').trim());
    const items = buildTocItems(headings);
    if (!items.length) return items;
    const list = toc.querySelector('ol');
    headings.forEach((heading, index) => { heading.id = items[index].id; });
    items.forEach((item) => {
      const li = document.createElement('li');
      li.className = `article-toc-level-${item.level}`;
      const link = document.createElement('a');
      link.href = `#${item.id}`;
      link.textContent = item.title;
      li.appendChild(link);
      list.appendChild(li);
    });
    toc.hidden = false;
    return items;
  }

  return { headingSlug, estimateReadingMinutes, buildTocItems, initialize };
}));
