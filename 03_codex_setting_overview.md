# Codex Setting 총괄 설명

기준일: 2026-02-19

이 문서는 Codex를 "설치만 된 상태"에서 "실무에 바로 쓰는 상태"로 올리기 위한 핵심만 묶은 안내서다.

## 전체 구조
1. 도구 준비
   - CLI 설치, 로그인, 저장소 루트 실행 확인
2. 규칙 고정
   - AGENTS.md에 빌드/테스트/리뷰 규칙 정의
3. 작업 방식 고정
   - Ask(설계) -> Code(구현) 순서로 반복
4. 운영 최적화
   - 작은 태스크 분해, 태스크 큐 관리, Best-of-N 비교
5. 지속 개선
   - 최신 모델/CLI 업데이트 확인 및 프롬프트 개선

## 왜 이렇게 해야 하나
- 공식 문서와 OpenAI 실사용 사례 모두 "도구+루프+규칙" 조합을 강조한다.
- 모델 자체 성능보다, 어떤 컨텍스트와 실행 규칙을 주느냐가 결과 품질을 크게 좌우한다.
- 따라서 세팅의 핵심은 설치가 아니라 반복 가능한 운영 체계를 만드는 것이다.

## 처음 1주 권장 실행안
1. Day 1
   - 설치/로그인/기본 명령 점검
   - AGENTS.md 초안 작성
2. Day 2-3
   - 작은 태스크 2~3개를 Ask->Code로 실행
   - 실패 프롬프트/성공 프롬프트 차이 기록
3. Day 4-5
   - 태스크 큐 운영 시작
   - 난이도 높은 작업은 Best-of-N 적용
4. Day 6-7
   - 규칙/프롬프트 템플릿 보정
   - 버전 및 기능 업데이트 점검

## 문서 읽는 순서
1. `01_codex_setting_step_by_step.md` 먼저 읽고 전체 체크리스트 수행
2. `02_codex_setting_sample_topic.md`를 본인 프로젝트 주제로 바꿔 적용
3. 이 문서로 운영 원칙을 다시 점검

## 참고 링크
- 공식 CLI 문서: <https://developers.openai.com/codex/cli>
- 공식 사용 가이드: <https://help.openai.com/en/articles/11369540/>
- 실사용 사례(블로그): <https://openai.com/business/guides-and-resources/how-openai-uses-codex/>
