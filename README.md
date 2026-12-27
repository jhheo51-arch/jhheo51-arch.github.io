# 허재혁의 아카이브

GitHub Pages와 Jekyll로 공개하는 개인 아카이브입니다. Pages CMS의 글쓰기 화면에서 소개와 글을 만들고 수정하고 삭제할 수 있습니다. 각 저장은 GitHub에 커밋되고, Pages가 사이트를 다시 빌드합니다.

## 글 추가하기

사이트의 **글 쓰기** 버튼을 누르면 Pages CMS 편집기가 열립니다. 처음 연결할 때 GitHub 로그인과 이 저장소 접근 승인이 필요합니다. 편집기에서 새 글의 분류를 고르고 제목·날짜·소개·태그·본문을 입력해 저장하세요. 글 파일은 Pages CMS에서 만들기·수정·삭제할 수 있고, 각 저장은 GitHub 커밋으로 남습니다. 태그는 검색 필터로도 사용할 수 있습니다.

Markdown 파일로 직접 관리하려면 `_intentions/`, `_retrospectives/`, `_poems/`, `_writings/` 중 알맞은 폴더에 글 파일을 만듭니다. 예시:

```markdown
---
title: "기록 제목"
date: 2026-12-27
summary: "목록에 표시할 짧은 소개"
tags: [기록]
---

여기에 본문을 씁니다. Markdown 문법을 사용할 수 있습니다.
```

저장할 때마다 GitHub에 커밋되고 기본 브랜치에 반영되면 GitHub Pages가 다시 빌드합니다.

## 섹션

- `about.md`: 소개 페이지 (GitHub에서 직접 편집)
- `_intentions/`: 하고 싶은 일과 시작한 프로젝트 (목록 화면은 `want/index.md`)
- `_retrospectives/`: 회고 (목록 화면은 `retrospective/index.md`)
- `_poems/`: 시 (목록 화면은 `poem/index.md`)
- `_writings/`: 글 (목록 화면은 `writing/index.md`)
- `_layouts/`, `assets/css/`: 공통 화면과 디자인
- `.pages.yml`: Pages CMS에서 편집할 항목과 글쓰기 폼
- `assets/images/jh-avatar.png`: 사용자가 제공한 JH 프로필 이미지
- `/search/`: 제목·소개·본문·태그 검색
- `/feed.xml`: RSS 피드

홈 최근 기록과 분류 페이지에 글 소개·태그가 표시됩니다. 각 글 아래에는 같은 분류의 이전 글과 다음 글이 연결됩니다. 광고 코드는 넣지 않았습니다.

## 공개 배포

사이트: https://jhheo51-arch.github.io/  ·  글 편집: https://app.pagescms.org/github/jhheo51-arch/jhheo51-arch.github.io
