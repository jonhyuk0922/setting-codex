# Codex Workshop Docs App

Markdown 문서(강의 자료)를 탐색하고 읽을 수 있는 정적 웹앱입니다.

## 포함 문서
- `01_codex_setting_step_by_step.md`
- `02_codex_setting_sample_topic.md`
- `03_codex_setting_overview.md`
- `04_codex_workshop_final_deliverable.md`

## 로컬 실행
브라우저 보안 정책 때문에 `file://` 직접 열기 대신 간단한 HTTP 서버로 실행하세요.

```bash
python3 -m http.server 4173
# 또는
npx serve .
```

그 다음 `http://localhost:4173` 접속.

## GitHub Pages 배포
`main` 브랜치에 푸시하면 `.github/workflows/deploy-pages.yml`가 자동으로 실행됩니다.

1. GitHub 저장소의 `Settings > Pages`에서 Build and deployment Source를 `GitHub Actions`로 설정
2. `main` 브랜치에 푸시
3. Actions 성공 후 배포 URL 확인

## 앱 구성
- `index.html`: 앱 레이아웃
- `styles.css`: UI 스타일
- `app.js`: 문서 목록/검색/마크다운 렌더링
- `docs.json`: 문서 메타 정보
