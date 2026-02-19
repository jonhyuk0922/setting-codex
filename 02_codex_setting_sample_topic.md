# 샘플 주제 적용 예시: "테스트 커버리지 55% -> 75% 올리기"

기준일: 2026-02-19

## 1) 목표 정의
- 대상: 백엔드 API 서비스 저장소
- 목표: 2주 내 라인 커버리지 75% 달성
- 제약: 기능 변경 없이 테스트와 리팩터링 중심

## 2) Codex에 줄 초기 컨텍스트(AGENTS.md/프롬프트)
1. 필수 명령
   - `npm test`
   - `npm run lint`
2. 금지/주의
   - 프로덕션 동작 변경 금지
   - 외부 API 호출 테스트는 mock 필수
3. 완료 조건
   - 신규 테스트 통과
   - 기존 테스트 회귀 없음
   - 커버리지 리포트 기준 75% 이상

## 3) Ask 모드 프롬프트 예시
```text
현재 저장소에서 테스트 커버리지가 낮은 핵심 모듈 상위 5개를 찾아줘.
각 모듈마다:
1) 리스크 높은 경로(에러 처리, 경계값)
2) 테스트 케이스 목록
3) 예상 난이도/소요 시간
를 제시하고, 1주 실행 계획으로 정리해줘.
```

## 4) Code 모드 프롬프트 예시
```text
users service의 validation 분기를 우선 강화해줘.
요구사항:
- 정상/경계/오류 케이스 테스트 추가
- 기존 public API 시그니처 변경 금지
- 테스트 네이밍은 should_* 형식
- 완료 후 변경 파일 목록과 테스트 결과 요약 제공
```

## 5) 운영 방식(커뮤니티 팁 반영)
1. 작은 태스크 단위로 분할
   - 모듈별 1시간 내 완료 가능한 덩어리로 분리
2. Best-of-N 적용
   - 어려운 테스트 설계는 2~3개 접근을 받아 비교
3. 태스크 큐 운영
   - 발견 즉시 backlog에 적재하고 우선순위 순서로 처리
4. 주기적 업그레이드 확인
   - 모델/CLI 변경 시 생산성 차이 검증

## 6) 결과 보고 템플릿
```text
[Task] users validation tests
- Files changed:
- Added test cases:
- Coverage before/after:
- Commands run:
- Risk or follow-up:
```

## 출처
- <https://developers.openai.com/codex/cli>
- <https://openai.com/business/guides-and-resources/how-openai-uses-codex/>
- <https://www.linkedin.com/posts/openai_unrolling-the-codex-agent-loop-activity-7420556370015371264-n4dX>
