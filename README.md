# 허재혁의 아카이브

GitHub Pages와 Jekyll로 공개하는 개인 아카이브입니다. 소개와 글은 이 저장소의 Markdown 파일을 직접 편집합니다. 글을 새 파일로 추가하면 해당 분류와 첫 화면에 자동으로 나타나며, 파일을 수정하거나 삭제하면 사이트에도 반영됩니다.

## 글 추가하기

`_salesforce/`, `_retrospectives/`, `_poems/`, `_writings/` 중 알맞은 폴더에 `제목.md` 파일을 만듭니다. 폴더가 아직 없으면 먼저 만드세요. 아래 형식으로 시작합니다.

```markdown
---
title: "기록 제목"
date: 2026-12-27
summary: "목록에 표시할 짧은 소개"
tags: [기록]
---

여기에 본문을 씁니다. Markdown 문법을 사용할 수 있습니다.
```

GitHub 웹 화면에서 파일을 추가·편집·삭제해도 됩니다. 변경 사항을 기본 브랜치에 저장하면 GitHub Pages가 다시 빌드합니다.

## 섹션

- `about.md`: 소개 페이지
- `_salesforce/`: Salesforce 업무 기록 (목록 화면은 `salesforce/index.md`)
- `_retrospectives/`: 회고 (목록 화면은 `retrospective/index.md`)
- `_poems/`: 시 (목록 화면은 `poem/index.md`)
- `_writings/`: 글 (목록 화면은 `writing/index.md`)
- `_layouts/`, `assets/css/`: 공통 화면과 디자인

현재는 글을 쓰기 시작할 수 있도록 빈 아카이브 상태로 구성했습니다. 광고 코드는 넣지 않았습니다.

## 공개 배포

이 폴더를 GitHub 저장소 `<GitHub 사용자명>.github.io`의 루트로 두고 GitHub Pages에서 기본 브랜치의 루트를 배포 원본으로 선택하면 `https://<GitHub 사용자명>.github.io` 주소로 공개할 수 있습니다. 사용자 도메인이나 광고를 연결할 때는 `_config.yml`의 `url`과 배포 설정을 함께 확인합니다.
