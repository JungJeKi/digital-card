# 정제기 온라인 명함

## 배포 (GitHub 웹에서)
1. GitHub에서 `digital-card` 공개(Public) 저장소를 만듭니다.
2. **Add file → Upload files**에서 압축을 푼 폴더 *안의* 파일과 `assets` 폴더를 끌어 놓고 Commit합니다. `index.html`이 저장소 최상위에 있어야 합니다.
3. **Settings → Pages → Build and deployment**에서 Source를 *Deploy from a branch*, Branch를 `main` / `/ (root)`로 저장합니다.
4. 몇 분 뒤 `https://계정명.github.io/digital-card/` 로 접속합니다.
5. `index.html`의 `YOUR-ACCOUNT` 두 곳을 계정명으로 바꿉니다. 그래야 카카오톡·문자 미리보기가 나타납니다.

기존 명함 저장소를 수정할 때는 저장소 이름을 바꾸지 말고 파일만 교체하면 URL이 유지됩니다.

## 정보 수정
| 바꿀 것 | 파일 |
|---|---|
| 화면의 이름·직위·연락처 | `index.html` (전화번호는 `tel:`, `sms:` 링크도 함께) |
| 저장되는 연락처 | `contact.vcf` (UTF-8로 저장) |
| 사진 | `assets/profile.jpg`, 아이콘 PNG, `assets/og-image.jpg`, `contact.vcf`의 PHOTO |
| 색상 | `style.css` 맨 위의 변수 |

`og-image.jpg`에는 이름과 직위가 그림으로 들어 있어 직위가 바뀌면 이미지도 새로 만들어야 합니다.

## 참고
- QR코드는 접속한 주소로 브라우저에서 생성합니다. 배포된 페이지에서 ‘QR코드 → 이미지 저장’을 쓰세요.
- 검색 노출을 줄이는 `noindex`가 설정되어 있습니다. 비공개 기능은 아닙니다.
- 공개 저장소의 정보는 삭제해도 변경 이력에 남습니다.
- QR 생성 코드: Kazuhiko Arase, MIT License (`assets/qrcode.js`).

## 배포 후 확인
- [ ] 아이폰·안드로이드에서 연락처 저장, 한글 확인
- [ ] 전화·문자·이메일 연결
- [ ] 홈페이지·지도 연결
- [ ] 공유·URL 복사
- [ ] 다른 휴대전화로 QR 인식
- [ ] 카카오톡 미리보기
