window.USCM = window.USCM || {};
window.USCM.PARTS = window.USCM.PARTS || [];

window.USCM.PARTS.push({
  id: 'part4',
  number: 'PART IV',
  title: '주요 Trading Rule',
  subtitle: '가격안정화 장치(MWCB·LULD·거래소별 장치), Opening/Closing Auction(접속체결 병행·23시간 거래) 및 Nasdaq·NYSE 사례 완역',
  pdfPages: 'p.70 ~ p.101',
  sections: [
    {
      id: 'p4-stabilization',
      number: '1',
      title: '가격안정화 장치 (MWCB · LULD · 거래소별 장치)',
      pdfPage: 'p.71 ~ p.75',
      summary: '일일 가격제한폭이 없는 미국은 전 시장적 정지(MWCB·LULD)와 거래소별 경매/호가 제어 장치(Auction Collar, Pre-Opening Indication, Price Sliding)로 급변동을 관리합니다.',
      blocks: [
        { type: 'h3', text: '1.1 전 시장적 규제 — MWCB (Market-Wide Circuit Breakers)' },
        { type: 'p', text: '시스템적 패닉 매도를 차단하기 위해 **S&P 500 지수의 전일 공식 종가 대비 장중 하락률**을 기준으로 전 시장 매매거래를 일시 중단시키는 거시적 안전장치입니다.' },
        {
          type: 'table',
          caption: 'MWCB 단계별 발동 기준 및 조치',
          headers: ['단계', 'S&P 500 하락률', '발동 가능 시간 (ET)', '조치 내용', '비고'],
          rows: [
            ['**Level 1**', '전일 종가 대비 **7%** 이상 하락', '09:30 ~ 15:25', '전 시장 **15분간 정지**', '하루 1회 한정, 15:25 이후 미발동'],
            ['**Level 2**', '전일 종가 대비 **13%** 이상 하락', '09:30 ~ 15:25', '전 시장 **15분간 정지**', '하루 1회 한정, 15:25 이후 미발동'],
            ['**Level 3**', '전일 종가 대비 **20%** 이상 하락', '09:30 ~ 16:00 (전체)', '**당일 잔여 거래시간 전체 중단**', '시각 무관 발동']
          ]
        },
        {
          type: 'list',
          items: [
            { title: '발동 및 정지 중 처리 (상장거래소 vs. 비상장·ATS)', desc: 'SIP를 통해 전 시장에 공표되며 각 주상장거래소가 자사 종목 Halt를 집행합니다. Level 1·2 정지 15분 동안 **상장거래소**는 재개 단일가(Reopening Auction) 전용 호가 접수와 불균형 공표를 진행하고, **비상장 정규거래소·ATS**는 연속매매를 중단하고 취소(Cancel) 등 관리성 주문만 처리합니다. 15분 후 단일가 재개 체결가·신규 밴드 공표 시 일제히 재개됩니다.' },
            { title: '15:25 이후 Level 1·2 미발동 이유', desc: '장 마감(16:00) 직전에 15분 전 시장이 정지되면 종가 경매(Closing Auction) 준비와 패시브 ETF·파생상품 마감 델타 헤징이 연쇄 마비될 위험이 크기 때문입니다. 15:25 이후에는 개별 종목 LULD와 종가 경매 안전장치에 가격 발견을 맡깁니다.' }
          ]
        },

        { type: 'h3', text: '1.1 전 시장적 규제 — LULD (Limit-Up / Limit-Down)' },
        { type: 'p', text: '개별 NMS 종목이 순간적 주문 착오(Fat Finger)나 알고리즘 쏠림으로 적정 가격 범위를 벗어나 체결되는 것을 막기 위한 **동적 가격밴드(Dynamic Price Band) 및 단일종목 매매정지(Trading Pause)** 제도입니다.' },
        {
          type: 'list',
          ordered: true,
          items: [
            { title: '기준가(Reference Price) 산출', desc: '정규장(09:30~16:00 ET) 동안 SIP가 직전 **5분간 적격 체결(Eligible Last Sale) 평균가격** 등을 기반으로 실시간 계산합니다. 일반적으로 **30초 경과 및 1% 이상 변동** 등 충족 시 갱신됩니다.' },
            { title: '상·하한 밴드 결정', desc: '종목 등급(**Tier 1**: S&P 500·Russell 1000·주요 ETP / **Tier 2**: 기타 NMS), 주가 수준(`$3.00 초과`, `$0.75~$3.00`, `$0.75 미만`), 시간대(개장 직후 **`09:30~09:45`**, 마감 직전 **`15:35~16:00`**은 일부 대상 종목 밴드 폭 **2배 확대**)별 퍼센트 파라미터를 가감해 상·하한을 공표합니다. **밴드 밖 체결은 전 시장 금지**됩니다.' },
            { title: '1단계 Limit State → 2단계 15초 완충 → 3단계 5분 Trading Pause', desc: 'NBB가 상한 또는 NBO가 하한 밴드에 도달해 머무르면(교차 호가 제외) Limit State 플래그 부여(밴드 갱신 보류). **15초 이내** 복귀 시 정상 거래, **15초 연속 지속** 시 상장거래소가 **5분간 Trading Pause** 선언(전 시장 정지). 잠정 재개가가 Auction Collar를 벗어나거나 불균형 미해소 시 **5분 단위 연장(Extension)**.' },
            { title: '재개 후 LULD 밴드 재설정', desc: '공식 재개 체결가(Reopening Price)를 새 출발 기준가로 신규 밴드를 재산출·SIP 공표하며, 비주상장 거래소·ATS는 그 이후 연속매매를 재개합니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '노트: LULD와 장 마감(15:50 ~ 16:00) 병합 처리',
          body: [
            '장 마감 10분 전(`15:50 ~ 16:00 ET`)에 LULD Trading Pause가 발동되면 별도의 장중 재개 경매를 거치지 않고 **종가 경매(Closing Cross / Closing Auction)와 병합 처리**됩니다. 5분 만료 시각이 16:00을 넘기면(예: `15:57` 발동 → `16:02` 종료) 정지 종료 시점까지 종가 경매를 연장하고, 정규 연속매매 재개 없이 단일가 체결로 공식 종가를 확정한 뒤 애프터마켓으로 전환합니다.'
          ]
        },
        { type: 'lab', labId: 'lab-luld' },

        { type: 'h3', text: '1.2 거래소별 가격안정화 장치' },
        {
          type: 'table',
          caption: 'NYSE vs. Nasdaq 거래소별 가격안정화 장치 비교',
          headers: ['거래소', '핵심 장치', '작동 원리'],
          rows: [
            ['**NYSE**\n(하이브리드 옥션)', '• **Auction Collar**\n• **DMM Pre-Opening Indication**\n• **DMM Interest 및 단계별 제한**', '• 잠정 체결가가 기준가 대비 Collar 이탈 시 자동 체결(Direct Open/Close) 차단 → DMM 개입(Manual) 또는 연장\n• 밤사이 불균형 심화 시 DMM이 예상 개장 범위·불균형 방향/수량 의무 공시로 반대 호가 유도\n• 마감 직전(예: 15:58 Regulatory Imbalance 공표 이후) 불균형 상쇄 방향 위주 입력 제한'],
            ['**Nasdaq**\n(100% 전자 크로스)', '• **Auction Collar & 5분 연장**\n• **Late LOO / Late LOC Price Sliding**\n• **연속매매 Price Sliding (Price to Comply)**', '• 재개 경매(Halt Cross)에서 Collar 이탈 시 5분 단위 자동 연장\n• 개장(`09:28:00~09:29:29`)·마감(`15:55:00~15:57:59`) 직전 공격적 지정가 주문을 Reference Price 이내로 강제 재조정해 종가 왜곡 차단\n• 연속매매 중 타 거래소 보호호가 충돌(Locked/Crossed) 시 표시 가격 1틱 뒤로 조정']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 가격제한폭(±30%) · CB · 사이드카 · VI vs. MWCB · LULD',
          us: [
            '**일일 상·하한가(가격제한폭) 없음** — 하루 수백% 급등·급락 가능',
            '거시: **MWCB** (S&P 500 `-7% / -13% / -20%`, 15분 정지·15:25 이후 1·2단계 미발동)',
            '개별: **LULD** (동적 밴드 도달 15초 지속 → **5분 매매정지** 후 상장거래소 단일가 재개)'
          ],
          kr: [
            '전일 종가 대비 **±30% 일일 가격제한폭** 존재',
            '거시: **CB** (KOSPI/KOSDAQ `-8% / -15% / -20%`, 20분 정지 + 10분 단일가), **사이드카** (선물 급변 시 5분 프로그램매매 효력 정지)',
            '개별: **VI(변동성완화장치)** — 정적(직전 단일가 ±10%) / 동적(직전 체결가 ±2~6%) 발동 시 **2분 단일가매매** 전환'
          ],
          takeaway: '미국은 상·하한가가 없는 대신 동적 밴드(LULD)에서 15초 완충 후 5분간 전 시장 거래를 멈추고, 한국은 ±30% 고정 상한 + 2분 단일가 VI로 냉각합니다.'
        }
      ]
    },
    {
      id: 'p4-auction-overview',
      number: '2.1',
      title: 'Opening / Closing Price — 미국 시장의 특징',
      pdfPage: 'p.76 ~ p.79',
      summary: '시가·종가 단일가 경매는 상장거래소가 독점 수행하되, 한국과 달리 경매 진행 중에도 타 거래소·ATS 및 상장거래소 자체에서 접속체결이 병행됩니다.',
      blocks: [
        { type: 'h3', text: '상장 거래소 독점 수행 & 거래량 비중' },
        { type: 'p', text: '시가(Opening Price)와 종가(Closing Price) Auction은 **주상장 거래소(Primary Listing Exchange)**에서 독점적으로 수행되어 막대한 Passive & Benchmark Flow 수수료 수익을 보장합니다.' },
        { type: 'chart', chartId: 'auction-share' },
        {
          type: 'table',
          caption: '표 2-1 Opening / Closing Auction의 거래량 비중 (2023~2025년 평균, Off-Exchange 포함)',
          headers: ['구분', '평일 평균', 'Quad Witching Day', '비고'],
          rows: [
            ['Opening Auction', '약 1.0% ~ 2.0%', '약 3% ~ 5%', '장중 델타 헤징 포지션 및 액티브 수급 위주'],
            ['Closing Auction', '약 6.5% ~ 8.5%', '약 15% ~ 25% 이상', '패시브 펀드 설정 / 환매 수요'],
            ['**합계**', '**약 8% ~ 10% 수준**', '**약 20% ~ 30% 육박**', 'S&P 500·Russell 정기 변경일에는 Closing만으로 당일 1/4 초과도 발생']
          ]
        },

        { type: 'h3', text: '접속체결 병행 (한국 시장과의 핵심 차이)' },
        {
          type: 'krCompare',
          title: '한국 vs. 미국: 시가·종가 단일가 중 접속체결 동시성',
          us: [
            '**Opening/Closing Auction 진행 중에도 접속체결 병행**: 상장거래소(단, NYSE XNYS의 Tape A 시가 세션 제외)·타 정규거래소·ATS 모두 09:30/16:00 전후로 연속매매를 중단하지 않고 지속',
            '비상장 거래소·ATS는 상장거래소의 공식 시가/종가 발표 여부를 기다리지 않음',
            '**예외(MWCB·LULD·Regulatory Halt)**: 시장관리상 매매중단이 필요한 Event 경매는 한국과 동일하게 모든 Venue 접속체결 전면 중단'
          ],
          kr: [
            '시가 동시호가(`08:30~09:00`) 및 종가 동시호가(`15:20~15:30`) 동안 **KRX 접속체결 전면 중단**',
            '같은 시간 동안 대체거래소 **NXT(ATS)에서도 거래가 중단**되어 시장 전체가 단일가 형성에만 집중'
          ],
          takeaway: '미국은 2026년 12월 정규거래소 23시간 거래 시대와 다중 시장 경쟁 속에서 유동성 이탈을 막고 실시간 가격 발견을 유지하기 위해 경매와 접속체결을 병행합니다.'
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: 접속체결 병행 이유 & 유동성 공급자의 수익확정 방식 3가지',
          body: [
            '**병행 이유**: (1) **실시간 가격 발견 및 차익거래 유도**(예: 15:50 Nasdaq 매수 불균형 게시 시 MM이 접속매매에서 미리 매집하고 Closing Cross에 매도 IO 제출 → 체결가격이 예상체결가 Far Price로 부드럽게 수렴), (2) **조작 방지 및 가격 수렴**, (3) **2026년 12월 23시간 거래 환경에서 연속적 가격 발견 유지**, (4) **파편화 시장의 유동성 이탈 차단**.',
            '**유동성 공급자 수익확정 방식 3가지**:',
            '1. **Auction 수행 중 선매집** 후 Auction 체결로 차익 확정',
            '2. **(종가) 시간외 시장 이용**: 패시브 과수요 왜곡 종가에 유동성 공급 후 수 분 내 시간외 시장 정상화로 수익 확정 (+ ETF 설정/환매 활용)',
            '3. **(종가) 익일 시초가 회귀 거래**: 종가 포지션 확보 후 선물로 **델타 헤지**(야간 베타 리스크 차단) → 익일 시초가 적정 가치 회귀 시 청산'
          ]
        }
      ]
    },
    {
      id: 'p4-nasdaq-auction',
      number: '2.2',
      title: 'Nasdaq 사례 (Opening Cross & Closing Cross)',
      pdfPage: 'p.79 ~ p.88',
      summary: '100% 완전 전산 단일가(Fully Electronic Cross)로 정상 상태에서는 불균형이 아무리 커도 09:30 / 16:00 정각에 즉시 체결되며, Late LOO/LOC Price Sliding과 IO 처리 규칙이 정교하게 설계되어 있습니다.',
      blocks: [
        {
          type: 'table',
          caption: '표 2-2 Nasdaq 세션 구성 (2026년 12월 Overnight 포함)',
          headers: ['구분', '시간 (ET)', '체결방식', '비고'],
          rows: [
            ['Pre-Market', '04:00 ~ 09:30', '접속체결', 'LULD / NBBO 등 미적용'],
            ['Regular — Opening Cross', '09:30', '단일가 Cross', '04:00 전용호가 접수 / 09:25 NOII 송출'],
            ['Regular — Continuous', '09:30 ~ 16:00', '접속체결', '정규 연속매매 (LULD/NBBO 적용)'],
            ['Regular — Closing Cross', '16:00', '단일가 Cross', '04:00 전용호가 접수 / 15:50 NOII 송출'],
            ['After-Market', '16:00 ~ 20:00', '접속체결', 'LULD / NBBO 등 미적용'],
            ['Night Session', '21:00 ~ 04:00', '접속체결', 'LULD / NBBO 등 미적용 (일~목, ±20% 거부, 지정가만, Rule 611 미적용)']
          ]
        },

        { type: 'h3', text: 'Opening Price (Opening Cross) — 04:00 ~ 09:30:00' },
        {
          type: 'table',
          caption: 'Nasdaq Opening Cross 진행 절차 (Session 구성)',
          headers: ['시간 (ET)', 'MOO (Market-on-Open)', 'LOO (Limit-on-Open)', 'OIO (Opening Imbalance Only)', '비고'],
          rows: [
            ['04:00 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '신규/정정/취소 허용', '사전 호가 접수 (NOII 미공개)'],
            ['09:25:00 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '신규/정정/취소 허용', '**NOII 송출 개시** (초당 1회 갱신)'],
            ['09:28:00 ~', '신규/정정/취소 금지', '신규: 조건부(Late LOO Sliding)\n정정/취소 금지', '신규 허용\n정정/취소 금지', '**1차 컷오프(Lock-in)** — 전 주문 취소·정정 차단, MOO 신규 차단'],
            ['09:29:30 ~', '신규/정정/취소 금지', '신규/정정/취소 금지', '신규: 불균형 상쇄만\n정정/취소 금지', '**2차 컷오프(최종 락다운)** — LOO 신규 차단'],
            ['09:30:00', 'Opening Cross 단일가 일괄 체결 (NOOP 산출)', '—', '—', '정규 연속매매 세션 개시']
          ]
        },
        {
          type: 'callout',
          variant: 'formula',
          title: '노트: Late LOO / Late LOC Price Sliding & EP 4단계 결정 공식',
          body: [
            '**Late LOO (Opening, 09:28:00 기준 BBO & Previous Official Close)**',
            '• Buy 상한: `Max[Best Offer, Previous Close]` (초과 시 상한으로 Sliding)',
            '• Sell 하한: `Min[Best Bid, Previous Close]` (미달 시 하한으로 Sliding)',
            '• 예외: 비정상 스프레드/Locked/Crossed 시 BBO 무시하고 Previous Close로 Sliding',
            '**Late LOC (Closing, 15:55:00 기준 Nasdaq BBO & Last Sale Price, 없으면 NBBO Midpoint)**',
            '• Buy 상한: `Max[Best Offer, Last Sale Price]` / Sell 하한: `Min[Best Bid, Last Sale Price]`',
            '• Crossed 시 Last Sale Price(없으면 Prev Close), Locked(BB=BO)는 정상 인정',
            '**EP (Equilibrium Price) 4단계 결정 규칙**',
            'Step 1. 최대 체결 가능 수량 (Maximizes Matched Volume)',
            'Step 2. 불균형 최소화 (Minimizes the Order Imbalance)',
            'Step 3. 불균형 방향에 따른 가격 (Buy Imbalance → 높은 가격 / Sell Imbalance → 낮은 가격)',
            'Step 4. Benchmark Reference Price 최단 거리 (Opening: `Previous Close`, Closing: `Last Sale Price`)'
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: IO(Imbalance Order) 처리 방식 & NOII 6대 항목',
          body: [
            '**IO 처리 규칙**: ① EP 결정에는 참여하지 않음, ② EP 결정 후 **불균형이 발생한 경우에 한해** 반대 방향 & 지정가가 EP와 같거나 더 유리한 IO만 가격-시간 우선순위로 불균형을 0으로 만들 때까지 체결, ③ 잔량은 자동 취소. *(예: `EP = $100.00`, Sell Imbalance `20,000주` → 매수 IO 중 `$100.00` 이상 주문만 Limit Price-제출시간 순 정렬 후 20,000주 범위 내 체결)*',
            '**NOII 6대 항목**: `Paired Shares`(즉시 체결 가능 수량) · `Imbalance Shares`(초과 주식 수) · `Imbalance Side`(B/S/0) · `Near Price`(전용호가+접속북 예상 체결가) · `Far Price`(전용호가만 예상 체결가) · `Current Reference Price`(Sliding 및 EP 기준가)'
          ]
        },

        { type: 'h3', text: 'Closing Price (Closing Cross) — 04:00 ~ 16:00:00' },
        {
          type: 'table',
          caption: 'Nasdaq Closing Cross 진행 절차 (Session 구성)',
          headers: ['시간 (ET)', 'MOC (Market-on-Close)', 'LOC (Limit-on-Close)', 'CIO (Closing Imbalance Only)', '비고'],
          rows: [
            ['04:00 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '신규/정정/취소 허용', '사전 호가 접수 (NOII 미공개)'],
            ['15:50:00 ~', '신규 허용\n정정/취소 금지', '신규 허용\n정정/취소 금지', '신규 허용\n정정/취소 금지', '**NOII 송출 개시(1초당 1회)**, 전 주문 취소(`Tag 35=F`)·정정(`35=G`) 잠금(명백한 착오 Legitimate Error 예외)'],
            ['15:55:00 ~', '신규/정정/취소 금지', '신규: 조건부(Late LOC Sliding)\n정정/취소 금지', '신규 허용\n정정/취소 금지', '**MOC 신규 컷오프** + Late LOC 가격 강제 재조정'],
            ['15:58:00 ~', '신규/정정/취소 금지', '신규/정정/취소 금지', '신규: 불균형 상쇄만\n정정/취소 금지', '**LOC 신규 최종 컷오프** — CIO 반대방향만 허용'],
            ['16:00:00', 'Closing Cross 일괄 체결 (NOCP 산출)', '—', '—', '정규장 종료 및 애프터마켓 전환']
          ]
        },
        {
          type: 'list',
          items: [
            { title: 'Opening Cross 연장/대체 Case 3가지', desc: '① **개장 전 Regulatory Halt 유지**(Code T1 뉴스 대기 / IPO1 → 장중 Halt/IPO Cross 대체), ② **시스템 장애(Rule 4752 Contingency)**(09:35/09:40 긴급 연기, 복구 불가 시 Bypass 후 첫 정규장 체결가 대체), ③ **LULD/MWCB 관계**(프리마켓 LULD 미적용; 09:30:01 MWCB 발동 시 이미 체결된 Opening Cross는 유효하고 15분 Halt).' },
            { title: 'Closing Cross 연장/대체 Case 3가지', desc: '① **15:50~16:00 LULD 매매정지 병합(Cross/Halt Merger)**(예: 15:56 발동 → 16:01 만료, Collar 이탈 시 16:06/16:11 5분 단위 연장), ② **15:25 직전 MWCB 발동**(예: 15:24 발동 → 15:39 재개 → 11분 뒤 15:50 컷오프 연쇄 영향), ③ **시스템 장애/SIP 두절(Rule 4754 Contingency)**(16:15~16:30 복구 불가 시 1순위 Nasdaq Last Sale → 2순위 Consolidated Tape 최근가 → 3순위 백업 거래소 위임 단일가).' }
          ]
        },
        { type: 'lab', labId: 'lab-nasdaq-cross' }
      ]
    },
    {
      id: 'p4-nyse-auction',
      number: '2.3',
      title: 'NYSE 사례 (Opening Auction & Closing Auction)',
      pdfPage: 'p.88 ~ p.101',
      summary: 'Floor의 DMM 재량과 D-Order가 결합된 하이브리드 옥션(Hybrid Auction)으로, 09:30·16:00을 넘겨 지연 체결되는 일이 제도적으로 보장되며 체결 가격대에서는 시간 우선이 아닌 Parity(1/N) 배분을 적용합니다.',
      blocks: [
        { type: 'chart', chartId: 'trading-hours' },
        {
          type: 'table',
          caption: '표 2-3 ~ 2-5 NYSE 그룹 세션 구성 비교',
          headers: ['거래소', 'Pre-Opening / Early', 'Regular Market', 'Late / Overnight'],
          rows: [
            ['**NYSE (`XNYS`)**', '06:30~ Pre-Opening (미체결)\n07:00~09:30 Early (**UTP만 적용**, Tape A 미적용)', '09:30 Opening Auction (08:00 OIB)\n09:30~16:00 Core 접속체결\n16:00 Closing Auction (15:50 OIB)', 'Late Trading Session **미운영**'],
            ['**NYSE Arca (`ARCX`)**', '04:00~09:30 Early (LULD/NBBO 미적용)', '09:30~16:00 Regular', '16:00~20:00 Late\n21:00~04:00 **Overnight** (일~목, ±20%, 지정가만, Rule 611 미적용)'],
            ['**NYSE American / National / Texas**', '06:30~07:00 Pre-Opening\n07:00~09:30 Early', '09:30~16:00 Regular', '16:00~20:00 Late']
          ]
        },

        { type: 'h3', text: 'Opening Price (Opening Auction) — 06:30 ~ 09:30:00' },
        {
          type: 'table',
          caption: 'NYSE Opening Auction 6단계 진행 절차',
          headers: ['시간 (ET)', 'MOO / LOO', 'Opening D-Order (Floor)', 'DMM Interest (DMM)', '비고'],
          rows: [
            ['06:30 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '불허', '사전 호가 접수 (불균형 미공표)'],
            ['08:00:00 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '불허', '**OIB 송출 개시** (초당 1회)'],
            ['08:30:00 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '신규/정정/취소 허용', 'DMM Interest 입력 개시'],
            ['09:29:00 ~', '신규 허용 / 정정·취소 금지', '신규 허용 / 정정·취소 금지', '신규/정정/취소 허용', '**1차 컷오프 (Lock-in)**'],
            ['09:29:55 ~', '신규/정정/취소 금지', '신규/정정/취소 금지', '불균형 해소 신규만 (정정·취소 금지)', '**2차 컷오프 (Imbalance Freeze)**'],
            ['09:30:00 ~', '체결 대기', '체결 대기', '체결 대기', '**Direct Open 또는 Manual Open**']
          ]
        },
        {
          type: 'list',
          items: [
            { title: 'Direct Open 3대 요건 (모두 충족 시 자동 오픈, 아니면 Manual/Delayed Open)', desc: '① Indicative Price가 Opening Collar 밴드 내부, ② Imbalance가 절대수량·체결수량 대비 비율 임계치 이내, ③ DMM Pre-Opening Indication 미발령 상태.' },
            { title: 'Opening Collar Reference Price 산출', desc: '1순위 `09:30 직전 Pre-Market NBBO Midpoint` (XNYS는 Tape A 미운영으로 타 거래소 Early 시세 참조) → 2순위 비정상/단방 시 직전 공식 종가 → 3순위 권리락·배당락 시 Adjusted Reference Price.' },
            { title: 'Indicative Match Price 4단계 결정 (Nasdaq과 차이)', desc: 'Step 1~3 동일(최대 체결→불균형 최소→방향별 가격). **Step 4**는 Opening 시 `Collar Reference Price` 최단 거리, Closing 시 NYSE 직전 정규장 `Last Sale Price` 최단 거리(그래도 복수면 높은 가격). 전용 호가에 `D-Order`가 포함됨.' },
            { title: 'Delay Open 진행 방법', desc: 'DMM이 Indication Range·Imbalance 정보를 포함한 Pre-Opening Indication 발령 → Regular Market 일반 호가 추가 유입 가능(LOO/MOO 신규는 거부) + DMM Interest 추가 제출.' },
            { title: 'Opening DMM Interest & OIB 정보', desc: 'Manual Open 전환 전까지 OIB에 미반영. Manual 전환 시 양방/추가 DMM Interest 모두 반영하여 **가격결정에 직접 참여**(Nasdaq IO와 핵심 차이). OIB 4대 항목: Paired Shares, Total Imbalance Shares & Side, Continuous Book Clearing Price, Reference Price.' },
            { title: '체결 가격대 수량 우선 — Parity(1/N) 배분', desc: '시간 우선 대신 **배분 단위**(`Book Participant` 전체=1, `Floor Broker` D-Order 각사별=1, `DMM Interest` 전체=1 [Manual Open만])로 남은 체결 수량을 **1/N 균등 배분** 후 잉여 수량 재분배 반복(배분 단위 내부는 시간 우선).' }
          ]
        },

        { type: 'h3', text: 'Close Price (Closing Auction) — 06:30 ~ 16:00:00' },
        {
          type: 'table',
          caption: 'NYSE Closing Auction 6단계 진행 절차',
          headers: ['시간 (ET)', 'MOC / LOC', 'CO (Closing Offset)', 'Closing D-Order (Floor)', 'DMM Interest (DMM)', '비고'],
          rows: [
            ['06:30 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '불허', '불허', '사전 호가 접수'],
            ['08:30 ~', '신규/정정/취소 허용', '신규/정정/취소 허용', '신규/정정/취소 허용', '신규/정정/취소 허용', 'D-Order·DMM 오픈'],
            ['15:50:00 ~', '**전면 금지**', '신규 허용 / 정정·취소 금지', '신규/정정/취소 허용', '신규/정정/취소 허용', '**1차 컷오프** + OIB 송출 개시'],
            ['15:58:00 ~', '전면 금지', '불균형 상쇄 신규만', '상쇄 신규만 / **가격개선 정정만** / 취소 금지', '상쇄 신규 / 조율 정정·취소 허용', '**Regulatory Imbalance 공표**'],
            ['15:59:50 ~', '전면 금지', '불균형 상쇄 신규만', '**전면 차단**', '상쇄 신규 / DMM 단독 조율', '**2차 컷오프(D-Order)**'],
            ['16:00:00 ~', '체결 대기', '잔여 불균형 흡수', 'Parity 배분 체결', 'DMM 최종 확인·승인', '**Direct Close / Manual Close**']
          ]
        },
        {
          type: 'list',
          items: [
            { title: 'Direct Close 4대 요건 (Opening과 차이!)', desc: '① Indicative Price가 Closing Collar 내부, ② **MOC 미체결 잔량 = 0** (Opening과 달리 Imbalance 비율 요건 없음), ③ **DMM Interest 수량 = 0**, ④ DMM **Manual Close Flag 미설정**.' },
            { title: 'Closing Collar Reference Price 산출', desc: '후보 1순위 `16:00 직전 NYSE Last Sale` → 2순위 `Consolidated Last Sale` → 3순위 `Previous Official Close`. **검증**: 직전 Consolidated NBBO 범위 내면 후보가 채택, 범위 밖이면 `NBBO Midpoint` 채택.' },
            { title: 'CO (Closing Offset Order)', desc: 'Nasdaq IO와 동일 개념: `15:50` 활성화, `15:58` 이후 정정/취소 불가 및 불균형 반대 방향 신규만 허용. Indicative Match Price 산출에는 미참여하고 결정 후 가격-시간 우선으로 불균형 상쇄 후 잔량 자동 취소.' },
            { title: 'Closing 연장 Case 3가지', desc: '① **Manual Close 전환(외부 주문 완전 차단!)**: Opening과 달리 16:00 이후 외부 신규·D-Order 불가, 수십 초~1~2분간 동결된 오더북에서 **DMM Interest만 조정**해 체결 지시. ② **15:50~16:00 LULD 병합 연장**: 잠겼던 MOC/LOC/CO/D-Order 제한 일부 해제, 평상시 10% Collar 대신 확장된 **LULD Reopening Collar** 적용. ③ **Rule 7.35C Contingency**: 장애 시 연장/대체 절차.' }
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '핵심 요약: D-Order의 3구간 스텔스 동작 (Buy 100,000주 / Floor $99.50 / Cap $100.50)',
          list: [
            '**① OIB 스텔스 구간 (`08:00~09:29:55`, `15:50~15:59:50`)**: `P > $100.50`이면 0주 제외, `P ≤ $99.50`이면 100,000주 전량 참여, **`$99.50 < P ≤ $100.50` 재량 구간**에서는 **불균형을 줄이는 방향으로만** 스텔스 동원(예: $100에서 매도 초과 60,000주 → 60,000주만 동원해 균형 / 매수 초과 시 0주).',
            '**② Lock-in & Unmasked 승격 (`09:29:55~09:30:00`, `15:59:50~16:00:00`)**: 취소/수정 Reject, 한도 `$100.50` 확정 지정가(`Firm Limit Buy 100,000주`)로 승격되어 최종 OIB에 투명 공개.',
            '**③ 최종 체결**: 종가 `$100.20` → 체결(배분 수량만큼) / 종가 `$100.60` → 미체결 자동 취소(Killed).'
          ]
        },
        { type: 'lab', labId: 'lab-nyse-auction' },
        {
          type: 'krCompare',
          title: '한국 제도 비교: KRX 동시호가 vs. Nasdaq · NYSE 경매',
          us: [
            '**Nasdaq**: 100% 전자 Cross, Late LOO/LOC Sliding, IO 상쇄, 정상 시 정각 즉시 체결',
            '**NYSE**: DMM 재량 + Floor Broker D-Order(스텔스 재량) + Parity(1/N) 배분 + 일상적 수십 초 지연 가능'
          ],
          kr: [
            'KRX 단일가(동시호가)는 **100% 전산 처리**, 가격 우선 → 동일 가격 시 **시간 우선**(Parity 없음)',
            'DMM·Floor Broker·D-Order 없음. 단일가 중 KRX·NXT 접속체결 전면 중단 및 예상체결가 실시간 공개'
          ],
          takeaway: '미국은 상장거래소마다 전혀 다른 경매 철학(Nasdaq 알고리즘 vs. NYSE DMM 하이브리드)이 공존하는 유일무이한 구조입니다.'
        }
      ]
    }
  ]
});
