# 미국 자본시장 구조 아틀라스 (USCapital_YKT)

『미국 자본시장 구조_20261221_Final.pdf』(전 107쪽)의 전체 내용을 구조화하고, 한국 제도 비교·매칭/라우팅 인터랙티브 시각화 랩·반응형 UI·한/영 용어집을 통합한 정적 웹 포털입니다.

- **GitHub 저장소**: https://github.com/keimania/USCapital_YKT
- **GitHub Pages 주소**: https://keimania.github.io/USCapital_YKT/

## 주요 구성

1. **전체 가이드 (`PART I ~ IV`, PDF p.1~101 전권 반영)**
   - **Part I. 자본시장 관련 법규**: U.S.C./C.F.R. 표기법, 1933/1934년 법, Regulation NMS(Rule 602~613), Regulation ATS(Rule 301~304, Form ATS-N), 최선집행의무(FINRA Rule 5310), 2024~2026년 SEC 개정·철회·연장 동향
   - **Part II. 시장참여자**: SEC/CFTC, FINRA/SRO, 정규거래소(표 2-1~2-4, 2024 수익구조 차트), ATS·다크풀·야간장(표 2-5~2-8, 점유율 차트), DTCC(NSCC·FICC·DTC, T+1), 청산회원(GCM·DCM·NCM)
   - **Part III. Order Flow**: Retail Flow(Wholesaler·PFOF·독성 평가), Institutional Flow(VWAP/TWAP/POV/IS·Dark-First Waterfall·ISO), Proprietary & HFT(Market Making·Speed Bump·Latency Arbitrage·베이시스 차익거래), SIP·NBBO·SOR
   - **Part IV. 주요 Trading Rule**: 가격안정화(MWCB·LULD·거래소별 장치), Opening/Closing Auction(접속체결 병행, 2026.12 23시간 거래), Nasdaq Cross(EP 4단계·Late LOO/LOC Sliding·IO·NOII), NYSE Hybrid Auction(DMM·D-Order·CO·Parity 1/N 배분)
2. **한·미 제도 비교 매트릭스 (12개 차원)**
   - 각 본문 내 `US vs KR` 비교 카드 + 전용 비교 탭(법규·감독기구·ATS/NXT·SIP·최선집행·호가단위·PFOF·수수료·T+1 vs T+2·LULD vs VI/±30%·야간장·경매 동시성)
3. **매칭·라우팅 시각화 랩 (7종)**
   - LAB 1: Price Display Sliding (Nasdaq Price to Comply)
   - LAB 2: Retail Flow 독성 평가 & Spread Sharing ($50.025 예시)
   - LAB 3: SOR Waterfall · ISO 3,000주 동시 격파 · Maker Routing Score
   - LAB 4: SIP vs. Direct Feed 지연시간 차익거래 & IEX/IntelligentCross 방어
   - LAB 5: LULD 동적 가격밴드 · 15초 Limit State · 5분 Pause
   - LAB 6: Nasdaq Cross EP 4단계 · Late LOO/LOC Sliding · 컷오프 매트릭스
   - LAB 7: NYSE D-Order 3구간 스텔스 · Parity(1/N) 배분 · 한·미 경매 동시성
4. **반응형 디자인 (Desktop / Tablet / Mobile)**
   - 3단 레이아웃(데스크톱) / 슬라이드 드로어(태블릿·모바일) / 다크·라이트 테마 / `⌘K` 통합 검색 / 학습 진도 저장
5. **한/영 용어집 (116개 핵심 용어)**
   - 한글·영문 통합 검색, 카테고리·알파벳 필터, 본문 용어 클릭 시 팝오버 자동 연동

## 파일 구조

```text
.
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/
│       ├── data/
│       │   ├── part1.js ~ part4.js   # PDF 전권 선언형 데이터
│       │   ├── comparison.js         # 한·미 12차원 비교 매트릭스
│       │   └── glossary.js           # 한/영 용어집
│       ├── charts.js                 # 순수 인라인 SVG 차트 4종
│       ├── labs.js                   # 인터랙티브 매칭 시각화 랩 7종
│       └── app.js                    # 라우터·렌더러·검색·팝오버
└── .github/workflows/deploy-pages.yml
```

## GitHub 배포 방법

빌드 도구(npm/bundler)가 전혀 필요 없는 순수 정적 웹페이지입니다. 터미널에서 아래 명령으로 배포하세요:

```bash
cd "/Users/jamin/Library/CloudStorage/GoogleDrive-jamingoo83@gmail.com/내 드라이브/Code/Antigravity/USCapital_YKT"
git add index.html assets .github/workflows/deploy-pages.yml README.md
git commit -m "feat: rebuild USCapital_YKT portal from 20261221 Final PDF with KR comparison, 7 matching labs, and glossary"
git push origin main
git push origin main:gh-pages --force
```

> 참고: GitHub 저장소 **Settings → Pages**에서 Source가 `gh-pages` 브랜치 또는 `GitHub Actions`로 설정되어 있으면 자동으로 https://keimania.github.io/USCapital_YKT/ 에 반영됩니다.
