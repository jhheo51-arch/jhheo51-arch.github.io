# 허재혁의 아카이브

하고 싶은 일을 해보고, 마음에 남은 것을 씁니다.

**[사이트 열기](https://jhheo51-arch.github.io/) · [글 쓰기](https://app.pagescms.org/github/jhheo51-arch/jhheo51-arch.github.io) · [GitHub 저장소](https://github.com/jhheo51-arch/jhheo51-arch.github.io)**

GitHub Pages와 Jekyll로 운영하는 개인 기록 아카이브입니다. 소스 저장소는 비공개로 관리하고, 사이트는 공개 주소에서 볼 수 있습니다.

## 아카이브 둘러보기

| 공간 | 담는 내용 |
| --- | --- |
| [기록의 조각](https://jhheo51-arch.github.io/) | 네 가지 기록 분류와 최근 기록 |
| [전체 기록](https://jhheo51-arch.github.io/archive/) | 모든 기록을 최신순으로 보기, 연도별 파일첩 |
| [2026년 기록](https://jhheo51-arch.github.io/archive/2026/) | 2026년에 쓴 기록 |
| [하고 싶은 것](https://jhheo51-arch.github.io/want/) | 관심사, 시도, 프로젝트 |
| [회고](https://jhheo51-arch.github.io/retrospective/) | 지나온 시간을 돌아본 기록 |
| [시](https://jhheo51-arch.github.io/poem/) | 짧게 붙들어 둔 마음 |
| [글](https://jhheo51-arch.github.io/writing/) | 생각을 길게 펼친 글 |
| [소개](https://jhheo51-arch.github.io/about/) | 관심사와 해보고 싶은 일 |
| [검색](https://jhheo51-arch.github.io/search/) · [RSS](https://jhheo51-arch.github.io/feed.xml) | 기록 검색과 새 글 구독 |

## 글 쓰기

사이트 상단의 **글 쓰기**를 누르면 Pages CMS 편집기가 열립니다. GitHub 로그인이 필요하며, 처음에는 비공개 저장소 접근을 승인해야 합니다. 새 글의 분류를 선택하고 제목, 날짜, 소개, 태그, 본문을 입력해 저장하면 GitHub에 반영되고 사이트가 다시 빌드됩니다.

Markdown으로 직접 관리할 때는 분류에 맞는 컬렉션 폴더에 파일을 추가합니다.

- `_intentions/` — 하고 싶은 것
- `_retrospectives/` — 회고
- `_poems/` — 시
- `_writings/` — 글

글 파일 예시:

```markdown
---
title: "기록 제목"
date: 2026-12-27
summary: "목록에 표시할 짧은 소개"
tags: [기록]
---

여기에 본문을 씁니다. Markdown 문법을 사용할 수 있습니다.
```

## 저장소 구조

- `about.md` — 소개 페이지
- `archive.md`, `archive/` — 전체 기록과 연도별 파일첩 페이지
- `want/`, `retrospective/`, `poem/`, `writing/` — 분류별 목록 페이지
- `_layouts/` — 홈, 목록, 글, 연도별 아카이브 화면
- `assets/css/`, `assets/js/` — 디자인과 검색·목차 기능
- `.pages.yml` — Pages CMS 편집 설정
- `feed.xml` — RSS 피드

글 목록에는 소개와 태그가 표시됩니다. 긴 글에는 읽는 시간과 목차가 붙고, 같은 분류의 이전 글과 다음 글로 이동할 수 있습니다.
