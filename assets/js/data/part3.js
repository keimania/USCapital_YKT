window.USCM = window.USCM || {};
window.USCM.PARTS = window.USCM.PARTS || [];

window.USCM.PARTS.push({
  id: 'part3',
  number: 'PART III',
  title: 'Order Flow',
  subtitle: 'Retail Flow(내부화·PFOF·독성평가), Institutional Flow(VWAP/ISO·다크풀), HFT·지연시간 차익거래, SIP·NBBO·SOR 메커니즘',
  pdfPages: 'p.44 ~ p.69',
  sections: [
    {
      id: 'p3-retail',
      number: '1',
      title: 'Retail Flow (리테일 주문 흐름)',
      pdfPage: 'p.45 ~ p.50',
      summary: '개인 투자자의 소액 주문은 리테일 브로커에서 도매 마켓메이커(Wholesaler)로 라우팅되며, 독성 평가(Toxicity Scoring)를 거쳐 내부화(Clean Flow) 또는 외부화(Toxic Flow)됩니다.',
      blocks: [
        { type: 'p', text: 'Retail Flow는 개인 투자자의 소액 주문 흐름을 말합니다. 미국 주식시장에서는 리테일 브로커와 도매 마켓메이커(**Wholesaler**) 간의 라우팅 및 장외 **내부화(Internalization)** 구조가 매우 발달해 있습니다.' },
        { type: 'h3', text: '1.1 Retail Broker' },
        {
          type: 'flow',
          title: 'Retail Broker → Wholesaler → PFOF 흐름',
          steps: [
            { badge: '1', title: '개인 주문 제출', detail: '투자자가 Robinhood, Charles Schwab 등 Retail Broker에 주문을 제출합니다.' },
            { badge: '2', title: 'OMS/SOR 동적 배분', detail: '복수 Wholesaler(Citadel Securities, Virtu, Two Sigma, Jane Street 등) 계약 및 과거 체결 품질 데이터를 바탕으로 주문을 배분·전송합니다.', highlight: true },
            { badge: '3', title: '사후 PFOF 수취', detail: '전달 주문 유형 및 체결 방식에 따라 리베이트(PFOF)를 수취하고 Rule 606으로 분기 공시합니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: Wholesaler Allocation Algorithm과 Rule 606 공시',
          body: [
            '• **동적 배분 알고리즘**: 각 Wholesaler가 과거에 제공한 가격 개선율(Rule 605 지표), 체결 속도·체결률, 지급 리베이트 단가 등을 종합 평가해 주문 배분 가중치(Allocation Weight)를 동적으로 조정합니다.',
            '• **Rule 606 분기 공시 및 최선집행 감독**: 어느 거래소·Wholesaler로 어떤 비중을 보냈는지와 수취한 PFOF 금액을 분기별로 공개해야 합니다. 특정 Wholesaler의 리베이트만 보고 일방적으로 몰아주면 FINRA Rule 5310 위반 리스크가 커지므로 복수 도매업자 품질을 정기 비교·감사하며 분산 라우팅합니다.'
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '노트: PFOF 지급 구조 & 옵션 PFOF 비중(70~80%)',
          list: [
            '**1. 시장가 주문 (Market Order)**: Wholesaler 내부화 체결 시 지급되나, 고객에게 제공해야 하는 가격 개선 폭이 커서 건당 PFOF 단가는 상대적으로 낮음',
            '**2. 시장성 지정가 (Marketable Limit Order)**: NBBO와 즉시 체결 가능한 지정가 주문으로 시장가 주문과 유사한 수준 지급',
            '**3. 비시장성 지정가 (Non-marketable Limit Order)**: Maker-Taker 거래소에 유동성을 공급(Maker)해 체결 시 조건부 지급되며, 거래소 Maker Rebate까지 활용할 수 있어 상대적으로 높은 PFOF 책정',
            '**참고 (옵션 PFOF)**: Robinhood, Charles Schwab 등 Retail Broker 전체 PFOF 수익의 **약 70~80%**는 주식이 아닌 **옵션 주문**에서 발생합니다. 주식·ETF 옵션은 Wholesaler 직접 체결이 불가하고 수수료 상한이 없으며, 정규거래소의 **가격 개선 경매**(Cboe AIM, Nasdaq PIXL, MIAX PRIME 등)를 활용해 체결할 경우 스프레드가 넓어 매우 높은 PFOF가 제공됩니다.'
          ]
        },

        { type: 'h3', text: '1.2 Wholesaler' },
        { type: 'p', text: 'Retail Order Flow에서 Wholesaler는 a) Retail Broker들로부터 대량 주문을 양방에서 공급받아 b) NBBO 사이 가격으로 c) 자신이 거래 상대방이 되어 양방 체결에 각각 참여함으로써 d) 스프레드 차익을 취하는 수익 모델을 갖습니다. 내부 체결 시에도 **Reg NMS Rule 611**에 따라 보호호가보다 불리하게 체결할 수 없습니다.' },
        {
          type: 'callout',
          variant: 'formula',
          title: '노트: 가격 개선 (Price Improvement) — Spread Sharing 예시',
          body: [
            'NBBO가 **Bid `$50.00` × Ask `$50.04` (스프레드 4센트)**인 상황에서:',
            '• 도매상은 시장가 또는 `$50.04`(NBO) 이상 지정가 매수 주문을 `$50.04` 대신 **`$50.025`**에 체결 → **고객 주당 `1.5센트($0.015)` 절약**',
            '• 도매상은 이론적 중간가(`$50.02`) 대비 **`$0.005`** 비싸게 매도하여 엣지(마진) 확보',
            '• 챙긴 마진 중 **`$0.0015`**를 리테일 브로커에 PFOF로 지급 → **도매상 순마진 `$0.0035`** 확정',
            '*(참고: 도매상은 `$50.02` 또는 더 유리한 가격으로 양방향 체결이 모두 가능한 상황을 전제로 하며, 시장 급변 시 리스크가 확대됩니다.)*'
          ]
        },
        {
          type: 'list',
          ordered: true,
          items: [
            { title: '1. 자연 상쇄 (Natural Crossing / Order Flow Diversification)', desc: '수십 개 리테일 브로커에서 초당 수만 건의 비방향성 주문이 유입되므로 매수·매도 주문을 자체 장부 내부에서 시간차를 두고 맞바꾸어 비용 없이 1차 헤지합니다.' },
            { title: '2. 외부화 (Externalization)를 통한 재고 청산 및 리베이트 확보', desc: '한쪽 방향 쏠림으로 순매도/순매수 재고가 임계치를 초과하면 외부 시장에서 청산합니다. (1) **수동적 유동성 공급(Passive Posting)**: 급하지 않을 때 반대 방향 유리한 지정가 제출로 스프레드+Maker Rebate 추가 확보. (2) **능동적 스윕(Aggressive Sweeping)**: 급변 시 `다크풀 Midpoint > 정규 인버스 거래소 > 정규 일반 거래소` 순으로 손절/청산 라우팅.' },
            { title: '3. 교차 자산 동적 헤지 (Cross-Asset Dynamic Hedging)', desc: '개별 종목 유동성이 얇거나 시장 급변 시 유동성이 풍부하고 Latency가 빠른 파생상품·지수 ETF로 실시간 델타 리스크를 중립화합니다.' }
          ]
        },
        {
          type: 'flow',
          title: '인바운드 리테일 주문의 독성 평가(Toxicity Scoring) 분기',
          steps: [
            { badge: 'INBOUND', title: '수 마이크로초 내 독성 검사', detail: '주문 크기(50~100주 소액 vs 5,000주+ 대형)와 CME E-mini 선물·Direct ITCH 시세 모멘텀을 즉시 비교합니다.' },
            { badge: '조건 A · CLEAN', title: '무정보성 (Internalization)', detail: '소액 Odd-lot, 밈 주식 군집, 선물 급락 시 현물 매수 등. 자기자본으로 100% 흡수 → 안전한 스프레드 + PFOF 지출.', highlight: false },
            { badge: '조건 B · TOXIC', title: '독성 호가 (Externalization)', detail: '장 마감 직전 비정상 대량 주문, 호가창을 깰 크기, 선물 급등 타이밍 매수 등. 주문 거부 또는 Lit 거래소 라우팅(역선택 회피).' }
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Clean Flow (Internalization) 체결 후 3단계 시스템 처리',
          list: [
            '**1. FINRA TRF(Trade Reporting Facility) 전송**: 체결 완료 패킷을 FINRA/Nasdaq TRF 또는 FINRA/NYSE TRF로 즉시 전송(법정 10초 제한이나 실제 **1~2밀리초** 이내 보고). 체결 플래그에 **Venue Code `D`**(장외 보고) 표기 후 SIP 전송.',
            '**2. SIP 배포**: Consolidated Tape(CTA Tape A/B, UTP Tape C)에 `$50.025 (거래소: D)` 형태로 전 세계 시세 화면(Bloomberg, HTS 등)에 반영.',
            '**3. 청산/결제 연계**: TRF/SIP 체결정보 배포와 별도로 거래 당사자·청산회원의 별도 거래 제출·검증 절차를 거쳐 **NSCC**에 접수되어 결제 진행.'
          ]
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '팁: Toxic Flow와 Lit 거래소 호가장의 독성 오염 딜레마',
          list: [
            '**Retail 물량의 선별 흡수**: 전체 주식시장 거래대금 기준 약 **35~38%(OTC)**가 Wholesaler 장부에서 내부화됩니다.',
            '**공개 Order Book 역선택 압력 증가**: Lit 거래소 호가창에는 방향성·정보성 기관 분할 주문이나 HFT 물량 비중이 상대적으로 높아집니다.',
            '**스프레드/호가 깊이 영향**: Lit 거래소 Maker(MM)가 역선택 위험 때문에 호가 스프레드를 방어적으로 벌리거나 잔량을 보수적(소량)으로 관리할 유인이 커집니다.',
            '**구조적 딜레마**: 개인은 수수료 무료·가격 개선 혜택을 얻지만, 시장 기준 가격(NBBO) 형성을 떠받치는 Lit 거래소는 가격 발견 효율 저하 우려를 안게 됩니다.'
          ]
        },
        { type: 'lab', labId: 'lab-retail' },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 리테일 주문 흐름 및 내부화',
          us: [
            '개인 주문의 상당 부분이 Wholesaler 내부화(OTC 35~38%)로 처리되며, Sub-penny 가격개선과 Zero Commission·PFOF 생태계 발달',
            '체결 결과는 FINRA TRF에 `Venue Code D`로 보고'
          ],
          kr: [
            'Wholesaler 내부화 및 PFOF가 제도적으로 불허되어 개인 주문 전량이 증권사 → **KRX 또는 NXT 장내 호가창**으로 집중',
            '모든 주문이 투명한 공개 오더북에서 경합하여 독성 선별(Cream-skimming) 논란이 없음'
          ],
          takeaway: '미국 모델은 개인 거래비용 절감 vs. Lit 시장 가격발견 약화 트레이드오프가 뚜렷하며, 한국은 투명한 장내 단일 경합을 우선합니다.'
        }
      ]
    },
    {
      id: 'p3-institutional',
      number: '2',
      title: 'Institutional Flow (기관 주문 흐름)',
      pdfPage: 'p.51 ~ p.57',
      summary: 'Buy-Side 대형 주문은 시장충격과 정보누출을 최소화하기 위해 Parent Order를 슬라이싱(VWAP/TWAP/POV/IS)하고, 다크풀 우선 탐색 후 Lit 거래소로 Waterfall·ISO 집행합니다.',
      blocks: [
        { type: 'p', text: 'Institutional Flow란 자산운용사(BlackRock, Vanguard, Fidelity 등), 연기금, 뮤추얼펀드, 보험사 등 **Buy-Side 기관**이 수익자 위탁자금을 운용하기 위해 **Sell-Side Broker**(Goldman Sachs, Morgan Stanley 등)를 통해 대리인(**Agency**) 자격으로 시장에 주문을 제출하는 경로입니다.' },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: 슬리피지 (Slippage) 최소화 — 직접 vs. 암묵적 거래비용',
          body: [
            '**1. 시장가 주문 (Market Order)**: 직접적·전통적 가격 슬리피지 발생 (최우선 호가 잔량 초과 파고들기 Market Impact, 통신 레이턴시 중 호가 선소진).',
            '**2. 지정가 주문 (Limit Order)**: 지정가보다 불리한 가격 체결은 원천 차단되나, 기관 거래비용 분석(**TCA**)에서는 두 가지 간접 슬리피지를 핵심 비용으로 집계합니다.',
            '• ① **미체결 기회비용 (Implementation Shortfall / Opportunity Cost)**: 가격이 달아나 미체결/일부 체결(Partial Fill)로 놓친 손실',
            '• ② **역선택 위험 (Adverse Selection Risk)**: 지정가 체결 직후 시장 가격이 불리하게 급변해 발생하는 평가 손실'
          ]
        },

        { type: 'h3', text: '2.1 Active Institutional Flow — 모 주문(Parent Order) Slicing' },
        { type: 'p', text: '초과수익(Alpha) 추구 목적의 수십만~수백만 주 거대 모주문(Parent Order)을 Broker OMS의 **알고리즘 트레이딩 엔진**이 수백~수천 개 자주문(Child Order)으로 분할 집행합니다.' },
        {
          type: 'table',
          caption: '4대 대표 주문 분할(Slicing) 알고리즘 비교',
          headers: ['대표 알고리즘', '목적 함수 및 메커니즘', '취약점 및 HFT 역이용 방식'],
          rows: [
            ['**VWAP**\n(거래량가중평균)', '과거 역사적 거래량 곡선(U자형: 개장 직후/장마감 직전 집중)을 바탕으로 당일 시장 평균 체결가 추종', '볼륨 패턴이 정형화되어 있어 HFT 퀀트 모델이 기관 참여율을 역추정하기 쉬움'],
            ['**TWAP**\n(시간가중평균)', '장 시작부터 마감까지 시간을 균등 분할해 일정 시간 간격마다 균등 수량 집행', '주기성(Periodicity)이 노출되면 슬라이스 직전 프런트러닝 타깃이 됨 (Randomized 슬라이싱 필수)'],
            ['**POV**\n(Percentage of Volume)', '실시간 시장 거래량의 일정 비율(예: 10~20%)만 기계적으로 매칭 참여', '거래량이 마르면 집행이 지연되어 마감(EOD)까지 미체결 잔량이 대거 남는 위험'],
            ['**Implementation Shortfall (IS)**', '주문 접수 시점 가격(Arrival Price) 대비 최종 체결가 슬리피지 최소화 (모멘텀과 스프레드 비용 동적 트레이드오프)', '시장이 불리하게 급등할 때 적극적 시장가(Aggressive Taker)로 전환되어 비용 폭증 가능']
          ]
        },
        {
          type: 'flow',
          title: '자 주문(Child Order) 다계층 집행 (Waterfall Routing 예시: 2,000주 매수)',
          steps: [
            { badge: 'PM → OMS', title: '모주문 생성 & 슬라이싱', detail: '"Buy 500,000 AAPL (VWAP, Max 15%)" → FIX 전송 → Algo 엔진이 Child Order #1(1,200주), #2(800주) 등으로 분할.' },
            { badge: 'STAGE 1', title: 'Dark Sweep (비공개 다크풀 동시 타격)', detail: 'UBS ATS, MS Pool, Liquidnet, JPM-X 등. Midpoint Peg + MinQty 설정(흔적 없음). 예: **800주 체결**, 잔량 1,200주.', highlight: true },
            { badge: 'STAGE 2', title: 'Lit Routing (16개 정규거래소 분할)', detail: 'Case A(패시브 Maker): Maker-Taker 거래소에 Iceberg/Reserve 대기 / Case B(적극 Taker): **ISO**로 NBBO 동시 격파.' }
          ]
        },
        {
          type: 'list',
          items: [
            { title: '다크풀 우선 탐색 (Dark-First Routing)', desc: 'Midpoint Peg + 최소 체결 수량(MinQty: 예 500주) 조건으로 비공개 전송해 스프레드 절반($0.005) 절감. **Information Leakage 리스크**: 소형 다크풀에서 HFT의 탐침 호가(Ping Order: 100주)에 체결되면 대형 매수 신호가 노출되어 Lit 매도 호가가 선제 상향됨.' },
            { title: 'Lit 거래소 분할 집행 — 패시브 대기 (Passive Display)', desc: 'Maker-Taker 거래소(Nasdaq, NYSE, Cboe BZX)에 지정가 분산 배치. 총량이 읽히지 않도록 **Reserve Order(Iceberg: 겉 100주 / 내부 1,000주)** 적극 활용.' },
            { title: 'Lit 거래소 분할 집행 — 어그레시브 스윕 (ISO)', desc: '각 거래소 최우선 매도호가 잔량만큼 정확히 쪼개 동시 병렬 전송. 거래소 간 레이턴시 차이로 인한 Race Condition을 막기 위해 데이터센터별 물리 지연을 계산해 발주 시점을 마이크로초 단위로 맞추는 **지연 동기화(Latency Floor / Pacing)** 적용.' }
          ]
        },
        { type: 'lab', labId: 'lab-midpoint' },

        { type: 'h3', text: '참고: ISO (Intermarket Sweep Order) 완전 해부' },
        {
          type: 'callout',
          variant: 'note',
          title: '1. 탄생 배경 & 2. 법적 정의·면책 (SEC Rule 600(b)(38), Rule 611(b)(6))',
          body: [
            '• **일반 주문 병목 예시**: Nasdaq 매도 `$100.01(200주) / $100.02(1,000주)`, NYSE 매도 `$100.01(100주)`일 때 일반 `$100.02` 1,000주 매수 주문을 Nasdaq에 넣으면, `$100.01` 200주 체결 후 NYSE의 `$100.01` 100주 때문에 Trade-through 방지가 걸려 멈추거나 라우팅·리프라이싱 지연 및 슬리피지가 발생합니다.',
            '• **법적 선언**: ISO는 발주자(SOR/HFT)가 *"목표 가격보다 유리한 타 거래소 보호호가 잔량을 소진시키기 위해 다른 거래소에도 필요 수량 주문을 동시에 제출했다"*고 선언하는 주문입니다. 거래소 매칭 엔진은 타 거래소 호가 확인 의무를 **완전 면제**받습니다.'
          ]
        },
        {
          type: 'flow',
          title: '3. 매칭 엔진 내부 ISO 처리 시퀀스 (FIX Tag 18=f ; ExecInst=Intermarket Sweep)',
          steps: [
            { badge: 'GATEWAY', title: 'Inbound ISO 도착', detail: '"Buy 1,000 AAPL @ $100.02 (ISO)" 패킷이 거래소 게이트웨이 도달.' },
            { badge: 'MATCH ENGINE', title: 'NBBO 검증 바이패스', detail: '1) 타 거래소 시세 대조 if문 생략(지연 극소화) 2) 자체 오더북을 `$100.02`까지 즉시 Sweep 3) 타 거래소 라우팅 절대 금지.', highlight: true },
            { badge: 'TIF 결합', title: 'IOC vs. DAY 분기', detail: '**ISO IOC(Sweep and Clear)**: 미체결 잔량 즉시 취소 / **Display ISO(ISO Day·Post-Only ISO)**: Locked/Crossed 규제(Rule 610(e))를 무시하고 `$100.02`에 즉시 최우선 큐로 Display 게시.' }
          ]
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '6. ISO 제도적 리스크 및 FINRA CAT 사후 감시',
          body: [
            '• **Trade-Through 책임 전가**: 일반 주문에서는 거래소 엔진 책임이지만, ISO 사용 시 타 거래소 최우선 호가를 제대로 소진 못해 발생한 Trade-Through 책임은 **100% 발주 증권사(Broker-Dealer)**에 귀속됩니다.',
            '• **FINRA 사후 검증**: CAT(통합감사추적)의 **마이크로초 타임스탬프**를 대조해 Nasdaq `$100.02` ISO 발주 시점에 NYSE `$100.01` 동시 라우팅 자주문(Routing child order)이 실제로 전송됐는지 적발하며, 위반 시 거액의 과징금을 부과합니다.'
          ]
        },
        { type: 'lab', labId: 'lab-sor-iso' },

        { type: 'h3', text: '2.2 Passive & Benchmark Flow' },
        { type: 'p', text: 'S&P 500, Nasdaq 100, Russell 2000 추종 패시브 인덱스 펀드(Vanguard, BlackRock 등)와 ETF AP의 성과 기준은 알파가 아닌 **벤치마크 지수 추적오차 최소화(Tracking Error = 0)**입니다. 지수 산출기관은 공식 종가를 주상장 거래소 단일가 체결가(**Official Closing Price**) 100%로 반영하므로, 패시브 자금은 **MOC(Market-on-Close) / LOC(Limit-on-Close)** 주문을 주상장 거래소에 대량 인젝션합니다.' },
        {
          type: 'list',
          items: [
            { title: '체결 집중도', desc: '미국 전체 주식 거래량의 **약 6.5% ~ 8.5%** (월말·분기말 리밸런싱 및 선물·옵션 동시 만기일 **Quadruple Witching Day에는 20% 이상**)가 `16:00:00` 정각 단 몇 밀리초 사이에 단일가로 체결됩니다.' },
            { title: 'Closing Imbalance Arbitrage', desc: '헤지펀드·HFT는 `15:50` 이후 배포되는 **NOII**를 모니터링해 대규모 Buy Imbalance가 공시되면 장중 Lit 시장에서 미리 매수하고 경매 장부에 매도 LOC/IO를 던져 무위험/저위험 차익 스프레드를 수취하며 유동성을 공급합니다.' },
            { title: '장중 공동화 (Mid-day Liquidity Slump)', desc: 'Closing Auction이 유동성을 흡수(Crowding-out)하면서 트레이더들이 장마감 경매로 주문을 미뤄 `14:00~15:30` 구간의 장중 연속매매 유동성이 마르는 현상이 구조화되었습니다.' }
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 기관 대량 주문 집행',
          us: [
            '40여 개 다크풀(Midpoint Peg + MinQty) **Dark-First Waterfall Routing** 및 16개+ 정규거래소 **ISO 동시 격파** 보편화',
            'Closing Cross 비중 6.5~8.5%(쿼드러플 위칭 20%+), NOII 기반 차익 유동성 공급 발달'
          ],
          kr: [
            '미국식 비공개 다크풀·ISO 제도 부재. 대량 주문은 **시간외 대량매매(블록딜), 바스켓매매**, 또는 KRX·NXT 분할 알고리즘으로 집행',
            '종가 단일가(15:20~15:30)에 패시브 리밸런싱이 집중되나, 이 구간에 KRX·NXT 접속체결이 전면 중단되어 장중 병행 차익거래 구조가 다름'
          ],
          takeaway: '미국 기관 집행의 핵심은 "정보 누출 없이 여러 풀을 쓸어담는 기술(SOR/ISO/Latency Pacing)"에 있습니다.'
        }
      ]
    },
    {
      id: 'p3-hft',
      number: '3',
      title: 'Proprietary & HFT Flow (자기매매 & 초단타 흐름)',
      pdfPage: 'p.58 ~ p.62',
      summary: 'Jump Trading·HRT·Citadel 등 프랍 트레이딩 펌은 μs~ns 속도 우위를 활용해 시장조성, 재고 헤지, SIP vs. Direct Feed 지연시간 차익거래, 선물-현물 베이시스 차익거래를 수행합니다.',
      blocks: [
        { type: 'p', text: 'Proprietary Flow란 프랍 트레이딩 펌(Jump Trading, Tower Research, Hudson River Trading, Citadel Securities 등) 및 투자은행 자기매매 부서가 장기 보유 의사 없이 미세한 스프레드(Market Making), 가격 괴리(Arbitrage), 초단기 수급 불균형(Short-term Alpha)을 포착해 즉각적인 현금 수익을 창출하는 흐름입니다.' },

        { type: 'h3', text: '3.1 시장조성 (Market Making) — 3대 시스템 제어 기법' },
        {
          type: 'list',
          ordered: true,
          items: [
            { title: '① Post-Only 주문 (Maker-Taker 최적화)', desc: 'Taker가 되는 순간 마진이 무너지므로 무조건 리베이트를 받는 Maker로만 체결되도록 강제합니다. 기존 잔량과 즉시 부딪힐 가격이면 자동 취소하거나 1틱 뒤로 리프라이싱(Re-price)합니다.' },
            { title: '② 페깅 호가 (Pegged Orders)', desc: '고정 가격이 아니라 NBBO 최우선 호가 또는 중간가를 **1마이크로초 단위**로 추종합니다. **Primary Peg**(최우선 호가 동일 유지 자동 갱신), **Midpoint Peg**(중간값 추종 Hidden 대기).' },
            { title: '③ 나노초 단위의 대량 취소 (Cancel-to-Fill Ratio)', desc: '불리한 체결 위험(Adverse Selection) 감지 시 수만 건 지정가 호가를 즉시 취소(Mass Cancel)합니다. 마켓메이커의 체결 비율(**Fill Rate**)은 통상 **1~2% 미만**, 주문의 **98% 이상**이 취소 패킷입니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: 정규거래소가 Hidden Midpoint Peg을 허용하는 3가지 이유 & 탐침 방어',
          body: [
            '**허용 이유**: 1) **Sub-Penny Rule 준수**(정규거래소도 Sub-penny 가격개선을 주려면 Hidden Midpoint 활용 필요), 2) **Dark-Pool 유동성 유출 방지**, 3) **동일 가격 투명성 우선 원칙 유지**(동일 가격에서는 Display가 Hidden보다 우선해야 하므로 가격적으로 유리한 Midpoint 사용).',
            '**HFT 탐침 공격 방어**: Sub-Penny 체결 특성을 이용한 HFT 탐침(1주 체결 확인 후 선취매)을 막기 위해 거래소는 ① **최소 체결 수량 조건(MinQty)**, ② **IEX Speed Bump**(가격 급변 시 Midpoint Peg를 한 틱 뒤로 피신)를 제공합니다.'
          ]
        },

        { type: 'h3', text: '3.2 Wholesaler Inventory Externalization & Hedging' },
        { type: 'p', text: 'Wholesaler가 Retail 주문을 내부화하면 자기계좌에 포지션이 잡히며, 이를 정리하는 과정 중 외부 시장 거래 흐름이 발생하는 ② 외부화(Passive Posting / Aggressive Sweeping) 및 ③ 교차 자산 동적 헤지(파생상품·지수 ETF)는 **Proprietary Flow의 한 유형**에 해당합니다. (① 자연 상쇄는 자체 장부 내부 상계)' },

        { type: 'h3', text: '3.3 SIP vs. Direct Feed 간 \'지연시간 차익거래 (Latency Arbitrage)\'' },
        {
          type: 'flow',
          title: 'SIP 지연 vs. Direct Feed 선점 구조 (Carteret ↔ Mahwah)',
          steps: [
            { badge: 'EVENT', title: 'Nasdaq 매칭엔진 변동 (Carteret, NJ)', detail: '대형 매수로 가격이 `$100` → `$101`로 상승.' },
            { badge: 'DIRECT · ns', title: 'HFT FPGA (Co-located)', detail: 'Level 3 바이너리 멀티캐스트 피드(Nasdaq ITCH, NYSE Pillar)로 **Synthetic NBBO**를 나노초 단위 선계산.', highlight: true },
            { badge: 'SIP · μs~ms', title: '느린 브로커 / 일반 투자자', detail: 'SIP가 17개 안팎 거래소 데이터를 물리적 취합·계산해 배포하므로 수십 μs~수 ms 지연 발생.' },
            { badge: 'SNIPE', title: '마이크로웨이브 타격 (Stale Quote)', detail: 'NYSE(Mahwah, NJ)에 아직 남은 `$100.00` 매도 잔량을 ISO/시장가로 낚아채고 Nasdaq에 `$101.00` 매도.' }
          ]
        },
        { type: 'lab', labId: 'lab-latency' },

        { type: 'h3', text: '3.4 선물-현물(Cash-Futures) 간 베이시스 차익거래' },
        { type: 'p', text: '주식 현물 거래소(**뉴저지 일대: Secaucus, Carteret, Mahwah**)와 지수 선물 거래소(**시카고 CME 오로라 데이터센터: Aurora, IL**) 간 약 **1,200km** 거리를 연결합니다. 거시지표·뉴스 발생 시 유동성이 깊은 **CME S&P 500 선물(ES) / 나스닥 100 선물(NQ)**이 수 밀리초 먼저 반응합니다. 이 신호는 광섬유 대신 대기 중을 가로지르는 **초고속 마이크로웨이브 무선망**(빛 속도 대비 99% 근접, 편도 **`~4.0~4.1ms`**)을 통해 뉴저지로 전송되어, 아직 반영되지 않은 대형 현물 주식을 매수하고 선물을 매도해 베이시스 스프레드를 락(Lock)합니다.' },

        { type: 'h3', text: '3.5 참고: HFT가 거래소 인프라에 미친 영향' },
        {
          type: 'table',
          caption: 'HFT 속도 경쟁 수용 및 방어를 위한 거래소 인프라 혁신',
          headers: ['인프라 / 제도', '기술적 구현 내용 및 목적'],
          rows: [
            ['코로케이션 (Co-location)', '거래소 매칭엔진 바로 옆 랙(Rack)에 HFT 서버 입주, 광케이블 길이를 **인치 단위까지 동일**하게 맞춰 공평한 나노초 환경 제공'],
            ['바이너리 프로토콜', '무거운 텍스트 기반 FIX 대신 초경량 바이너리 프로토콜(**Nasdaq OUCH, NYSE Pillar Binary**) 도입해 엔진 파싱 딜레이를 나노초로 압축'],
            ['속도 지연 장치 (Speed Bump)', '**IEX**가 도입한 방식으로 거래소 인입구에 **38마일 길이 광케이블 코일**을 감아 인위적으로 **350마이크로초(μs) 지연**을 발생시켜 레이턴시 아비트라지 무력화']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 현·선물 인프라 및 HFT 대응',
          us: [
            '시카고(선물) ↔ 뉴저지(현물) **1,200km 물리적 격차**로 마이크로웨이브 망·FPGA 투자 경쟁 치열',
            'IEX Speed Bump·IntelligentCross 랜덤 배치 등 HFT 방어용 시장 설계 다변화'
          ],
          kr: [
            'KRX 현물·파생 매칭엔진이 **부산 데이터센터**에 통합 집적되어 미국식 초장거리 현·선물 물리 지연 차익거래 구조가 상대적으로 제한적',
            '시장조성자(MM)·LP 제도 및 호가 폭주/과다 취소 관리 규정(주문-체결 비율 등)으로 시장 안정성 유지'
          ],
          takeaway: '지리적 파편화(뉴저지 3개 센터 + 시카고 1,200km)와 다중 시세 구조(SIP vs Direct)가 미국 HFT 산업을 세계 최대 규모로 키웠습니다.'
        }
      ]
    },
    {
      id: 'p3-sip-sor',
      number: '4',
      title: '참고: SIP, NBBO 및 SOR',
      pdfPage: 'p.63 ~ p.69',
      summary: 'SIP는 NBBO 요약뿐 아니라 모든 거래소의 BBO를 브로드캐스팅하며, SOR은 Taker(비용 최소화·ISO)와 Maker(체결 확률−역선택−수수료 Score) 주문별로 완전히 다른 최적 라우팅 로직을 수행합니다.',
      blocks: [
        { type: 'h3', text: '4.1 SIP & NBBO 규제적 근거 및 메시지 처리 구조' },
        { type: 'p', text: '미국 통합 시세망 SIP(CTA/CQ, UTP)는 단순히 NBBO만 계산하는 계산기가 아니라, 모든 참가 거래소의 최우선 호가(BBO)를 하나로 묶어 시장 전체에 분배하는 **통합 시세 배포망(Consolidated Quotation System)**입니다(`Rule 602` 전송 의무, `Rule 603` 통합 브로드캐스팅 의무).' },
        {
          type: 'flow',
          title: 'SIP 메시지 처리 2계층 구조 (예: Cboe BYX 호가 변경)',
          steps: [
            { badge: 'INBOUND', title: '거래소 BBO 변동 전송', detail: 'BYX Bid `$99.80(200주)` / Offer `$100.20(400주)` 갱신 패킷이 SIP에 도착.' },
            { badge: '① 항상 배포', title: 'Participant BBO Message', detail: 'NBBO 밖 가격이라도 무조건 실시간 브로드캐스팅 ("BYX 자체 1등 호가 갱신").', highlight: true },
            { badge: '② 조건부 배포', title: 'NBBO Quote 연산 메시지', detail: 'Case A(전국 1등 영향 없음): NBBO 미발행 / Case B(전국 1등 갱신됨): ① + ② 신규 NBBO 요약 즉시 배포.' }
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: NBBO가 아닌 비(非)NBBO 호가도 브로드캐스팅하는 이유 & Tied Quote 처리',
          body: [
            '**비NBBO 배포 이유**: ① **SOR의 차순위 호가(Depth-of-Book) 재구성** (`A $100.00 1,000주 → B $99.95 2,000주 → C $99.90 2,000주` 전국 뎁스 조립), ② **Locked/Crossed Market 모니터링 및 FINRA 규정 위반 감시**.',
            '**동일 최우선 가격(Tied Quote) 처리 3계층**:',
            '• **① SIP 단일 BBO 레코드**: 가장 먼저 제시한 거래소(**Time Priority**)의 Participant ID를 대표로 표기하고 수량은 **합산(Aggregate Size)** 표기',
            '• **② SIP 개별 거래소 호가 스트림**: 브로커 시세 수신 엔진(Ticker Plant)이 개별 전문(Nasdaq 200주, NYSE 300주, Cboe 100주)으로 로컬 **Consolidated Montage** 테이블 빌드',
            '• **③ 직접 시세망(Direct Feeds)**: 레이턴시 민감 기관/SOR이 Nasdaq TotalView·NYSE Integrated Feed로 자체 **Synthetic NBBO** 연산 후 마이크로초 단위 Order Sweeping'
          ]
        },
        { type: 'lab', labId: 'lab-nbbo-tie' },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: 개장/재개 직후 NBBO 산출 통제 & Rule 611(b) 5대 예외',
          body: [
            '**1. SIP 차원 Opening NBBO 통제**: ① **주상장 거래소 개장 신호 대기**(09:30이 되어도 Opening Auction 완료 전 정규장 NBBO 산출 보류), ② **Crossed/Locked 자동 해소 및 상태 플래그**(Rule 611(b)(4) 적용으로 교착 상태 없이 자사 북 즉시 소화 유도).',
            '**2. Rule 611(b) Trade-through 5대 예외**: ① Single-Priced Opening/Reopening/Closing Auction, ② Crossed Market, ③ Flickering Quotes(직전 1초 이내), ④ Self-Help(응답 1초 초과 시 자율 제외 선언), ⑤ ISO.'
          ]
        },

        { type: 'h3', text: '4.2 SOR (Smart Order Routing) — Taker vs. Maker 전략' },
        {
          type: 'table',
          caption: 'SOR의 Taker Order vs. Maker Order 라우팅 원칙 비교',
          headers: ['구분', 'Taker Order (즉시 체결 가능한 Market/Limit)', 'Maker Order (타방 NBBO와 체결 불가능한 Limit)'],
          rows: [
            ['핵심 질문', '"어느 거래소가 타방 NBBO를 제시하며, **리베이트를 주거나 Taker Fee가 가장 적은 곳**은 어디인가?"', '"어느 거래소 **자방 호가 대기열이 가장 짧아** 독성 주문에 당하지 않고 안전하게 체결될 확률이 높은가?"'],
            ['강제 옵션', '**IOC / FAK** (Immediate or Cancel / Fill and Kill): 즉시 체결 수량만 체결, 잔량 소멸', '**Post-Only / Add-Only**: 타방 NBBO와 겹치면 자동 취소하거나 1틱 뒤로 Price Slide'],
            ['라우팅 우선순위', '**1단계 Dark-First**: ① 브로커 내부화/Wholesaler Ping → ② 브로커·ATS 다크풀 Midpoint Crossing\n**2단계 Lit Sweep (Rule 611)**: ① **인버티드 거래소**(Taker 리베이트 수취) → ② **플랫 피 거래소**(저가 고정) → ③ **메이커-테이커**(법정 최고 Take Fee). 다중 거래소 동시 타격 시 **ISO + Latency Pacing** 활용', '수식: `Routing Score = Fill Probability − Adverse Selection Risk − Execution Cost`\n• **자방 NBBO와 동일 가격**: 큐 포지션+체결 속도(인버티드 시장가 유입 높음)+수수료+기회비용 종합\n• **자방 NBBO보다 우선 가격**: 단독 NBBO이므로 큐 고려 불필요 → 신규 호가 유입속도+수수료+기회비용\n• **자방 NBBO보다 열위 가격**: 단기 체결 확률 낮음 → **리베이트가 가장 높은 거래소** 선택']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: SOR(자동주문전송시스템)',
          us: [
            '16개+ 정규거래소 + 40개+ ATS + 다수 Wholesaler를 대상으로 Dark-First → Lit Sweep(Inverted→Flat→Maker-Taker) + ISO 다층 라우팅',
            'Maker/Taker 별도 리베이트 및 Queue Position 기반 Routing Score 고도화'
          ],
          kr: [
            'KRX와 NXT **2개 정규·대체 Lit 시장**(정규장 및 2026년 9월 KRX 애프터마켓 신설 이후 `16:00~20:00` 장후 경쟁 구간 포함) 간 최선집행 기준(총비용·가격·체결가능성)에 따라 증권사 SOR(코스콤 K-SOR 등 활용)이 자동 배분',
            'NXT·KRX 간 Maker/Taker 차등 수수료 경쟁은 진행 중이나, 미국식 다크풀·ISO·리베이트 환급(Inverted) 구조가 없어 라우팅 의사결정 트리가 간결하고 투명'
          ],
          takeaway: '한국 증권사 SOR은 "KRX vs NXT 2원 최적화", 미국 SOR은 "수수료/리베이트 + 다크풀 + 물리 지연 동기화(ISO) 초정밀 최적화"가 핵심입니다.'
        }
      ]
    }
  ]
});
