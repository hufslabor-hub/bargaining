# bargaining — 2026 임단협 의견 교류

한국외대 노동조합 2026년 단체협약 집중 논의 대상 15대 안건에 대한 조합원 의견 교류 게시판입니다.

## 기능

- 조합원 로그인 (이름 + 휴대폰 뒤 4자리, condo 앱과 동일 명부·SALT 공유 가능)
- 15대 안건 선택 후 의견 작성
- 답글·수정·삭제
- **게시글 클릭 없이** 의견·답글이 한 화면에 모두 펼쳐짐
- 카테고리/안건 필터

## 안건 (11/27 기준)

| 구분 | 안건 |
|------|------|
| 근로/휴가 | 1. 시간단위 휴가(반반차) 도입 · 13. 통계 집중휴무제 시행 · 14. 병가 제도 개선(의원급 확대) |
| 인사/평가 | 2. 징계 처분 기록 말소 규정 신설 · 8. 무기계약직 취업규칙 제정 |
| 수당/보상 | 4. 송도캠퍼스 근무자 보상안 · 5. 2010년 이후 임사자 차별 해소 · 6. 업무나눔수당 신설 · 7. 직무수당 추가 |
| 복지/제도 | 10. 건강검진 혜택 배우자 확대 · 11. 해외교육연수 기회 확대 · 12. 대학원 수학 시 장학금 선감면 · 15. 휴직 중 근속경력 인정 확대 · 16. 배우자 동반휴직 신설 · 17. 육아휴직 기간 확대 |

## 배포

1. GitHub 저장소 `bargaining` 생성 후 이 파일들을 올립니다. (`serviceAccount.json` 제외)
2. GitHub Pages: Settings → Pages → Branch `main` / root
3. Firebase
   - condo와 **같은 프로젝트**를 쓰면 `members`/`sessions`를 공유할 수 있습니다.
   - Firestore 규칙은 **기존 condo 규칙에 `bargaining_opinions` 부분만 추가**하거나, 이 저장소의 `firestore.rules`를 프로젝트 규칙에 병합하세요.
   - Console → Firestore → 규칙 → 게시
4. 명부가 아직 없으면: `node admin.js import members.csv` (serviceAccount.json 필요)

## 로컬 파일

- `index.html` — 웹앱
- `firestore.rules` — Firestore 규칙 (병합 권장)
- `admin.js` — 조합원 명부 import
- `members.csv` — 이름,휴대폰뒤4자리

`serviceAccount.json`과 `node_modules/`는 Git에 넣지 마세요.
