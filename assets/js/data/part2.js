window.USCM = window.USCM || {};
window.USCM.PARTS = window.USCM.PARTS || [];

window.USCM.PARTS.push({
  id: 'part2',
  number: 'PART II',
  title: '시장참여자',
  subtitle: '연방 규제기관(SEC·CFTC)·SRO, 정규거래소 vs. ATS 현황·수익모델·점유율, 청산결제(DTCC) 및 회원 구조',
  pdfPages: 'p.19 ~ p.43',
  sections: [
    {
      id: 'p2-regulators',
      number: '1',
      title: '규제기관 (연방기구 & 자율규제기구)',
      pdfPage: 'p.20 ~ p.21',
      summary: '증권(SEC)과 파생(CFTC)이 분리된 연방 규제와, 비거래소(FINRA)와 정규거래소(SRO)로 이원화된 자율규제 체계로 작동합니다.',
      blocks: [
        { type: 'h3', text: '1.1 연방정부 내 공공 행정 기구 (Federal Agency)' },
        { type: 'p', text: '미국 자본시장은 연방정부 내 독립 규제기관으로서 증권시장을 총괄하는 **SEC(U.S. Securities and Exchange Commission)**와 선물·옵션 등 파생상품시장을 별도 관할하는 **CFTC(U.S. Commodity Futures Trading Commission)**가 이원적으로 감독합니다.' },
        {
          type: 'table',
          caption: 'SEC vs. CFTC 비교',
          headers: ['구분', 'SEC (U.S. Securities and Exchange Commission)', 'CFTC (U.S. Commodity Futures Trading Commission)'],
          rows: [
            ['법적 성격', 'Independent Federal Agency (독립 규제기관)', 'Independent Federal Agency (독립 규제기관)'],
            ['법적 근거', 'Securities Exchange Act of 1934', 'Commodity Exchange Act'],
            ['주요 역할', '• 전미 증권 규정 제·개정 (Rulemaking)\n• SRO 규정 변경 최종 승인권\n• 사법 집행 (Civil Enforcement)', '• CME 등 선물거래소 및 DCO(청산소)\n• E-mini S&P500 등 지수/원자재 선물·스왑\n• 파생-현물 크로스 시세조종 단속'],
            ['징계/집행 권한', '민사소송, 과징금, 등록취소, 형사고발 연계', '민사소송, 포지션 한도 위반 제재, 형사고발 연계']
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: 미국의 Federal Agency 3가지 유형',
          list: [
            '1. 내각 부처 (Cabinet Department)',
            '2. 독립 규제 기관 (Independent Regulatory Commissions / Agencies) — 예: FTC, Fed(Federal Reserve Board), SEC, CFTC 등',
            '3. 정부 기업 (Government Corporations)'
          ]
        },

        { type: 'h3', text: '1.2 자율규제 기구 (Self Regulatory)' },
        { type: 'p', text: '자율규제 체계는 비거래소 중개업계를 감독하는 **FINRA**와 개별 시장을 운영하는 **정규거래소(SROs)**의 이원 구조입니다.' },
        {
          type: 'table',
          caption: 'FINRA vs. 정규거래소(SROs) 비교',
          headers: ['구분', 'FINRA (Financial Industry Regulatory Authority)', 'SROs (Self-Regulatory Organizations)'],
          rows: [
            ['법적 성격', '민간 비영리 자율규제기구', '영리 상장법인 겸 자율규제기관'],
            ['법적 근거', 'Exchange Act Section 15A', 'Exchange Act Section 6'],
            ['주요 관할', '• 3,400+ 전 브로커-딜러 및 60만 영업인력\n• 장외(OTC, ATS, Wholesaler) 시장 감시\n• Rule 605/606/5310(Best Execution) 집행', '• 자사 오더북(Order Book) 실시간 감시\n• 상장 심사 및 공시 감독(상장거래소)\n• 회원사 거래소 접속/회선 통제'],
            ['징계/집행 권한', '회원사 제명, 영업정지, 벌금 부과 (민간 기구이므로 형사권 없음)', '자사 시장 거래정지, 벌금, 회원 자격 박탈']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 통합 감독(FSC·FSS) vs. 분절 감독(SEC·CFTC)',
          us: [
            '증권(주식·채권·개별주식옵션)은 **SEC**, 지수·원자재 선물·스왑은 **CFTC**가 분리 관할',
            'FINRA가 장외·브로커 전체를 감독하는 강력한 민간 비영리 자율규제기구 역할 수행'
          ],
          kr: [
            '**금융위원회(FSC)**가 정책·규정 제정, **금융감독원(FSS)**이 검사·감독·집행을 맡아 증권과 파생상품을 통합 관할',
            '한국거래소(KRX)가 주식·파생 시장을 통합 운영·감시하며, 금융투자협회(KOFIA)가 금융투자회사 자율규제 및 K-OTC 등 운영'
          ],
          takeaway: '미국은 현물과 선물의 관할 기관 자체가 달라 단일 종목·지수 크로스 규제 시 양 기관 공조가 필수적입니다.'
        }
      ]
    },
    {
      id: 'p2-exchanges',
      number: '2.1',
      title: '정규 거래소 (National Securities Exchange)',
      pdfPage: 'p.22 ~ p.31',
      summary: 'Exchange Act Section 6 등록 공식 Lit 거래소들의 현황, 상장/거래/비거래 수익모델(Maker-Taker·Inverted·Flat-Fee) 및 2024년 4사 실적을 분석합니다.',
      blocks: [
        { type: 'p', text: '미국 자본시장에서 거래 플랫폼은 규제 지위(Regulatory Status), 호가 공개 여부(**Lit vs. Dark**), 매칭 구조에 따라 다양하게 구분됩니다.' },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: Lit vs. Dark',
          body: [
            '\'Lit\'은 불이 켜져 환하게 밝혀진(Lighted / Illuminated)이라는 은유적 표현입니다. 호가창 내부가 어두워 들여다볼 수 없는 **Dark Pool**에 대비되는 개념으로, 주문정보와 가격이 시장 전체에 투명하게 공개(**Pre-trade transparency**)되어 있다는 의미입니다.'
          ]
        },
        { type: 'h3', text: '정의 및 특징' },
        {
          type: 'list',
          ordered: true,
          items: [
            { title: 'NBBO 산출 참여 (Lit Market)', desc: '최우선 매수/매도 호가를 SIP에 의무적으로 실시간 전송' },
            { title: 'Reg NMS Rule 611 적용', desc: 'SIP에 공시된 자동화 BBO는 타 시장에서 Trade-through가 제한되어 보호호가(Protected Quotation)로 보호받음' },
            { title: '자율규제 권한', desc: '자체 시장감시, 상장기준 제정, 회원사 징계권한 등 보유' }
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: SIP (Securities Information Processor) 운영 체계 및 MDI Rule 개혁',
          body: [
            '정규 거래소(Rule 602) 및 5% 초과 보고 대상 ATS(Reg ATS Rule 301)의 BBO를 취합해 단일 **NBBO**를 공표합니다(현재 1단계 Top-of-Book 집계, 거래소별 BBO 변경 정보는 별도 제공).',
            '• **Tape A** (NYSE 상장종목): **SIAC** (NYSE 자회사) 운영',
            '• **Tape B** (NYSE Arca, Cboe, Amex 등 상장종목): **SIAC** (NYSE 자회사) 운영',
            '• **Tape C** (Nasdaq 상장종목): **Nasdaq** 운영',
            '**최근 규제 개혁 흐름 (MDI Rule: Market Data Infrastructure Rule)**',
            '1) **Competing Consolidator Model**: 자격 갖춘 민간 사업자가 복수 거래소 데이터를 취합·분배하는 경쟁 체제 도입',
            '2) **Round Lot 정의 세분화**: 고가 주식의 기존 일괄 100주 기준을 주가 수준에 따라 **40주, 10주, 1주** 단위로 축소해 NBBO 정밀도 향상',
            '3) **Depth-of-Book 확대**: 기존 Top-of-Book에서 **5단계**까지 공개 범위 확대'
          ]
        },
        {
          type: 'callout',
          variant: 'reform',
          title: '노트: Rule 611 및 Rule 610(e) 전면 폐지 제안 (2026.6.11)',
          body: [
            'SEC는 2026년 6월 11일, 현대 초고속 전자 라우팅 환경에서 강제적 Trade-through 금지가 오히려 시장 파편화와 복잡성을 키운다며 Rule 611 및 Rule 610(e)(Locked/Crossed 방지) 전면 폐지 개정안을 제안했습니다(의견 제출 2026.8.17 마감, 최종 결정 시점 미정).',
            '기계적 가격보호 대신 **FINRA Rule 5310(최선집행의무)**으로 라우팅 품질을 통제하는 방향이며, 각 Trading Center는 자율적으로 내부 Locked/Crossed 방지 규정을 두도록 유도합니다. 시행 시 ISO, Price Display Sliding 등 특수 호가 필요성이 크게 줄어들 전망입니다.'
          ]
        },
        {
          type: 'table',
          caption: '표 2-1 미국 주요 정규거래소 현황',
          headers: ['거래소 그룹', '보유 거래소 라이선스 (MIC)', '주력 포지셔닝 및 비즈니스 모델'],
          rows: [
            ['ICE / NYSE Group', '• NYSE (`XNYS`)\n• NYSE Arca (`ARCX`)\n• NYSE American (`XASE`)\n• NYSE National (`XCIS`)\n• NYSE Texas (`XCHI`, 구 NYSE Chicago)', '• XNYS: 전통 블루칩·SPAC 상장, DMM 기반 Floor/전자 결합 시장\n• ARCX: 미국 최대 ETP(ETF) 상장·거래 중심 엔진\n• XASE: 중소형 성장 기업(과거 AMEX) 및 소형 SPAC 상장\n• National/Texas: 저수수료/특화 요율 서브 엔진'],
            ['Nasdaq Group', '• Nasdaq (`XNAS`)\n• Nasdaq BX (`XBOS`)\n• Nasdaq PSX (`XPHL`)', '• XNAS: 테크/혁신/바이오/글로벌 IT 및 ETF 상장, 대표 Maker-Taker 마켓\n• BX: 인버티드(Taker-Maker, 테이커에게 리베이트 지급) 모델\n• PSX: 가격-수량 우선 배분(Price-Size Priority) 실험 마켓'],
            ['Cboe Global Markets', '• Cboe BZX (`BATS`)\n• Cboe BYX (`BATY`)\n• Cboe EDGA (`EDGA`)\n• Cboe EDGX (`EDGX`)', '• BATS 및 Direct Edge 인수로 구축된 멀티 북 라인업\n• BATS: ETP/ETF 전문 상장\n• BZX/EDGX: 표준 Maker-Taker 및 ETP 거래\n• BYX/EDGA: 인버티드 및 쿼트 디스플레이 실험 모델\n• 독점 지수 옵션(SPX, VIX)과의 현·선물 연계 시너지'],
            ['독립 거래소 (Independent)', '• IEX (`IEXG`)\n• MEMX (`MEMX`)\n• MIAX Pearl Equities (`EPRL`)', '• IEX: 350마이크로초 물리 지연(Speed Bump) 코일로 HFT 레이턴시 아비트라지 방어\n• MEMX: 월가 대형 브로커/마켓메이커 컨소시엄이 시세·회선비 인하 압박 위해 설립']
          ]
        },

        { type: 'h3', text: '수익모델 1: 상장 거래소(Prime Listing Venues) 추가 수익' },
        {
          type: 'list',
          ordered: true,
          items: [
            { title: '상장 수수료 (Listing Fees)', desc: '신규 상장(IPO) 시 일회성 Initial Listing Fee와 시가총액/발행주식수 기반 매년 징수하는 Annual Fee' },
            { title: '단일가 체결 독점 수수료', desc: '시가/종가 단일가 체결 및 MWCB·LULD 가격안정화 단일가 체결은 상장거래소에서만 진행됩니다. 특히 **Closing Cross**에는 대규모 패시브 ETF 리밸런싱(MOC/LOC)이 집중되며, 연속매매 대비 높은 체결 수수료(**주당 약 $0.0008~$0.0016 / 양방 징수**)로 막대한 마진을 창출합니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: 단일가 체결 독점 & 비상장 거래소의 종가 수요 흡수',
          body: [
            '**1. Opening / Closing Price 결정**: Auction은 상장거래소에서만 독점 진행됩니다. 다만 Auction 진행 중에도 당해 상장거래소·타 정규거래소·ATS 등 모든 Trading Venue에서 접속체결이 병행됩니다.',
            '**2. LULD Auction**: SIP 직전 5분 산술평균 Reference Price 기준 밴드 도달 후 15초 유지 시 발동 → 5분간 상장거래소 단일가 호가 접수(타 Venue 거래 정지) → 완료 및 새 LULD 공표 후 재개.',
            '**3. MWCB 정지 및 Auction**: S&P 500 하락률 Level 1(7%), 2(13%), 3(20%). Level 1·2는 15분 정지(15:25 이후 미발동) 후 상장거래소 단일가 체결 시 타 Venue 재개. Level 3는 당일 잔여 거래 정지.',
            '**비상장 거래소의 대응**: 종가 결정 경매는 못 열지만, 미리 주문을 받아 공식 종가가 확정되면 그 가격으로 체결을 확정해 주는 서비스를 운영합니다(대표 사례: **Cboe Market Close**).'
          ]
        },
        {
          type: 'table',
          caption: '표 2-2 미국 주요 상장 거래소 현황',
          headers: ['거래소 그룹', '공식 상장 거래소', 'MIC', '주력 상장 자산 및 타깃 기업군', '대표 상장 사례'],
          rows: [
            ['ICE / NYSE Group', 'New York Stock Exchange (NYSE)', 'XNYS', '대형 전통 블루칩, 산업재, 금융, 글로벌 초대형 기업, SPAC', '버크셔 해서웨이, JP모건, TSMC(ADR)'],
            ['ICE / NYSE Group', 'NYSE American', 'XASE', '중소형 성장 기업(과거 AMEX), 소형 SPAC', '바이오테크, 소형 자원·에너지주'],
            ['ICE / NYSE Group', 'NYSE Arca', 'ARCX', 'ETP / ETF 전문 상장 (글로벌 1위 ETF 상장 시장)', 'SPY, VOO, 비트코인 현물 ETF'],
            ['Nasdaq Group', 'The Nasdaq Stock Market', 'XNAS', '테크, 혁신·바이오 기업, 글로벌 IT 기업, ETP', '애플, 마이크로소프트, 엔비디아, QQQ'],
            ['Cboe Global Markets', 'Cboe BZX Exchange', 'BATS', 'ETP / ETF 전문 상장 (수수료 경쟁력 기반 유치)', '주요 테마형 ETF, 신규 현물 암호화폐 ETF'],
            ['독립 거래소', 'IEX (Investors Exchange)', 'IEXG', '상장 규정 보유 중이나 실질적 상장 기업 전무', '과거 기업 이전 유치 시도 후 사실상 중단']
          ]
        },

        { type: 'h3', text: '수익모델 2: 거래 체결 수익 (Transaction Revenue) — 3대 가격 모델' },
        { type: 'p', text: '정규 거래소는 시장이 열리기 전부터 공식 MM(**DMM, SLP, QMM, LMM**)과의 규정 계약(Rulebook Obligations)으로 **기저 유동성(Baseline NBBO)**을 구축합니다. 최상단 Maker 리베이트, 옥션 수수료 면제/환급, 포트 접속료 감면 등을 제공하며, 그 위에서 3가지 수익 모델로 주문 흐름을 흡수합니다.' },
        {
          type: 'table',
          caption: '정규 거래소 3대 거래 체결 수익 모델 비교',
          headers: ['유형', '대표 거래소', '수수료/리베이트 구조', '수익 공식 및 수준', '핵심 전략·특징'],
          rows: [
            ['Type 1\nMaker-Taker', 'Nasdaq(기본 Tape), NYSE, Cboe BZX, MEMX', 'Maker(지정가) → **Rebate 환급**\nTaker(시장가) → **Fee 부과**', '`Net Capture = Take Fee − Maker Rebate`\nTaker ~$0.0030 / Maker ~$0.0020~$0.0029\n순마진 `$0.0001~$0.0010` (100주당 1~10¢)', '전통적 Lit NBBO 주도 모델. 일평균 거래량(ADAV/ADV) 연동 **Tiered Pricing**으로 고객 락인(Lock-in)'],
            ['Type 2\nInverted\n(Taker-Maker)', 'Nasdaq BX, Cboe BYX, EDGA', 'Taker → **Rebate(또는 무료)**\nMaker → **Fee 부과**', '`Net Capture = Maker Fee − Taker Rebate`\n(Reverse Spread)', '긴 대기열 대신 빠른 체결 우선순위(Fill Priority)를 원하는 Maker 수요 + 최소 비용 체결 Taker 수요 매칭'],
            ['Type 3\nFlat-Fee / Speed-Bump', 'IEX, LTSE', 'Maker/Taker 구분 없이 **단일 고정 요율** (리베이트 없음)', '`Maker Fee + Taker Fee`\n(예: IEX 비표시 주문 주당 `$0.0009`)', 'Rule 606 리베이트 이해상충 배제. 38마일 광섬유 코일(350μs 지연) 및 **CQI**로 HFT 차익·역선택 방어']
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: Inverted 거래소에 누가 Maker 호가를 제출하는가? & Speed-Bump 필요성',
          body: [
            '**Inverted 거래소 Maker 유인 3가지:**',
            '1. 리베이트가 없으므로 대기열이 훨씬 얇아 전국 NBBO 전체 대기열에서 상대적으로 빠른 체결 우선순위를 확보',
            '2. 타방의 Taker 주문이 수수료에 유리한 Taker-Maker 거래소로 우선 Routing됨',
            '3. 빠른 체결을 원하지만 스프레드 손실은 내기 싫은 트레이더가 수수료 부담(체결 기회비용 최소화)을 감수하고 제출',
            '**Speed-Bump 필요성**: 급격한 시세변동 시 기관투자자가 기 제출 호가를 변경하기 전에 HFT가 빠르게 체결시키는 **역선택(Adverse Selection)** 위험을 막기 위해, IEX는 인위적 지연(350μs)과 **CQI(Crumbling Quote Indicator)**를 결합해 페깅 주문을 보호합니다.'
          ]
        },
        { type: 'lab', labId: 'lab-orderbook' },

        { type: 'h3', text: '수익모델 3: 비거래 수익 (Non-Transaction Revenue)' },
        { type: 'p', text: '현대 대형 거래소 그룹(ICE/NYSE, Nasdaq, Cboe)의 영업이익에서 거래 수수료보다 더 큰 비중을 차지하는 핵심 캐시카우입니다.' },
        {
          type: 'table',
          caption: '비거래 수익 5대 항목 및 과금 구조',
          headers: ['수익 항목', '과금 방식 및 세부 메커니즘', '주요 특징 및 진입장벽'],
          rows: [
            ['자체 마켓 데이터 (Proprietary Data)', '월간 정액 라이선스 (단말기/유저/엔터프라이즈)', '오더북 전체 뎁스(L2/L3, Depth-of-Book) 제공(Nasdaq TotalView, NYSE Integrated Feed). 알고리즘 트레이더 필수재'],
            ['SIP 테이프 분배금 (SIP Revenue)', 'Reg NMS Rule 603 공식 통합 시세 수익 정산', 'CTA/CQ(Tape A/B), UTP(Tape C) 판매 수익을 최우선 호가 표출(Quoting) 및 체결(Trading) 점유율 공식으로 사후 배분'],
            ['인덱스 및 라이선싱 (Index & IP)', 'AUM 비례 라이선스 수수료 및 파생상품 독점권', 'Nasdaq 100 등 지수 추종 ETF AUM 비례 과금, SPX/VIX 등 지수 옵션 독점 상장 수수료'],
            ['인프라 코로케이션 (Co-location)', '데이터센터 공간 및 전력당 월정액 렌탈', '매칭엔진 위치 데이터센터(**NJ Mahwah, Carteret, Secaucus**) 내 랙 임대. 밀리초 이하 지연 단축 경쟁 활용'],
            ['포트 접속료 (Port Fees)', '물리적 라인(Cross-Connect) 및 논리적 세션당 월 과금', '10G/40G 파이버 포트, 주문용 세션(OUCH, FIX), 시세용 ITCH 포트 등 개수당 월 수천 달러 고정 징수']
          ]
        },

        { type: 'h3', text: '정규 거래소별 수익 구조 현황 (2024년)' },
        { type: 'chart', chartId: 'exchange-revenue' },
        {
          type: 'table',
          caption: '표 2-3 전사 순영업수익(Consolidated Net Revenue) 기준 4사 비교 (공시 및 업계 추정치 기준)',
          headers: ['구분', 'ICE (NYSE Group)', 'Nasdaq, Inc.', 'Cboe Global Markets', 'IEX (Investors Exchange)'],
          rows: [
            ['전사 순영업수익', '약 $9.5B ~ $10.0B (100%)', '약 $4.2B ~ $4.5B (100%)', '약 $1.9B ~ $2.1B (100%)', '약 $0.10B ~ $0.12B (100%)'],
            ['① 주식 순거래 체결', '약 9~10% (~$0.85B)', '약 20~22% (~$0.90B)', '약 6~8% (~$0.14B)', '약 75~80% (~$0.09B)'],
            ['② 파생/선물 순체결', '약 20~22% (~$2.0B, 브렌트유/천연가스)', '약 10~11% (~$0.45B, 주식/지수 옵션)', '약 55~58% (~$1.15B, SPX/VIX 독점)', '0% ($0)'],
            ['③ 마켓 데이터 (Data & SIP)', '약 24~25% (~$2.4B, ICE Data)', '약 25~26% (~$1.10B, TotalView 등)', '약 16~17% (~$0.34B, Cboe Data)', '약 8~10% (~$0.01B)'],
            ['④ 접속/코로케이션', '약 6~7% (~$0.62B, Mahwah)', '약 9~10% (~$0.43B, Carteret)', '약 9~10% (~$0.19B, Secaucus)', '약 12~15% (~$0.015B)'],
            ['⑤ 기업 상장 수수료', '약 5~6% (~$0.50B, NYSE 본장)', '약 10% (~$0.45B, Nasdaq 본장)', '< 0.5% (~$0.01B 미만)', '0% ($0)'],
            ['⑥ 비거래 특화 사업', '약 21~23% (~$2.1B, Black Knight 등)', '약 16~18% (~$0.75B, Verafin 등)', '약 7~8% (~$0.15B, FX 등)', '0% ($0)']
          ]
        },
        {
          type: 'table',
          caption: '표 2-4 주식거래소 사업부 기준 4사 비교 (공시 및 업계 추정치 기준)',
          headers: ['수익 항목', 'ICE (NYSE Group 주식)', 'Nasdaq, Inc. (Nasdaq 주식)', 'Cboe (Cboe 주식 4개사)', 'IEX'],
          rows: [
            ['사업부 합산 모수', '약 $2.8B (100%)', '약 $2.5B (100%)', '약 $0.42B (100%)', '약 $0.11B ($110M, 100%)'],
            ['① 주식 순거래 체결', '약 30% (~$0.85B)', '약 36% (~$0.90B)', '약 33% (~$0.14B)', '약 78% (~$0.086B)'],
            ['② 자체 마켓 데이터', '약 28% (~$0.78B)', '약 29% (~$0.73B)', '약 38% (~$0.16B)', '약 9% (~$0.010B)'],
            ['③ 접속료 및 포트', '약 22% (~$0.62B)', '약 17% (~$0.43B)', '약 27% (~$0.11B)', '약 13% (~$0.014B)'],
            ['④ 기업 상장 유지/신규', '약 18% (~$0.50B)', '약 18% (~$0.45B)', '< 2% (~$0.01B 미만)', '0% ($0)'],
            ['⑤ 인덱스 및 기타', '약 2% (~$0.05B)', '약 0%', '약 0%', '0% ($0)']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 거래소 수익 모델 & 경쟁 구도',
          us: [
            '16개 이상의 정규거래소가 **Maker-Taker 리베이트 / Inverted / Flat-Fee**로 다층 경쟁',
            '대형 3사(ICE·Nasdaq·Cboe)는 마켓데이터·코로케이션·파생·SaaS 등 비거래 수익이 사업의 핵심 기둥'
          ],
          kr: [
            'KRX(정규거래소)와 NXT(ATS)의 2원 체제로, 미국식 **리베이트 환급(마이너스 수수료)** 모델은 없음(양측 모두 수수료 납부)',
            '**NXT**가 기존 KRX 단일 요율(`0.0023%`) 대비 약 20~40% 저렴한 `Maker 0.00134% · Taker 0.00182% · 단일가 0.00158%` 차등 요율을 도입하자, **KRX도 2025년 12월 15일~2026년 2월 13일** 두 달간 동일 수준의 **Maker·Taker 차등 수수료**를 한시 시행(3개월 초과 상시 개편에는 금융위 시장효율화위원회 심의 필요, 한시 종료 후 환원·개편 논의 지속)'
          ],
          takeaway: '미국 거래소 사업부는 "거래 수수료 ~30% + 데이터·접속 ~50% + 상장 ~18%" 구조인 반면, IEX 같은 독립 신흥 거래소는 여전히 순거래 수수료 비중(~78%)이 높습니다.'
        }
      ]
    },
    {
      id: 'p2-ats',
      number: '2.2 ~ 2.3',
      title: '대체 거래소(ATS) 및 정규거래소 vs. ATS',
      pdfPage: 'p.32 ~ p.38',
      summary: '약 40여 개 ATS·다크풀의 유형, 4대 수익모델, 2026년 12월 야간장 경쟁 개시, 그리고 2024~2025년 미국 전체 시장 점유율(OTC 포함)을 살펴봅니다.',
      blocks: [
        { type: 'h3', text: '정규 거래소와의 차이점' },
        { type: 'p', text: 'ATS는 `Exchange Act Rule 3b-16`의 \'거래소\' 정의 요건에 해당할 수 있으나, `Rule 3a1-1(a)` 면제를 적용받아 정규 거래소 등록 대신 `Section 15`에 따른 **Broker-Dealer 등록**과 Regulation ATS·FINRA 규정을 준수하며 운영되는 매칭 시스템입니다.' },
        {
          type: 'table',
          caption: '표 2-5 정규 거래소 vs. 대체 거래소',
          headers: ['비교 항목', '정규 거래소 (National Securities Exchanges)', '대체거래소 (ATS)'],
          rows: [
            ['법적 등록 형태', '`Exchange Act Section 6` (국가 증권거래소)', '`Exchange Act Section 15` (브로커-딜러) & Reg ATS 준수'],
            ['SRO(자율규제) 권한', '보유함 (상장 규정, 회원 징계권, 규칙 제정권)', '없음 (FINRA 회원사로서 감독 받음)'],
            ['상장(Listing) 기능', '가능 (상장 심사/승인, 공식 시가/종가 형성)', '불가 (타 거래소 상장 주식의 유통/매칭만 가능)'],
            ['호가 공개 의무 (Pre-trade)', '원칙적 공개 (Rule 602/611), Displayed Order Book', '비공개 허용 (Dark 가능). 단, 5% 기준 초과 + 직원 외 표시 시 Order Display 발동'],
            ['체결 보고 의무', '체결 즉시 SIP로 Last Sale 전송', '체결 후 **10초 이내 FINRA TRF**에 보고 → SIP 전송'],
            ['운영 규정 공시', '`Form 19b-4`로 SEC에 규정 변경 제출', 'NMS Stock ATS는 **`Form ATS-N`** 공개 제출 (기타는 Form ATS)']
          ]
        },

        { type: 'h3', text: 'ATS 유형 (기능·운영 & 소유·이해상충 관점)' },
        {
          type: 'table',
          caption: '표 2-6 ATS 유형 (기능·운영 성격 기준)',
          headers: ['구분', 'Lit ECN', 'Dark Pool (Continuous)', 'Crossing Network (Periodic Batch)'],
          rows: [
            ['호가장 투명성', 'Lit', 'Dark', 'Dark'],
            ['체결 시점', 'Continuous (연속 매칭)', 'Continuous (연속 매칭)', 'Periodic Batch (주기적 배치)'],
            ['가격 결정', 'Price Discovery (참가자 지정가 경합, 자체 스프레드)', 'Derived Price (외부 정규거래소 실시간 NBBO 중간가 추종)', 'Benchmark Price (정규장 종가, 특정 시점 중간가, VWAP/TWAP)'],
            ['주요 호가 제출자', '일반 주문', '기관 알고리즘 분할 주문 (Child Orders)', '대형 펀드 간 거대 블록 (Parent / Block Orders)'],
            ['대표 플랫폼', '**[시간대 특화 & 독립 중개형]**\n• Blue Ocean ATS (BOATS)\n• Bruce ATS\n• MOON ATS', '**[대형 IB계열 Dark Pool]**\n• UBS ATS (구 CrossFinder 흡수)\n• MS Pool (Morgan Stanley)\n• JPM-X (JPMorgan)\n• Sigma X2 (Goldman Sachs)\n• Citi Match / Barclays LX\n**[기능 특화 & 독립 중개형]**\n• BIDS Trading (기관 Block 특화)\n• IntelligentCross (스케줄/AI 매칭)\n• Level ATS / CrossStream / Liquidnet H2O\n**[MM ATS]**\n• Virtu MatchIt / Two Sigma / Jane Street', '**[기관 Block Crossing & 독립 중개형]**\n• Liquidnet Classic\n• ITG POSIT (Virtu)']
          ]
        },
        {
          type: 'table',
          caption: '표 2-7 ATS 유형 (소유·이해상충 관점)',
          headers: ['구분', '투자은행 주도형', '독립 중개형'],
          rows: [
            ['운영 주체', '대형 IB', '독립 순수 대행 브로커 / 플랫폼'],
            ['설립 목적', '자사 고객 주문의 사내 상계(Internalization) 및 외부 수수료 절감', '모든 시장 참가자를 잇는 중립적 체결 네트워크 제공'],
            ['자기자본 거래 (Principal)', '적극적 개입 (MM Desk, Prop Trading 장부 연계)', '엄격히 배제 (순수 Agency 중개만 수행)'],
            ['Order Flow 성격', '폐쇄적/선별적 (자사 PB/기관 고객 위주, Tiering 적용)', '개방적/규칙 기반 (접속 요건 충족 모든 Broker/기관)'],
            ['핵심 수익원', '거래소 수수료 절감액 보전 + 스프레드/MM 마진', '순수 매칭 중개 수수료'],
            ['주요 리스크/이슈', '이해상충 (자사 데스크가 외부 고객 주문을 앞서 체결할 위험)', '유동성 확보의 지속성']
          ]
        },

        { type: 'h3', text: 'ATS 4대 수익 모델' },
        {
          type: 'list',
          items: [
            { title: '1) 대형 IB 계열 다크풀 (Cost Avoidance + 외부 커미션)', desc: '정규 거래소 Take Fee(~$0.0030)를 내부 상계로 절감하는 간접 수익 + 타사 브로커/헤지펀드가 비표시 유동성을 체결해 갈 때 주당 약 `$0.0010~$0.0015` 고정 커미션 부과. 정보 누출 차단으로 고객 충성도 확보.' },
            { title: '2) 독립 중계형 기관 블록 크로싱 (Basis Point 수수료)', desc: '10만 주 이상 대규모 블록 주문을 NBBO 중간가에서 크로싱해 주는 대가로 거래대금의 **1~3bp**(1bp=0.01%) 고율 수수료 수취. Conditional Orders / IOI 매칭으로 프리미엄 마진 확보.' },
            { title: '3) 전자 마켓메이커/HFT 주도형 ATS (Spread Capture)', desc: 'Citadel Securities, Virtu, Two Sigma 등 운영. PFOF 등으로 확보한 무지향성 리테일 주문의 Bid-Ask Spread를 흡수하며, 중간가/내부화 Sub-penny 체결로 고객에게 0.1센트 가격개선 제공 후 잔여 스프레드를 수익화.' },
            { title: '4) 시간대 및 기능 특화형 ATS (Niche / Overnight)', desc: '• **Blue Ocean ATS 등**: 미국 동부시간 20:00~익일 04:00 Overnight Session 제공(2026년 12월 이전 사실상 독점, 주당 `$0.0015~$0.0025` 고정 수수료 + 전용 게이트웨이/야간 시세 유료화).\n• **IntelligentCross 등**: AI 알고리즘 기반 수 밀리초 미세 랜덤 지연 매칭으로 역선택 방지, Maker·Taker 양측에 안정적 수수료 징수.' }
          ]
        },
        {
          type: 'callout',
          variant: 'reform',
          title: '팁: Overnight Session 경쟁 개시 (2026년 12월 6일~) & 지능형 지연 매칭',
          body: [
            '**• 야간장 경쟁 개시**: **2026년 12월 6일부터 Nasdaq, NYSE Arca, Cboe EDGX, MEMX, 24X 등 정규거래소**도 `21:00 ~ 04:00` Overnight Session을 개시하여, 기존 ATS가 사실상 독점하던 야간 시간대 경쟁이 시작되었습니다.',
            '**• 지능형 지연 매칭 원리**: 가격 급변 시 MM의 취소호가보다 HFT의 공격적 주문이 먼저 도달해 체결될 때 역선택 손실이 발생합니다. 매칭을 **랜덤한 짧은 주기** 단위로 시행하면(취소호가는 도달 즉시 처리됨), MM 취소호가가 조금 늦게 도착해도 체결 전 취소 처리되어 역선택을 방지합니다.'
          ]
        },

        { type: 'h3', text: '2.3 정규거래소 vs. ATS — 대응 전략 및 시장 점유율' },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: 정규거래소의 ATS 대응 전략 2가지',
          body: [
            '**1. ECN·거래소 인수 및 멀티 세그먼트 운영**: Reg NMS 시행과 Rule 611 전자화 요구에 대응해 ECN을 인수해 단일 엔진화하고 별도 MIC를 부여해 Maker-Taker와 Inverted를 동시에 운영하는 포트폴리오 유동성 락인 전략을 구사했습니다.',
            '  - **NYSE**: 2006년 Archipelago 역합병 → **NYSE Arca** (Floor+전자 하이브리드)',
            '  - **Nasdaq**: 2005년 **INET** 인수(표준 매칭 코어 채택), 2008년 Boston Stock Exchange(→ **BX**)·Philadelphia Stock Exchange(→ **PSX**) 인수',
            '  - **Cboe**: BATS(2008년)·Direct Edge(2010년) 거래소 전환 후 2014년 합병, 2017년 Cboe가 Bats Global Markets 인수',
            '**2. Dark Pool 내재화**: 거래소 매칭엔진 내부에 비공개 중간가 세그먼트를 직접 탑재 — **NYSE Arca MPL**(Mid-Point Liquidity), **Nasdaq M-ELO**(Midpoint Extended Life Order)/Midpoint Peg, **Cboe EDGA Midpoint Discretionary / Hidden Midpoint**'
          ]
        },
        { type: 'chart', chartId: 'market-share' },
        {
          type: 'table',
          caption: '표 2-8 미국 시장 점유율 현황 (OTC 포함, 2024~2025년 누적 거래대금 기준)',
          headers: ['구분', 'OTC (Internalization)', 'ATS (약 40여 개)', 'NYSE Group', 'Nasdaq Group', 'Cboe Group', 'Independent Lit'],
          rows: [
            ['점유율', '약 35~38%', '약 11~14%', '약 18~21%', '약 16~18%', '약 10~13%', '약 5~7%']
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: ATS 간 점유율 과점 구조',
          body: [
            '약 40여 개 ATS 중 **상위 5~6개 플랫폼이 전체 ATS 거래대금의 50% 이상**을 과점합니다: UBS ATS(구 CrossFinder 통합) 약 **13~15%**, IntelligentCross 약 **12~14%**, MS Pool/Trajectory Cross 약 **8~9%**, Sigma X2 약 **7~8%**, JPM-X 약 **5~6%** 등.'
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: ATS와 장외 점유율 구조',
          us: [
            '전체 거래의 약 **46~52%가 장외(OTC 내부화 35~38% + ATS 11~14%)**에서 체결되는 고도 파편화 시장',
            '대형 IB·MM이 자체 다크풀을 운영하며, 야간장까지 정규거래소와 ATS가 경쟁'
          ],
          kr: [
            'KRX(정규)와 NXT(ATS, 2025년 3월 출범) 양대 Lit 시장 중심. 비공개 다크풀·Wholesaler 내부화가 없어 장외 체결 비중 극소(NXT 종목별 30% 상한은 금융위 비조치의견서로 2025.9부터 유예·2026년 연장 추진)',
            'NXT의 12시간 거래(`08:00~20:00`)에 대응해 **KRX도 2026년 9월 14일 기존 시간외단일가(`16:00~18:00`)를 폐지하고 애프터마켓(`16:00~20:00` 실시간 접속매매)**을 신설(아침 프리마켓은 2027년 말 목표로 연기)'
          ],
          takeaway: '미국은 Lit 정규거래소 비중이 절반 수준에 불과할 정도로 OTC/ATS가 거대한 축을 이루고 있습니다.'
        }
      ]
    },
    {
      id: 'p2-clearing',
      number: '3',
      title: '청산결제 기관 (DTCC · NSCC · FICC · DTC)',
      pdfPage: 'p.39 ~ p.40',
      summary: '1960년대 말 서류 위기 이후 설립된 민간 지주회사 DTCC가 3대 자회사(NSCC·FICC·DTC)로 청산·예탁·결제를 총괄하며 2024년 5월 T+1 결제로 단축되었습니다.',
      blocks: [
        { type: 'h3', text: '3.1 DTCC (Depository Trust & Clearing Corporation)' },
        {
          type: 'list',
          items: [
            { title: '법적 성격', desc: '월가 주요 금융기관(브로커-딜러, 은행, 뮤추얼펀드 등)이 지분을 분산 소유하는 **민간 지주회사(User-Owned, User-Governed)**' },
            { title: '설립 배경', desc: '1960년대 말 종이 실물 증권 처리 지연으로 수백 개 증권사가 파산한 **\'서류 위기(Paperwork Crisis)\'**를 계기로 결제 인프라 중앙화·전자화를 위해 설립' },
            { title: '지배구조', desc: '**NSCC**, **FICC**, **DTC**를 핵심 자회사로 보유' }
          ]
        },
        {
          type: 'table',
          caption: 'DTCC 3대 자회사 역할 및 핵심 메커니즘',
          headers: ['기관', '담당 자산 및 지위', '규제 기관', '핵심 기능'],
          rows: [
            ['**NSCC**\n(National Securities Clearing Corporation)', '주식, ETF, 회사채, 지방채 청산\n**중앙청산소 (CCP)**', 'SEC', '• **채무인수(Novation)**: T일 체결 데이터 접수·수용(Accept) 시점에 발동 (결제 불이행 100% 보증)\n• **결제주기**: **2024년 5월 28일부터 T+2 → T+1 단축**\n• **연속 다자간 차감(CNS)**: 복수 거래소·TRF 적격 거래 상계 (통상 **순상계율 약 98%**), FTD(인도 지연) 시 익일 자동 이월\n• **리스크 관리**: 모수적 **VaR** 기반 일 2회+ 증거금(Clearing Fund) 산출·징수, 포지션 급증 시 징벌적 추가 마진 요구'],
            ['**FICC**\n(Fixed Income Clearing Corp)', '미국 국채(Treasury), 모기지 유동화 증권(MBS) 청산', 'SEC', '• 국채 및 MBS 중앙 청산'],
            ['**DTC**\n(The Depository Trust Company)', '유가증권 예탁 및 장부상 소유권 이전\n**중앙예탁기관 (CSD)**', 'SEC, 연준(Fed), 뉴욕주 금융청', '• 실물증권 비물질화/전자 등록\n• 계좌 대체 (Book-entry Transfer)\n• 증권-대금 동시결제 (**DVP**) 최종 완료 및 권리 처리']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 청산·예탁 구조 및 결제주기',
          us: [
            '지주회사 **DTCC** 산하에 CCP(NSCC·FICC)와 CSD(DTC)가 통합 지배되는 **민간 공동 소유** 구조',
            '주식 결제주기 **T+1** (2024년 5월 28일 시행 완료)'
          ],
          kr: [
            '청산(CCP)은 **한국거래소(KRX)**가 수행하고, 예탁·결제(CSD)는 **한국예탁결제원(KSD)**이 수행하는 이원 구조',
            '주식 결제주기 현행 **T+2** 유지 중이나, KRX·KSD·증권금융·금투협이 **2028년 중(하반기) 전면 전환 목표의 T+1 단축 로드맵(초안)**을 공식 발표·추진 중(2027년 10월 인프라 구축·KSD–DTCC CTM 연계 → 최소 6개월 통합 테스트)'
          ],
          takeaway: '미국은 T+1 전환으로 결제 리스크와 증거금 부담을 줄였으며, 한국 투자자가 미국 주식을 매매할 때도 T+1 환전·결제 시차를 고려해야 합니다.'
        }
      ]
    },
    {
      id: 'p2-members',
      number: '4',
      title: '회원 (거래소 회원 & 청산소 회원)',
      pdfPage: 'p.41 ~ p.43',
      summary: '정규 거래소(Fair Access)와 ATS의 회원 기준 차이, Broker/Dealer 역할 구분, 그리고 청산소 회원(GCM·DCM·NCM) 3계층 구조를 비교합니다.',
      blocks: [
        { type: 'h3', text: '4.1 거래소 회원' },
        {
          type: 'list',
          items: [
            { title: '정규 거래소 회원 자격 (Fair Access)', desc: '공공 인프라이므로 법적·재무적 자격을 갖춘 Broker-Dealer의 회원 가입을 자의적으로 거부할 수 없습니다.' },
            { title: 'ATS 회원 자격', desc: '점유율 5% 미만 대다수 ATS는 운영자가 자체 기준으로 참가자(Subscriber)를 선별·배제할 수 있습니다(예: Liquidnet은 HFT/Prop Firm 배제). 또한 주문 독성(Toxicity) 등급별 **오더북 세그멘테이션**을 적용합니다. 단, 5% 임계치 초과 시 `Rule 301(b)(5)` Fair Access가 적용됩니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: Player 유형 (Broker / Dealer / 복합형)',
          list: [
            '**Broker** (`Agency`): 기관/개인 고객 주문을 수탁해 대행 제출 — Instinet, 대형 증권사 기관영업 데스크',
            '**Dealer** (`Principal`): 자기 자본으로 호가 제출 — Citadel Securities, Virtu, Jane Street',
            '**복합형**: 두 역할 모두 수행. 물리적/전산적 **차이니즈 월(Information Barrier)** 의무 설치 — Morgan Stanley, Goldman Sachs, JPMorgan'
          ]
        },
        { type: 'h3', text: '4.2 청산소 회원 (GCM vs. DCM vs. NCM)' },
        {
          type: 'table',
          caption: '미국 청산소 회원 3계층 비교',
          headers: ['구분', 'GCM (General Clearing Member)\n종합청산회원 / Clearing·Carrying Broker', 'DCM (Direct Clearing Member)\n직접청산회원 / Self Clearing Member', 'NCM (Non-Clearing Member)\n비청산회원 / Introducing Broker'],
          rows: [
            ['대표 회사', 'Apex Clearing, Pershing(BNY Mellon), NFS(Fidelity), BNP Paribas, JPMorgan, Goldman Sachs, ABN AMRO Clearing, BofA Securities', 'Robinhood Securities, Vanguard, 대형 자기매매 HFT', '중소형 리테일/기관 브로커, 독립 프랍 트레이딩 펌'],
            ['CCP 직결 여부', '직접 결제 (Direct Participant)', '직접 결제 (Direct Participant)', '간접 결제 (Indirect / Client)'],
            ['자기/자사 고객 청산', '가능', '가능', '불가 (청산 권한 없음)'],
            ['타사(NCM) 대행 청산', '**가능 (Third-Party Clearing)**', '불가 (Self-Clearing Only)', '해당 없음'],
            ['자본금 요건 (Net Capital)', '가장 엄격 (수억 달러 이상)', '중간 수준 (자사 리스크 감당 수준)', '거래소 회원 요건만 충족'],
            ['CCP 디폴트 워터폴 기여', '기본 분담금 + 타사 대행분 비례 추가 납부', '자사 거래 규모 비례 디폴트 펀드 납부', '직접 납부 의무 없음 (GCM에 증거금 납부)'],
            ['주요 사업 모델', '글로벌 프라임 브로커(PB), 전문 청산 대행사', '자기매매 전문 대형 HFT, 자사 리테일 대형 증권사', '중소형 브로커, 독립 프랍 트레이딩 펌']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 청산회원 구조',
          us: [
            '대규모 제3자 청산 대행(**GCM**: Apex, Pershing 등) 산업이 고도로 발달하여 다수 중소 브로커·핀테크가 NCM(Introducing Broker)으로 영업'
          ],
          kr: [
            '국내 주요 증권사 대부분이 KRX의 직접 매매·결제회원 자격을 보유해 직접 청산을 수행(위탁청산/전문결제회원 비중 상대적으로 제한적)'
          ],
          takeaway: '미국은 진입장벽이 높은 NSCC 자본 요건 때문에 청산 전문(GCM)과 영업 전문(NCM)의 분업 생태계가 보편화되어 있습니다.'
        }
      ]
    }
  ]
});
