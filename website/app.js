(function () {
  'use strict';

  const DATA = window.US_CAPITAL_MARKET_DATA;
  if (!DATA || !Array.isArray(DATA.chapters)) {
    console.error('US_CAPITAL_MARKET_DATA가 로드되지 않았습니다.');
    return;
  }

  /* =========================================================
     STORAGE KEYS & STATIC DOMAIN METADATA
     ========================================================= */
  const STORAGE = {
    theme: 'uscm-theme',
    fontSize: 'uscm-font-size',
    completed: 'uscm-completed',
    bookmarks: 'uscm-bookmarks',
    readMode: 'uscm-read-mode',
    quizAnswers: 'uscm-quiz-answers',
    lastChapter: 'uscm-last-chapter',
    flashKnown: 'uscm-flash-known',
    memos: 'uscm-chapter-memos',
    tzMode: 'uscm-tz-mode',
    focusMode: 'uscm-focus-mode'
  };

  const PART_META = [
    {
      key: 'Part I',
      title: 'Part I · 법규 및 시장 규제 체계',
      badgeClass: 'badge-blue',
      desc: 'U.S.C.·C.F.R. 위계, 4대 연방 증권법, Reg NMS 4대 조항 및 Reg ATS 공시'
    },
    {
      key: 'Part II',
      title: 'Part II · 시장 참여자 및 거래 인프라',
      badgeClass: 'badge-teal',
      desc: 'SEC·CFTC·FINRA 감독 구도, 17개 정규거래소·SIP, ATS·Dark Pool, DTCC 청산결제'
    },
    {
      key: 'Part III',
      title: 'Part III · Order Flow 및 SOR 라우팅',
      badgeClass: 'badge-purple',
      desc: '리테일 PFOF·내부화, 기관 Algo·ISO, 패시브 ETF·HFT 레이턴시 전쟁, SOR 엔진'
    },
    {
      key: 'Part IV',
      title: 'Part IV · 트레이딩 룰 및 시·종가 결정',
      badgeClass: 'badge-amber',
      desc: 'MWCB·LULD 가격안정장치, Nasdaq Opening/Closing Cross, NYSE D-Order·Parity'
    }
  ];

  const STUDY_TRACKS = [
    {
      id: 'track-core',
      badge: 'TRACK A · 입문 코어',
      badgeCls: 'badge-blue',
      title: '미국 시장 전체 구조 핵심 완주 (6챕터)',
      desc: '미국 증권법 위계부터 정규거래소·다크풀 분절 구조, 리테일 PFOF, 서킷브레이커까지 가장 중요한 뼈대만 빠르게 관통합니다.',
      chapters: ['ch01', 'ch03', 'ch05', 'ch06', 'ch08', 'ch12']
    },
    {
      id: 'track-quant',
      badge: 'TRACK B · 트레이딩 · 퀀트',
      badgeCls: 'badge-purple',
      title: '기관 SOR · HFT · 시종가 경매 심화 (7챕터)',
      desc: '메이커-테이커 수수료 경제학, VWAP/ISO 알고리즘, 마이크로웨이브 차익거래, Nasdaq Cross 및 NYSE D-Order·Parity를 집중 해부합니다.',
      chapters: ['ch03', 'ch05', 'ch09', 'ch10', 'ch11', 'ch13', 'ch14']
    },
    {
      id: 'track-reg',
      badge: 'TRACK C · 법규 · 청산 인프라',
      badgeCls: 'badge-teal',
      title: '연방 증권법 · 감독기구 · DTCC 청산 (6챕터)',
      desc: '1933·1934·1940년 법과 Reg NMS/ATS 조문 체계, SEC·CFTC·FINRA 관할, DTCC(NSCC CNS 98% 상쇄·DTC) 결제 구조를 다룹니다.',
      chapters: ['ch01', 'ch02', 'ch03', 'ch04', 'ch07', 'ch12']
    }
  ];

  const PLUMBING_STAGES = [
    {
      step: '01',
      title: '주문 발생 (4대 투자 주체)',
      sub: 'Retail · 기관 PM · 패시브 인덱스 ETF · HFT Prop',
      badge: 'Order Origination',
      kicker: 'STAGE 01 · ORDER FLOW ORIGIN',
      metrics: [
        { label: '패시브 종가 집중도', val: '일거래 6.5~8.5%' },
        { label: 'HFT 호가 취소율', val: '98% 이상' }
      ],
      bullets: [
        '리테일 개인 주문은 비정보성(Uninformed) 특성이 강해 도매상의 내부화 타깃이 됩니다.',
        '대형 기관(뮤추얼펀드·연기금)은 정보 누출과 슬리피지를 막기 위해 모 주문(Parent Order)을 수백 개로 분할합니다.',
        '패시브 ETF는 추적 오차(Tracking Error = 0)를 위해 16:00 주상장 거래소 종가 경매에 집중합니다.'
      ],
      chapters: ['ch08', 'ch09', 'ch10'],
      lab: 'lab-flow'
    },
    {
      step: '02',
      title: '브로커 · EMS 알고리즘 · SOR 라우팅 계층',
      sub: 'VWAP/TWAP/POV/IS 슬라이싱 · Dark-First · ISO 발사',
      badge: 'Rule 605 · 606 · 611',
      kicker: 'STAGE 02 · ALGORITHMIC & SMART ROUTING',
      metrics: [
        { label: '최선집행 감독 규정', val: 'FINRA Rule 5310' },
        { label: '라우팅·PFOF 공시', val: 'Reg NMS Rule 606' }
      ],
      bullets: [
        '리테일 브로커는 PFOF 및 가격 개선율(Price Improvement) 기반으로 도매상에 주문을 배분합니다.',
        '기관 SOR은 흔적이 남지 않는 Dark Pool 중간가를 먼저 탐색(Dark-First Waterfall)한 뒤 잔량만 Lit 시장으로 보냅니다.',
        '복수 가격대를 즉시 쓸어 담아야 할 때는 Rule 611 예외 플래그인 ISO를 다중 거래소에 동시 전송합니다.'
      ],
      chapters: ['ch03', 'ch09', 'ch11'],
      lab: 'lab-nbbo'
    },
    {
      step: '03',
      title: '장외 체결 생태계 (Wholesaler OTC & 40+ ATS)',
      sub: 'Citadel·Virtu 내부화(35~38%) · Dark Pool·ECN(11~14%)',
      badge: '시장 점유율 46~52%',
      kicker: 'STAGE 03 · OFF-EXCHANGE EXECUTION',
      metrics: [
        { label: 'OTC 도매 내부화', val: '35 ~ 38%' },
        { label: 'ATS (다크풀·ECN)', val: '11 ~ 14%' }
      ],
      bullets: [
        '도매상은 Cream-Skimming으로 무정보성 Clean Flow만 자기자본으로 흡수하고 독성 주문은 정규거래소로 외부화합니다.',
        'NMS 주식을 거래하는 ATS는 Form ATS-N을 공개해야 하며, 종목별 ADTV 5% 초과 시 호가 공개·공정 접근 의무가 검토됩니다.',
        '장외 체결 내역은 10초 이내(실무 1~2ms) FINRA TRF에 보고되어 통합 테이프(Venue Code D)에 집계됩니다.'
      ],
      chapters: ['ch03', 'ch06', 'ch08'],
      lab: 'lab-pfof'
    },
    {
      step: '04',
      title: '17개 정규거래소 (Lit Market & 수수료 경쟁)',
      sub: 'ICE/NYSE · Nasdaq · Cboe · IEX/MEMX 멀티 북 체제',
      badge: 'Exchange Act §6 SRO',
      kicker: 'STAGE 04 · NATIONAL SECURITIES EXCHANGES',
      metrics: [
        { label: 'Take Fee 법정 상한', val: '30 mil ($0.0030)' },
        { label: '대형 거래소 비거래 수익', val: '64 ~ 70%' }
      ],
      bullets: [
        '메이커-테이커(리베이트 지급), 인버티드(Taker 리베이트·짧은 대기열), 플랫 피/스피드범프(IEX 350μs) 모델이 공존합니다.',
        'ICE(NYSE)·Nasdaq 수익의 핵심은 체결 수수료가 아니라 마켓 데이터(Direct Feed)·코로케이션·상장 수수료입니다.',
        '모든 정규거래소는 최우선 호가(BBO)를 실시간으로 SIP에 전송하여 전국 NBBO 산출에 참여합니다.'
      ],
      chapters: ['ch05', 'ch06'],
      lab: 'lab-pfof'
    },
    {
      step: '05',
      title: '통합 시세 · 가격안정화 · 상장거래소 시종가 경매',
      sub: 'SIP NBBO · MWCB/LULD · Nasdaq Cross vs NYSE DMM/D-Order',
      badge: 'Prime Listing 독점',
      kicker: 'STAGE 05 · MARKET DATA, STABILITY & AUCTIONS',
      metrics: [
        { label: 'MWCB 서킷브레이커', val: '-7% / -13% / -20%' },
        { label: 'LULD 경계 지속 기준', val: '15초 → 5분 정지' }
      ],
      bullets: [
        '미국은 일일 상하한가가 없는 대신 직전 5분 VWAP 기반 동적 LULD 밴드와 S&P 500 기준 MWCB로 급변동을 제어합니다.',
        '시가·종가 경매 중에도 타 거래소·ATS 접속매매가 중단 없이 병렬 진행됩니다.',
        'Nasdaq은 100% 전자 알고리즘(Late LOC Sliding·EP 4단계), NYSE는 DMM 수동 조율과 D-Order·Parity(1/N) 하이브리드 구조입니다.'
      ],
      chapters: ['ch04', 'ch12', 'ch13', 'ch14'],
      lab: 'lab-auction'
    },
    {
      step: '06',
      title: 'T+1 중앙청산 · 다자간 차감 · 예탁결제 (DTCC)',
      sub: 'NSCC(Novation · CNS 98% 상쇄) · FICC · DTC(DVP)',
      badge: 'Post-Trade Plumbing',
      kicker: 'STAGE 06 · CLEARING, NETTING & SETTLEMENT',
      metrics: [
        { label: 'CNS 다자간 상쇄율', val: '98% 이상' },
        { label: '청산 회원 계층', val: 'GCM · DCM · NCM' }
      ],
      bullets: [
        '체결 즉시 NSCC가 매수자·매도자 사이에 법적 당사자로 개입(Novation)해 거래상대방 파산 위험을 차단합니다.',
        '전 시장 체결 물량의 98% 이상을 CNS로 상계하여 결제일(T+1) 실제 증권·현금 이동 규모를 약 2%로 압축합니다.',
        '자본력이 부족한 중소 증권사(NCM)는 대형 종합청산회원(GCM)을 대리인으로 삼아 청산소에 간접 접속합니다.'
      ],
      chapters: ['ch07'],
      lab: null
    }
  ];

  const TIMELINE_MILESTONES = [
    {
      et: '20:00',
      mins: 20 * 60,
      short: 'Overnight 개시',
      title: '20:00 ET — Overnight 야간 대체거래 세션 개시',
      tag: 'Blue Ocean ATS',
      tagCls: 'badge-purple',
      chapterId: 'ch06',
      nasdaq: { status: '장 종료', cls: 'badge-blue', desc: '정규·애프터마켓 종료 상태. 다음 날 04:00 Early Pre-Market 전까지 휴장.' },
      nyse: { status: '장 종료', cls: 'badge-blue', desc: '전산장 및 플로어 휴장 상태.' },
      other: { status: 'BOATS 단독 가동', cls: 'badge-emerald', desc: 'Blue Ocean ATS가 20:00~04:00 ET 야간 세션을 운영하며 아시아(한국 주간거래) 리테일 호가를 매칭.' },
      reg: { status: 'LULD · Rule 611 미적용', cls: 'badge-amber', desc: 'SIP NBBO 미산출 시간대이므로 LULD 가격제한 밴드 및 Trade-through 금지 의무 미적용.' }
    },
    {
      et: '04:00',
      mins: 4 * 60,
      short: 'Pre-Market 개시',
      title: '04:00 ET — Early Pre-Market 시간외 접속매매 개시',
      tag: 'Extended Hours',
      tagCls: 'badge-teal',
      chapterId: 'ch13',
      nasdaq: { status: 'Pre-Market 오픈', cls: 'badge-emerald', desc: '04:00부터 프리마켓 지정가 접속체결 시작 및 시·종가(MOO/LOO/MOC/LOC) 사전 주문 접수 개시.' },
      nyse: { status: 'NYSE Arca 오픈', cls: 'badge-teal', desc: '자매 전자거래소 NYSE Arca는 04:00 조기 개장, 본장(XNYS) 옥션 게이트웨이는 06:30 오픈.' },
      other: { status: 'ECN · ATS 접속매매', cls: 'badge-emerald', desc: 'Cboe EDGX 등 주요 전자 거래소 프리마켓 접속체결 개시 (유동성이 얇아 지정가 주문 중심).' },
      reg: { status: 'LULD 미적용', cls: 'badge-amber', desc: '정규장(09:30) 전이므로 LULD 밴드 및 MWCB 서킷브레이커 미적용.' }
    },
    {
      et: '08:00',
      mins: 8 * 60,
      short: 'NYSE OIB · D-Order',
      title: '08:00 ~ 08:30 ET — NYSE 시가 불균형(OIB) 송출 & D-Order 오픈',
      tag: 'NYSE Pre-Open',
      tagCls: 'badge-blue',
      chapterId: 'ch14',
      nasdaq: { status: '사전 접수 중', cls: 'badge-teal', desc: 'MOO/LOO/OIO 자유 접수·정정·취소 가능 (NOII 불균형 정보는 09:25부터 배포).' },
      nyse: { status: '08:00 OIB · 08:30 D-Order', cls: 'badge-emerald', desc: '08:00부터 매 1초 간격 OIB 송출 개시. 08:30부터 Floor Broker D-Order 및 DMM Interest 입력 오픈.' },
      other: { status: 'Pre-Market 활발화', cls: 'badge-emerald', desc: '거시경제 지표(08:30 ET 고용·CPI 등) 발표와 맞물려 프리마켓 거래량 급증.' },
      reg: { status: 'D-Order 스텔스 개시', cls: 'badge-purple', desc: 'NYSE D-Order는 재량 범위 내에서 불균형 상쇄 방향으로만 조용히 반영되며 전체 물량 비공개.' }
    },
    {
      et: '09:28',
      mins: 9 * 60 + 28,
      short: 'Nasdaq 시가 1차 컷오프',
      title: '09:25 NOII 개시 → 09:28:00 ET Nasdaq Opening 1차 컷오프',
      tag: 'Lock-in & Sliding',
      tagCls: 'badge-amber',
      chapterId: 'ch13',
      nasdaq: { status: 'MOO 차단 · 취소 잠금', cls: 'badge-danger', desc: '09:25부터 1초 간격 NOII 송출. 09:28 정각 MOO 신규 차단, 기존 시가 주문 취소·정정 전면 잠금, Late LOO Price Sliding 발동.' },
      nyse: { status: 'MOO/LOO 계속 허용', cls: 'badge-emerald', desc: 'NYSE는 개장 전까지(09:30 직전) MOO/LOO 접수가 비교적 유연하며 D-Order 신규·정정 지속 가능.' },
      other: { status: 'Pre-Market 접속 지속', cls: 'badge-teal', desc: '상장거래소 시가 경매 준비와 무관하게 타 거래소·ATS 프리마켓 접속매매 지속.' },
      reg: { status: 'Spoofing 원천 차단', cls: 'badge-blue', desc: '취소 잠금(Lock-in)과 Late LOO 가격 강제 슬라이딩으로 개장 직전 허수 호가 교란 방지.' }
    },
    {
      et: '09:29:55',
      mins: 9 * 60 + 29,
      short: '시가 최종 컷오프',
      title: '09:29:30 Nasdaq LOO 마감 · 09:29:55 NYSE D-Order Unmasked',
      tag: 'State Transition',
      tagCls: 'badge-danger',
      chapterId: 'ch14',
      nasdaq: { status: '09:29:30 LOO 차단', cls: 'badge-danger', desc: '09:29:30부터 Late LOO마저 차단되고 오직 불균형 해소용 OIO(Opening Imbalance Only) 신규만 허용.' },
      nyse: { status: '09:29:55 D-Order 승격', cls: 'badge-danger', desc: '개장 5초 전 D-Order 취소·정정 잠금 및 재량 한도 가격의 확정 지정가(Firm Limit)로 승격되어 OIB에 전량 공개.' },
      other: { status: '연속매매 전환 대기', cls: 'badge-teal', desc: '전 시장 SOR 및 HFT 엔진이 개장 불균형 피드(NOII/OIB)를 연산하며 09:30 포지션 준비.' },
      reg: { status: '투명성 전환 완료', cls: 'badge-purple', desc: '숨어 있던 Floor Broker 조건부 유동성이 마지막 5초 동안 시장 전체에 투명하게 공표됨.' }
    },
    {
      et: '09:30',
      mins: 9 * 60 + 30,
      short: '정규장 개장 (Open)',
      title: '09:30:00 ET — 정규장 개장 (Opening Cross / Hybrid Open) & LULD 개시',
      tag: 'Regular Market Open',
      tagCls: 'badge-emerald',
      chapterId: 'ch13',
      nasdaq: { status: '09:30:00 정각 Cross', cls: 'badge-emerald', desc: 'EP 4단계 알고리즘으로 09:30 정각 공식 시가(NOOP) 산출 후 즉시 정규장 접속매매 돌입.' },
      nyse: { status: 'Direct / Manual Open', cls: 'badge-amber', desc: '요건 충족 시 자동 개장하나, 불균형·Collar 이탈 시 DMM이 Pre-Opening Indication을 내고 수분간 지연(Delayed Open) 가능.' },
      other: { status: '전 거래소 병렬 접속매매', cls: 'badge-emerald', desc: '한국 KRX와 달리 NYSE 상장종목 시가가 지연되는 중에도 타 거래소·ATS에서는 09:30부터 접속매매 정상 진행!' },
      reg: { status: 'LULD 2배 밴드 · Rule 611', cls: 'badge-blue', desc: '09:30~09:45 개장 변동성을 고려해 LULD 가격 밴드 폭 2배(Tier 1 ±10%) 적용, SIP NBBO 및 Rule 611 전면 가동.' }
    },
    {
      et: '09:45',
      mins: 9 * 60 + 45,
      short: '정규 LULD 1배 구간',
      title: '09:45 ~ 15:25 ET — 정규 연속매매 & 표준 LULD 1배 밴드 가동',
      tag: 'Core Continuous',
      tagCls: 'badge-blue',
      chapterId: 'ch12',
      nasdaq: { status: '연속매매 (Maker-Taker)', cls: 'badge-emerald', desc: '정규 오더북 연속매매 및 Closing 주문 사전 접수 진행.' },
      nyse: { status: '연속매매 (Parity/DMM)', cls: 'badge-emerald', desc: '정규 연속매매 및 Floor Broker D-Order 사전 입력 진행.' },
      other: { status: 'Dark · Wholesaler · Lit', cls: 'badge-emerald', desc: '리테일 내부화, 기관 VWAP/Dark-First Waterfall, HFT CME-NJ 마이크로웨이브 차익거래 활발. (14:00경 장중 유동성 공동화 발생)' },
      reg: { status: 'LULD 1배 · MWCB 활성', cls: 'badge-blue', desc: 'Tier 1 ±5% / Tier 2 ±10% 표준 밴드 적용. 밴드 경계 15초 지속 시 5분 단일가 정지. MWCB 1·2·3단계 모두 발동 가능.' }
    },
    {
      et: '15:25',
      mins: 15 * 60 + 25,
      short: 'MWCB L1·L2 해제',
      title: '15:25:00 ET — MWCB Level 1(-7%) · Level 2(-13%) 발동 마감 시한',
      tag: 'MWCB Cutoff',
      tagCls: 'badge-amber',
      chapterId: 'ch12',
      nasdaq: { status: '연속매매 지속', cls: 'badge-emerald', desc: '종가 경매 집중 시간대를 앞두고 유동성 점증.' },
      nyse: { status: '연속매매 지속', cls: 'badge-emerald', desc: '종가 경매 참여 물량 사전 집결.' },
      other: { status: '전 플랫폼 정상 가동', cls: 'badge-emerald', desc: '장 마감 리밸런싱을 앞둔 기관·차익거래 포지션 조정.' },
      reg: { status: 'MWCB L1/L2 비활성화', cls: 'badge-amber', desc: '15:25 이후에는 종가 산출 방해를 막기 위해 S&P 500이 -7%·-13% 하락해도 15분 정지 미발동 (단, -20% Level 3 당일 즉시 종료는 유효).' }
    },
    {
      et: '15:50',
      mins: 15 * 60 + 50,
      short: '15:50 종가 Lock-in',
      title: '15:50:00 ET — 종가 1차 컷오프(Lock-in) · NOII/CIB 1초 송출 · LULD 병합 구간',
      tag: 'Closing Lock-in',
      tagCls: 'badge-danger',
      chapterId: 'ch13',
      nasdaq: { status: '취소 잠금 · NOII 개시', cls: 'badge-danger', desc: '기존 MOC/LOC 취소·정정 전면 금지! 매 1초 NOII 불균형 송출 개시. (MOC 신규 제출은 15:55까지 허용)' },
      nyse: { status: 'MOC/LOC 차단 · CIB 개시', cls: 'badge-danger', desc: '15:50 정각 일반 MOC/LOC 신규·정정·취소 모두 차단! 매 1초 CIB 송출 개시. 단, Floor Broker D-Order는 여전히 자유 허용!' },
      other: { status: '연속매매 병렬 진행', cls: 'badge-emerald', desc: 'NOII/CIB에서 대규모 불균형 공시 시 차익거래자들이 장중 Lit 시장과 종가 경매 간 Closing Imbalance Arbitrage 수행.' },
      reg: { status: 'LULD Cross/Halt 병합', cls: 'badge-purple', desc: '15:35부터 LULD 밴드 2배 확대. 특히 15:50~16:00 사이 LULD 정지 발동 시 장중 재개 없이 Closing Cross/Auction으로 직행 병합!' }
    },
    {
      et: '15:55',
      mins: 15 * 60 + 55,
      short: 'Nasdaq MOC 마감',
      title: '15:55:00 ET — Nasdaq MOC 전면 차단 & Late LOC Price Sliding 가동',
      tag: 'Price Sliding',
      tagCls: 'badge-amber',
      chapterId: 'ch13',
      nasdaq: { status: 'MOC 마감 · Late LOC 슬라이딩', cls: 'badge-amber', desc: 'MOC 신규 접수 종료. 15:55~15:58 진입 Late LOC는 기준 상·하한선 안쪽으로 가격이 강제 재조정(Price Sliding)됨.' },
      nyse: { status: 'CO · D-Order 활성', cls: 'badge-teal', desc: '일반 MOC/LOC는 이미 잠긴 상태이며 CO(불균형 상쇄) 및 Floor Broker D-Order 스텔스 조율 지속.' },
      other: { status: '장중 막판 거래 급증', cls: 'badge-emerald', desc: '하루 중 장중 연속매매 스프레드가 가장 좁아지고 체결량이 폭발하는 구간.' },
      reg: { status: '종가 왜곡 방어', cls: 'badge-blue', desc: '마감 5분 전 공격적 지정가로 종가를 급격히 흔드는 행위를 엔진 차원에서 자동 억제.' }
    },
    {
      et: '15:58',
      mins: 15 * 60 + 58,
      short: '15:58~15:59:50 마감 직전',
      title: '15:58 Nasdaq LOC 마감 & NYSE Reg Imbalance → 15:59:50 D-Order 공개 승격',
      tag: 'Final Cutoff',
      tagCls: 'badge-danger',
      chapterId: 'ch14',
      nasdaq: { status: '15:58 LOC 차단 (CIO만 허용)', cls: 'badge-danger', desc: '15:58부터 모든 LOC 신규 차단. 16:00까지 오직 불균형 반대 방향 CIO(Closing Imbalance Only) 신규만 허용.' },
      nyse: { status: '15:58 상쇄 제한 · 15:59:50 공개', cls: 'badge-danger', desc: '15:58 Regulatory Imbalance 확정 후 불균형 상쇄 방향만 허용. 15:59:50(10초 전) D-Order 전면 차단 및 확정 지정가로 공개 승격!' },
      other: { status: 'HFT 재고 청산 (Flat)', cls: 'badge-teal', desc: 'HFT 마켓메이커들이 오버나이트 리스크 회피를 위해 포지션을 0(Flat)으로 정리.' },
      reg: { status: '최종 수급 수렴', cls: 'badge-purple', desc: 'NYSE는 15:59:50 이후 오직 DMM Interest(불균형 해소 방향)와 CO만 최종 투입 가능.' }
    },
    {
      et: '16:00',
      mins: 16 * 60,
      short: '16:00 공식 종가 · 애프터',
      title: '16:00:00 ET — 공식 종가 단일가 확정 (NOCP / NYSE Close) & 애프터마켓 전환',
      tag: 'Official Close',
      tagCls: 'badge-emerald',
      chapterId: 'ch14',
      nasdaq: { status: '16:00 정각 NOCP 확정', cls: 'badge-emerald', desc: 'EP 4단계 규칙 + 동일가 시간 우선순위로 수백만 주 일괄 체결(일거래 6.5~8.5%). 즉시 애프터마켓(~20:00) 전환.' },
      nyse: { status: 'Parity(1/N) · Manual 가능', cls: 'badge-amber', desc: '동일가에서 Book·각 Floor Broker·DMM을 1/N 균등 배분(Parity). MOC 잔량·DMM 개입 시 16:00 이후 수십 초~수분 수동 마감 진행.' },
      other: { status: '16:00~20:00 After-Market', cls: 'badge-teal', desc: '실적 발표(어닝) 직후 시간외 전자 접속매매 진행. 20:00 ET부터 다시 Blue Ocean Overnight 세션 연결.' },
      reg: { status: 'T+1 NSCC CNS 청산 이관', cls: 'badge-blue', desc: '16:00 종료와 함께 LULD 해제. 당일 전 시장 체결 내역은 DTCC 산하 NSCC CNS로 집중되어 98%+ 다자간 상쇄 후 익일(T+1) 결제.' }
    }
  ];

  const KRX_COMPARISON_DATA = [
    {
      cat: '법규 · 감독',
      title: '1. 기본 자본시장 법제 구조',
      ch: 'ch01',
      kr: '단일 통합법주의 — 2009년 제정 「자본시장과 금융투자업에 관한 법률」 하나가 발행·유통·펀드·자문·파생을 포괄 규율.',
      us: '연방 단행법주의 — 1933년 증권법(발행), 1934년 거래소법(유통·SRO), 1940년 투자회사/자문업법이 독립 존재 + 17 C.F.R. SEC 행정규칙 결합.',
      insight: '미국은 현물 증권(Title 15 · SEC)과 주가지수선물(Title 7 · CFTC)의 근거 법률 자체가 분리되어 있습니다.'
    },
    {
      cat: '법규 · 감독',
      title: '2. 감독기구 및 자율규제(SRO) 위상',
      ch: 'ch04',
      kr: '금융위원회·금융감독원 중심 공적 감독 + 한국거래소(KRX) 시장감시위원회 및 금융투자협회.',
      us: 'SEC(주식·채권) · CFTC(선물·스왑) 이원 연방 감독 아래, 민간 비영리 FINRA가 3,400+ 브로커 및 장외(OTC/ATS)를 직접 검사·제재.',
      insight: '미국 거래소들은 영리 상장기업이면서 동시에 Exchange Act Section 6상 자율규제기구(SRO) 권한을 행사합니다.'
    },
    {
      cat: '거래소 · 시세',
      title: '3. 시장 분절도 및 장외 체결 비중',
      ch: 'ch06',
      kr: 'KRX 중심 집중시장에서 넥스트레이드(NXT) 복수시장 체제로 이행 초기. 장외 비공개 체결 비중 제한적.',
      us: '17개 정규거래소(~50%) + 도매상 OTC 내부화(35~38%) + 40여 개 ATS 다크풀/ECN(11~14%)으로 극도로 분절된 다층 경쟁 시장.',
      insight: '미국 주식 거래대금의 절반 가까이가 정규 거래소 호가창 밖(OTC + ATS)에서 체결됩니다.'
    },
    {
      cat: '거래소 · 시세',
      title: '4. 전국 최우선호가(NBBO) 및 시세 이원화',
      ch: 'ch05',
      kr: '단일/소수 거래소 호가창 기반 통합 시세 조회가 직관적이며 공공-사설 시세 속도 격차가 상대적으로 작음.',
      us: '법정 공공 통합시세(SIP: CTA/UTP)가 전국 NBBO를 산출하나, 기관·HFT는 수백 μs 빠른 고가 직결 피드(Direct Feed)로 Synthetic NBBO를 자체 연산.',
      insight: '이 속도 격차를 줄이기 위해 SEC는 경쟁 통합자 및 Round Lot 세분화를 담은 MDI Rule 개혁을 추진 중입니다.'
    },
    {
      cat: '주문 · 수수료',
      title: '5. 리테일 위탁수수료와 PFOF 생태계',
      ch: 'ch08',
      kr: '증권사 위탁매매 수수료 기반(저가 수수료 경쟁) + 주문은 거래소/대체거래소 공개 호가창으로 전송 원칙(PFOF 금지).',
      us: 'Zero-Commission($0 수수료) 모델 — 브로커가 개인 Clean Flow를 Citadel·Virtu 등 도매상에 넘기고 PFOF 리베이트를 수취.',
      insight: '개인 투자자는 NBBO 대비 센트 미만 가격개선(Price Improvement)을 얻지만, 정규거래소 호가창에는 독성 주문 비중이 높아지는 딜레마가 발생합니다.'
    },
    {
      cat: '주문 · 수수료',
      title: '6. 거래소 체결 수수료 모델 (Rebate 경제학)',
      ch: 'ch05',
      kr: '매수자·매도자 모두에게 정률 거래수수료를 부과하는 단순 징수 구조.',
      us: '주당 정액(밀=$0.001) 기준 Maker-Taker(Maker 리베이트 지급), Inverted(Taker 리베이트 지급·대기열 단축), Flat-Fee(IEX)가 치열하게 경쟁.',
      insight: 'Reg NMS Rule 610에 의해 $1 이상 주식의 Taker 수수료는 주당 30밀($0.0030)을 넘을 수 없습니다.'
    },
    {
      cat: '주문 · 수수료',
      title: '7. 최소 호가단위(Tick Size) 및 Trade-Through 보호',
      ch: 'ch03',
      kr: '주가 구간별 차등 호가단위(1원~1,000원) 적용, 복수시장 최선집행의무(SOR) 적용.',
      us: 'Rule 612로 $1 이상 전 종목 일괄 $0.01 호가 게시 강제(장외 내부화 체결만 Sub-penny 허용). Rule 611로 타 시장 NBBO 무시 체결 금지(예외: ISO).',
      insight: '기관이 여러 거래소 물량을 동시 타격할 때는 발주자가 법적 책임을 지는 ISO 플래그로 Rule 611 검사를 면제받습니다.'
    },
    {
      cat: '경매 · 안정화 · 결제',
      title: '8. 가격안정화 장치 (상하한가 유무)',
      ch: 'ch12',
      kr: '전일 종가 대비 ±30% 일일 상하한가 존재 + 개별 종목 정적/동적 VI(2분 단일가) + 코스피/코스닥 CB(-8%/-15%/-20%).',
      us: '일일 상하한가 없음! 대신 직전 5분 VWAP 기준 실시간 LULD 밴드(경계 15초 지속 시 5분 정지) + S&P 500 MWCB(-7%/-13% 15:25전 15분 정지, -20% 종료).',
      insight: '미국에서는 15:50~16:00 장 마감 직전 LULD 정지가 걸리면 장중 재개 없이 종가 경매와 병합(Cross/Halt Merger)합니다.'
    },
    {
      cat: '경매 · 안정화 · 결제',
      title: '9. 시가 · 종가 단일가 경매와 접속매매 관계',
      ch: 'ch13',
      kr: '시가(08:30~09:00)·종가(15:20~15:30) 단일가 호가 접수 시간 동안 정규 접속체결이 전면 중단됨.',
      us: '주상장 거래소(Nasdaq/NYSE)가 시·종가 경매를 진행하는 동시간에도 자사 및 타 거래소·ATS의 접속매매가 1초도 끊기지 않고 병렬 지속!',
      insight: '또한 NYSE 종가 경매는 시간 우선 대신 Book·각 Floor Broker(D-Order)·DMM 간 Parity(1/N 균등 배분) 규칙을 적용합니다.'
    },
    {
      cat: '경매 · 안정화 · 결제',
      title: '10. 청산 · 차감 및 예탁결제 인프라',
      ch: 'ch07',
      kr: '한국거래소(KRX)가 청산(CCP) 기능을 수행하고 한국예탁결제원(KSD)이 예탁·결제 담당 (T+2 결제).',
      us: '시장 이용자 소유 지주사 DTCC 산하 NSCC(주식 CCP·Novation·CNS 98%+ 상쇄), FICC(국채·MBS), DTC(예탁·DVP) 전담 (T+1 결제).',
      insight: '미국은 GCM(종합청산회원)이 중소 증권사(NCM)의 청산·증거금 납부를 대행하는 다층 회원 구조가 발달해 있습니다.'
    }
  ];

  const LAB_CATALOG = [
    {
      id: 'lab-pfof',
      title: '1. PFOF · 거래소 수수료 구조 계산기',
      desc: 'NBBO 스프레드 위에서 도매상 내부화, Maker-Taker, Inverted, Flat-Fee(IEX)의 비용·수익을 비교합니다.',
      chapters: ['ch05', 'ch06', 'ch08']
    },
    {
      id: 'lab-nbbo',
      title: '2. 다중 거래소 NBBO · Rule 611 · ISO 스윕 시뮬레이터',
      desc: '5개 플랫폼 통합 호가창에 주문을 발사해 Dark-First SOR, ISO 동시 타격, 일반 단일거래소 주문의 체결·비용 차이를 실험합니다.',
      chapters: ['ch03', 'ch09', 'ch11']
    },
    {
      id: 'lab-auction',
      title: '3. Nasdaq · NYSE 시·종가 경매 시뮬레이터',
      desc: 'Nasdaq Late LOC Price Sliding·EP 4단계와 NYSE D-Order 스텔스·Parity 1/N 배분을 실험합니다.',
      chapters: ['ch13', 'ch14']
    },
    {
      id: 'lab-stability',
      title: '4. MWCB · LULD 가격안정장치 시뮬레이터',
      desc: 'S&P 500 급락 단계(MWCB)와 개별 종목 5분 VWAP 동적 가격 밴드(LULD) 발동 조건을 확인합니다.',
      chapters: ['ch12']
    },
    {
      id: 'lab-flow',
      title: '5. 5대 주체별 Order Flow 경로 추적기',
      desc: '리테일 Clean Flow, 기관 Dark-First, ISO 스윕, 패시브 종가, HFT 마이크로웨이브 선행매매 단계를 재생합니다.',
      chapters: ['ch10']
    }
  ];

  const FLOW_SCENARIOS = {
    'retail-clean': {
      title: '시나리오 1: 리테일 개인 투자자 소량 시장가 매수 (Clean Flow)',
      summary: 'Robinhood·Schwab 등 리테일 주문은 독성(Adverse Selection)이 낮아 정규 거래소(Lit)로 가지 않고 도매상(Wholesaler)에게 PFOF를 받고 넘겨져 장외 내부화(OTC)로 체결됩니다.',
      chapterId: 'ch08',
      steps: [
        { step: 'STEP 1 · 주문 접수', title: '개인 투자자 → Retail Broker', desc: '앱에서 Apple 100주 시장가 매수 제출. 고객 수수료 $0(Zero-Commission) 모델.', meta: 'Rule 606 공시 대상' },
        { step: 'STEP 2 · 독성 평가', title: 'Toxicity Scoring (Clean 판정)', desc: '소액·비정보성(Uninformed) 주문으로 판정되어 Cream-Skimming 필터를 통과(Clean Flow).', meta: 'Adverse Selection 극저' },
        { step: 'STEP 3 · 도매상 경매', title: 'Citadel · Virtu 라우팅 경쟁', desc: '수 밀리초 안에 복수 Wholesaler에 라우팅. 가장 큰 Price Improvement와 PFOF 제시처 낙찰.', meta: 'Sub-penny PI + PFOF' },
        { step: 'STEP 4 · OTC 내부화', title: '도매상 자기재고(Principal) 체결', desc: '정규 거래소 없이 NBBO Midpoint 부근 센트 미만 가격($50.025 등)으로 즉시 체결 후 마진 흡수.', meta: '장외 비중 35~38%' },
        { step: 'STEP 5 · 보고 및 청산', title: 'TRF 10초 보고 → SIP · NSCC', desc: 'FINRA TRF에 즉시 보고되어 Consolidated Tape에 기록되고, T+1 기준 NSCC CNS로 98%+ 상쇄 결제.', meta: 'DTCC CNS 98% 상쇄' }
      ]
    },
    'inst-dark': {
      title: '시나리오 2: 대형 기관(연기금) 10만 주 분할 매수 (Dark-First Waterfall)',
      summary: '시장 충격과 HFT 정보 누출을 막기 위해 Parent Order를 쪼갠 뒤 Dark Pool Midpoint에서 먼저 소진하고 남은 물량만 Lit 거래소에 분산합니다.',
      chapterId: 'ch09',
      steps: [
        { step: 'STEP 1 · 모주문 분할', title: 'Parent Order → EMS Algo 분할', desc: '10만 주를 VWAP/IS 알고리즘으로 수백 개의 소형 Child Order(100~300주)로 시간·거래량 분산.', meta: 'Information Leakage 차단' },
        { step: 'STEP 2 · Dark-First', title: 'IEX · ATS Dark Pool 중간가 탐색', desc: 'Lit 호가창에 올리기 전 UBS ATS, Sigma X2, IEX Midpoint 등에서 NBBO 중간가로 조용히 스윕.', meta: '0 슬리피지 · 비공개 체결' },
        { step: 'STEP 3 · Fee Waterfall', title: 'Inverted → Flat → Maker-Taker', desc: '남은 IOC 잔량은 Taker 리베이트를 주는 Inverted(BX·BYX)부터 훑은 뒤 Flat·전통 거래소 타격.', meta: 'Rule 610 Cap 30mil 준수' },
        { step: 'STEP 4 · Passive 대기', title: 'Post-Only / Midpoint Peg 안착', desc: '미체결 잔량은 Post-Only로 Maker 리베이트를 노리거나 IEX 350μs 보호막 아래 Midpoint Peg 대기.', meta: 'Routing Score 최적화' },
        { step: 'STEP 5 · 감사 추적', title: 'CAT (Consolidated Audit Trail)', desc: '모주문 생성부터 분할, 라우팅, 취소, 체결까지 나노/마이크로초 타임스탬프가 Rule 613 CAT DB에 기록.', meta: 'Reg NMS Rule 613' }
      ]
    },
    'inst-iso': {
      title: '시나리오 3: 호가 얇은 급등주 즉시 Sweep (ISO 동시 타격)',
      summary: '타 거래소 최우선 호가가 도망가는(Quote Fading) 위험 없이 여러 거래소의 복수 가격대를 동시에 쓸어 담기 위해 Rule 611(b)(5) 예외 주문인 ISO를 발사합니다.',
      chapterId: 'ch09',
      steps: [
        { step: 'STEP 1 · Direct 스캔', title: '다중 Lit 거래소 호가 잔량 파악', desc: '현재 NBO가 Nasdaq $100.00(300주), NYSE Arca $100.00(200주), Cboe BZX $100.01(500주)임을 SOR이 파악.', meta: 'Proprietary L2/L3 피드' },
        { step: 'STEP 2 · ISO 슬라이스', title: '거래소별 독립 Child ISO 생성', desc: '$100.02까지 1,000주 즉시 확보를 위해 3개 거래소로 보낼 독립 ISO 패킷을 1μs 내 생성.', meta: 'Intermarket Sweep Order' },
        { step: 'STEP 3 · Pacing 발사', title: '지연 동기화 동시 도착 전송', desc: '데이터센터 거리 차이를 보정(Pacing)해 3개 거래소 매칭 엔진에 동시 도착시켜 Quote Fading 차단.', meta: 'Race Condition 방지' },
        { step: 'STEP 4 · Rule 611 면제', title: '수신 거래소 Trade-Through 생략', desc: 'Cboe BZX는 ISO 플래그를 신뢰해 자체 라우팅 없이 $100.01을 즉시 Sweep. 법적 책임은 발주자 100%.', meta: 'Rule 611(b)(5)' },
        { step: 'STEP 5 · 잔량 즉시 취소', title: 'IOC (Sweep & Clear) 마무리', desc: '타 HFT에게 먼저 먹힌 잔량은 호가창에 남기지 않고 즉시 Cancel하여 흔적 최소화.', meta: 'Immediate-or-Cancel' }
      ]
    },
    'passive-moc': {
      title: '시나리오 4: 패시브 인덱스 ETF의 종가 추적 오차 0% 집행 (Closing Auction)',
      summary: 'S&P 500·Nasdaq 100 추종 ETF는 정확히 주상장 거래소 공식 종가(NOCP / NYSE Close)에 100% 체결되어야 Tracking Error가 0이 됩니다.',
      chapterId: 'ch13',
      steps: [
        { step: 'STEP 1 · 종가 주문 집결', title: 'MOC / LOC / Floor Broker D-Order', desc: '대량 설정·환매 물량을 장중 거래 대신 15:50 Lock-in 전 MOC 또는 NYSE Closing D-Order로 집결.', meta: '일거래 6.5~8.5% 집중' },
        { step: 'STEP 2 · 15:50 Lock-in', title: 'NOII / CIB 1초 송출 & 취소 잠금', desc: '15:50부터 매 1초 불균형·Paired Shares·예상 종가 공표. 스푸핑 차단을 위해 취소·정정 전면 잠금.', meta: 'NYSE D-Order 스텔스 유지' },
        { step: 'STEP 3 · 불균형 해소', title: 'Late LOC Sliding · CIO/CO 유입', desc: '불균형이 크면 차익거래자들이 잠금 이후 CIO(Nasdaq)·CO(NYSE)로 반대 물량을 공급해 스프레드 수취.', meta: 'Closing Imbalance Arb' },
        { step: 'STEP 4 · 15:59:50 전이', title: 'NYSE D-Order Unmasked & DMM', desc: 'NYSE는 15:59:50에 D-Order가 확정 지정가로 공개 전환되고, 불균형 심화 시 DMM이 Manual Close 지연.', meta: 'Nasdaq 정각 체결 원칙' },
        { step: 'STEP 5 · 16:00 단일가', title: '공식 종가 확정 및 Parity/시간 배분', desc: 'EP 4단계로 단일 종가 산출. 동일가 내 Nasdaq은 시간 우선, NYSE는 Book·각 Broker·DMM 간 Parity 1/N.', meta: 'Tracking Error = 0%' }
      ]
    },
    'hft-arbitrage': {
      title: '시나리오 5: CME 선물 급등에 반응한 HFT 150μs 현물 선행 매매',
      summary: '시카고(CME) 선물 급등 신호가 마이크로웨이브로 4.0ms 만에 뉴저지로 도착해, SIP보다 빠른 Direct Feed로 지체 호가(Stale Quote)를 타격합니다.',
      chapterId: 'ch10',
      steps: [
        { step: 'STEP 1 · CME 트리거', title: '시카고 Aurora 선물 엔진 급등', desc: '거시 지표·호재로 E-mini S&P 500 선물이 급등. CME 체결 패킷을 HFT 수신기가 즉각 포착.', meta: '1,200km 레이스 시작' },
        { step: 'STEP 2 · Microwave', title: '직선 마이크로웨이브 무선망 (4.0ms)', desc: '광케이블(6.5~7.0ms) 대신 빛 속도의 99%인 대기 중 직선 마이크로웨이브로 2.5ms 먼저 뉴저지 도착.', meta: '편도 4.0~4.1ms' },
        { step: 'STEP 3 · Direct Feed', title: 'Co-location + FPGA Synthetic NBBO', desc: 'SIP 지연(수백 μs~수 ms)을 기다리지 않고 거래소 직결 바이너리 피드로 지체 호가(Stale Quote) 탐지.', meta: 'ITCH / Pillar 직결' },
        { step: 'STEP 4 · 타격 vs 방어', title: '일반 Lit 스나이핑 vs IEX 350μs 차단', desc: '일반 Lit 거래소의 낡은 호가는 ISO로 즉시 먹히지만, IEX에서는 350μs 광케이블 지연 동안 CQI가 방어.', meta: 'IEX Speed Bump' },
        { step: 'STEP 5 · 98% 취소', title: 'Mass Cancel & 장 마감 재고 0', desc: '목표 물량 확보 후 타 거래소 대기 호가 98%+를 나노초 만에 취소하고 16:00 전 포지션 Flat 마감.', meta: 'HFT 취소율 ~98%' }
      ]
    }
  };

  /* =========================================================
     STORAGE HELPERS & CENTRAL APP STATE
     ========================================================= */
  function readStorage(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function writeStorage(key, val) {
    try { window.localStorage.setItem(key, val); } catch (e) {}
  }
  function parseJsonStorage(key, fallback) {
    const raw = readStorage(key);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === typeof fallback ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  const state = {
    view: 'home',
    chapterId: readStorage(STORAGE.lastChapter) || 'ch01',
    hasVisitedChapter: Boolean(readStorage(STORAGE.lastChapter)),
    readMode: readStorage(STORAGE.readMode) || 'all',
    fontSize: readStorage(STORAGE.fontSize) || 'md',
    focusMode: readStorage(STORAGE.focusMode) === 'true',
    splitLabOpen: false,
    completed: new Set(Array.isArray(parseJsonStorage(STORAGE.completed, [])) ? parseJsonStorage(STORAGE.completed, []) : []),
    bookmarks: new Set(Array.isArray(parseJsonStorage(STORAGE.bookmarks, [])) ? parseJsonStorage(STORAGE.bookmarks, []) : []),
    quizAnswers: parseJsonStorage(STORAGE.quizAnswers, {}),
    flashKnown: new Set(Array.isArray(parseJsonStorage(STORAGE.flashKnown, [])) ? parseJsonStorage(STORAGE.flashKnown, []) : []),
    memos: parseJsonStorage(STORAGE.memos, {}),
    plumbingIdx: 0,
    homePartFilter: 'all',
    tzMode: readStorage(STORAGE.tzMode) || 'edt',
    timelineIdx: 8, // Default highlight: 15:50 Closing Lock-in
    compareCat: '전체',
    lab: 'lab-pfof',
    sublab: 'nasdaq-ep',
    flowScenario: 'retail-clean',
    flowStepIdx: 0,
    flowTimer: null,
    studyTab: 'glossary',
    glossaryCat: '전체',
    glossaryQuery: '',
    flashIndex: 0,
    flashFlipped: false,
    flashOnlyUnknown: false,
    quizFilter: 'all',
    quizRevealedInSession: new Set(),
    searchSelectedIndex: 0,
    searchResults: []
  };

  let tocObserver = null;
  let scrollRaf = null;
  let glossaryAliasMap = null;

  /* =========================================================
     UTILITIES
     ========================================================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatUsd(val, decimals) {
    const num = Number(val) || 0;
    return (num < 0 ? '-' : '') + '$' + Math.abs(num).toFixed(decimals);
  }

  function formatSignedUsd(val, decimals) {
    const num = Number(val) || 0;
    if (Math.abs(num) < Math.pow(10, -(decimals + 1))) return '$0.' + '0'.repeat(decimals);
    return (num > 0 ? '+' : '-') + '$' + Math.abs(num).toFixed(decimals);
  }

  function getChapterById(id) {
    return DATA.chapters.find((c) => c.id === id) || DATA.chapters[1] || DATA.chapters[0];
  }

  function isNumberedChapter(ch) {
    return Boolean(ch && Number(ch.num) > 0);
  }

  function formatChapterNum(ch) {
    return isNumberedChapter(ch) ? String(ch.num).padStart(2, '0') : 'ALL';
  }

  function formatChapterPrefixedTitle(ch, useShort) {
    const label = useShort ? ch.shortTitle : ch.title;
    return isNumberedChapter(ch) ? `Ch ${formatChapterNum(ch)}. ${label}` : label;
  }

  function formatEtToKst(etStr, tzMode) {
    // Parse HH:MM or HH:MM:SS
    const parts = etStr.split(':').map(Number);
    const hh = parts[0] || 0;
    const mm = parts[1] || 0;
    const ss = parts[2] || 0;
    const offset = tzMode === 'est' ? 14 : 13;
    const rawH = hh + offset;
    const nextDay = rawH >= 24 && hh < 20;
    const kstH = String(rawH % 24).padStart(2, '0');
    const kstM = String(mm).padStart(2, '0');
    const secSuffix = parts.length === 3 ? `:${String(ss).padStart(2, '0')}` : '';
    return `${kstH}:${kstM}${secSuffix} KST${nextDay ? '(익일)' : ''}`;
  }

  function getQuizStats() {
    let total = 0;
    let answered = 0;
    let correct = 0;
    DATA.chapters.forEach((ch) => {
      const qzs = ch.quizzes || [];
      const ansMap = state.quizAnswers[ch.id] || {};
      qzs.forEach((qz, qi) => {
        total += 1;
        if (typeof ansMap[qi] === 'number') {
          answered += 1;
          if (ansMap[qi] === qz.ans) correct += 1;
        }
      });
    });
    return { total, answered, correct, wrong: answered - correct };
  }

  function getMatchedLabForChapter(chId) {
    return LAB_CATALOG.find((lab) => lab.chapters.includes(chId)) || null;
  }

  /* =========================================================
     GLOSSARY ALIAS INDEX & INLINE TERM POPOVER
     ========================================================= */
  function buildGlossaryAliasMap() {
    const map = new Map();
    const addKey = (k, idx) => {
      const clean = k.trim().toLowerCase();
      if (clean.length < 2) return;
      if (!map.has(clean)) map.set(clean, idx);
    };

    DATA.glossary.forEach((g, idx) => {
      addKey(g.term, idx);
      const base = g.term.replace(/\([^)]*\)/g, '').trim();
      addKey(base, idx);
      base.split('/').forEach((part) => {
        const p = part.trim();
        if (p.length >= 2 && p !== '복합형' && p !== '독성 오염') addKey(p, idx);
      });
      const parens = g.term.match(/\(([^)]+)\)/g) || [];
      parens.forEach((pr) => {
        const inner = pr.slice(1, -1).trim();
        if (/^[A-Za-z0-9\s\-&./%]+$/.test(inner) && inner.length >= 2) {
          addKey(inner, idx);
        }
      });
    });

    const manualAliases = {
      'sros': 'sro',
      'reg nms': 'regulation nms',
      'reg ats': 'regulation ats',
      'reg sho': 'regulation sho',
      'reg sci': 'regulation sci',
      'reg d': 'regulation d',
      'reg s': 'regulation s',
      'trade-through': 'rule 611',
      'sub-penny': 'rule 612',
      'closing d-order': 'd-order',
      'opening d-order': 'd-order',
      'd-quote': 'd-order',
      'lit market': 'lit vs dark',
      'dark pool': 'dark pool',
      'parent order': 'parent',
      'child order': 'child order',
      'co-location': 'co-location & ports',
      'speed bump': 'speed-bump',
      'price sliding': 'price sliding',
      'late loo': 'price sliding',
      'late loc': 'price sliding',
      'closing cross': 'moc',
      'opening cross': 'moo',
      'dmm interest': 'dmm',
      'trading pause': 'luld',
      'limit state': 'luld',
      'internalization': 'internalization & 독성 오염'
    };

    Object.entries(manualAliases).forEach(([alias, target]) => {
      if (map.has(target) && !map.has(alias)) {
        map.set(alias, map.get(target));
      }
    });

    return map;
  }

  function lookupGlossaryIndex(rawText) {
    if (!glossaryAliasMap) glossaryAliasMap = buildGlossaryAliasMap();
    const cleaned = String(rawText || '').trim().toLowerCase();
    if (!cleaned) return -1;
    if (glossaryAliasMap.has(cleaned)) return glossaryAliasMap.get(cleaned);
    const noParen = cleaned.replace(/\([^)]*\)/g, '').trim();
    if (glossaryAliasMap.has(noParen)) return glossaryAliasMap.get(noParen);
    const ruleMatch = cleaned.match(/rule\s+\d+[a-z0-9-]*/i);
    if (ruleMatch && glossaryAliasMap.has(ruleMatch[0].toLowerCase())) {
      return glossaryAliasMap.get(ruleMatch[0].toLowerCase());
    }
    return -1;
  }

  function annotateChapterDom(container) {
    if (!container) return 0;
    let termCount = 0;
    container.querySelectorAll('code').forEach((codeEl) => {
      if (codeEl.closest('pre') || codeEl.closest('.math-formula')) return;
      const idx = lookupGlossaryIndex(codeEl.textContent);
      if (idx !== -1) {
        codeEl.classList.add('term-code');
        codeEl.setAttribute('data-term-idx', String(idx));
        codeEl.setAttribute('role', 'button');
        codeEl.setAttribute('tabindex', '0');
        codeEl.setAttribute('title', `${DATA.glossary[idx].term} — 클릭하여 용어 해설 보기`);
        termCount += 1;
      }
    });

    // Attach fullscreen viewer trigger on wide tables (4+ columns)
    container.querySelectorAll('.table-scroll').forEach((scrollWrap, tIdx) => {
      const tbl = scrollWrap.querySelector('table');
      if (!tbl || scrollWrap.parentElement?.classList.contains('table-wrap-outer')) return;
      const colCount = tbl.querySelectorAll('thead th').length || tbl.querySelector('tr')?.children.length || 0;
      if (colCount >= 4) {
        const outer = document.createElement('div');
        outer.className = 'table-wrap-outer';
        const tools = document.createElement('div');
        tools.className = 'table-tools-row';
        tools.innerHTML = `<button type="button" class="table-expand-btn" data-expand-table="${tIdx}">⤢ 표 전체화면 보기 (${colCount}열)</button>`;
        scrollWrap.parentNode.insertBefore(outer, scrollWrap);
        outer.appendChild(tools);
        outer.appendChild(scrollWrap);
      }
    });

    return termCount;
  }

  function openTermPopover(termIdx, anchorEl) {
    const g = DATA.glossary[termIdx];
    const pop = document.getElementById('term-popover');
    const backdrop = document.getElementById('term-popover-backdrop');
    if (!g || !pop || !backdrop) return;

    const chObj = getChapterById(g.ch);
    const chLabel = isNumberedChapter(chObj) ? `Ch ${formatChapterNum(chObj)} 원문 보기 →` : '관련 챕터 보기 →';

    document.getElementById('term-popover-cat').textContent = g.cat;
    document.getElementById('term-popover-title').textContent = g.term;
    document.getElementById('term-popover-full').textContent = g.full;
    document.getElementById('term-popover-desc').textContent = g.desc;

    const chBtn = document.getElementById('term-popover-chapter-btn');
    chBtn.textContent = chLabel;
    chBtn.setAttribute('data-popover-ch', g.ch);

    const glBtn = document.getElementById('term-popover-glossary-btn');
    glBtn.setAttribute('data-popover-term', g.term);

    pop.hidden = false;
    backdrop.hidden = false;

    if (window.innerWidth > 768 && anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
      const rect = anchorEl.getBoundingClientRect();
      const popW = Math.min(390, window.innerWidth - 24);
      const popH = pop.offsetHeight || 220;
      const left = Math.min(Math.max(12, rect.left), window.innerWidth - popW - 12);
      let top = rect.bottom + 10;
      if (top + popH > window.innerHeight - 16) {
        top = Math.max(12, rect.top - popH - 10);
      }
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
      pop.style.bottom = 'auto';
      pop.style.right = 'auto';
    } else {
      pop.style.left = '';
      pop.style.top = '';
      pop.style.bottom = '';
      pop.style.right = '';
    }
  }

  function closeTermPopover() {
    const pop = document.getElementById('term-popover');
    const backdrop = document.getElementById('term-popover-backdrop');
    if (pop) pop.hidden = true;
    if (backdrop) backdrop.hidden = true;
  }

  function openTableFullscreenModal(btnEl) {
    const outer = btnEl.closest('.table-wrap-outer');
    const tbl = outer ? outer.querySelector('table') : null;
    const dlg = document.getElementById('table-dialog');
    const body = document.getElementById('table-dialog-body');
    const title = document.getElementById('table-dialog-title');
    if (!tbl || !dlg || !body) return;

    // Try finding preceding h3/h4 heading as table title
    let headingText = '표 전체화면 보기';
    let prev = outer.previousElementSibling;
    while (prev) {
      if (/^H[2-4]$/.test(prev.tagName)) {
        headingText = prev.textContent.trim();
        break;
      }
      prev = prev.previousElementSibling;
    }
    if (title) title.textContent = headingText;
    body.innerHTML = tbl.outerHTML;
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  }

  function closeTableModal() {
    const dlg = document.getElementById('table-dialog');
    if (!dlg) return;
    if (typeof dlg.close === 'function' && dlg.open) dlg.close();
    else dlg.removeAttribute('open');
  }

  /* =========================================================
     THEME, FONT SIZE, FOCUS MODE & TELEMETRY
     ========================================================= */
  function syncThemeButton() {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('title', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      writeStorage(STORAGE.theme, 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      writeStorage(STORAGE.theme, 'dark');
    }
    syncThemeButton();
  }

  function applyFontSize(size) {
    state.fontSize = size === 'sm' || size === 'lg' ? size : 'md';
    document.documentElement.setAttribute('data-font-size', state.fontSize);
    writeStorage(STORAGE.fontSize, state.fontSize);
    document.querySelectorAll('.fz-btn[data-font-size]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-font-size') === state.fontSize);
    });
  }

  function syncFocusMode() {
    const layout = document.getElementById('reader-layout');
    const btn = document.getElementById('toggle-focus-btn');
    if (layout) layout.classList.toggle('is-focus', state.focusMode);
    if (btn) {
      btn.classList.toggle('is-active', state.focusMode);
      btn.setAttribute('aria-pressed', String(state.focusMode));
    }
  }

  function updateGlobalTelemetry() {
    const numbered = DATA.chapters.filter(isNumberedChapter);
    const totalCh = numbered.length;
    const doneCount = numbered.filter((c) => state.completed.has(c.id)).length;
    const pct = totalCh > 0 ? Math.round((doneCount / totalCh) * 100) : 0;
    const qz = getQuizStats();

    const progText = document.getElementById('global-progress-text');
    if (progText) progText.textContent = `${doneCount} / ${totalCh} 완료`;

    const gTotal = document.getElementById('glossary-total-num');
    const studyQuizCnt = document.getElementById('study-quiz-tab-count');
    if (gTotal) gTotal.textContent = String(DATA.glossary.length);
    if (studyQuizCnt) studyQuizCnt.textContent = `${qz.correct}/${qz.total}`;

    const ring = document.getElementById('hero-progress-ring');
    const ringPct = document.getElementById('hero-progress-pct');
    const telTitle = document.getElementById('hero-telemetry-title');
    const telSub = document.getElementById('hero-telemetry-sub');
    if (ring) {
      const circ = 2 * Math.PI * 26;
      ring.style.strokeDasharray = circ.toFixed(2);
      ring.style.strokeDashoffset = (circ * (1 - pct / 100)).toFixed(2);
    }
    if (ringPct) ringPct.textContent = pct + '%';
    if (telTitle) telTitle.textContent = `${totalCh}개 챕터 중 ${doneCount}개 완료`;
    if (telSub) telSub.textContent = `퀴즈 ${qz.correct}/${qz.total} 정답 · 암기 용어 ${state.flashKnown.size}/${DATA.glossary.length}`;

    const sidebarFill = document.getElementById('sidebar-progress-fill');
    if (sidebarFill) sidebarFill.style.width = pct + '%';
  }

  /* =========================================================
     ROUTING & VIEW SWITCHING
     ========================================================= */
  function switchView(viewName, opts) {
    const options = opts || {};
    state.view = viewName;
    closeTermPopover();
    stopFlowAutoPlay();

    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('is-active', sec.id === 'view-' + viewName);
    });

    document.querySelectorAll('.nav-tab[data-view], .bottom-tab[data-view]').forEach((tab) => {
      const active = tab.getAttribute('data-view') === viewName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) mobileMenuBtn.hidden = viewName !== 'reader';
    if (viewName !== 'reader') closeMobileSidebar();

    if (viewName === 'reader') {
      renderReader(options.chapterId || state.chapterId || 'ch01');
    } else if (viewName === 'timeline') {
      renderTimelineView();
    } else if (viewName === 'labs') {
      renderLabs();
    } else if (viewName === 'study') {
      if (options.studyTab) state.studyTab = options.studyTab;
      renderStudyHub();
    } else {
      renderHome();
    }

    if (!options.fromHash) {
      let nextHash = '#' + viewName;
      if (viewName === 'reader') nextHash = '#reader/' + state.chapterId;
      else if (viewName === 'labs' && state.lab) nextHash = '#labs/' + state.lab;
      else if (viewName === 'study' && state.studyTab) nextHash = '#study/' + state.studyTab;
      if (window.location.hash !== nextHash) {
        try {
          history.pushState(null, '', nextHash);
        } catch (e) {
          window.location.hash = nextHash;
        }
      }
    }

    if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    updateReadingProgress();
  }

  function applyHashRoute() {
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    const parts = raw.split('/');
    const head = parts[0] || 'home';

    if (head === 'reader') {
      const chId = parts[1] && DATA.chapters.some((c) => c.id === parts[1]) ? parts[1] : state.chapterId;
      switchView('reader', { chapterId: chId, fromHash: true });
    } else if (head === 'timeline') {
      switchView('timeline', { fromHash: true });
    } else if (head === 'labs') {
      if (parts[1] && document.getElementById(parts[1])) state.lab = parts[1];
      switchView('labs', { fromHash: true });
    } else if (head === 'study') {
      const tab = ['glossary', 'flashcards', 'quiz', 'notes'].includes(parts[1]) ? parts[1] : state.studyTab;
      switchView('study', { studyTab: tab, fromHash: true });
    } else if (head === 'glossary') {
      // Backward compatibility for #glossary
      switchView('study', { studyTab: 'glossary', fromHash: true });
    } else if (head === 'quiz') {
      // Backward compatibility for #quiz
      switchView('study', { studyTab: 'quiz', fromHash: true });
    } else {
      switchView('home', { fromHash: true });
    }
  }

  /* =========================================================
     VIEW 1: HOME / MARKET PLUMBING & LEARNING TRACKS
     ========================================================= */
  function renderHome() {
    updateGlobalTelemetry();
    renderResumeStrip();
    renderPlumbingWorkbench();
    renderLearningTracks();
    renderHomeCharts();
    renderHomeFiltersAndGrid();
  }

  function renderResumeStrip() {
    const strip = document.getElementById('resume-strip');
    const heroBtn = document.getElementById('hero-start-btn');
    if (!strip) return;

    if (!state.hasVisitedChapter || !state.chapterId || state.chapterId === 'overview') {
      strip.hidden = true;
      if (heroBtn) heroBtn.textContent = 'Ch 01부터 학습 시작';
      return;
    }

    const ch = getChapterById(state.chapterId);
    const label = formatChapterPrefixedTitle(ch, false);
    if (heroBtn) heroBtn.textContent = `이어서 학습하기 (Ch ${formatChapterNum(ch)})`;

    strip.hidden = false;
    strip.innerHTML = `
      <div class="resume-strip-copy">
        <span class="resume-strip-kicker">CONTINUE READING · 최근 학습 위치</span>
        <span class="resume-strip-title">${escapeHtml(label)}</span>
      </div>
      <button type="button" class="btn btn-sm btn-primary" data-open-chapter="${escapeHtml(ch.id)}">이어서 읽기 →</button>
    `;
  }

  function renderPlumbingWorkbench() {
    const flowEl = document.getElementById('plumbing-nodes');
    const inspEl = document.getElementById('plumbing-inspector');
    if (!flowEl || !inspEl) return;

    flowEl.innerHTML = PLUMBING_STAGES.map((st, idx) => {
      const active = idx === state.plumbingIdx;
      const arrow = idx < PLUMBING_STAGES.length - 1 ? '<div class="plumbing-connector" aria-hidden="true">↓</div>' : '';
      return `
        <button type="button" class="plumbing-stage-btn${active ? ' is-active' : ''}" role="option" aria-selected="${active}" data-plumbing-idx="${idx}">
          <span class="plumbing-step-tag">${st.step}</span>
          <span class="plumbing-stage-copy">
            <strong>${escapeHtml(st.title)}</strong>
            <span>${escapeHtml(st.sub)}</span>
          </span>
          <span class="badge badge-blue">${escapeHtml(st.badge)}</span>
        </button>${arrow}`;
    }).join('');

    const cur = PLUMBING_STAGES[state.plumbingIdx] || PLUMBING_STAGES[0];
    const chLinks = cur.chapters
      .map((cid) => {
        const ch = getChapterById(cid);
        return `<button type="button" class="btn btn-sm btn-outline" data-open-chapter="${escapeHtml(cid)}">Ch ${formatChapterNum(ch)}. ${escapeHtml(ch.shortTitle)} →</button>`;
      })
      .join('');
    const labLink = cur.lab
      ? `<button type="button" class="btn btn-sm btn-primary" data-jump-lab="${escapeHtml(cur.lab)}">⚡ 관련 시뮬레이터 실행</button>`
      : '';

    inspEl.innerHTML = `
      <div>
        <span class="card-kicker">${escapeHtml(cur.kicker)}</span>
        <h3 style="margin:4px 0 6px;font-size:18px">${escapeHtml(cur.title)}</h3>
        <p class="muted-small" style="margin:0">${escapeHtml(cur.sub)}</p>
        <div class="inspector-metrics">
          ${cur.metrics
            .map(
              (m) => `<div class="inspector-metric"><small>${escapeHtml(m.label)}</small><strong>${escapeHtml(m.val)}</strong></div>`
            )
            .join('')}
        </div>
        <ul class="inspector-bullets">
          ${cur.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>
      <div class="inspector-links">
        ${labLink}
        ${chLinks}
      </div>
    `;
  }

  function renderLearningTracks() {
    const grid = document.getElementById('learning-tracks-grid');
    if (!grid) return;

    grid.innerHTML = STUDY_TRACKS.map((tr) => {
      const doneCnt = tr.chapters.filter((cid) => state.completed.has(cid)).length;
      const nextCh = tr.chapters.find((cid) => !state.completed.has(cid)) || tr.chapters[0];
      const isSelected = state.homePartFilter === tr.id;

      const pills = tr.chapters
        .map((cid) => {
          const ch = getChapterById(cid);
          const done = state.completed.has(cid);
          return `<button type="button" class="track-ch-pill${done ? ' is-done' : ''}" data-open-chapter="${escapeHtml(cid)}" title="${escapeHtml(ch.title)}">Ch ${formatChapterNum(ch)}${done ? ' ✓' : ''}</button>`;
        })
        .join('');

      return `
        <article class="track-card${isSelected ? ' is-selected' : ''}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <span class="badge ${tr.badgeCls}">${escapeHtml(tr.badge)}</span>
              <span class="mono-accent" style="font-size:12px;font-weight:700">${doneCnt}/${tr.chapters.length} 완료</span>
            </div>
            <h3>${escapeHtml(tr.title)}</h3>
            <p>${escapeHtml(tr.desc)}</p>
            <div class="track-ch-pills">${pills}</div>
          </div>
          <div class="track-foot">
            <button type="button" class="btn btn-sm ${isSelected ? 'btn-completed' : 'btn-ghost'}" data-select-track="${escapeHtml(tr.id)}">
              ${isSelected ? '✓ 아래 커리큘럼 필터 적용됨' : '커리큘럼에서 모아보기'}
            </button>
            <button type="button" class="link-chip" data-open-chapter="${escapeHtml(nextCh)}">첫 미완료 학습 →</button>
          </div>
        </article>`;
    }).join('');
  }

  function renderHomeCharts() {
    const shareRibbon = document.getElementById('home-share-ribbon');
    const shareEl = document.getElementById('home-share-chart');
    const shareDetail = document.getElementById('home-share-detail');

    const shareRows = [
      { label: 'OTC 내부화 (도매상)', mid: 36.5, range: '35~38%', color: 'var(--amber)', note: 'Citadel·Virtu 등 Wholesaler가 리테일 Clean Flow를 장외에서 자기자본으로 직접 체결하는 비중(35~38%)입니다.' },
      { label: 'NYSE Group (정규)', mid: 19.5, range: '18~21%', color: 'var(--primary)', note: 'NYSE·NYSE Arca·American·National·Chicago 5개 거래소 합산 점유율(18~21%)로 정규 거래소 1위 그룹입니다.' },
      { label: 'Nasdaq Group (정규)', mid: 17.0, range: '16~18%', color: 'var(--teal)', note: 'Nasdaq(XNAS)·BX(인버티드)·PSX 3개 거래소 합산 점유율(16~18%)이며 테크주·ETF Closing Cross 핵심 거점입니다.' },
      { label: 'ATS (다크풀·ECN)', mid: 12.5, range: '11~14%', color: 'var(--purple)', note: 'UBS ATS, MS Pool, IntelligentCross, Blue Ocean 등 40여 개 대체거래시스템 합산 비중(11~14%)입니다.' },
      { label: 'Cboe Group (정규)', mid: 11.5, range: '10~13%', color: '#4f46e5', note: 'BZX·BYX·EDGA·EDGX 4개 멀티 북 체제로 ETP 상장 및 메이커-테이커/인버티드 혼합 점유율(10~13%)을 기록합니다.' },
      { label: '독립 Lit (IEX·MEMX)', mid: 6.0, range: '5~7%', color: 'var(--emerald)', note: 'IEX(350μs 스피드 범프), MEMX(월가 컨소시엄), MIAX Pearl 등 독립 정규거래소 합산 비중(5~7%)입니다.' }
    ];

    if (shareRibbon) {
      shareRibbon.innerHTML = shareRows
        .map((r, i) => `<div class="share-ribbon-seg" data-share-idx="${i}" style="width:${r.mid}%;background:${r.color};" title="${escapeHtml(r.label)}: ${r.range}"></div>`)
        .join('');
    }
    if (shareEl) {
      shareEl.innerHTML = shareRows
        .map(
          (row, i) => `
          <div class="bar-row" data-share-idx="${i}" tabindex="0">
            <span class="bar-label" title="${escapeHtml(row.label)}">${escapeHtml(row.label)}</span>
            <div class="bar-track" aria-hidden="true">
              <div class="bar-fill" style="width:${row.mid * 2.2}%;max-width:100%;background:${row.color};"></div>
            </div>
            <span class="bar-val">${escapeHtml(row.range)}</span>
          </div>`
        )
        .join('');

      const updateShareNote = (idx) => {
        const row = shareRows[idx];
        if (!row || !shareDetail) return;
        shareEl.querySelectorAll('.bar-row').forEach((el, j) => el.classList.toggle('is-focused', j === idx));
        shareDetail.innerHTML = `<strong>${escapeHtml(row.label)} (${escapeHtml(row.range)})</strong> — ${escapeHtml(row.note)}`;
      };
      shareEl.onmouseover = (e) => {
        const rowEl = e.target.closest('[data-share-idx]');
        if (rowEl) updateShareNote(Number(rowEl.getAttribute('data-share-idx')));
      };
      shareEl.onclick = (e) => {
        const rowEl = e.target.closest('[data-share-idx]');
        if (rowEl) updateShareNote(Number(rowEl.getAttribute('data-share-idx')));
      };
    }

    const revEl = document.getElementById('home-rev-chart');
    const revDetail = document.getElementById('home-rev-detail');
    const revRows = [
      { label: 'ICE / NYSE (~$2.8B)', trading: 30, data: 28, conn: 22, list: 20, tag: '비거래 70%', note: '순거래 체결 30% · 마켓 데이터 28% · 코로케이션/접속 22% · 상장/기타 20%' },
      { label: 'Nasdaq (~$2.5B)', trading: 36, data: 29, conn: 17, list: 18, tag: '비거래 64%', note: '순거래 체결 36% · 마켓 데이터 29% · 코로케이션/접속 17% · 상장/기타 18%' },
      { label: 'Cboe 4사 (~$0.42B)', trading: 33, data: 38, conn: 27, list: 2, tag: '비거래 67%', note: '순거래 체결 33% · 마켓 데이터 38% · 접속료 27% · 상장 2% (데이터·접속 비중 65%)' },
      { label: 'IEX (~$0.11B)', trading: 78, data: 9, conn: 13, list: 0, tag: '체결 78%', note: 'Flat-Fee 단일 요율 기반 순체결 78% · 데이터 9% · 접속료 13% (상장 수익 없음)' }
    ];

    if (revEl) {
      const legend = `
        <div class="stacked-legend">
          <span><i class="legend-dot" style="background:var(--primary)"></i>순거래 체결</span>
          <span><i class="legend-dot" style="background:var(--teal)"></i>마켓 데이터</span>
          <span><i class="legend-dot" style="background:var(--purple)"></i>접속·코로케이션</span>
          <span><i class="legend-dot" style="background:var(--amber)"></i>상장·기타</span>
        </div>`;
      const bars = revRows
        .map(
          (r, i) => `
          <div class="bar-row" data-rev-idx="${i}" tabindex="0">
            <span class="bar-label" title="${escapeHtml(r.label)}">${escapeHtml(r.label)}</span>
            <div class="bar-track">
              <div style="width:${r.trading}%;background:var(--primary);height:100%"></div>
              <div style="width:${r.data}%;background:var(--teal);height:100%"></div>
              <div style="width:${r.conn}%;background:var(--purple);height:100%"></div>
              <div style="width:${r.list}%;background:var(--amber);height:100%"></div>
            </div>
            <span class="bar-val">${escapeHtml(r.tag)}</span>
          </div>`
        )
        .join('');
      revEl.innerHTML = legend + bars;

      const updateRevNote = (idx) => {
        const r = revRows[idx];
        if (!r || !revDetail) return;
        revEl.querySelectorAll('.bar-row').forEach((el, j) => el.classList.toggle('is-focused', j === idx));
        revDetail.innerHTML = `<strong>${escapeHtml(r.label)}</strong> — ${escapeHtml(r.note)}`;
      };
      revEl.onmouseover = (e) => {
        const rowEl = e.target.closest('[data-rev-idx]');
        if (rowEl) updateRevNote(Number(rowEl.getAttribute('data-rev-idx')));
      };
      revEl.onclick = (e) => {
        const rowEl = e.target.closest('[data-rev-idx]');
        if (rowEl) updateRevNote(Number(rowEl.getAttribute('data-rev-idx')));
      };
    }
  }

  function renderHomeFiltersAndGrid() {
    const filterEl = document.getElementById('home-part-filters');
    const grid = document.getElementById('home-parts-grid');
    if (!filterEl || !grid) return;

    const numbered = DATA.chapters.filter(isNumberedChapter);
    const todoCount = numbered.filter((c) => !state.completed.has(c.id)).length;
    const bmCount = numbered.filter((c) => state.bookmarks.has(c.id)).length;
    const activeTrack = STUDY_TRACKS.find((t) => t.id === state.homePartFilter);

    const filters = [
      { key: 'all', label: `전체 (${numbered.length})` },
      { key: 'Part I', label: 'Part I 법규' },
      { key: 'Part II', label: 'Part II 참여자' },
      { key: 'Part III', label: 'Part III Order Flow' },
      { key: 'Part IV', label: 'Part IV Trading Rule' },
      { key: 'todo', label: `미완료 (${todoCount})` },
      { key: 'bookmarks', label: `북마크 (${bmCount})` }
    ];
    if (activeTrack) {
      filters.splice(1, 0, { key: activeTrack.id, label: `★ ${activeTrack.badge}` });
    }

    filterEl.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="filter-chip${state.homePartFilter === f.key ? ' is-active' : ''}" data-home-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join('');

    const sectionsHtml = PART_META.map((part) => {
      if (state.homePartFilter.startsWith('Part ') && state.homePartFilter !== part.key) return '';
      let partChapters = DATA.chapters.filter((c) => c.part === part.key);
      const totalInPart = partChapters.length;
      const doneInPart = partChapters.filter((c) => state.completed.has(c.id)).length;

      if (activeTrack) {
        partChapters = partChapters.filter((c) => activeTrack.chapters.includes(c.id));
      } else if (state.homePartFilter === 'todo') {
        partChapters = partChapters.filter((c) => !state.completed.has(c.id));
      } else if (state.homePartFilter === 'bookmarks') {
        partChapters = partChapters.filter((c) => state.bookmarks.has(c.id));
      }
      if (!partChapters.length) return '';

      const pct = totalInPart > 0 ? Math.round((doneInPart / totalInPart) * 100) : 0;

      const cards = partChapters
        .map((ch) => {
          const isDone = state.completed.has(ch.id);
          const isBm = state.bookmarks.has(ch.id);
          const hasMemo = Boolean((state.memos[ch.id] || '').trim());
          const qzs = ch.quizzes || [];
          const ansMap = state.quizAnswers[ch.id] || {};
          const qzCorrect = qzs.filter((q, i) => ansMap[i] === q.ans).length;
          const qzBadge = qzs.length
            ? `<span class="badge ${qzCorrect === qzs.length ? 'badge-emerald' : 'badge-blue'}">퀴즈 ${qzCorrect}/${qzs.length}</span>`
            : '';

          return `
            <button type="button" class="chapter-card" data-open-chapter="${escapeHtml(ch.id)}">
              <div>
                <div class="chapter-card-top">
                  <div class="chapter-card-badges">
                    <span class="ch-num-pill">Ch ${formatChapterNum(ch)}</span>
                    ${isDone ? '<span class="ch-done-pill">✓ 완료</span>' : ''}
                    ${qzBadge}
                    ${hasMemo ? '<span class="badge badge-purple">노트</span>' : ''}
                  </div>
                  ${isBm ? '<span class="ch-bm-star" title="북마크됨">★</span>' : ''}
                </div>
                <h4>${escapeHtml(ch.title)}</h4>
              </div>
              <div class="chapter-card-meta">
                <span>${escapeHtml(ch.sourceRef || '')}</span>
                <span>약 ${ch.readMin}분</span>
              </div>
            </button>`;
        })
        .join('');

      return `
        <section class="part-block">
          <div class="part-block-head">
            <div>
              <h3>${escapeHtml(part.title)}</h3>
              <p class="muted-small" style="margin:4px 0 0">${escapeHtml(part.desc)}</p>
            </div>
            <div class="part-progress-wrap">
              <span class="badge ${part.badgeClass}">${doneInPart}/${totalInPart} 완료</span>
              <div class="part-progress-bar" aria-hidden="true"><div class="part-progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
          <div class="part-chapters-row">${cards}</div>
        </section>`;
    })
      .filter(Boolean)
      .join('');

    grid.innerHTML =
      sectionsHtml ||
      '<div class="surface-card"><p class="muted-small" style="margin:0">선택한 필터 조건에 해당하는 챕터가 없습니다.</p></div>';
  }

  /* =========================================================
     VIEW 2: INTELLIGENT READER + SPLIT LAB + PERSONAL MEMO
     ========================================================= */
  function openMobileSidebar() {
    const sidebar = document.getElementById('reader-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const btn = document.getElementById('mobile-menu-btn');
    if (sidebar) sidebar.classList.add('is-open');
    if (backdrop) backdrop.hidden = false;
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('reader-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const btn = document.getElementById('mobile-menu-btn');
    if (sidebar) sidebar.classList.remove('is-open');
    if (backdrop) backdrop.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  function renderSidebar() {
    const navList = document.getElementById('sidebar-nav-list');
    if (!navList) return;

    const groups = [
      { key: 'Overview', label: '전체 안내' },
      ...PART_META.map((p) => ({ key: p.key, label: p.key }))
    ];

    navList.innerHTML = groups
      .map((grp) => {
        const items = DATA.chapters.filter((c) => c.part === grp.key);
        if (!items.length) return '';
        const doneInGrp = items.filter((c) => state.completed.has(c.id)).length;
        const countTag = grp.key === 'Overview' ? '' : `<span>${doneInGrp}/${items.length}</span>`;
        const itemsHtml = items
          .map((ch) => {
            const active = ch.id === state.chapterId;
            const done = state.completed.has(ch.id);
            const bm = state.bookmarks.has(ch.id);
            const hasMemo = Boolean((state.memos[ch.id] || '').trim());
            return `
              <button type="button" class="sidebar-item" data-open-chapter="${escapeHtml(ch.id)}" ${active ? 'aria-current="page"' : ''}>
                <span class="sidebar-item-left">
                  <span class="sidebar-num">${formatChapterNum(ch)}</span>
                  <span class="sidebar-label">${escapeHtml(ch.shortTitle)}</span>
                </span>
                <span class="sidebar-flags">
                  ${hasMemo ? '<span class="sidebar-memo-dot" title="메모 있음">●</span>' : ''}
                  ${bm ? '<span class="sidebar-star" aria-label="북마크">★</span>' : ''}
                  ${done ? '<span class="sidebar-check" aria-label="완료">✓</span>' : ''}
                </span>
              </button>`;
          })
          .join('');
        return `
          <div class="sidebar-group">
            <div class="sidebar-group-title"><span>${escapeHtml(grp.label)}</span>${countTag}</div>
            ${itemsHtml}
          </div>`;
      })
      .join('');
  }

  function applyReadMode(chapter) {
    const coreEl = document.getElementById('chapter-body-core');
    const bannerEl = document.getElementById('chapter-supp-banner');
    const suppEl = document.getElementById('chapter-body-supp');
    const hasSupp = Boolean(chapter.suppHtml && chapter.suppHtml.trim().length > 0);

    document.querySelectorAll('.mode-btn[data-read-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-read-mode') === state.readMode);
    });

    if (coreEl) coreEl.classList.toggle('is-hidden', state.readMode === 'supp' && hasSupp);
    if (bannerEl) bannerEl.hidden = !(hasSupp && state.readMode === 'all');

    if (suppEl) {
      if (state.readMode === 'core') {
        suppEl.classList.add('is-hidden');
      } else if (!hasSupp && state.readMode === 'supp') {
        suppEl.classList.remove('is-hidden');
        suppEl.innerHTML =
          '<p class="muted-small">이 문서는 전체 구조 안내 가이드이므로 별도 추가 설명 구분 없이 통합 구성되어 있습니다. 상단 <strong>전체 보기</strong> 모드로 읽어보세요.</p>';
      } else {
        suppEl.classList.toggle('is-hidden', !hasSupp);
        suppEl.innerHTML = hasSupp ? chapter.suppHtml : '';
        if (hasSupp) annotateChapterDom(suppEl);
      }
    }
  }

  function renderChapterToc(chapter) {
    const tocList = document.getElementById('chapter-toc-list');
    const tocGlossary = document.getElementById('toc-glossary-box');
    const mobileTocPanel = document.getElementById('mobile-toc-panel');
    const mobileTocList = document.getElementById('mobile-toc-list');
    const mobileTocGlossary = document.getElementById('mobile-toc-glossary');
    const hasSupp = Boolean(chapter.suppHtml && chapter.suppHtml.trim().length > 0);

    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    if (mobileTocPanel) mobileTocPanel.open = false;

    const visibleToc = (chapter.toc || []).filter((item) => {
      if (state.readMode === 'core') return item.section === 'core';
      if (state.readMode === 'supp' && hasSupp) return item.section === 'supp';
      return true;
    });

    const tocHtml = !visibleToc.length
      ? '<span class="muted-small">표시할 하위 목차가 없습니다.</span>'
      : visibleToc
          .map(
            (item, idx) => `
            <a href="#${escapeHtml(item.id)}" class="toc-link level-${item.level}${idx === 0 ? ' is-active' : ''}" data-toc-target="${escapeHtml(item.id)}">
              ${escapeHtml(item.text)}
            </a>`
          )
          .join('');

    if (tocList) tocList.innerHTML = tocHtml;
    if (mobileTocList) mobileTocList.innerHTML = tocHtml;

    if (visibleToc.length) {
      const targets = visibleToc.map((item) => document.getElementById(item.id)).filter(Boolean);
      if ('IntersectionObserver' in window && targets.length) {
        tocObserver = new IntersectionObserver(
          (entries) => {
            const visible = entries.filter((e) => e.isIntersecting);
            if (visible.length) {
              const activeId = visible[0].target.id;
              document.querySelectorAll('.toc-link[data-toc-target]').forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('data-toc-target') === activeId);
              });
            }
          },
          { rootMargin: '-84px 0px -70% 0px', threshold: 0.01 }
        );
        targets.forEach((el) => tocObserver.observe(el));
      }
    }

    const matched = DATA.glossary
      .map((g, idx) => ({ g, idx }))
      .filter((item) => item.g.ch === chapter.id);

    const glossaryHtml = !matched.length
      ? ''
      : `
        <div class="toc-title">이 챕터 핵심 용어 (${matched.length})</div>
        <div class="toc-chip-wrap">
          ${matched
            .map(
              ({ g, idx }) =>
                `<button type="button" class="toc-chip" data-term-idx="${idx}" title="${escapeHtml(g.full)}">${escapeHtml(g.term)}</button>`
            )
            .join('')}
        </div>`;

    if (tocGlossary) tocGlossary.innerHTML = glossaryHtml;
    if (mobileTocGlossary) mobileTocGlossary.innerHTML = glossaryHtml;
    if (mobileTocPanel) mobileTocPanel.hidden = !visibleToc.length && !matched.length;
  }

  function syncChapterMemo(chapterId) {
    const memoCard = document.getElementById('chapter-memo-card');
    const memoInput = document.getElementById('chapter-memo-input');
    const memoStatus = document.getElementById('chapter-memo-status');
    if (!memoCard || !memoInput || !memoStatus) return;

    if (chapterId === 'overview') {
      memoCard.hidden = true;
      return;
    }
    memoCard.hidden = false;
    const text = state.memos[chapterId] || '';
    memoInput.value = text;
    const trimmed = text.trim();
    memoStatus.textContent = trimmed ? `저장됨 (${trimmed.length}자)` : '빈 노트';
    memoStatus.classList.toggle('has-memo', Boolean(trimmed));
  }

  /* SPLIT-SCREEN COMPANION LAB */
  function renderSplitLabDrawer() {
    const layout = document.getElementById('reader-layout');
    const drawer = document.getElementById('split-lab-drawer');
    const btn = document.getElementById('toggle-split-lab-btn');
    const body = document.getElementById('split-lab-body');
    const titleEl = document.getElementById('split-lab-title');
    const expandBtn = document.getElementById('split-lab-expand-btn');
    const matchedLab = getMatchedLabForChapter(state.chapterId);

    if (btn) {
      btn.hidden = !matchedLab;
      btn.classList.toggle('is-active', Boolean(matchedLab && state.splitLabOpen));
      btn.textContent = state.splitLabOpen ? '⚡ 실습창 닫기' : '⚡ 실습창 병행';
    }

    if (!matchedLab || !state.splitLabOpen) {
      if (layout) layout.classList.remove('is-split-lab');
      if (drawer) drawer.hidden = true;
      return;
    }

    if (layout) layout.classList.add('is-split-lab');
    if (drawer) drawer.hidden = false;
    if (titleEl) titleEl.textContent = matchedLab.title.replace(/^\d+\.\s*/, '');
    if (expandBtn) expandBtn.setAttribute('data-jump-lab', matchedLab.id);

    if (!body) return;

    // Render compact live companion widget matching the chapter's domain
    if (matchedLab.id === 'lab-pfof') {
      body.innerHTML = `
        <p class="muted-small">본문을 읽으며 주당 가격 개선·PFOF·수수료 마진을 즉시 실험하세요.</p>
        <div class="form-grid">
          <label class="field"><span>수량 (주)</span><input type="number" id="sp-shares" value="1000" step="100"></label>
          <label class="field"><span>NBB / NBO ($)</span>
            <div class="dual-input"><input type="number" id="sp-nbb" value="50.00" step="0.01"><input type="number" id="sp-nbo" value="50.04" step="0.01"></div>
          </label>
          <label class="field"><span>도매상 가격개선 ($/주)</span><input type="number" id="sp-pi" value="0.015" step="0.001"></label>
          <label class="field"><span>브로커 PFOF ($/주)</span><input type="number" id="sp-pfof" value="0.0015" step="0.0001"></label>
        </div>
        <div id="sp-pfof-out"></div>
      `;
      const calcSpPfof = () => {
        const sh = Math.max(1, Number(document.getElementById('sp-shares')?.value || 1000));
        const nbb = Number(document.getElementById('sp-nbb')?.value || 50);
        const nbo = Math.max(nbb, Number(document.getElementById('sp-nbo')?.value || 50.04));
        const sp = nbo - nbb;
        const pi = Math.min(sp, Math.max(0, Number(document.getElementById('sp-pi')?.value || 0)));
        const pf = Math.max(0, Number(document.getElementById('sp-pfof')?.value || 0));
        const buyPx = nbo - pi;
        const roundCap = (sp - 2 * pi - 2 * pf) * sh;
        document.getElementById('sp-pfof-out').innerHTML = `
          <div class="lab-metric-grid" style="grid-template-columns:1fr;margin-bottom:0">
            <div class="lab-metric"><small>리테일 매수 실체결가</small><strong>$${buyPx.toFixed(4)}</strong><small>NBO 대비 +$${(pi * sh).toFixed(2)} 절감</small></div>
            <div class="lab-metric"><small>브로커 PFOF 수취액</small><strong>+$${(pf * sh).toFixed(2)}</strong><small>${(pf * 1000).toFixed(2)}밀/주</small></div>
            <div class="lab-metric"><small>도매상 양방향 순마진 / Lit Taker 수수료(3밀)</small><strong>${formatSignedUsd(roundCap, 2)} / -$${(3 * 0.001 * sh).toFixed(2)}</strong></div>
          </div>`;
      };
      ['sp-shares', 'sp-nbb', 'sp-nbo', 'sp-pi', 'sp-pfof'].forEach((id) => document.getElementById(id)?.addEventListener('input', calcSpPfof));
      calcSpPfof();
    } else if (matchedLab.id === 'lab-nbbo') {
      body.innerHTML = `
        <p class="muted-small">다중 거래소 오더북에 매수 주문을 라우팅해 체결 결과를 비교하세요.</p>
        <div class="form-grid">
          <label class="field"><span>매수 수량 (주)</span><input type="number" id="sp-nbbo-qty" value="1200" step="100"></label>
          <label class="field"><span>라우팅 전략</span>
            <select id="sp-nbbo-mode">
              <option value="sor-dark">Dark-First SOR</option>
              <option value="iso-sweep">ISO 동시 스윕</option>
              <option value="naive-single">단일 거래소 일반주문</option>
            </select>
          </label>
        </div>
        <div id="sp-nbbo-out"></div>
      `;
      const calcSpNbbo = () => {
        const qty = Math.max(100, Number(document.getElementById('sp-nbbo-qty')?.value || 1200));
        const mode = document.getElementById('sp-nbbo-mode')?.value || 'sor-dark';
        const sim = runMultiVenueSimulation(qty, 100.02, mode, 'fading');
        document.getElementById('sp-nbbo-out').innerHTML = `
          <div class="callout callout-note" style="margin:0 0 10px;font-size:12.5px">${sim.summaryHtml}</div>
          <div class="lab-metric"><small>체결 수량 / 평균단가(VWAP)</small><strong>${sim.totalFilled.toLocaleString()}주 · $${sim.vwap.toFixed(4)}</strong><small>순수수료/리베이트: ${formatSignedUsd(sim.netFeeUsd, 2)}</small></div>
        `;
      };
      document.getElementById('sp-nbbo-qty')?.addEventListener('input', calcSpNbbo);
      document.getElementById('sp-nbbo-mode')?.addEventListener('change', calcSpNbbo);
      calcSpNbbo();
    } else if (matchedLab.id === 'lab-auction') {
      body.innerHTML = `
        <p class="muted-small">NYSE D-Order(기본 $99.50 / 한도 $100.50 / 매수 10만 주)의 잠정가별 활성 수량을 테스트하세요.</p>
        <div class="form-grid">
          <label class="field"><span>잠정 체결가 P: <strong class="mono-accent" id="sp-p-lbl">$100.00</strong></span>
            <input type="range" id="sp-p-rng" min="98.5" max="101.0" step="0.1" value="100.0">
          </label>
          <label class="field"><span>기존 불균형 방향</span>
            <select id="sp-imb"><option value="sell">매도 초과 60,000주</option><option value="buy">매수 초과 40,000주</option></select>
          </label>
          <label class="field"><span>경매 구간</span>
            <select id="sp-phase"><option value="stealth">15:59:50 이전 (스텔스)</option><option value="unmasked">15:59:50 이후 (공개 승격)</option></select>
          </label>
        </div>
        <div id="sp-auc-out"></div>
      `;
      const calcSpAuc = () => {
        const p = Number(document.getElementById('sp-p-rng')?.value || 100);
        document.getElementById('sp-p-lbl').textContent = '$' + p.toFixed(2);
        const dir = document.getElementById('sp-imb')?.value || 'sell';
        const ph = document.getElementById('sp-phase')?.value || 'stealth';
        let qty = 0, note = '';
        if (ph === 'unmasked') {
          qty = p <= 100.5 ? 100000 : 0;
          note = p <= 100.5 ? '15:59:50 이후 $100.50 확정 LOC로 공개 승격!' : '상한($100.50) 초과로 미참여';
        } else if (p > 100.5) {
          qty = 0; note = '재량 한도 초과 → 0주';
        } else if (p <= 99.5) {
          qty = 100000; note = '기본 지정가 이하 → 10만 주 전량 참여';
        } else if (dir === 'sell') {
          qty = 60000; note = '스텔스 발동! 매도 초과 6만 주만 조용히 상쇄 (4만 주 은닉)';
        } else {
          qty = 0; note = '스텔스 침묵! 이미 매수 초과이므로 0주 비활성';
        }
        document.getElementById('sp-auc-out').innerHTML = `
          <div class="lab-metric"><small>유효 참여 수량</small><strong>${qty.toLocaleString()}주</strong><small>${escapeHtml(note)}</small></div>`;
      };
      ['sp-p-rng', 'sp-imb', 'sp-phase'].forEach((id) => document.getElementById(id)?.addEventListener(id === 'sp-p-rng' ? 'input' : 'change', calcSpAuc));
      calcSpAuc();
    } else if (matchedLab.id === 'lab-stability') {
      body.innerHTML = `
        <p class="muted-small">S&P 500 하락률과 동부 시각을 조절해 MWCB 발동 여부를 확인하세요.</p>
        <div class="form-grid">
          <label class="field"><span>S&P 500 등락률: <strong id="sp-mw-drop">-8.0%</strong></span><input type="range" id="sp-mw-rng" min="-25" max="0" step="0.5" value="-8"></label>
          <label class="field"><span>시각 구간</span><select id="sp-mw-t"><option value="before">15:25 ET 이전</option><option value="after">15:25 ET 이후</option></select></label>
        </div>
        <div id="sp-mw-out"></div>
      `;
      const calcSpMw = () => {
        const d = Number(document.getElementById('sp-mw-rng')?.value || -8);
        document.getElementById('sp-mw-drop').textContent = d.toFixed(1) + '%';
        const before = document.getElementById('sp-mw-t')?.value === 'before';
        let res = '정상 거래 (발동 없음)';
        if (d <= -20) res = 'Level 3 발동 → 시간 무관 당일 장 즉시 종료!';
        else if (d <= -13) res = before ? 'Level 2 발동 → 전 시장 15분 매매 정지!' : '15:25 이후 예외 → 미발동 (종가 직행)';
        else if (d <= -7) res = before ? 'Level 1 발동 → 전 시장 15분 매매 정지!' : '15:25 이후 예외 → 미발동 (종가 직행)';
        document.getElementById('sp-mw-out').innerHTML = `<div class="lab-metric"><small>MWCB 판정</small><strong style="font-size:14.5px">${escapeHtml(res)}</strong></div>`;
      };
      document.getElementById('sp-mw-rng')?.addEventListener('input', calcSpMw);
      document.getElementById('sp-mw-t')?.addEventListener('change', calcSpMw);
      calcSpMw();
    } else {
      body.innerHTML = `
        <p class="muted-small">5대 시장 참여자 시나리오를 전체 시뮬레이터 화면에서 단계별로 재생해 보세요.</p>
        <button type="button" class="btn btn-sm btn-primary" data-jump-lab="lab-flow">Order Flow 추적기 열기 →</button>
      `;
    }
  }

  function renderLabBridge(chapter) {
    const bridge = document.getElementById('chapter-lab-bridge');
    if (!bridge) return;
    const matchedLab = getMatchedLabForChapter(chapter.id);
    if (!matchedLab) {
      bridge.hidden = true;
      bridge.innerHTML = '';
      return;
    }
    bridge.hidden = false;
    bridge.innerHTML = `
      <div class="lab-bridge-copy">
        <span class="card-kicker" style="margin-bottom:2px">INTERACTIVE LAB · 직접 실험하기</span>
        <strong>${escapeHtml(matchedLab.title)}</strong>
        <span>${escapeHtml(matchedLab.desc)}</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn btn-sm btn-accent-soft" data-toggle-split="true">⚡ 우측 병행 실습창</button>
        <button type="button" class="btn btn-sm btn-primary" data-jump-lab="${escapeHtml(matchedLab.id)}">전체 시뮬레이터 →</button>
      </div>
    `;
  }

  function renderQuizBox(chapter) {
    const quizBox = document.getElementById('chapter-quiz-box');
    if (!quizBox) return;
    const quizzes = chapter.quizzes || [];
    if (!quizzes.length) {
      quizBox.hidden = true;
      quizBox.innerHTML = '';
      return;
    }
    quizBox.hidden = false;
    const chosenMap = state.quizAnswers[chapter.id] || {};

    quizBox.innerHTML =
      `<div class="quiz-box-head">
         <h3>이해도 점검 퀴즈 (${quizzes.length}문항)</h3>
         <button type="button" class="link-chip" data-open-study-tab="quiz">전체 퀴즈 챌린지 →</button>
       </div>` +
      quizzes
        .map((qz, qi) => {
          const picked = chosenMap[qi];
          const answered = typeof picked === 'number';
          const optsHtml = qz.opts
            .map((opt, oi) => {
              let cls = 'quiz-opt-btn';
              if (answered) {
                if (oi === qz.ans) cls += ' is-correct';
                else if (oi === picked) cls += ' is-wrong';
              }
              const optContent = (qz.optsHtml && qz.optsHtml[oi]) || escapeHtml(opt);
              return `<button type="button" class="${cls}" data-quiz-ch="${escapeHtml(chapter.id)}" data-quiz-idx="${qi}" data-opt-idx="${oi}">${optContent}</button>`;
            })
            .join('');
          const expContent = qz.expHtml || escapeHtml(qz.exp);
          const expHtml = answered
            ? `<div class="quiz-exp"><strong>${picked === qz.ans ? '정답!' : '오답입니다.'}</strong> ${expContent}</div>`
            : '';
          const qContent = qz.qHtml || escapeHtml(qz.q);
          return `
            <div class="quiz-item">
              <div class="quiz-q">Q${qi + 1}. ${qContent}</div>
              <div class="quiz-opts">${optsHtml}</div>
              ${expHtml}
            </div>`;
        })
        .join('');
  }

  function syncReaderActionButtons() {
    const compBtn = document.getElementById('toggle-complete-btn');
    if (compBtn) {
      const isDone = state.completed.has(state.chapterId);
      compBtn.classList.toggle('btn-completed', isDone);
      compBtn.textContent = isDone ? '✓ 완료됨' : '✓ 학습 완료';
      compBtn.hidden = state.chapterId === 'overview';
    }
    const bmBtn = document.getElementById('toggle-bookmark-btn');
    if (bmBtn) {
      const isBm = state.bookmarks.has(state.chapterId);
      bmBtn.classList.toggle('is-bookmarked', isBm);
      bmBtn.setAttribute('aria-pressed', String(isBm));
      bmBtn.setAttribute('title', isBm ? '북마크 해제' : '북마크 추가');
      bmBtn.hidden = state.chapterId === 'overview';
    }
  }

  function renderReader(chapterId) {
    const ch = getChapterById(chapterId);
    state.chapterId = ch.id;
    if (ch.id !== 'overview') {
      state.hasVisitedChapter = true;
      writeStorage(STORAGE.lastChapter, ch.id);
    }

    syncFocusMode();
    renderSidebar();

    const headerCard = document.getElementById('chapter-header-card');
    if (headerCard) {
      const partCfg = PART_META.find((p) => p.key === ch.part);
      const badgeCls = partCfg ? partCfg.badgeClass : 'badge-emerald';
      const numLabel = isNumberedChapter(ch) ? `Chapter ${formatChapterNum(ch)}` : 'Guide';
      const qItems =
        ch.questionsHtml && ch.questionsHtml.length
          ? ch.questionsHtml
          : (ch.questions || []).map((q) => escapeHtml(q));
      const questionsHtml = qItems.length
        ? `<div class="ch-questions-box">
             <strong>핵심 질문 · KEY QUESTIONS</strong>
             <ol>${qItems.map((qHtml) => `<li>${qHtml}</li>`).join('')}</ol>
           </div>`
        : '';

      headerCard.innerHTML = `
        <div class="ch-header-badges">
          <span class="badge ${badgeCls}">${escapeHtml(ch.partLabel || ch.part)}</span>
          <span class="badge badge-blue">${escapeHtml(numLabel)}</span>
          <span class="ch-source-ref">${escapeHtml(ch.sourceRef || '')} · 약 ${ch.readMin}분 · <code>${escapeHtml(ch.mdPath)}</code></span>
        </div>
        <h1>${escapeHtml(ch.title)}</h1>
        ${questionsHtml}
      `;
    }

    const coreEl = document.getElementById('chapter-body-core');
    const suppEl = document.getElementById('chapter-body-supp');
    if (coreEl) {
      coreEl.innerHTML = ch.coreHtml || '';
      const taggedCore = annotateChapterDom(coreEl);
      const hintStrip = document.getElementById('term-hint-strip');
      if (hintStrip) hintStrip.hidden = taggedCore === 0;
    }
    if (suppEl) suppEl.innerHTML = ch.suppHtml || '';

    applyReadMode(ch);
    syncReaderActionButtons();
    syncChapterMemo(ch.id);
    renderChapterToc(ch);
    renderLabBridge(ch);
    renderSplitLabDrawer();
    renderQuizBox(ch);

    const footerNav = document.getElementById('chapter-footer-nav');
    if (footerNav) {
      const idx = DATA.chapters.findIndex((c) => c.id === ch.id);
      const prevCh = idx > 0 ? DATA.chapters[idx - 1] : null;
      const nextCh = idx >= 0 && idx < DATA.chapters.length - 1 ? DATA.chapters[idx + 1] : null;

      footerNav.innerHTML = `
        ${
          prevCh
            ? `<button type="button" class="ch-nav-card prev" data-open-chapter="${escapeHtml(prevCh.id)}">
                 <span class="ch-nav-dir">← 이전 챕터</span>
                 <span class="ch-nav-title">${escapeHtml(formatChapterPrefixedTitle(prevCh, true))}</span>
               </button>`
            : '<div></div>'
        }
        ${
          nextCh
            ? `<button type="button" class="ch-nav-card next" data-open-chapter="${escapeHtml(nextCh.id)}">
                 <span class="ch-nav-dir">다음 챕터 →</span>
                 <span class="ch-nav-title">${escapeHtml(formatChapterPrefixedTitle(nextCh, true))}</span>
               </button>`
            : '<div></div>'
        }
      `;
    }
  }

  function updateReadingProgress() {
    const topBtn = document.getElementById('back-to-top-btn');
    if (topBtn) topBtn.hidden = window.scrollY < 360;

    const bar = document.getElementById('reading-progress-bar');
    const pctEl = document.getElementById('toc-read-pct');
    if (!bar) return;
    if (state.view !== 'reader') {
      bar.style.width = '0%';
      return;
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll <= 0 ? 100 : Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    bar.style.width = pct.toFixed(1) + '%';
    if (pctEl) pctEl.textContent = Math.round(pct) + '%';
  }

  /* =========================================================
     VIEW 3: 24H MARKET TIMELINE & US vs KRX MATRIX
     ========================================================= */
  function updateQuickTzConverter() {
    const input = document.getElementById('tz-et-input');
    const out = document.getElementById('tz-kst-output');
    const cap = document.getElementById('tz-mode-caption');
    if (!input || !out) return;
    const raw = (input.value || '15:50').trim();
    out.textContent = formatEtToKst(raw, state.tzMode);
    if (cap) {
      cap.textContent = state.tzMode === 'edt' ? '서머타임 EDT (KST -13h) 적용 중' : '표준시 EST (KST -14h) 적용 중';
    }
  }

  function renderTimelineView() {
    document.querySelectorAll('.mode-btn[data-tz-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-tz-mode') === state.tzMode);
    });
    updateQuickTzConverter();

    const rail = document.getElementById('tl-rail');
    const detail = document.getElementById('tl-detail-panel');
    if (rail && detail) {
      rail.innerHTML = TIMELINE_MILESTONES.map((ms, idx) => {
        const active = idx === state.timelineIdx;
        const kst = formatEtToKst(ms.et, state.tzMode);
        return `
          <button type="button" class="tl-node${active ? ' is-active' : ''}" role="tab" aria-selected="${active}" data-tl-idx="${idx}">
            <span class="tl-node-et">${escapeHtml(ms.et)} ET</span>
            <span class="tl-node-kst">${escapeHtml(kst)}</span>
            <span class="tl-node-label">${escapeHtml(ms.short)}</span>
          </button>`;
      }).join('');

      const cur = TIMELINE_MILESTONES[state.timelineIdx] || TIMELINE_MILESTONES[0];
      const curKst = formatEtToKst(cur.et, state.tzMode);
      const tzLabel = state.tzMode === 'edt' ? '미국 서머타임 EDT 기준' : '미국 표준시 EST 기준';
      const chObj = getChapterById(cur.chapterId);

      detail.innerHTML = `
        <div class="tl-detail-top">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="badge ${cur.tagCls}">${escapeHtml(cur.tag)}</span>
              <span class="mono-accent" style="font-size:13px;font-weight:700">${escapeHtml(cur.et)} ET = ${escapeHtml(curKst)} (${tzLabel})</span>
            </div>
            <h3>${escapeHtml(cur.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm btn-outline" data-open-chapter="${escapeHtml(cur.chapterId)}">
            Ch ${formatChapterNum(chObj)} 원문 상세 보기 →
          </button>
        </div>

        <div class="tl-venue-grid">
          <div class="tl-venue-card">
            <div class="tl-venue-head"><strong>Nasdaq 상장종목</strong><span class="badge ${cur.nasdaq.cls}">${escapeHtml(cur.nasdaq.status)}</span></div>
            <p>${escapeHtml(cur.nasdaq.desc)}</p>
          </div>
          <div class="tl-venue-card">
            <div class="tl-venue-head"><strong>NYSE 상장종목</strong><span class="badge ${cur.nyse.cls}">${escapeHtml(cur.nyse.status)}</span></div>
            <p>${escapeHtml(cur.nyse.desc)}</p>
          </div>
          <div class="tl-venue-card">
            <div class="tl-venue-head"><strong>타 거래소 · ATS</strong><span class="badge ${cur.other.cls}">${escapeHtml(cur.other.status)}</span></div>
            <p>${escapeHtml(cur.other.desc)}</p>
          </div>
          <div class="tl-venue-card">
            <div class="tl-venue-head"><strong>시세 · 안정화 규제</strong><span class="badge ${cur.reg.cls}">${escapeHtml(cur.reg.status)}</span></div>
            <p>${escapeHtml(cur.reg.desc)}</p>
          </div>
        </div>
      `;
    }

    renderCompareMatrix();
  }

  function renderCompareMatrix() {
    const filterEl = document.getElementById('compare-cat-filters');
    const grid = document.getElementById('compare-matrix-grid');
    if (!filterEl || !grid) return;

    const cats = ['전체', ...Array.from(new Set(KRX_COMPARISON_DATA.map((d) => d.cat)))];
    filterEl.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="filter-chip${state.compareCat === c ? ' is-active' : ''}" data-compare-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
      )
      .join('');

    const items = KRX_COMPARISON_DATA.filter((d) => state.compareCat === '전체' || d.cat === state.compareCat);
    grid.innerHTML = items
      .map((item) => {
        const ch = getChapterById(item.ch);
        return `
          <article class="compare-card">
            <div class="compare-card-head">
              <div>
                <span class="card-kicker">${escapeHtml(item.cat)}</span>
                <h3>${escapeHtml(item.title)}</h3>
              </div>
              <button type="button" class="link-chip" data-open-chapter="${escapeHtml(item.ch)}">Ch ${formatChapterNum(ch)} →</button>
            </div>
            <div class="compare-sides">
              <div class="compare-box kr">
                <span class="compare-country">KR · 한국 (KRX · NXT · 예탁원)</span>
                ${escapeHtml(item.kr)}
              </div>
              <div class="compare-box us">
                <span class="compare-country">US · 미국 (17 SRO · ATS · DTCC)</span>
                ${escapeHtml(item.us)}
              </div>
            </div>
            <p class="compare-insight">💡 <strong>실무 포인트:</strong> ${escapeHtml(item.insight)}</p>
          </article>`;
      })
      .join('');
  }

  /* =========================================================
     VIEW 4: INTERACTIVE LABS (5 QUANTITATIVE SIMULATORS)
     ========================================================= */
  function renderLabs() {
    document.querySelectorAll('.lab-tab[data-lab]').forEach((tab) => {
      const active = tab.getAttribute('data-lab') === state.lab;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.lab-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === state.lab);
    });
    document.querySelectorAll('.mode-btn[data-sublab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-sublab') === state.sublab);
    });
    document.querySelectorAll('.sublab-box').forEach((box) => {
      box.classList.toggle('is-active', box.id === 'sublab-' + state.sublab);
    });

    calculateLab1();
    calculateLab5Nbbo();
    calculateLab2Nasdaq();
    calculateLab2NyseDorder();
    calculateLab2Parity();
    calculateLab4Mwcb();
    calculateLab4Luld();
    renderLab3();
  }

  /* LAB 1: PFOF & Fee Structure Economics */
  function calculateLab1() {
    const out = document.getElementById('lab1-results');
    if (!out) return;

    const shares = Math.max(1, Number(document.getElementById('lab1-shares')?.value || 1000));
    const nbb = Math.max(0.01, Number(document.getElementById('lab1-nbb')?.value || 50));
    const rawNbo = Math.max(0.01, Number(document.getElementById('lab1-nbo')?.value || 50.04));
    const nbo = Math.max(nbb, rawNbo);
    const spread = Math.max(0, nbo - nbb);
    const mid = (nbb + nbo) / 2;
    const spreadBps = mid > 0 ? (spread / mid) * 10000 : 0;

    const piInput = Math.max(0, Number(document.getElementById('lab1-pi')?.value || 0));
    const pi = Math.min(piInput, spread);
    const pfof = Math.max(0, Number(document.getElementById('lab1-pfof')?.value || 0));
    const rawTakeMil = Math.max(0, Number(document.getElementById('lab1-take')?.value || 0));
    const takeMil = Math.min(3.0, rawTakeMil);
    const rebateMil = Math.max(0, Number(document.getElementById('lab1-rebate')?.value || 0));
    const invFeeMil = Math.max(0, Number(document.getElementById('lab1-inv-fee')?.value || 0));
    const invRebMil = Math.max(0, Number(document.getElementById('lab1-inv-reb')?.value || 0));
    const iexFeeMil = 0.9;

    const wsBuyPrice = nbo - pi;
    const wsSellPrice = nbb + pi;
    const investorSavedVsNbo = pi * shares;
    const brokerPfofTotal = pfof * shares;
    const wsEdgeVsMid = (wsBuyPrice - mid) * shares;
    const wsRoundTripCapture = (spread - 2 * pi - 2 * pfof) * shares;

    const litTakerFee = -(takeMil * 0.001) * shares;
    const litMakerReb = rebateMil * 0.001 * shares;
    const litNetCap = (takeMil - rebateMil) * 0.001 * shares;

    const invTakerReb = invRebMil * 0.001 * shares;
    const invMakerFee = -(invFeeMil * 0.001) * shares;
    const invNetCap = (invFeeMil - invRebMil) * 0.001 * shares;

    const iexTakerFee = -(iexFeeMil * 0.001) * shares;
    const iexNetCap = (iexFeeMil * 2 * 0.001) * shares;

    const wsPos = spread > 0 ? Math.min(100, Math.max(0, ((wsBuyPrice - nbb) / spread) * 100)) : 50;
    const piLeft = wsPos;
    const piWidth = Math.max(0, 100 - wsPos);
    const edgeLeft = Math.min(50, wsPos);
    const edgeWidth = Math.abs(wsPos - 50);

    const rule610Warn =
      rawTakeMil > 3.0
        ? `<div class="callout callout-tip" style="margin:0 0 12px"><strong>Reg NMS Rule 610 상한 적용:</strong> 입력한 ${rawTakeMil.toFixed(1)}밀은 법정 상한(3.0밀 = $0.0030)을 초과하여 <strong>3.0밀</strong>로 제한 계산되었습니다.</div>`
        : '';

    out.innerHTML = `
      ${rule610Warn}
      <div class="ruler-box">
        <div class="ruler-title">NBBO 스프레드 체결 위치 시각화 (매수 주문 기준)</div>
        <div class="ruler-track">
          <div class="ruler-fill-edge" style="left:${edgeLeft.toFixed(1)}%;width:${edgeWidth.toFixed(1)}%"></div>
          <div class="ruler-fill-pi" style="left:${piLeft.toFixed(1)}%;width:${piWidth.toFixed(1)}%"></div>
          <div class="ruler-pin" style="left:50%;background:var(--muted)"><span class="ruler-pin-label bottom" style="color:var(--muted)">Mid ${formatUsd(mid, 3)}</span></div>
          <div class="ruler-pin" style="left:${wsPos.toFixed(1)}%;background:var(--emerald)"><span class="ruler-pin-label top" style="color:var(--emerald)">체결 ${formatUsd(wsBuyPrice, 4)}</span></div>
        </div>
        <div class="ruler-ends">
          <span>NBB ${formatUsd(nbb, 2)}</span>
          <span style="color:var(--emerald)">가격 개선 -${formatUsd(pi, 4)}/주</span>
          <span>NBO ${formatUsd(nbo, 2)}</span>
        </div>
      </div>

      <div class="lab-metric-grid">
        <div class="lab-metric">
          <small>NBBO 스프레드 · Midpoint</small>
          <strong>${formatUsd(spread, 2)} (${spreadBps.toFixed(1)}bp)</strong>
          <small>중간가 ${formatUsd(mid, 4)}</small>
        </div>
        <div class="lab-metric">
          <small>도매상 매수 체결가 (Sub-penny)</small>
          <strong>${formatUsd(wsBuyPrice, 4)}</strong>
          <small>투자자 NBO 대비 ${formatSignedUsd(investorSavedVsNbo, 2)} 절감</small>
        </div>
        <div class="lab-metric">
          <small>리테일 브로커 PFOF 수취</small>
          <strong>${formatSignedUsd(brokerPfofTotal, 2)}</strong>
          <small>주당 $${pfof.toFixed(4)} (${(pfof * 1000).toFixed(2)}밀)</small>
        </div>
        <div class="lab-metric">
          <small>도매상 단방향 vs 양방향 순캡처</small>
          <strong>${formatSignedUsd(wsEdgeVsMid, 2)} / ${formatSignedUsd(wsRoundTripCapture, 2)}</strong>
          <small>Mid 엣지 / 매수·매도 상계 후</small>
        </div>
      </div>

      <div class="table-scroll">
        <table class="lab-table">
          <thead>
            <tr>
              <th>체결 경로 (${shares.toLocaleString()}주)</th>
              <th>실체결 가격</th>
              <th>Taker 손익/비용</th>
              <th>Maker · 브로커</th>
              <th>플랫폼 순마진</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Wholesaler (OTC)</strong></td>
              <td>${formatUsd(wsBuyPrice, 4)}<br><small>(매도 ${formatUsd(wsSellPrice, 4)})</small></td>
              <td>NBO 대비 <strong>${formatSignedUsd(investorSavedVsNbo, 2)}</strong> 개선</td>
              <td>PFOF ${formatSignedUsd(brokerPfofTotal, 2)}</td>
              <td>왕복 ${formatSignedUsd(wsRoundTripCapture, 2)}</td>
            </tr>
            <tr>
              <td><strong>Lit Maker-Taker</strong></td>
              <td>${formatUsd(nbo, 2)}</td>
              <td>${formatSignedUsd(litTakerFee, 2)} (-${takeMil.toFixed(1)}밀)</td>
              <td>${formatSignedUsd(litMakerReb, 2)} (+${rebateMil.toFixed(1)}밀)</td>
              <td>${formatSignedUsd(litNetCap, 2)}</td>
            </tr>
            <tr>
              <td><strong>Inverted (BX·BYX)</strong></td>
              <td>${formatUsd(nbo, 2)}</td>
              <td>${formatSignedUsd(invTakerReb, 2)} (+${invRebMil.toFixed(1)}밀)</td>
              <td>${formatSignedUsd(invMakerFee, 2)} (-${invFeeMil.toFixed(1)}밀)</td>
              <td>${formatSignedUsd(invNetCap, 2)}</td>
            </tr>
            <tr>
              <td><strong>Flat-Fee (IEX)</strong></td>
              <td>${formatUsd(nbo, 2)}</td>
              <td>${formatSignedUsd(iexTakerFee, 2)} (-${iexFeeMil.toFixed(1)}밀)</td>
              <td>${formatSignedUsd(iexTakerFee, 2)} (-${iexFeeMil.toFixed(1)}밀)</td>
              <td>${formatSignedUsd(iexNetCap, 2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  /* LAB 2 (NEW!): Multi-Venue NBBO, Rule 611 & ISO Sweep Simulator */
  function runMultiVenueSimulation(orderQty, limitPx, mode, fadeMode) {
    // National Order Book Montage (NBB = $100.00, NBO = $100.01, Mid = $100.005)
    const venues = [
      { id: 'iex-dark', name: 'IEX / ATS Dark (Midpoint)', type: 'Dark', ask: 100.005, size: 400, feeMil: -0.9, protected: false },
      { id: 'bx-inv', name: 'Nasdaq BX (Inverted Lit)', type: 'Inverted', ask: 100.01, size: 300, feeMil: +1.5, protected: true },
      { id: 'xnas', name: 'Nasdaq (Maker-Taker Lit)', type: 'Lit', ask: 100.01, size: 400, feeMil: -3.0, protected: true },
      { id: 'arcx', name: 'NYSE Arca (Maker-Taker Lit)', type: 'Lit', ask: 100.02, size: 500, feeMil: -3.0, protected: true },
      { id: 'bats', name: 'Cboe BZX (Maker-Taker Lit)', type: 'Lit', ask: 100.03, size: 600, feeMil: -3.0, protected: true }
    ].map((v) => ({ ...v, avail: v.size, filled: 0, faded: 0, note: '대기' }));

    let rem = orderQty;
    let summaryHtml = '';

    if (mode === 'sor-dark') {
      // Stage 1: Dark Midpoint -> Stage 2: Inverted NBO -> Lit NBO -> Deeper levels (subject to quote fading!)
      venues.forEach((v) => {
        if (v.ask > limitPx + 1e-9) {
          v.note = '지정가 초과';
          return;
        }
        if (fadeMode === 'fading' && v.ask >= 100.02) {
          v.faded = Math.floor(v.avail * 0.5);
          v.avail -= v.faded;
        }
        const take = Math.min(rem, v.avail);
        v.filled = take;
        rem -= take;
        v.note = take > 0 ? (v.faded > 0 ? `순차 지연으로 ${v.faded}주 증발 후 체결` : 'SOR 우선순위 체결') : '소진 불필요';
      });
      summaryHtml =
        `<strong>Dark-First Waterfall SOR:</strong> 먼저 다크풀 중간가(<code>$100.005</code>)에서 가격개선을 챙긴 뒤, Taker 리베이트(+1.5밀)를 주는 <strong>Inverted 거래소(BX)</strong> → 일반 Lit 순서로 비용을 최소화했습니다.` +
        (fadeMode === 'fading' ? ' 단, 순차 라우팅 시차로 인해 $100.02 이상 차순위 호가 일부가 HFT에 의해 도망(Quote Fading)갔습니다.' : '');
    } else if (mode === 'iso-sweep') {
      // Skip Dark, fire parallel ISOs to all Lit venues up to limitPx simultaneously (0 Quote Fading!)
      venues.forEach((v) => {
        if (v.type === 'Dark') {
          v.note = 'ISO 즉시 스윕 시 생략';
          return;
        }
        if (v.ask > limitPx + 1e-9) {
          v.note = '지정가 초과';
          return;
        }
        const take = Math.min(rem, v.avail);
        v.filled = take;
        rem -= take;
        v.note = take > 0 ? 'Pacing 동시 ISO 즉시 체결' : '잔량 대기';
      });
      summaryHtml = `<strong>ISO (Intermarket Sweep Order) 동시 타격:</strong> 다크풀 탐색을 생략하고 복수 Lit 거래소에 <code>ISO</code> 패킷을 동시 도착시켜 <strong>Quote Fading(물량 증발 0주)을 원천 차단</strong>했습니다. <code>Rule 611(b)(5)</code>에 따라 상위 NBO 소진 책임은 100% 발주 증권사에 귀속됩니다.`;
    } else {
      // Single-Exchange Naive Order sent ONLY to Nasdaq (XNAS)
      // Nasdaq fills its own $100.01 (400sh). Cannot fill $100.02 locally while BX still has Protected NBO $100.01 -> must route to BX first per Rule 611!
      const xnas = venues.find((v) => v.id === 'xnas');
      const bx = venues.find((v) => v.id === 'bx-inv');
      if (xnas && xnas.ask <= limitPx + 1e-9) {
        const t1 = Math.min(rem, xnas.avail);
        xnas.filled = t1;
        rem -= t1;
        xnas.note = '자체 오더북 NBO 우선 체결';
      }
      if (rem > 0 && bx && bx.ask <= limitPx + 1e-9) {
        const t2 = Math.min(rem, bx.avail);
        bx.filled = t2;
        rem -= t2;
        bx.note = 'Rule 611 준수를 위해 Nasdaq이 강제 아웃바운드 라우팅';
      }
      venues.forEach((v) => {
        if (v.id !== 'xnas' && v.id !== 'bx-inv') {
          v.note = v.type === 'Dark' ? '미탐색 (기회 상실)' : '단일 거래소 주문 미도달';
        }
      });
      summaryHtml = `<strong>단일 거래소(Nasdaq) 일반 주문:</strong> 다크풀 중간가(<code>$100.005</code>) 기회를 놓쳤으며, Nasdaq 자체 물량(400주) 소진 후 타 거래소(BX)에 남아있는 <code>$100.01</code> 보호호가를 무시하고 체결할 수 없어(<strong>Rule 611 Trade-through 금지</strong>) 거래소 라우터가 강제 우회 전송했습니다.`;
    }

    const totalFilled = venues.reduce((a, v) => a + v.filled, 0);
    const totalNotional = venues.reduce((a, v) => a + v.filled * v.ask, 0);
    const vwap = totalFilled > 0 ? totalNotional / totalFilled : 0;
    const netFeeUsd = venues.reduce((a, v) => a + v.filled * v.feeMil * 0.001, 0);

    return { venues, totalFilled, unfilled: orderQty - totalFilled, vwap, netFeeUsd, summaryHtml };
  }

  function calculateLab5Nbbo() {
    const verdictEl = document.getElementById('lab5-verdict');
    const outEl = document.getElementById('lab5-book-results');
    if (!verdictEl || !outEl) return;

    const qty = Math.max(100, Number(document.getElementById('lab5-qty')?.value || 1400));
    const limitPx = Number(document.getElementById('lab5-limit')?.value || 100.02);
    const mode = document.getElementById('lab5-mode')?.value || 'sor-dark';
    const fade = document.getElementById('lab5-fade')?.value || 'none';

    const res = runMultiVenueSimulation(qty, limitPx, mode, fade);
    verdictEl.innerHTML = res.summaryHtml;

    outEl.innerHTML = `
      <div class="lab-metric-grid">
        <div class="lab-metric">
          <small>총 체결 / 미체결 잔량</small>
          <strong>${res.totalFilled.toLocaleString()}주 / ${res.unfilled.toLocaleString()}주</strong>
          <small>요청 수량 ${qty.toLocaleString()}주 (상한 $${limitPx.toFixed(2)})</small>
        </div>
        <div class="lab-metric">
          <small>평균 체결 단가 (VWAP) · 순수수료</small>
          <strong>${res.totalFilled > 0 ? '$' + res.vwap.toFixed(4) : '-'}</strong>
          <small>수수료/리베이트 합계: ${formatSignedUsd(res.netFeeUsd, 2)}</small>
        </div>
      </div>
      <div class="table-scroll">
        <table class="lab-table">
          <thead>
            <tr>
              <th>플랫폼 (보호호가 여부)</th>
              <th>매도호가</th>
              <th>초기 잔량</th>
              <th>체결 수량</th>
              <th>수수료율</th>
              <th>처리 상태</th>
            </tr>
          </thead>
          <tbody>
            ${res.venues
              .map((v) => {
                const pct = v.size > 0 ? (v.filled / v.size) * 100 : 0;
                return `
                  <tr class="${v.filled > 0 ? 'ep-winner-row' : ''}">
                    <td><strong>${escapeHtml(v.name)}</strong><br><small>${v.protected ? 'Protected NBO/Depth' : 'Non-Displayed Dark'}</small></td>
                    <td>$${v.ask.toFixed(3)}</td>
                    <td>${v.size}주${v.faded > 0 ? ` <small style="color:var(--danger)">(-${v.faded} 증발)</small>` : ''}</td>
                    <td>
                      <strong>${v.filled}주</strong>
                      <div class="mini-bar-wrap"><div class="mini-bar" style="width:${pct.toFixed(0)}%;background:var(--emerald)"></div></div>
                    </td>
                    <td>${v.feeMil > 0 ? `+${v.feeMil.toFixed(1)}밀` : `${v.feeMil.toFixed(1)}밀`}</td>
                    <td><small>${escapeHtml(v.note)}</small></td>
                  </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* LAB 3A & 3B: Nasdaq & NYSE Closing Auctions */
  function calculateLab2Nasdaq() {
    const slidBox = document.getElementById('lab2-sliding-result');
    const tableWrap = document.getElementById('lab2-ep-table-wrap');
    const summaryEl = document.getElementById('lab2-ep-summary');
    if (!slidBox || !tableWrap || !summaryEl) return;

    const bid = Number(document.getElementById('lab2-bid')?.value || 99.9);
    const ask = Number(document.getElementById('lab2-ask')?.value || 100.1);
    const last = Number(document.getElementById('lab2-last')?.value || 100.05);
    const locPrice = Number(document.getElementById('lab2-loc-price')?.value || 100.5);
    const locQty = Math.max(0, Number(document.getElementById('lab2-loc-qty')?.value || 0));

    const isCrossed = bid > ask;
    const refCap = isCrossed ? last : Math.max(ask, last);
    const effectiveLoc = Math.min(locPrice, refCap);
    const wasSlid = locPrice > refCap;

    slidBox.innerHTML = `
      <strong>15:55 Late LOC Price Sliding 판정 (${isCrossed ? 'Crossed 예외' : '정상/Locked 시장'})</strong><br>
      매수 상한(Reference Price) = ${isCrossed ? `Last Sale $${last.toFixed(2)}` : `Max(Best Offer $${ask.toFixed(2)}, Last Sale $${last.toFixed(2)})`} = <strong>$${refCap.toFixed(2)}</strong><br>
      제출가 <code>$${locPrice.toFixed(2)}</code> → 최종 유효가 <strong><code>$${effectiveLoc.toFixed(2)}</code></strong>
      (${wasSlid ? '상한 초과로 강제 Sliding 재조정됨!' : '상한 이하이므로 원 제출 가격 유지'})
    `;

    const nearHundred = Math.abs(last - 100.0) <= 2.0;
    const baseLevels = nearHundred
      ? [
          { price: 100.2, baseBuy: 5000, baseSell: 9000 },
          { price: 100.1, baseBuy: 7000, baseSell: 7500 },
          { price: 100.0, baseBuy: 8000, baseSell: 7000 },
          { price: 99.9, baseBuy: 9000, baseSell: 4000 }
        ]
      : [
          { price: Number((last + 0.15).toFixed(2)), baseBuy: 5000, baseSell: 9000 },
          { price: Number((last + 0.05).toFixed(2)), baseBuy: 7000, baseSell: 7500 },
          { price: Number((last - 0.05).toFixed(2)), baseBuy: 8000, baseSell: 7000 },
          { price: Number((last - 0.15).toFixed(2)), baseBuy: 9000, baseSell: 4000 }
        ];

    const rows = baseLevels.map((lvl) => {
      const addedBuy = effectiveLoc + 1e-9 >= lvl.price ? locQty : 0;
      const totalBuy = lvl.baseBuy + addedBuy;
      const totalSell = lvl.baseSell;
      const paired = Math.min(totalBuy, totalSell);
      const imbSigned = totalBuy - totalSell;
      const imbAbs = Math.abs(imbSigned);
      const side = imbSigned > 0 ? '매수 우위' : imbSigned < 0 ? '매도 우위' : '균형 (0)';
      const dist = Math.abs(lvl.price - last);
      return { price: lvl.price, addedBuy, totalBuy, totalSell, paired, imbSigned, imbAbs, side, dist };
    });

    const maxQty = Math.max(1, ...rows.map((r) => Math.max(r.totalBuy, r.totalSell)));
    const maxPaired = Math.max(...rows.map((r) => r.paired));
    let cands = rows.filter((r) => r.paired === maxPaired);
    let decidedStep = 'Step 1 (최대 체결 수량 단독 1위)';

    if (cands.length > 1) {
      const minImb = Math.min(...cands.map((r) => r.imbAbs));
      cands = cands.filter((r) => r.imbAbs === minImb);
      decidedStep = 'Step 2 (동률 최대 체결 후 최소 불균형으로 확정)';
    }
    if (cands.length > 1) {
      const allBuyImb = cands.every((r) => r.imbSigned > 0);
      const allSellImb = cands.every((r) => r.imbSigned < 0);
      if (allBuyImb) {
        const hi = Math.max(...cands.map((r) => r.price));
        cands = cands.filter((r) => r.price === hi);
        decidedStep = 'Step 3 (매수 우위 지속 시 더 높은 가격 선택)';
      } else if (allSellImb) {
        const lo = Math.min(...cands.map((r) => r.price));
        cands = cands.filter((r) => r.price === lo);
        decidedStep = 'Step 3 (매도 우위 지속 시 더 낮은 가격 선택)';
      }
    }
    if (cands.length > 1) {
      const minDist = Math.min(...cands.map((r) => r.dist));
      cands = cands.filter((r) => Math.abs(r.dist - minDist) < 1e-6);
      decidedStep = 'Step 4 (Last Sale / Reference Price에 가장 가까운 가격)';
    }
    const winner = cands[0];

    tableWrap.innerHTML = `
      <div class="table-scroll">
        <table class="lab-table">
          <thead>
            <tr>
              <th>후보가</th>
              <th>누적 매수 (내 주문)</th>
              <th>누적 매도</th>
              <th>Step 1 체결</th>
              <th>Step 2 불균형</th>
              <th>Step 4 거리</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r) => `
              <tr class="${r.price === winner.price ? 'ep-winner-row' : ''}">
                <td>$${r.price.toFixed(2)} ${r.price === winner.price ? '★' : ''}</td>
                <td>
                  ${r.totalBuy.toLocaleString()}주 <small>(+${r.addedBuy.toLocaleString()})</small>
                  <div class="mini-bar-wrap"><div class="mini-bar" style="width:${((r.totalBuy / maxQty) * 100).toFixed(0)}%"></div></div>
                </td>
                <td>
                  ${r.totalSell.toLocaleString()}주
                  <div class="mini-bar-wrap"><div class="mini-bar sell" style="width:${((r.totalSell / maxQty) * 100).toFixed(0)}%"></div></div>
                </td>
                <td><strong>${r.paired.toLocaleString()}주</strong></td>
                <td>${r.imbAbs.toLocaleString()}주<br><small>${r.side}</small></td>
                <td>$${r.dist.toFixed(2)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    summaryEl.innerHTML = `
      <strong>최종 확정 EP (NOCP): $${winner.price.toFixed(2)}</strong> · 체결량 <strong>${winner.paired.toLocaleString()}주</strong><br>
      <small>결정 근거: ${escapeHtml(decidedStep)} | 잔여 불균형: ${winner.imbAbs.toLocaleString()}주 (${winner.side})</small>
    `;
  }

  function calculateLab2NyseDorder() {
    const trackEl = document.getElementById('lab2-dorder-track');
    const out = document.getElementById('lab2-dorder-result');
    const pValLabel = document.getElementById('lab2-p-val');
    const slider = document.getElementById('lab2-p-slider');
    const imbDirEl = document.getElementById('lab2-imb-dir');
    const phaseEl = document.getElementById('lab2-nyse-phase');
    if (!out || !slider || !imbDirEl || !phaseEl) return;

    const p = Number(slider.value);
    if (pValLabel) pValLabel.textContent = '$' + p.toFixed(2);

    const imbDir = imbDirEl.value;
    const phase = phaseEl.value;
    const floor = 99.5;
    const cap = 100.5;
    const totalOrder = 100000;
    const imbQty = imbDir === 'sell' ? 60000 : 40000;

    const pct = Math.min(100, Math.max(0, ((p - 98.5) / (101.0 - 98.5)) * 100));
    if (trackEl) {
      trackEl.innerHTML = `
        <div class="zone-track-card">
          <div class="ruler-title">D-Order 가격 구간 맵 ($98.50 ~ $101.00)</div>
          <div class="zone-segments">
            <div class="zone-seg floor">기본 지정가 ≤$99.50</div>
            <div class="zone-seg discretion">재량 스텔스 $99.51~$100.50</div>
            <div class="zone-seg above">&gt;$100.50 제외</div>
          </div>
          <div class="zone-pointer-rail">
            <div class="zone-pointer" style="left:${pct.toFixed(1)}%">▲ P=$${p.toFixed(2)}</div>
          </div>
        </div>
      `;
    }

    let activeQty = 0;
    let statusBadge = '';
    let explanation = '';
    let calloutCls = 'callout-note';

    if (phase === 'unmasked') {
      if (p > cap) {
        activeQty = 0;
        statusBadge = '한도 초과 · 0주 제외';
        explanation = `15:59:50 이후 Firm Limit ($${cap.toFixed(2)})로 공개 전이되었으나, 잠정가 $${p.toFixed(2)}가 상한을 넘어 체결 풀에서 제외됩니다.`;
      } else {
        activeQty = totalOrder;
        statusBadge = 'Unmasked · 100,000주 전량 공개';
        calloutCls = 'callout-tip';
        explanation = `15:59:50 State Transition 완료! 이제 재량 조건과 무관하게 <strong>$${cap.toFixed(2)} 일반 확정 LOC 100,000주</strong>로 전환되어 CIB와 매칭에 100% 공개 참여합니다.`;
      }
    } else {
      if (p > cap) {
        activeQty = 0;
        statusBadge = '재량 한도 초과 · 0주';
        explanation = `잠정가 $${p.toFixed(2)} > 재량 상한 $${cap.toFixed(2)}. 한도를 초과하여 0주(OIB 미반영)입니다.`;
      } else if (p <= floor) {
        activeQty = totalOrder;
        statusBadge = '기본 지정가 구간 · 100,000주 전량';
        calloutCls = 'callout-supplement';
        explanation = `잠정가 $${p.toFixed(2)} ≤ 기본 지정가 $${floor.toFixed(2)}. 일반 LOC와 동일하게 불균형 방향과 무관하게 100,000주 전량 참여합니다.`;
      } else if (imbDir === 'sell') {
        activeQty = imbQty;
        statusBadge = `스텔스 발동 · 딱 ${imbQty.toLocaleString()}주 동원`;
        calloutCls = 'callout-tip';
        explanation = `잠정가 $${p.toFixed(2)}는 재량 구간입니다. 매도 초과(${imbQty.toLocaleString()}주)를 줄이기 위해 엔진이 <strong>${imbQty.toLocaleString()}주만 조용히 동원</strong>해 불균형을 0주로 만들고 나머지 ${(totalOrder - imbQty).toLocaleString()}주는 숨깁니다.`;
      } else {
        activeQty = 0;
        statusBadge = '스텔스 침묵 · 0주 (비활성)';
        explanation = `잠정가 $${p.toFixed(2)}는 재량 구간이지만 이미 <strong>매수 초과(${imbQty.toLocaleString()}주)</strong> 상태입니다. 추가 참여 시 가격만 급등하므로 15:59:50 전까지는 단 1주도 OIB에 노출하지 않습니다.`;
      }
    }

    out.innerHTML = `
      <div class="callout ${calloutCls}" style="margin:0">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <strong>현재 D-Order 유효 참여 수량: ${activeQty.toLocaleString()}주</strong>
          <span class="badge badge-blue">${escapeHtml(statusBadge)}</span>
        </div>
        <p style="margin:0;font-size:13.5px">${explanation}</p>
      </div>
    `;
  }

  function calculateLab2Parity() {
    const out = document.getElementById('lab2-parity-result');
    if (!out) return;

    const supply = Math.max(0, Math.floor(Number(document.getElementById('lab2-par-supply')?.value || 0)));
    const participants = [
      { name: 'Book Participant', demand: Math.max(0, Math.floor(Number(document.getElementById('lab2-par-book')?.value || 0))) },
      { name: 'Floor Broker A', demand: Math.max(0, Math.floor(Number(document.getElementById('lab2-par-ba')?.value || 0))) },
      { name: 'Floor Broker B', demand: Math.max(0, Math.floor(Number(document.getElementById('lab2-par-bb')?.value || 0))) },
      { name: 'DMM Interest', demand: Math.max(0, Math.floor(Number(document.getElementById('lab2-par-dmm')?.value || 0))) }
    ].map((p) => ({ ...p, filled: 0 }));

    let remaining = supply;
    const rounds = [];
    let roundNo = 1;

    while (remaining > 0) {
      const active = participants.filter((p) => p.demand > p.filled);
      if (!active.length) break;
      const base = Math.floor(remaining / active.length);
      let rem = remaining % active.length;
      let distributedThisRound = 0;
      const details = [];

      if (base === 0) {
        for (let i = 0; i < active.length && remaining > 0; i++) {
          active[i].filled += 1;
          remaining -= 1;
          distributedThisRound += 1;
          details.push(`${active[i].name.split(' ')[0]}+1`);
        }
        rounds.push({ round: roundNo++, units: active.length, quota: '잔여 1주씩', note: details.join(', ') });
        break;
      }

      active.forEach((p) => {
        const extra = rem > 0 ? 1 : 0;
        if (rem > 0) rem -= 1;
        const target = base + extra;
        const need = p.demand - p.filled;
        const give = Math.min(need, target);
        p.filled += give;
        distributedThisRound += give;
        details.push(`${p.name} +${give.toLocaleString()}${give < target ? ' (완전 체결)' : ''}`);
      });

      remaining -= distributedThisRound;
      rounds.push({
        round: roundNo++,
        units: active.length,
        quota: `1/${active.length} (~${base.toLocaleString()}주)`,
        note: details.join(' · ')
      });
    }

    const totalDemand = participants.reduce((acc, p) => acc + p.demand, 0);
    const totalFilled = participants.reduce((acc, p) => acc + p.filled, 0);

    out.innerHTML = `
      <div class="table-scroll">
        <table class="lab-table">
          <thead>
            <tr>
              <th>참여 단위</th>
              <th>제출 수량</th>
              <th>Parity 배분</th>
              <th>체결률</th>
            </tr>
          </thead>
          <tbody>
            ${participants
              .map((p) => {
                const pct = p.demand > 0 ? (p.filled / p.demand) * 100 : 0;
                return `
                  <tr>
                    <td><strong>${escapeHtml(p.name)}</strong></td>
                    <td>${p.demand.toLocaleString()}주</td>
                    <td><strong>${p.filled.toLocaleString()}주</strong></td>
                    <td>
                      ${pct.toFixed(1)}%
                      <div class="mini-bar-wrap"><div class="mini-bar" style="width:${pct.toFixed(0)}%;background:var(--emerald)"></div></div>
                    </td>
                  </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>
      <div class="ep-summary-box" style="margin-top:10px">
        <strong>총 체결: ${totalFilled.toLocaleString()}주</strong> (공급 ${supply.toLocaleString()}주 / 대기 ${totalDemand.toLocaleString()}주 · 미체결 ${(totalDemand - totalFilled).toLocaleString()}주)
        <div style="margin-top:6px;font-size:12.5px;color:var(--text-secondary)">
          ${rounds.map((r) => `<div>• <strong>${r.round}차 배분</strong> (${r.units}단위, ${r.quota}): ${escapeHtml(r.note)}</div>`).join('')}
        </div>
      </div>
    `;
  }

  /* LAB 4: MWCB & LULD Price Stabilization Simulator */
  function calculateLab4Mwcb() {
    const out = document.getElementById('lab4-mwcb-result');
    const spSlider = document.getElementById('lab4-sp-slider');
    const timeSlider = document.getElementById('lab4-time-slider');
    const spVal = document.getElementById('lab4-sp-val');
    const timeVal = document.getElementById('lab4-time-val');
    if (!out || !spSlider || !timeSlider) return;

    const drop = Number(spSlider.value);
    const mins = Number(timeSlider.value);
    const hh = String(Math.floor(mins / 60)).padStart(2, '0');
    const mm = String(mins % 60).padStart(2, '0');
    const before1525 = mins < 15 * 60 + 25;

    if (spVal) spVal.textContent = drop.toFixed(1) + '%';
    if (timeVal) timeVal.textContent = `${hh}:${mm} ET`;

    let badge = '정상 거래 (발동 없음)';
    let badgeCls = 'badge-emerald';
    let calloutCls = 'callout-note';
    let detail = 'S&P 500 하락률이 -7.0% 미만이므로 전 시장 서킷브레이커가 발동하지 않고 모든 거래소·ATS가 정상 거래됩니다.';
    let l1Cls = '', l2Cls = '', l3Cls = '';

    if (drop <= -20) {
      l1Cls = 'is-warn'; l2Cls = 'is-warn'; l3Cls = 'is-hit';
      badge = 'Level 3 발동 · 당일 정규장 즉시 종료';
      badgeCls = 'badge-danger';
      calloutCls = 'callout-tip';
      detail = `시간(${hh}:${mm} ET)과 무관하게 S&P 500이 <strong>-20% 이하(${drop.toFixed(1)}%)</strong>로 급락해 미국 전 거래소·ATS의 <strong>당일 정규장이 즉시 종료</strong>됩니다 (당일 거래 재개 없음).`;
    } else if (drop <= -13) {
      l1Cls = 'is-warn'; l2Cls = before1525 ? 'is-hit' : 'is-warn';
      if (before1525) {
        badge = 'Level 2 발동 · 전 시장 15분 매매 정지';
        badgeCls = 'badge-danger';
        calloutCls = 'callout-tip';
        detail = `<strong>15:25 ET 이전(${hh}:${mm})</strong>에 -13% 임계치를 돌파해 전 정규거래소·ATS가 <strong>15분간 동시 중단</strong>되며, 15분 후 상장거래소 단일가 경매(Reopening Auction)로 재개됩니다.`;
      } else {
        badge = '15:25 이후 예외 · Level 2 미발동';
        badgeCls = 'badge-amber';
        calloutCls = 'callout-supplement';
        detail = `하락률(${drop.toFixed(1)}%)은 -13%에 도달했으나 <strong>15:25 ET 이후(${hh}:${mm})</strong>이므로 Closing Cross 방해를 막기 위해 MWCB가 발동하지 않고 정규 마감으로 직행합니다 (단, -20% 도달 시 즉시 종료).`;
      }
    } else if (drop <= -7) {
      l1Cls = before1525 ? 'is-hit' : 'is-warn';
      if (before1525) {
        badge = 'Level 1 발동 · 전 시장 15분 매매 정지';
        badgeCls = 'badge-amber';
        calloutCls = 'callout-tip';
        detail = `<strong>15:25 ET 이전(${hh}:${mm})</strong>에 S&P 500이 -7% 이하(${drop.toFixed(1)}%)로 하락해 NYSE 공표로 미국 전 시장이 <strong>15분간 정지</strong>된 뒤 상장거래소 단일가로 재개됩니다.`;
      } else {
        badge = '15:25 이후 예외 · Level 1 미발동';
        badgeCls = 'badge-amber';
        calloutCls = 'callout-supplement';
        detail = `하락률(${drop.toFixed(1)}%)은 -7% 이하이나 <strong>15:25 ET 이후(${hh}:${mm})</strong>이므로 Level 1 서킷브레이커가 발동하지 않습니다.`;
      }
    }

    out.innerHTML = `
      <div class="mwcb-levels">
        <div class="mwcb-lvl ${l1Cls}"><strong>Level 1 (-7%)</strong><span>15:25 전 · 15분 정지</span></div>
        <div class="mwcb-lvl ${l2Cls}"><strong>Level 2 (-13%)</strong><span>15:25 전 · 15분 정지</span></div>
        <div class="mwcb-lvl ${l3Cls}"><strong>Level 3 (-20%)</strong><span>시간 무관 · 당일 종료</span></div>
      </div>
      <div class="callout ${calloutCls}" style="margin:0">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <strong>MWCB 판정 결과</strong>
          <span class="badge ${badgeCls}">${escapeHtml(badge)}</span>
        </div>
        <p style="margin:0;font-size:13.5px">${detail}</p>
      </div>
    `;
  }

  function calculateLab4Luld() {
    const out = document.getElementById('lab4-luld-result');
    const tierEl = document.getElementById('lab4-tier');
    const sessEl = document.getElementById('lab4-session');
    const refEl = document.getElementById('lab4-ref');
    const curEl = document.getElementById('lab4-cur');
    const durEl = document.getElementById('lab4-dur-slider');
    const durVal = document.getElementById('lab4-dur-val');
    if (!out || !tierEl || !sessEl || !refEl || !curEl || !durEl) return;

    const tier = tierEl.value;
    const sess = sessEl.value;
    const ref = Math.max(1, Number(refEl.value || 100));
    const cur = Math.max(0.01, Number(curEl.value || 94.5));
    const dur = Number(durEl.value || 0);
    if (durVal) durVal.textContent = dur + '초';

    if (sess === 'extended') {
      out.innerHTML = `
        <div class="callout callout-note" style="margin:0">
          <strong>LULD 미적용 시간대 (프리마켓 · 애프터마켓)</strong>
          <p style="margin:6px 0 0;font-size:13.5px">LULD 가격제한 밴드는 <strong>정규장(09:30 ~ 16:00 ET)</strong>에만 적용됩니다. 시간외 거래에서는 급등락 시에도 LULD Trading Pause가 발동하지 않습니다.</p>
        </div>
      `;
      return;
    }

    const basePct = tier === 'tier1' ? 5 : 10;
    const mult = sess === 'regular' ? 1 : 2;
    const bandPct = basePct * mult;
    const ld = ref * (1 - bandPct / 100);
    const lu = ref * (1 + bandPct / 100);
    const devPct = ((cur - ref) / ref) * 100;
    const isAtOrOutside = cur <= ld + 1e-6 || cur >= lu - 1e-6;

    const halfBand = lu - ref;
    const norm = halfBand > 0 ? (cur - ref) / halfBand : 0;
    const gaugePos = Math.min(96, Math.max(4, 50 + norm * 30));

    let statusBadge = '정상 구간 (밴드 내부)';
    let badgeCls = 'badge-emerald';
    let calloutCls = 'callout-note';
    let msg = `현재가 $${cur.toFixed(2)} (${devPct >= 0 ? '+' : ''}${devPct.toFixed(2)}%)는 허용 밴드(<code>$${ld.toFixed(2)} ~ $${lu.toFixed(2)}</code>) 내부이므로 연속매매가 정상 진행됩니다.`;

    if (isAtOrOutside && dur < 15) {
      statusBadge = `Limit State 진입 (${dur}초 / 15초)`;
      badgeCls = 'badge-amber';
      calloutCls = 'callout-tip';
      msg = `주가가 ${cur <= ld ? '하한(LD)' : '상한(LU)'} 경계에 도달해 <strong>Limit State</strong>가 진행 중입니다. 15초 안에 밴드 안으로 복귀하면 매매 정지 없이 거래가 계속됩니다.`;
    } else if (isAtOrOutside && dur >= 15) {
      if (sess === 'merger') {
        statusBadge = 'LULD Pause + Closing Cross 병합!';
        badgeCls = 'badge-danger';
        calloutCls = 'callout-supplement';
        msg = `<strong>15:50~16:00 ET 특례 (Cross/Halt Merger)</strong>: 마감 10분 이내에 15초 경계 지속으로 LULD 정지가 발동해 장중 재개를 생략하고 <strong>종가 경매(Closing Cross/Auction)와 병합</strong> 처리됩니다 (Collar 이탈 시 5분 단위 연장).`;
      } else {
        statusBadge = 'LULD Trading Pause (5분 정지)';
        badgeCls = 'badge-danger';
        calloutCls = 'callout-tip';
        msg = `경계 상태가 <strong>${dur}초(≥15초)</strong> 지속되어 전 거래소·ATS에서 해당 종목이 <strong>5분간 거래 정지</strong>됩니다. 5분 후 상장거래소(Prime Listing Venue) 단일가 경매 및 새 밴드 공표와 함께 재개됩니다.`;
      }
    }

    out.innerHTML = `
      <div class="luld-gauge">
        <div class="ruler-title">LULD 동적 가격 밴드 (±${bandPct}% · ${mult === 2 ? '2배 완화 구간' : '정규 1배 구간'})</div>
        <div class="luld-bar">
          <div class="luld-marker" style="left:${gaugePos.toFixed(1)}%"></div>
        </div>
        <div class="ruler-ends">
          <span style="color:var(--danger)">LD $${ld.toFixed(2)} (-${bandPct}%)</span>
          <span>VWAP $${ref.toFixed(2)}</span>
          <span style="color:var(--danger)">LU $${lu.toFixed(2)} (+${bandPct}%)</span>
        </div>
      </div>
      <div class="callout ${calloutCls}" style="margin:0">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <strong>LULD 판정 (현재가 $${cur.toFixed(2)})</strong>
          <span class="badge ${badgeCls}">${escapeHtml(statusBadge)}</span>
        </div>
        <p style="margin:0;font-size:13.5px">${msg}</p>
      </div>
    `;
  }

  /* LAB 5: Order Flow & SOR Step-by-Step Pipeline */
  function stopFlowAutoPlay() {
    if (state.flowTimer) {
      window.clearInterval(state.flowTimer);
      state.flowTimer = null;
    }
    const playBtn = document.getElementById('lab3-play-btn');
    if (playBtn) playBtn.textContent = '▶ 단계 재생';
  }

  function toggleFlowAutoPlay() {
    if (state.flowTimer) {
      stopFlowAutoPlay();
      return;
    }
    const sc = FLOW_SCENARIOS[state.flowScenario];
    const maxLen = sc ? sc.steps.length : 5;
    const playBtn = document.getElementById('lab3-play-btn');
    if (playBtn) playBtn.textContent = '⏸ 일시정지';
    state.flowTimer = window.setInterval(() => {
      state.flowStepIdx = (state.flowStepIdx + 1) % maxLen;
      renderLab3();
    }, 1600);
  }

  function renderLab3() {
    const btnsEl = document.getElementById('lab3-scenarios');
    const timelineEl = document.getElementById('lab3-timeline');
    if (!btnsEl || !timelineEl) return;

    const keys = Object.keys(FLOW_SCENARIOS);
    btnsEl.innerHTML = keys
      .map(
        (key) => `
        <button type="button" class="scenario-btn${key === state.flowScenario ? ' is-active' : ''}" data-scenario="${escapeHtml(key)}">
          ${escapeHtml(FLOW_SCENARIOS[key].title.replace(/^시나리오 \d+:\s*/, ''))}
        </button>`
      )
      .join('');

    const sc = FLOW_SCENARIOS[state.flowScenario] || FLOW_SCENARIOS[keys[0]];
    if (state.flowStepIdx >= sc.steps.length) state.flowStepIdx = 0;

    timelineEl.innerHTML = `
      <div class="callout callout-note" style="margin-top:0">
        <strong>${escapeHtml(sc.title)}</strong>
        <p style="margin:6px 0 10px">${escapeHtml(sc.summary)}</p>
        <button type="button" class="btn btn-sm btn-outline" data-open-chapter="${escapeHtml(sc.chapterId)}">관련 챕터(Ch ${sc.chapterId.replace('ch', '')}) 원문 읽기 →</button>
      </div>
      <div class="flow-step-list">
        ${sc.steps
          .map((st, idx) => {
            const cls = idx === state.flowStepIdx ? ' is-current' : idx < state.flowStepIdx ? ' is-passed' : '';
            return `
              <div class="flow-step-card${cls}" data-flow-step="${idx}" role="button" tabindex="0">
                <div class="flow-step-num">${escapeHtml(st.step)}</div>
                <h4>${escapeHtml(st.title)}</h4>
                <p>${escapeHtml(st.desc)}</p>
                <div class="flow-step-meta">${escapeHtml(st.meta)}</div>
              </div>`;
          })
          .join('')}
      </div>
    `;
  }

  /* =========================================================
     VIEW 5: UNIFIED STUDY HUB (GLOSSARY + FLASHCARDS + QUIZ + NOTES)
     ========================================================= */
  function renderStudyHub() {
    document.querySelectorAll('.mode-btn[data-study-tab]').forEach((btn) => {
      const active = btn.getAttribute('data-study-tab') === state.studyTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const pGlossary = document.getElementById('study-panel-glossary');
    const pQuiz = document.getElementById('study-panel-quiz');
    const pNotes = document.getElementById('study-panel-notes');

    const isG = state.studyTab === 'glossary' || state.studyTab === 'flashcards';
    if (pGlossary) pGlossary.hidden = !isG;
    if (pQuiz) pQuiz.hidden = state.studyTab !== 'quiz';
    if (pNotes) pNotes.hidden = state.studyTab !== 'notes';

    if (isG) renderGlossary();
    else if (state.studyTab === 'quiz') renderQuizChallenge();
    else if (state.studyTab === 'notes') renderStudyNotesArchive();
  }

  function getFilteredGlossary() {
    const q = state.glossaryQuery.trim().toLowerCase();
    return DATA.glossary
      .map((g, idx) => ({ g, idx }))
      .filter(({ g }) => {
        if (state.glossaryCat !== '전체' && g.cat !== state.glossaryCat) return false;
        if (!q) return true;
        return (
          g.term.toLowerCase().includes(q) ||
          g.full.toLowerCase().includes(q) ||
          g.desc.toLowerCase().includes(q) ||
          g.cat.toLowerCase().includes(q)
        );
      });
  }

  function renderGlossary() {
    const catsEl = document.getElementById('glossary-cats');
    const gridEl = document.getElementById('glossary-grid');
    const flashWrap = document.getElementById('glossary-flashcard-wrap');
    const filterInput = document.getElementById('glossary-filter-input');
    const clearBtn = document.getElementById('glossary-clear-btn');
    const countEl = document.getElementById('glossary-match-count');
    if (!catsEl || !gridEl || !flashWrap) return;

    const uniqueCats = ['전체', ...Array.from(new Set(DATA.glossary.map((g) => g.cat)))];
    catsEl.innerHTML = uniqueCats
      .map(
        (cat) =>
          `<button type="button" class="cat-pill${cat === state.glossaryCat ? ' is-active' : ''}" data-glossary-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join('');

    if (filterInput && filterInput.value !== state.glossaryQuery) {
      filterInput.value = state.glossaryQuery;
    }
    if (clearBtn) clearBtn.hidden = !state.glossaryQuery.trim();

    const filtered = getFilteredGlossary();
    if (countEl) {
      countEl.textContent = `${DATA.glossary.length}개 중 ${filtered.length}개 · 암기 ${state.flashKnown.size}개`;
    }

    if (state.studyTab === 'flashcards') {
      gridEl.hidden = true;
      flashWrap.hidden = false;
      renderFlashcards(filtered);
      return;
    }

    gridEl.hidden = false;
    flashWrap.hidden = true;

    if (!filtered.length) {
      gridEl.innerHTML = '<div class="surface-card"><p class="muted-small" style="margin:0">검색 조건에 맞는 용어가 없습니다.</p></div>';
      return;
    }

    gridEl.innerHTML = filtered
      .map(({ g }) => {
        const chObj = getChapterById(g.ch);
        const chBadge = isNumberedChapter(chObj) ? `Ch ${formatChapterNum(chObj)}` : '안내';
        const isKnown = state.flashKnown.has(g.term);
        return `
          <article class="glossary-card">
            <div>
              <div class="glossary-card-top">
                <div>
                  <h3>${escapeHtml(g.term)}</h3>
                  <div class="glossary-full">${escapeHtml(g.full)}</div>
                </div>
                <button type="button" class="link-chip" data-open-chapter="${escapeHtml(g.ch)}" title="관련 챕터로 이동">${escapeHtml(chBadge)} →</button>
              </div>
              <p>${escapeHtml(g.desc)}</p>
            </div>
            <div class="glossary-card-foot">
              <span class="badge badge-teal">${escapeHtml(g.cat)}</span>
              ${isKnown ? '<span class="badge badge-emerald">✓ 암기 완료</span>' : ''}
            </div>
          </article>`;
      })
      .join('');
  }

  function renderFlashcards(filteredItems) {
    const wrap = document.getElementById('glossary-flashcard-wrap');
    if (!wrap) return;

    const deck = state.flashOnlyUnknown
      ? filteredItems.filter(({ g }) => !state.flashKnown.has(g.term))
      : filteredItems;

    if (!deck.length) {
      wrap.innerHTML = `
        <div class="surface-card" style="text-align:center;padding:32px 20px">
          <h3 style="margin:0 0 8px">모든 카드를 암기했습니다!</h3>
          <p class="muted-small">현재 필터에서 복습할 미암기 용어가 없습니다.</p>
          <button type="button" class="btn btn-sm btn-primary" data-flash-action="toggle-unknown">전체 카드 다시 보기</button>
        </div>`;
      return;
    }

    if (state.flashIndex >= deck.length) state.flashIndex = 0;
    if (state.flashIndex < 0) state.flashIndex = deck.length - 1;

    const current = deck[state.flashIndex].g;
    const isKnown = state.flashKnown.has(current.term);
    const chObj = getChapterById(current.ch);
    const chLabel = isNumberedChapter(chObj) ? `Ch ${formatChapterNum(chObj)} 원문 →` : '안내 →';

    wrap.innerHTML = `
      <div class="flashcard-meta-bar">
        <span>카드 <strong>${state.flashIndex + 1} / ${deck.length}</strong> · 전체 암기 <strong>${state.flashKnown.size}/${DATA.glossary.length}</strong></span>
        <button type="button" class="filter-chip${state.flashOnlyUnknown ? ' is-active' : ''}" data-flash-action="toggle-unknown">미암기만 보기</button>
      </div>
      <div class="flashcard-card${state.flashFlipped ? ' is-flipped' : ''}" data-flash-action="flip" role="button" tabindex="0">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <span class="badge badge-teal">${escapeHtml(current.cat)}</span>
          ${isKnown ? '<span class="badge badge-emerald">✓ 암기 완료</span>' : '<span class="badge badge-blue">복습 대상</span>'}
        </div>
        ${
          !state.flashFlipped
            ? `<div class="flashcard-front">
                 <h2>${escapeHtml(current.term)}</h2>
                 <div class="glossary-full">${escapeHtml(current.full)}</div>
               </div>
               <div class="flashcard-tap-hint">카드를 클릭(탭)하여 뜻을 확인하세요</div>`
            : `<div class="flashcard-back">
                 <h3>${escapeHtml(current.term)}</h3>
                 <p>${escapeHtml(current.desc)}</p>
               </div>
               <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                 <span class="muted-small" style="margin:0">${escapeHtml(current.full)}</span>
                 <button type="button" class="link-chip" data-open-chapter="${escapeHtml(current.ch)}">${escapeHtml(chLabel)}</button>
               </div>`
        }
      </div>
      <div class="flashcard-actions">
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-sm btn-outline" data-flash-action="prev">← 이전</button>
          <button type="button" class="btn btn-sm btn-outline" data-flash-action="next">다음 →</button>
        </div>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-sm ${isKnown ? 'btn-completed' : 'btn-primary'}" data-flash-action="mark-known">
            ${isKnown ? '✓ 암기 해제' : '✓ 암기 완료로 표시'}
          </button>
        </div>
      </div>
    `;
  }

  function renderQuizChallenge() {
    const board = document.getElementById('quiz-scoreboard');
    const filterEl = document.getElementById('quiz-part-filters');
    const listEl = document.getElementById('quiz-challenge-list');
    if (!board || !filterEl || !listEl) return;

    const stats = getQuizStats();
    const acc = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

    board.innerHTML = `
      <div class="score-tile"><span>정답률</span><strong style="color:var(--primary)">${acc}%</strong></div>
      <div class="score-tile"><span>맞힌 문항</span><strong style="color:var(--emerald)">${stats.correct} / ${stats.total}</strong></div>
      <div class="score-tile"><span>틀린 문항</span><strong style="color:var(--danger)">${stats.wrong}</strong></div>
      <div class="score-tile"><span>남은 문항</span><strong>${stats.total - stats.answered}</strong></div>
    `;

    const filters = [
      { key: 'all', label: `전체 (${stats.total})` },
      { key: 'Part I', label: 'Part I' },
      { key: 'Part II', label: 'Part II' },
      { key: 'Part III', label: 'Part III' },
      { key: 'Part IV', label: 'Part IV' },
      { key: 'unanswered', label: `미응시 (${stats.total - stats.answered})` },
      { key: 'wrong', label: `오답 복습 (${stats.wrong})` }
    ];

    filterEl.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="filter-chip${state.quizFilter === f.key ? ' is-active' : ''}" data-quiz-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join('');

    const cards = [];
    DATA.chapters.forEach((ch) => {
      if (state.quizFilter.startsWith('Part ') && ch.part !== state.quizFilter) return;
      const ansMap = state.quizAnswers[ch.id] || {};
      (ch.quizzes || []).forEach((qz, qi) => {
        const qKey = `${ch.id}:${qi}`;
        const picked = ansMap[qi];
        const answered = typeof picked === 'number';
        const isCorrect = answered && picked === qz.ans;
        const keepVisible = state.quizRevealedInSession.has(qKey);
        if (state.quizFilter === 'unanswered' && answered && !keepVisible) return;
        if (state.quizFilter === 'wrong' && (!answered || isCorrect) && !keepVisible) return;

        const optsHtml = qz.opts
          .map((opt, oi) => {
            let cls = 'quiz-opt-btn';
            if (answered) {
              if (oi === qz.ans) cls += ' is-correct';
              else if (oi === picked) cls += ' is-wrong';
            }
            const optContent = (qz.optsHtml && qz.optsHtml[oi]) || escapeHtml(opt);
            return `<button type="button" class="${cls}" data-quiz-ch="${escapeHtml(ch.id)}" data-quiz-idx="${qi}" data-opt-idx="${oi}">${optContent}</button>`;
          })
          .join('');
        const expContent = qz.expHtml || escapeHtml(qz.exp);
        const expHtml = answered
          ? `<div class="quiz-exp"><strong>${isCorrect ? '정답!' : '오답입니다.'}</strong> ${expContent}</div>`
          : '';
        const qContent = qz.qHtml || escapeHtml(qz.q);
        const partCfg = PART_META.find((p) => p.key === ch.part);

        cards.push(`
          <article class="quiz-challenge-card">
            <div class="quiz-challenge-meta">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="badge ${partCfg ? partCfg.badgeClass : 'badge-blue'}">${escapeHtml(ch.part)}</span>
                <span class="ch-num-pill">Ch ${formatChapterNum(ch)}</span>
                ${answered ? (isCorrect ? '<span class="badge badge-emerald">✓ 정답</span>' : '<span class="badge badge-danger">✕ 오답</span>') : ''}
              </div>
              <button type="button" class="link-chip" data-open-chapter="${escapeHtml(ch.id)}">Ch ${formatChapterNum(ch)} 원문 복습 →</button>
            </div>
            <div class="quiz-q">${qContent}</div>
            <div class="quiz-opts">${optsHtml}</div>
            ${expHtml}
          </article>
        `);
      });
    });

    listEl.innerHTML =
      cards.join('') ||
      '<div class="surface-card"><p class="muted-small" style="margin:0">선택한 필터에 해당하는 퀴즈 문항이 없습니다.</p></div>';
  }

  function renderStudyNotesArchive() {
    const listEl = document.getElementById('study-notes-list');
    if (!listEl) return;

    const items = DATA.chapters
      .filter(isNumberedChapter)
      .filter((ch) => Boolean((state.memos[ch.id] || '').trim()) || state.bookmarks.has(ch.id));

    if (!items.length) {
      listEl.innerHTML = `
        <div class="surface-card" style="text-align:center;padding:34px 20px">
          <h3 style="margin:0 0 8px">아직 작성한 학습 노트나 북마크가 없습니다</h3>
          <p class="muted-small">각 챕터 본문 하단의 <strong>📝 내 학습 노트</strong>에 메모를 남기거나 상단 북마크(★)를 눌러보세요.</p>
          <button type="button" class="btn btn-sm btn-primary" data-open-chapter="ch01">Ch 01 학습하러 가기 →</button>
        </div>`;
      return;
    }

    listEl.innerHTML = items
      .map((ch) => {
        const memo = (state.memos[ch.id] || '').trim();
        const isBm = state.bookmarks.has(ch.id);
        const isDone = state.completed.has(ch.id);
        return `
          <article class="quiz-challenge-card">
            <div class="quiz-challenge-meta">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="ch-num-pill">Ch ${formatChapterNum(ch)}</span>
                <strong>${escapeHtml(ch.title)}</strong>
                ${isBm ? '<span class="badge badge-amber">★ 북마크</span>' : ''}
                ${isDone ? '<span class="badge badge-emerald">✓ 완료</span>' : ''}
              </div>
              <button type="button" class="link-chip" data-open-chapter="${escapeHtml(ch.id)}">챕터 열기 →</button>
            </div>
            ${
              memo
                ? `<pre style="margin:8px 0 0;white-space:pre-wrap;font-family:inherit;font-size:14px;background:var(--surface-2);padding:12px 14px;border-radius:8px;border:1px solid var(--border)">${escapeHtml(memo)}</pre>`
                : '<p class="muted-small" style="margin:6px 0 0">북마크된 챕터입니다 (작성된 메모 없음).</p>'
            }
          </article>`;
      })
      .join('');
  }

  function exportStudyNotesMarkdown() {
    const qz = getQuizStats();
    const numbered = DATA.chapters.filter(isNumberedChapter);
    const doneList = numbered.filter((c) => state.completed.has(c.id));
    const lines = [
      '# 미국 자본시장 구조 (USCapital_YKT) — 내 학습 요약 및 노트',
      '',
      `- 생성 일시: ${new Date().toISOString().slice(0, 10)}`,
      `- 완료 챕터: ${doneList.length} / ${numbered.length}`,
      `- 퀴즈 성적: ${qz.correct} / ${qz.total} 정답`,
      `- 암기 완료 용어: ${state.flashKnown.size} / ${DATA.glossary.length}`,
      ''
    ];

    numbered.forEach((ch) => {
      const memo = (state.memos[ch.id] || '').trim();
      const bm = state.bookmarks.has(ch.id);
      const done = state.completed.has(ch.id);
      if (!memo && !bm && !done) return;
      lines.push(`## Ch ${formatChapterNum(ch)}. ${ch.title}`);
      lines.push(`- 상태: ${done ? '완료 ✓' : '학습 중'}${bm ? ' · ★ 북마크' : ''}`);
      if (memo) {
        lines.push('', memo);
      }
      lines.push('');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'USCapital_YKT_Study_Notes.md';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* =========================================================
     GLOBAL COMMAND SEARCH MODAL
     ========================================================= */
  function openSearchModal() {
    const dlg = document.getElementById('search-dialog');
    const input = document.getElementById('global-search-input');
    if (!dlg) return;
    closeTermPopover();
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    if (input) {
      input.focus();
      input.select();
    }
    renderSearchResults();
  }

  function closeSearchModal() {
    const dlg = document.getElementById('search-dialog');
    if (!dlg) return;
    if (typeof dlg.close === 'function' && dlg.open) dlg.close();
    else dlg.removeAttribute('open');
  }

  function highlightEscapedSnippet(text, query) {
    if (!query) return escapeHtml(text);
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return escapeHtml(text);
    const start = Math.max(0, idx - 32);
    const end = Math.min(text.length, idx + query.length + 68);
    return (
      (start > 0 ? '...' : '') +
      escapeHtml(text.slice(start, idx)) +
      `<mark>${escapeHtml(text.slice(idx, idx + query.length))}</mark>` +
      escapeHtml(text.slice(idx + query.length, end)) +
      (end < text.length ? '...' : '')
    );
  }

  function renderSearchResults() {
    const input = document.getElementById('global-search-input');
    const resultsEl = document.getElementById('global-search-results');
    if (!resultsEl) return;

    const rawQ = (input ? input.value : '').trim();
    const q = rawQ.toLowerCase();
    const results = [];

    if (!q) {
      LAB_CATALOG.forEach((lab) => {
        results.push({ kind: 'lab', id: lab.id, title: lab.title, badge: '시뮬레이터', snippetHtml: escapeHtml(lab.desc) });
      });
      DATA.chapters.slice(1, 6).forEach((ch) => {
        results.push({
          kind: 'chapter',
          id: ch.id,
          title: formatChapterPrefixedTitle(ch, false),
          badge: ch.part,
          snippetHtml: escapeHtml((ch.questions && ch.questions[0]) || ch.shortTitle)
        });
      });
      DATA.glossary.slice(0, 4).forEach((g) => {
        results.push({ kind: 'glossary', term: g.term, ch: g.ch, title: `${g.term} (${g.full})`, badge: `용어 · ${g.cat}`, snippetHtml: escapeHtml(g.desc) });
      });
    } else {
      LAB_CATALOG.forEach((lab) => {
        if (`${lab.title} ${lab.desc}`.toLowerCase().includes(q)) {
          results.push({ kind: 'lab', id: lab.id, title: lab.title, badge: '시뮬레이터', snippetHtml: highlightEscapedSnippet(lab.desc, rawQ), score: 11 });
        }
      });
      TIMELINE_MILESTONES.forEach((ms, idx) => {
        const hay = `${ms.et} ${ms.title} ${ms.nasdaq.desc} ${ms.nyse.desc} ${ms.reg.desc}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({
            kind: 'timeline',
            tlIdx: idx,
            title: ms.title,
            badge: '24h 타임라인',
            snippetHtml: highlightEscapedSnippet(`${ms.nasdaq.desc} ${ms.nyse.desc}`, rawQ),
            score: 8
          });
        }
      });
      KRX_COMPARISON_DATA.forEach((cmp) => {
        const hay = `${cmp.title} ${cmp.kr} ${cmp.us} ${cmp.insight}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({
            kind: 'compare',
            cat: cmp.cat,
            title: cmp.title,
            badge: '한·미 비교',
            snippetHtml: highlightEscapedSnippet(`${cmp.kr} vs ${cmp.us}`, rawQ),
            score: 8
          });
        }
      });
      DATA.glossary.forEach((g) => {
        if (`${g.term} ${g.full} ${g.desc}`.toLowerCase().includes(q)) {
          results.push({
            kind: 'glossary',
            term: g.term,
            ch: g.ch,
            title: `${g.term} — ${g.full}`,
            badge: `용어 · ${g.cat}`,
            snippetHtml: highlightEscapedSnippet(g.desc, rawQ),
            score: g.term.toLowerCase().includes(q) ? 10 : 5
          });
        }
      });
      DATA.chapters.forEach((ch) => {
        const titleMatch = ch.title.toLowerCase().includes(q) || ch.shortTitle.toLowerCase().includes(q);
        const bodyIdx = (ch.searchText || '').toLowerCase().indexOf(q);
        if (titleMatch || bodyIdx !== -1) {
          const textSource = bodyIdx !== -1 ? ch.searchText : (ch.questions && ch.questions[0]) || ch.shortTitle;
          results.push({
            kind: 'chapter',
            id: ch.id,
            title: formatChapterPrefixedTitle(ch, false),
            badge: ch.part,
            snippetHtml: highlightEscapedSnippet(textSource, rawQ),
            score: titleMatch ? 9 : 4
          });
        }
      });
      results.sort((a, b) => (b.score || 0) - (a.score || 0));
    }

    state.searchResults = results.slice(0, 22);
    state.searchSelectedIndex = 0;

    if (!state.searchResults.length) {
      resultsEl.innerHTML = '<div class="muted-small" style="padding:18px;text-align:center">검색 결과가 없습니다.</div>';
      return;
    }

    resultsEl.innerHTML = state.searchResults
      .map((res, idx) => {
        const badgeCls =
          res.kind === 'lab' ? 'badge-amber' : res.kind === 'glossary' ? 'badge-teal' : res.kind === 'timeline' || res.kind === 'compare' ? 'badge-purple' : 'badge-blue';
        return `
          <button type="button" class="search-res-item${idx === 0 ? ' is-selected' : ''}" data-search-idx="${idx}">
            <div class="search-res-top">
              <span class="badge ${badgeCls}">${escapeHtml(res.badge)}</span>
              <span>${escapeHtml(res.title)}</span>
            </div>
            <div class="search-res-snippet">${res.snippetHtml}</div>
          </button>`;
      })
      .join('');
  }

  function executeSearchSelection(idx) {
    const item = state.searchResults[idx];
    if (!item) return;
    closeSearchModal();
    if (item.kind === 'chapter') {
      switchView('reader', { chapterId: item.id });
    } else if (item.kind === 'lab') {
      state.lab = item.id;
      switchView('labs');
    } else if (item.kind === 'timeline') {
      state.timelineIdx = item.tlIdx;
      switchView('timeline');
    } else if (item.kind === 'compare') {
      state.compareCat = item.cat;
      switchView('timeline');
      document.getElementById('compare-heading')?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.kind === 'glossary') {
      state.glossaryCat = '전체';
      state.glossaryQuery = item.term;
      switchView('study', { studyTab: 'glossary' });
    }
  }

  /* =========================================================
     EVENT WIRING
     ========================================================= */
  function bindEvents() {
    document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
    document.getElementById('brand-home-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('home');
    });
    document.getElementById('hero-start-btn')?.addEventListener('click', () => {
      const target = state.hasVisitedChapter && state.chapterId !== 'overview' ? state.chapterId : 'ch01';
      switchView('reader', { chapterId: target });
    });
    document.getElementById('open-overview-btn')?.addEventListener('click', () => {
      switchView('reader', { chapterId: 'overview' });
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', openMobileSidebar);
    document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);
    document.getElementById('back-to-top-btn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Focus Mode & Split Lab
    document.getElementById('toggle-focus-btn')?.addEventListener('click', () => {
      state.focusMode = !state.focusMode;
      writeStorage(STORAGE.focusMode, String(state.focusMode));
      syncFocusMode();
    });
    document.getElementById('toggle-split-lab-btn')?.addEventListener('click', () => {
      state.splitLabOpen = !state.splitLabOpen;
      renderSplitLabDrawer();
    });
    document.getElementById('split-lab-close-btn')?.addEventListener('click', () => {
      state.splitLabOpen = false;
      renderSplitLabDrawer();
    });

    // Memo auto-save & clear
    document.getElementById('chapter-memo-input')?.addEventListener('input', (e) => {
      if (state.chapterId === 'overview') return;
      state.memos[state.chapterId] = e.target.value || '';
      writeStorage(STORAGE.memos, JSON.stringify(state.memos));
      const trimmed = (state.memos[state.chapterId] || '').trim();
      const statusEl = document.getElementById('chapter-memo-status');
      if (statusEl) {
        statusEl.textContent = trimmed ? `저장됨 (${trimmed.length}자)` : '빈 노트';
        statusEl.classList.toggle('has-memo', Boolean(trimmed));
      }
      renderSidebar();
    });
    document.getElementById('clear-chapter-memo-btn')?.addEventListener('click', () => {
      delete state.memos[state.chapterId];
      writeStorage(STORAGE.memos, JSON.stringify(state.memos));
      syncChapterMemo(state.chapterId);
      renderSidebar();
    });
    document.getElementById('export-notes-btn')?.addEventListener('click', exportStudyNotesMarkdown);

    // Popover & Table modal close
    document.getElementById('term-popover-close')?.addEventListener('click', closeTermPopover);
    document.getElementById('term-popover-backdrop')?.addEventListener('click', closeTermPopover);
    document.getElementById('term-popover-chapter-btn')?.addEventListener('click', (e) => {
      const chId = e.currentTarget.getAttribute('data-popover-ch');
      closeTermPopover();
      if (chId) switchView('reader', { chapterId: chId });
    });
    document.getElementById('term-popover-glossary-btn')?.addEventListener('click', (e) => {
      const term = e.currentTarget.getAttribute('data-popover-term') || '';
      closeTermPopover();
      state.glossaryCat = '전체';
      state.glossaryQuery = term;
      switchView('study', { studyTab: 'glossary' });
    });

    const tableDlg = document.getElementById('table-dialog');
    document.getElementById('close-table-dialog-btn')?.addEventListener('click', closeTableModal);
    tableDlg?.addEventListener('click', (e) => {
      if (e.target === tableDlg) closeTableModal();
    });

    // Complete & Bookmark buttons
    document.getElementById('toggle-complete-btn')?.addEventListener('click', () => {
      if (state.chapterId === 'overview') return;
      if (state.completed.has(state.chapterId)) state.completed.delete(state.chapterId);
      else state.completed.add(state.chapterId);
      writeStorage(STORAGE.completed, JSON.stringify(Array.from(state.completed)));
      updateGlobalTelemetry();
      syncReaderActionButtons();
      renderSidebar();
    });

    document.getElementById('toggle-bookmark-btn')?.addEventListener('click', () => {
      if (state.chapterId === 'overview') return;
      if (state.bookmarks.has(state.chapterId)) state.bookmarks.delete(state.chapterId);
      else state.bookmarks.add(state.chapterId);
      writeStorage(STORAGE.bookmarks, JSON.stringify(Array.from(state.bookmarks)));
      updateGlobalTelemetry();
      syncReaderActionButtons();
      renderSidebar();
    });

    // Timeline Prev/Next
    document.getElementById('tl-prev-btn')?.addEventListener('click', () => {
      state.timelineIdx = (state.timelineIdx - 1 + TIMELINE_MILESTONES.length) % TIMELINE_MILESTONES.length;
      renderTimelineView();
    });
    document.getElementById('tl-next-btn')?.addEventListener('click', () => {
      state.timelineIdx = (state.timelineIdx + 1) % TIMELINE_MILESTONES.length;
      renderTimelineView();
    });
    document.getElementById('tz-et-input')?.addEventListener('input', updateQuickTzConverter);
    document.getElementById('tz-et-input')?.addEventListener('change', updateQuickTzConverter);

    // Quiz Reset
    document.getElementById('quiz-reset-all-btn')?.addEventListener('click', () => {
      state.quizAnswers = {};
      state.quizRevealedInSession.clear();
      writeStorage(STORAGE.quizAnswers, '{}');
      updateGlobalTelemetry();
      renderQuizChallenge();
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const expandTblBtn = target.closest('[data-expand-table]');
      if (expandTblBtn) {
        openTableFullscreenModal(expandTblBtn);
        return;
      }

      const toggleSplit = target.closest('[data-toggle-split]');
      if (toggleSplit) {
        state.splitLabOpen = !state.splitLabOpen;
        renderSplitLabDrawer();
        return;
      }

      const termTrigger = target.closest('[data-term-idx]');
      if (termTrigger) {
        e.preventDefault();
        openTermPopover(Number(termTrigger.getAttribute('data-term-idx')), termTrigger);
        return;
      }

      const plumbingBtn = target.closest('[data-plumbing-idx]');
      if (plumbingBtn) {
        state.plumbingIdx = Number(plumbingBtn.getAttribute('data-plumbing-idx'));
        renderPlumbingWorkbench();
        return;
      }

      const trackSelect = target.closest('[data-select-track]');
      if (trackSelect) {
        const tid = trackSelect.getAttribute('data-select-track');
        state.homePartFilter = state.homePartFilter === tid ? 'all' : tid;
        renderLearningTracks();
        renderHomeFiltersAndGrid();
        document.getElementById('curriculum-section')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const openStudyTab = target.closest('[data-open-study-tab]');
      if (openStudyTab) {
        switchView('study', { studyTab: openStudyTab.getAttribute('data-open-study-tab') || 'quiz' });
        return;
      }

      const studySubTab = target.closest('[data-study-tab]');
      if (studySubTab) {
        state.studyTab = studySubTab.getAttribute('data-study-tab') || 'glossary';
        state.flashFlipped = false;
        renderStudyHub();
        try { history.replaceState(null, '', '#study/' + state.studyTab); } catch (err) {}
        return;
      }

      const viewTab = target.closest('[data-view], [data-jump-view]');
      if (viewTab) {
        const nextView = viewTab.getAttribute('data-view') || viewTab.getAttribute('data-jump-view');
        if (nextView) switchView(nextView);
        return;
      }

      const jumpLab = target.closest('[data-jump-lab]');
      if (jumpLab) {
        state.lab = jumpLab.getAttribute('data-jump-lab') || 'lab-pfof';
        switchView('labs');
        return;
      }

      const openCh = target.closest('[data-open-chapter]');
      if (openCh) {
        e.preventDefault();
        const chId = openCh.getAttribute('data-open-chapter');
        if (chId) {
          closeMobileSidebar();
          switchView('reader', { chapterId: chId });
        }
        return;
      }

      const homeFilter = target.closest('[data-home-filter]');
      if (homeFilter) {
        state.homePartFilter = homeFilter.getAttribute('data-home-filter') || 'all';
        renderLearningTracks();
        renderHomeFiltersAndGrid();
        return;
      }

      const tzBtn = target.closest('[data-tz-mode]');
      if (tzBtn) {
        state.tzMode = tzBtn.getAttribute('data-tz-mode') || 'edt';
        writeStorage(STORAGE.tzMode, state.tzMode);
        renderTimelineView();
        return;
      }

      const tlNode = target.closest('[data-tl-idx]');
      if (tlNode) {
        state.timelineIdx = Number(tlNode.getAttribute('data-tl-idx'));
        renderTimelineView();
        return;
      }

      const cmpCat = target.closest('[data-compare-cat]');
      if (cmpCat) {
        state.compareCat = cmpCat.getAttribute('data-compare-cat') || '전체';
        renderCompareMatrix();
        return;
      }

      const fzBtn = target.closest('.fz-btn[data-font-size]');
      if (fzBtn) {
        applyFontSize(fzBtn.getAttribute('data-font-size') || 'md');
        return;
      }

      const modeBtn = target.closest('.mode-btn[data-read-mode]');
      if (modeBtn) {
        state.readMode = modeBtn.getAttribute('data-read-mode') || 'all';
        writeStorage(STORAGE.readMode, state.readMode);
        const ch = getChapterById(state.chapterId);
        applyReadMode(ch);
        renderChapterToc(ch);
        updateReadingProgress();
        return;
      }

      const tocLink = target.closest('[data-toc-target]');
      if (tocLink) {
        e.preventDefault();
        const mobileTocPanel = document.getElementById('mobile-toc-panel');
        if (mobileTocPanel && mobileTocPanel.contains(tocLink)) mobileTocPanel.open = false;
        const headingId = tocLink.getAttribute('data-toc-target');
        const headingEl = headingId ? document.getElementById(headingId) : null;
        if (headingEl) {
          headingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          document.querySelectorAll('.toc-link[data-toc-target]').forEach((l) => {
            l.classList.toggle('is-active', l.getAttribute('data-toc-target') === headingId);
          });
        }
        return;
      }

      const quizBtn = target.closest('.quiz-opt-btn[data-quiz-ch]');
      if (quizBtn) {
        const qCh = quizBtn.getAttribute('data-quiz-ch');
        const qi = Number(quizBtn.getAttribute('data-quiz-idx'));
        const oi = Number(quizBtn.getAttribute('data-opt-idx'));
        if (!state.quizAnswers[qCh]) state.quizAnswers[qCh] = {};
        state.quizAnswers[qCh][qi] = oi;
        state.quizRevealedInSession.add(`${qCh}:${qi}`);
        writeStorage(STORAGE.quizAnswers, JSON.stringify(state.quizAnswers));
        updateGlobalTelemetry();
        if (state.view === 'reader') renderQuizBox(getChapterById(state.chapterId));
        if (state.view === 'study') renderQuizChallenge();
        return;
      }

      const quizFilter = target.closest('[data-quiz-filter]');
      if (quizFilter) {
        state.quizFilter = quizFilter.getAttribute('data-quiz-filter') || 'all';
        state.quizRevealedInSession.clear();
        renderQuizChallenge();
        return;
      }

      const labTab = target.closest('.lab-tab[data-lab]');
      if (labTab) {
        stopFlowAutoPlay();
        state.lab = labTab.getAttribute('data-lab') || 'lab-pfof';
        renderLabs();
        try { history.replaceState(null, '', '#labs/' + state.lab); } catch (err) {}
        return;
      }

      const sublabBtn = target.closest('.mode-btn[data-sublab]');
      if (sublabBtn) {
        state.sublab = sublabBtn.getAttribute('data-sublab') || 'nasdaq-ep';
        renderLabs();
        return;
      }

      const scenarioBtn = target.closest('.scenario-btn[data-scenario]');
      if (scenarioBtn) {
        stopFlowAutoPlay();
        state.flowScenario = scenarioBtn.getAttribute('data-scenario') || 'retail-clean';
        state.flowStepIdx = 0;
        renderLab3();
        return;
      }

      const flowStep = target.closest('[data-flow-step]');
      if (flowStep) {
        stopFlowAutoPlay();
        state.flowStepIdx = Number(flowStep.getAttribute('data-flow-step') || 0);
        renderLab3();
        return;
      }

      const catBtn = target.closest('.cat-pill[data-glossary-cat]');
      if (catBtn) {
        state.glossaryCat = catBtn.getAttribute('data-glossary-cat') || '전체';
        state.flashIndex = 0;
        state.flashFlipped = false;
        renderGlossary();
        return;
      }

      const flashAct = target.closest('[data-flash-action]');
      if (flashAct) {
        const act = flashAct.getAttribute('data-flash-action');
        if (act === 'flip') state.flashFlipped = !state.flashFlipped;
        else if (act === 'prev') { state.flashIndex -= 1; state.flashFlipped = false; }
        else if (act === 'next') { state.flashIndex += 1; state.flashFlipped = false; }
        else if (act === 'toggle-unknown') { state.flashOnlyUnknown = !state.flashOnlyUnknown; state.flashIndex = 0; state.flashFlipped = false; }
        else if (act === 'mark-known') {
          const filtered = getFilteredGlossary();
          const deck = state.flashOnlyUnknown ? filtered.filter(({ g }) => !state.flashKnown.has(g.term)) : filtered;
          const item = deck[state.flashIndex];
          if (item) {
            if (state.flashKnown.has(item.g.term)) state.flashKnown.delete(item.g.term);
            else state.flashKnown.add(item.g.term);
            writeStorage(STORAGE.flashKnown, JSON.stringify(Array.from(state.flashKnown)));
            updateGlobalTelemetry();
          }
        }
        renderGlossary();
        return;
      }

      const searchItem = target.closest('.search-res-item[data-search-idx]');
      if (searchItem) {
        executeSearchSelection(Number(searchItem.getAttribute('data-search-idx')));
      }
    });

    // Lab 1 presets & inputs
    const setLab1Values = (vals) => {
      Object.entries(vals).forEach(([id, v]) => {
        const el = document.getElementById(id);
        if (el) el.value = String(v);
      });
      calculateLab1();
    };
    document.getElementById('lab1-preset-pdf')?.addEventListener('click', () =>
      setLab1Values({ 'lab1-shares': 1000, 'lab1-nbb': '50.00', 'lab1-nbo': '50.04', 'lab1-pi': '0.015', 'lab1-pfof': '0.0015', 'lab1-take': '3.0', 'lab1-rebate': '2.5', 'lab1-inv-fee': '2.0', 'lab1-inv-reb': '1.5' })
    );
    document.getElementById('lab1-preset-tight')?.addEventListener('click', () =>
      setLab1Values({ 'lab1-shares': 1000, 'lab1-nbb': '100.00', 'lab1-nbo': '100.01', 'lab1-pi': '0.002', 'lab1-pfof': '0.0008', 'lab1-take': '3.0', 'lab1-rebate': '2.5', 'lab1-inv-fee': '2.0', 'lab1-inv-reb': '1.5' })
    );
    document.getElementById('lab1-preset-wide')?.addEventListener('click', () =>
      setLab1Values({ 'lab1-shares': 500, 'lab1-nbb': '200.00', 'lab1-nbo': '200.10', 'lab1-pi': '0.035', 'lab1-pfof': '0.0020', 'lab1-take': '3.0', 'lab1-rebate': '2.6', 'lab1-inv-fee': '2.0', 'lab1-inv-reb': '1.5' })
    );

    ['lab1-shares', 'lab1-nbb', 'lab1-nbo', 'lab1-pi', 'lab1-pfof', 'lab1-take', 'lab1-rebate', 'lab1-inv-fee', 'lab1-inv-reb'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', calculateLab1);
    });
    ['lab5-qty', 'lab5-limit', 'lab5-mode', 'lab5-fade'].forEach((id) => {
      document.getElementById(id)?.addEventListener(id === 'lab5-qty' ? 'input' : 'change', calculateLab5Nbbo);
    });
    ['lab2-bid', 'lab2-ask', 'lab2-last', 'lab2-loc-price', 'lab2-loc-qty'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', calculateLab2Nasdaq);
    });
    ['lab2-p-slider', 'lab2-imb-dir', 'lab2-nyse-phase'].forEach((id) => {
      document.getElementById(id)?.addEventListener(id === 'lab2-p-slider' ? 'input' : 'change', calculateLab2NyseDorder);
    });
    ['lab2-par-supply', 'lab2-par-book', 'lab2-par-ba', 'lab2-par-bb', 'lab2-par-dmm'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', calculateLab2Parity);
    });

    document.getElementById('lab3-play-btn')?.addEventListener('click', toggleFlowAutoPlay);
    document.getElementById('lab3-prev-step')?.addEventListener('click', () => {
      stopFlowAutoPlay();
      const len = (FLOW_SCENARIOS[state.flowScenario]?.steps || []).length || 5;
      state.flowStepIdx = (state.flowStepIdx - 1 + len) % len;
      renderLab3();
    });
    document.getElementById('lab3-next-step')?.addEventListener('click', () => {
      stopFlowAutoPlay();
      const len = (FLOW_SCENARIOS[state.flowScenario]?.steps || []).length || 5;
      state.flowStepIdx = (state.flowStepIdx + 1) % len;
      renderLab3();
    });

    ['lab4-sp-slider', 'lab4-time-slider'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', calculateLab4Mwcb);
    });
    ['lab4-tier', 'lab4-session', 'lab4-ref', 'lab4-cur', 'lab4-dur-slider'].forEach((id) => {
      document.getElementById(id)?.addEventListener(id.includes('tier') || id.includes('session') ? 'change' : 'input', calculateLab4Luld);
    });

    // Glossary search & clear
    document.getElementById('glossary-filter-input')?.addEventListener('input', (e) => {
      state.glossaryQuery = e.target.value || '';
      state.flashIndex = 0;
      renderGlossary();
    });
    document.getElementById('glossary-clear-btn')?.addEventListener('click', () => {
      state.glossaryQuery = '';
      renderGlossary();
      document.getElementById('glossary-filter-input')?.focus();
    });

    // Search Dialog
    document.getElementById('open-search-btn')?.addEventListener('click', openSearchModal);
    document.getElementById('close-search-btn')?.addEventListener('click', closeSearchModal);
    const searchDlg = document.getElementById('search-dialog');
    searchDlg?.addEventListener('click', (e) => {
      if (e.target === searchDlg) closeSearchModal();
    });

    const searchInput = document.getElementById('global-search-input');
    searchInput?.addEventListener('input', renderSearchResults);
    searchInput?.addEventListener('keydown', (e) => {
      const items = document.querySelectorAll('#global-search-results .search-res-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.searchSelectedIndex = (state.searchSelectedIndex + 1) % items.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.searchSelectedIndex = (state.searchSelectedIndex - 1 + items.length) % items.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeSearchSelection(state.searchSelectedIndex);
        return;
      } else return;
      items.forEach((el, idx) => {
        const sel = idx === state.searchSelectedIndex;
        el.classList.toggle('is-selected', sel);
        if (sel) el.scrollIntoView({ block: 'nearest' });
      });
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      const inInput = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if (e.key === '/' && !searchDlg?.open && !inInput) {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if (e.key === 'Escape') {
        closeMobileSidebar();
        closeTermPopover();
        return;
      }
      if (!inInput && !searchDlg?.open && !tableDlg?.open && state.view === 'reader') {
        if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
          state.focusMode = !state.focusMode;
          writeStorage(STORAGE.focusMode, String(state.focusMode));
          syncFocusMode();
          return;
        }
        if (e.key === '[' || (e.altKey && e.key === 'ArrowLeft')) {
          const idx = DATA.chapters.findIndex((c) => c.id === state.chapterId);
          if (idx > 0) switchView('reader', { chapterId: DATA.chapters[idx - 1].id });
        } else if (e.key === ']' || (e.altKey && e.key === 'ArrowRight')) {
          const idx = DATA.chapters.findIndex((c) => c.id === state.chapterId);
          if (idx >= 0 && idx < DATA.chapters.length - 1) switchView('reader', { chapterId: DATA.chapters[idx + 1].id });
        }
      }
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.hasAttribute('data-term-idx')) {
        e.preventDefault();
        openTermPopover(Number(document.activeElement.getAttribute('data-term-idx')), document.activeElement);
      }
    });

    window.addEventListener(
      'scroll',
      () => {
        if (scrollRaf) return;
        scrollRaf = window.requestAnimationFrame(() => {
          scrollRaf = null;
          updateReadingProgress();
        });
      },
      { passive: true }
    );

    window.addEventListener('hashchange', applyHashRoute);
  }

  /* =========================================================
     INIT
     ========================================================= */
  function init() {
    syncThemeButton();
    applyFontSize(state.fontSize);
    updateGlobalTelemetry();
    bindEvents();
    applyHashRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
