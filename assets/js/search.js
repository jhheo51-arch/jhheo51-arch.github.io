(() => {
  const input = document.querySelector("#search-query");
  const form = document.querySelector(".search-form");
  const status = document.querySelector("#search-status");
  const results = document.querySelector("#search-results");
  if (!input || !form || !status || !results) return;

  const params = new URLSearchParams(window.location.search);
  const selectedTag = (params.get("tag") || "").trim();
  input.value = params.get("q") || "";

  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };

  const render = (items) => {
    results.replaceChildren();
    const query = input.value.trim().toLocaleLowerCase();
    if (items.length === 0) {
      status.textContent = "아직 검색할 기록이 없습니다.";
      const empty = make("div", "search-empty");
      empty.append(make("p", "", "첫 글을 쓰면 제목, 소개, 본문과 태그에서 검색할 수 있어요."));
      const writeLink = make("a", "", "첫 글 쓰기 ↗");
      writeLink.href = "https://app.pagescms.org/github/jhheo51-arch/jhheo51-arch.github.io";
      empty.append(writeLink);
      results.append(empty);
      return;
    }
    const matching = items.filter((item) => {
      const tags = Array.isArray(item.tags) ? item.tags : [];
      const tagMatch = !selectedTag || tags.some((tag) => tag.toLocaleLowerCase() === selectedTag.toLocaleLowerCase());
      const searchable = [item.title, item.section, item.summary, item.body, ...tags].join(" ").toLocaleLowerCase();
      return tagMatch && (!query || searchable.includes(query));
    });

    status.textContent = selectedTag
      ? `#${selectedTag} 태그 · ${matching.length}개의 기록`
      : `${matching.length}개의 기록`;
    if (!matching.length) {
      results.append(make("p", "search-empty", "일치하는 기록이 없습니다. 다른 단어로 찾아보세요."));
      return;
    }

    for (const item of matching) {
      const card = make("article", "search-result");
      const meta = make("div", "search-result-meta");
      meta.append(make("span", "", item.section || "기록"));
      if (item.date) meta.append(make("time", "", item.date.slice(0, 10).replaceAll("-", ".")));
      const titleLink = make("a", "search-result-title", item.title);
      titleLink.href = item.url;
      card.append(meta, titleLink);
      if (item.summary) card.append(make("p", "search-result-summary", item.summary));
      const tags = Array.isArray(item.tags) ? item.tags : [];
      if (tags.length) {
        const tagList = make("div", "search-result-tags");
        for (const tag of tags) {
          const tagLink = make("a", "", `#${tag}`);
          tagLink.href = `${form.action}?tag=${encodeURIComponent(tag)}`;
          tagList.append(tagLink);
        }
        card.append(tagList);
      }
      results.append(card);
    }
  };

  fetch("/search.json", { headers: { Accept: "application/json" } })
    .then((response) => {
      if (!response.ok) throw new Error("검색 자료를 불러오지 못했습니다.");
      return response.json();
    })
    .then((items) => {
      render(Array.isArray(items) ? items : []);
      input.addEventListener("input", () => render(items));
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const url = new URL(form.action, window.location.origin);
        const query = input.value.trim();
        if (query) url.searchParams.set("q", query);
        if (selectedTag) url.searchParams.set("tag", selectedTag);
        window.location.assign(url);
      });
    })
    .catch(() => {
      status.textContent = "검색 자료를 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
    });
})();
