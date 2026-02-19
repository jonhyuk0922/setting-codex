# Codex Setting Step-by-Step (공식문서 + 커뮤니티 팁)

기준일: 2026-02-19

## 0) 무엇을 기준으로 정리했는가
- 공식문서 우선: OpenAI 공식 사이트(`openai.com`, `developers.openai.com`, `help.openai.com`)와 `openai/codex` GitHub
- 커뮤니티 팁: 블로그(OpenAI 비즈니스 가이드), LinkedIn(OpenAI/관계자 게시물), X(OpenAIDevs 게시물 아카이브)

## 1) 설치/접속 최소 세팅
1. Codex CLI 설치
   - `npm i -g @openai/codex` 또는 `brew install --cask codex`
2. 프로젝트 루트에서 실행
   - `codex`
3. 첫 실행 로그인
   - ChatGPT 로그인(권장) 또는 API Key
4. 최신 버전 유지
   - `npm i -g @openai/codex@latest`

## 2) 작업 안전장치 세팅
1. Git 저장소에서 시작
   - 변경 추적/복구가 쉬움
2. 승인 모드(Approval) 습관화
   - 처음에는 보수적으로 시작해 명령/수정 승인 흐름을 익힘
3. AGENTS.md 작성
   - 코딩 규칙, 금지사항, 테스트/빌드 명령, 리뷰 기준을 고정 컨텍스트로 제공

## 3) 공식 권장 워크플로우(실무형)
1. Ask 모드로 먼저 설계/계획
2. Code 모드로 구현
3. 작은 단위(약 1시간 내 작업, 수백 LOC 수준)로 쪼개 실행
4. 프롬프트는 GitHub Issue처럼 작성
   - 파일 경로, 기대 동작, 예외 케이스, 참고 구현 위치 포함
5. 환경 반복 보정
   - startup script, env vars, 필요 시 인터넷 접근 정책 보정
6. 태스크 큐를 백로그처럼 운영
   - 생각난 자잘한 개선을 태스크로 쌓고 나중에 리뷰

## 4) 블로그/LinkedIn/X에서 모은 꿀팁(요약)
1. 블로그(OpenAI “How OpenAI uses Codex”)
   - 대규모 변경은 Ask→Code 2단계가 오류를 줄임
   - AGENTS.md 유지가 반복 작업 품질을 높임
   - Best-of-N으로 복수 해법 비교 후 조합
2. LinkedIn(OpenAI “agent loop” 게시물)
   - 핵심은 모델 성능만이 아니라, 사용자-모델-툴을 묶는 orchestration loop
   - 안전한 고품질 변경을 위해 컨텍스트 관리/툴 실행 흐름 설계가 중요
3. X(OpenAIDevs 게시물/아카이브)
   - 최신 Codex 모델/기능 업데이트 속도가 빠르므로 버전·모델 가정을 고정하지 말고 수시 확인
   - 실전 팁: 기능 소개만 보지 말고 “현재 내 플랜에서 실제 사용 가능한지”를 먼저 확인

## 5) 바로 쓰는 체크리스트
- [ ] CLI 설치 및 실행 확인
- [ ] ChatGPT 로그인 확인
- [ ] 저장소 루트에서 동작 확인
- [ ] AGENTS.md 초안 작성
- [ ] Ask→Code 2단계로 첫 태스크 실행
- [ ] 테스트/린트 명령을 AGENTS.md에 명시
- [ ] 업그레이드 명령과 changelog 확인 루틴 설정

## 출처
- OpenAI Codex CLI docs: <https://developers.openai.com/codex/cli>
- OpenAI Codex app 소개(2026-02-02): <https://openai.com/index/introducing-the-codex-app/>
- Using Codex with your ChatGPT plan (업데이트 8일 전 기준): <https://help.openai.com/en/articles/11369540/>
- openai/codex GitHub README: <https://github.com/openai/codex>
- OpenAI 블로그(How OpenAI uses Codex): <https://openai.com/business/guides-and-resources/how-openai-uses-codex/>
- OpenAI LinkedIn post(Agent loop): <https://www.linkedin.com/posts/openai_unrolling-the-codex-agent-loop-activity-7420556370015371264-n4dX>
- Romain Huet LinkedIn post(CLI 튜토리얼): <https://www.linkedin.com/posts/romainhuet_using-openai-codex-cli-with-gpt-5-codex-activity-7384047149803765760-toxv>
- OpenAIDevs on X (아카이브 캡처): <https://archive.ph/2025.12.18-195303/https%3A/x.com/OpenAIDevs/status/2001723687373017313>
