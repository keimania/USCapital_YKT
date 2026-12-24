# 미국 자본시장 구조 · Market Atlas (USCapital_YKT)

『미국 자본시장 구조_20261223_3.pdf』(전 108쪽, 본문 102쪽)의 전체 내용을 누락 없이 구조화하고, **2026.12.23 개정판의 LULD·MWCB × Closing Auction 중복 처리 오류 교정 시각화**, 한·미 제도 12개 축 비교, 8종 매칭 시각화 랩, 120개 한/영 용어집을 담은 **온라인·폐쇄망 겸용 정적 웹 아틀라스**입니다.

- **GitHub 저장소**: https://github.com/keimania/USCapital_YKT
- **GitHub Pages (온라인)**: https://keimania.github.io/USCapital_YKT/
- **폐쇄망 단일 오프라인 HTML**: [`USCapital_YKT_Offline.html`](USCapital_YKT_Offline.html) (~402 KB, 외부 네트워크 요청 0건)

## 주요 구성 및 2026.12.23 개정 반영 사항

1. **전권 구조화 본문 해설 (`PART I ~ IV`, 19개 장 · 전 108쪽 반영)**
   - **Part I. 자본시장 관련 법규**: U.S.C./C.F.R. 표기법, 1933/1934년 법, Regulation NMS(Rule 602~613), Regulation ATS(Rule 301~304, Form ATS-N), 최선집행의무(FINRA Rule 5310), 2024~2026년 SEC 개정·철회·연장 동향
   - **Part II. 시장참여자**: SEC/CFTC, FINRA/SRO, 정규거래소(표 2-1~2-4, 2024 수익구조 SVG 차트), ATS·다크풀·야간장(표 2-5~2-8, 점유율 SVG 차트), DTCC(NSCC·FICC·DTC, T+1), 청산회원(GCM·DCM·NCM)
   - **Part III. Order Flow**: Retail Flow(Wholesaler·PFOF·독성 평가), Institutional Flow(VWAP/TWAP/POV/IS·Dark-First Waterfall·ISO), Proprietary & HFT(Market Making·Speed Bump·Latency Arbitrage·베이시스 차익거래), SIP·NBBO·SOR
   - **Part IV. 주요 Trading Rule (2026.12.23 핵심 개정)**:
     - **LULD·MWCB × Closing Auction 오류 교정**: `15:50~16:00` 정지 종목은 장중 Reopening Auction 없이 주상장거래소의 `16:00` 종가 경매로 종가를 확정하며, **`15:57` 발동 시에도 만료 시각(`16:02`)까지 종가 경매를 연장하지 않음**을 반영
     - **Nasdaq (XNAS)**: `LULD Closing Cross (Rule 4754(b)(6))`, `Hybrid Closing Cross (Rule 4754(b)(7))`, `MWCB Halt Cross (Rule 4121)` (Hybrid 대상 제외), Late LOC 시간대별 접수 조건(`15:50` / `15:55`, Nasdaq BBO 미참조) 및 우선순위(`가격→표시→시간`)
     - **NYSE (XNYS)**: `15:50` 이후 Reopening 중단, Reopening 호가 취소, 평소 MOC/LOC/Closing D-Order 규칙 유지, 최근 넓혀진 Reopening Collar 적용, DMM Manual Close 지연 가능성
     - 거래소별 가격안정화 장치(Nasdaq Opening/Closing 자동연장 미적용 vs LULD/MWCB Halt Cross 5분 연장), NYSE 상장종목의 타 거래소/ATS 프리마켓 거래 보완, NYSE American(XASE) 범위 명시

2. **매칭·경매 시각화 랩 (8종 — 2단 `.labbox` UI)**
   - **LAB 8 (NEW · 2026.12.23 개정)**: **LULD·MWCB × Closing Auction 충돌·특수 트랙 시뮬레이터** (Nasdaq vs NYSE, LULD/규제 Halt/MWCB 1·2/MWCB 3, `15:24~15:57` 타임라인 SVG, `✗ 16:02 연장 안 함` 비교 시각화)
   - **LAB 1**: Price Display Sliding (Nasdaq Price to Comply)
   - **LAB 2**: Retail Flow 독성 평가 & Spread Sharing (`$50.025` 예시)
   - **LAB 3**: SOR Waterfall · ISO 3,000주 동시 격파 · Maker Routing Score
   - **LAB 4**: SIP vs. Direct Feed 지연시간 차익거래 & IEX/IntelligentCross 방어
   - **LAB 5**: LULD 동적 가격밴드 · 15초 Limit State · 5분 Pause (`15:57 → 16:00` 정정 반영)
   - **LAB 6**: Nasdaq Cross EP 4단계 · Late LOO/LOC Sliding · 컷오프 매트릭스
   - **LAB 7**: NYSE D-Order 3구간 스텔스 · Parity(1/N) 배분 · 한·미 경매 동시성

3. **한·미 제도 비교 매트릭스 (12개 축 — 2026.12 한국 제도 현행화)**
   - 본문 내 US(블루) vs KR(에메랄드) 대조 카드 + 전용 비교 뷰: KRX 2025.12~2026.2 한시 Maker-Taker 차등 수수료, KRX 2026.9.14 애프터마켓(`16:00~20:00`) 신설·시간외단일가 폐지, KRX·NXT 중간가 호가 동시 도입, NXT 30%룰 비조치의견서 유예, 2028년 T+1 전환 로드맵, 2025.3.31 공매도 재개·NSDS, 코스콤 통합시세·K-SOR, CB 14:50 제한 및 애프터마켓 VI까지 반영

4. **한/영 용어집 (120개 핵심 용어)**
   - `LULD Closing Cross`, `Hybrid Closing Cross`, `Display Only Period`, `Rule 4121 (MWCB 연장)` 신규 등재
   - 한·영 검색, 가나다/영문/본문순 정렬, 카테고리·알파벳 필터, 모달 상세 및 본문 내 점선 밑줄 팝오버 연동

5. **온라인 · 폐쇄망(오프라인) 이중 지원 & 반응형 디자인**
   - 외부 CDN·웹폰트·외부 스크립트 호출 **0건** (시스템 폰트 스택 및 순수 인라인 SVG 차트·아이콘 사용)
   - 온라인 GitHub Pages 모듈 버전(`index.html` + `assets/`)과 사내 폐쇄망용 단일 HTML 번들(`USCapital_YKT_Offline.html`)을 `scripts/build_offline.py`로 자동 동기화
   - Desktop / Tablet / Mobile 완벽 대응, 라이트/다크 테마, `/`·`⌘K` 통합 검색, 북마크·학습 진도 로컬 저장

## 파일 구조

```text
.
├── index.html                      # 온라인(GitHub Pages) 모듈형 진입점
├── USCapital_YKT_Offline.html      # 폐쇄망/오프라인 단일 HTML 번들 (외부 요청 0건)
├── scripts/
│   └── build_offline.py            # 단일 오프라인 HTML 자동 생성 및 무외부URL 검증 스크립트
└── assets/
    ├── css/styles.css              # MarketAtlas 스타일 경량 반응형 스타일시트
    └── js/
        ├── data/
        │   ├── part1.js ~ part4.js # 2026.12.23 PDF 전권(108쪽) 선언형 데이터
        │   ├── comparison.js       # 한·미 12개 축 비교 매트릭스
        │   └── glossary.js         # 한/영 용어집 (120개)
        ├── charts.js               # 순수 인라인 SVG 차트 4종
        ├── labs.js                 # 인터랙티브 매칭·경매 시각화 랩 8종
        └── app.js                  # 라우터·렌더러·검색·북마크·팝오버·홈 미니데모
```

## 폐쇄망 번들 재빌드 및 배포

```bash
# 1) 폐쇄망 단일 HTML 파일 재생성 및 외부 URL 0건 자동 검증
python3 scripts/build_offline.py

# 2) GitHub 동기화 (main + GitHub Pages gh-pages)
git add index.html USCapital_YKT_Offline.html assets scripts/build_offline.py README.md
git commit -m "feat: update to 20261223_3 PDF, add LULD/CB x Closing lab, MarketAtlas redesign, and offline bundle"
git push origin main
git push origin main:gh-pages --force
```
