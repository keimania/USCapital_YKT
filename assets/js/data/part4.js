window.USCM = window.USCM || {};
window.USCM.PARTS = window.USCM.PARTS || [];

window.USCM.PARTS.push({
  id: 'part4',
  number: 'PART IV',
  title: '주요 Trading Rule',
  subtitle: '가격안정화 장치(MWCB·LULD·거래소별 장치), Opening/Closing Auction(접속체결 병행·23시간 거래) 및 LULD·MWCB × Closing 특수 트랙 (2026.12.23 개정)',
  pdfPages: 'p.70 ~ p.102',
  sections: [
    {
      id: 'p4-stabilization',
      number: '1',
      title: '가격안정화 장치 (MWCB · LULD · 거래소별 장치)',
      pdfPage: 'p.71 ~ p.75',
      summary: '일일 가격제한폭이 없는 미국은 전 시장적 정지(MWCB·LULD)와 거래소별 경매/호가 제어 장치(Auction Collar, Pre-Opening Indication, Price Sliding)로 급변동을 관리합니다. 15:50~16:00 정지 시에는 장중 재개 없이 16:00 종가 경매로 종가를 확정합니다.',
      blocks: [
        { type: 'h3', text: '1.1 전 시장적 규제 — MWCB (Market-Wide Circuit Breakers)' },
        { type: 'p', text: '미국 시장은 다수의 정규거래소와 ATS가 동시에 호가를 처리하는 파편화된(Fragmented) 멀티 베뉴(Multi-Venue) 구조이므로, 전 시장적 매매정지(Halt/Pause)가 발동되면 **상장거래소(Primary Listing Exchange)**가 단일가 재개 경매(Reopening Auction)를 주관하고 비상장 정규거래소·ATS는 체결을 중단한 채 재개 신호 및 신규 밴드 공표를 대기합니다.' },
        { type: 'p', text: 'MWCB는 시장 전체의 시스템적 패닉 매도를 차단하기 위해 **S&P 500 지수의 전일 공식 종가 대비 장중 하락률**을 기준으로 전 시장 매매거래를 일시 중단시키는 거시적 안전장치입니다.' },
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
            { title: '발동 및 정지 중 처리 (상장거래소 vs. 비상장·ATS)', desc: 'SIP를 통해 시장 전체에 발동 사실이 공표되며 각 주상장거래소가 자사 종목 Halt를 집행합니다. Level 1·2 정지 15분 동안 **상장거래소**는 재개 단일가(Reopening Auction) 전용 호가 접수와 불균형 공표를 진행하고, **비상장 정규거래소·ATS**는 연속매매를 중단하고 취소(Cancel) 등 관리성 주문만 처리합니다. 15분 후 단일가 재개 체결가 및 시세·밴드 공표 시 일제히 재개됩니다.' },
            { title: '15:25 이후 Level 1·2 미발동 이유', desc: '장 마감(16:00) 직전에 15분간 전 시장이 정지되면 종가 경매(Closing Auction) 준비와 패시브 ETF·파생상품 마감 델타 헤징이 연쇄 마비될 위험이 큽니다. 따라서 15:25 이후에는 Level 1·2 서킷브레이커를 발동하지 않고 개별 종목 LULD와 종가 경매 안전장치에 가격 발견을 맡깁니다.' }
          ]
        },

        { type: 'h3', text: '1.1 전 시장적 규제 — LULD (Limit-Up / Limit-Down)' },
        { type: 'p', text: '개별 NMS 종목이 순간적 주문 착오(Fat Finger)나 알고리즘 쏠림으로 적정 가격 범위를 벗어나 체결되는 것을 막기 위한 **동적 가격밴드(Dynamic Price Band) 및 단일종목 매매정지(Trading Pause)** 제도입니다.' },
        {
          type: 'list',
          ordered: true,
          items: [
            { title: '기준가(Reference Price) 산출', desc: '정규장(09:30~16:00 ET) 동안 SIP가 직전 **5분간 적격 체결(Eligible Last Sale) 평균가격** 등을 기반으로 실시간 계산합니다. 일반적으로 **30초 경과 및 1% 이상 변동** 등 요건 충족 시 새 기준가로 갱신됩니다.' },
            { title: '상·하한 밴드 결정', desc: '종목 등급(**Tier 1**: S&P 500·Russell 1000·주요 ETP / **Tier 2**: 기타 NMS), 주가 수준(`$3.00 초과`, `$0.75~$3.00`, `$0.75 미만`), 시간대(개장 직후 **`09:30~09:45`**, 마감 직전 **`15:35~16:00`**은 일부 대상 종목 밴드 폭 **2배 확대**)에 따른 퍼센트 파라미터를 가감해 상·하한을 공표합니다. **밴드 밖 체결은 전 시장 금지**됩니다.' },
            { title: '1단계 Limit State → 2단계 15초 완충 → 3단계 5분 Trading Pause', desc: '매수 쏠림으로 NBB가 상한 밴드, 또는 매도 쏠림으로 NBO가 하한 밴드에 도달해 머무르면(교차 호가 제외) SIP가 Limit State 플래그를 부여하고 기준가·밴드 갱신을 보류합니다. **15초 이내** 밴드 안쪽 복귀 시 정상 거래, **15초 연속 지속** 시 상장거래소가 **5분간 Trading Pause**를 선언합니다. 5분 경과 시점 잠정 재개가가 Auction Collar 이탈 또는 불균형 미해소 시 **5분 단위 추가 연장(Extension)**.' },
            { title: '재개 후 LULD 밴드 재설정', desc: '주상장거래소에서 공식 재개 체결가(Reopening Price)가 확정되면 이를 새 출발 기준가로 신규 밴드를 재산출·SIP 공표하며, 비주상장 정규거래소·ATS는 반영 이후 연속매매를 재개합니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'reform',
          title: '노트 [2026.12.23 정정]: LULD와 장 마감(15:50 ~ 16:00) 중복시 처리',
          body: [
            '장 마감 10분 전(`15:50 ~ 16:00`) 구간에 **LULD Trading Pause 또는 Trading Halt 상태인 종목**은 장중 재개 절차(주상장거래소의 Reopening Auction 실행 후, 모든 Trading Venue에서의 접속체결 개시) 없이, **정지 상태에서 주상장거래소의 `16:00` 종가 경매(Closing Cross / Closing Auction)로 공식 종가를 결정**합니다.',
            '**핵심 정정 포인트**: 정지 만료 시각이 `16:00`을 넘기더라도(예: `15:57` LULD Pause → 원래 5분 만료 `16:02`) **만료시점까지 종가 경매를 연장하지 않고 `16:00`에 종가 경매를 진행**합니다(Nasdaq은 `LULD / Hybrid Closing Cross`로 16:00 정각 실행, NYSE는 Reopening 미실시 후 16:00 Closing Auction 진행 — 단 DMM Manual Close 지연 가능).'
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: Reopening Auction 진행 방법',
          list: [
            '**a) 상장 거래소**: 접속체결을 중단하고 독점적으로 거래소별 규칙에 따라 Reopening Auction을 진행합니다.',
            '**b) 비상장 거래소 및 ATS**: 해당 시간 동안 거래를 중단(거래소별 차이가 존재하나 일반적으로 취소만 허용)하며, 상장 거래소의 Reopening Auction 완료 시 거래가 재개됩니다.'
          ]
        },
        { type: 'lab', labId: 'lab-luld' },
        { type: 'lab', labId: 'lab-close-halt' },

        { type: 'h3', text: '1.2 거래소별 가격안정화 장치 (Nasdaq & NYSE)' },
        {
          type: 'table',
          caption: 'Nasdaq vs. NYSE 거래소별 가격안정화 장치 비교 (2026.12.23 개정)',
          headers: ['거래소', '핵심 장치', '작동 원리 및 자동 연장 여부'],
          rows: [
            ['**Nasdaq (XNAS)**\n(100% 전자 크로스)', '• **Auction Collar 및 경매 연장**\n• **Late LOO / Late LOC Price Sliding**\n• **연속매매 Price Sliding (Price to Comply)**', '• Opening Cross, Closing Cross, Halt Cross(LULD, MWCB 포함) 모두 가격 보호용 Auction Collar 적용(유형별 기준가·Collar 폭·적용 방식 상이)\n• **LULD Halt Cross·MWCB Halt Cross**는 종료 시점 예상 체결가가 Collar 이탈 또는 불균형 미해소 시 **Display Only Period를 5분 단위로 연장**하며 Collar 범위를 넓혀 수렴 유도\n• 일반 규제적 정지 Halt Cross는 별도 연장 규칙 적용 / **Opening Cross와 Closing Cross는 자동 연장 미적용**\n• 개장(`09:28:00~09:29:29`)·마감(`15:55:00~15:57:59`) 직전 Late LOO/LOC는 Reference Price 이내로 강제 재조정\n• 연속매매 중 NBBO 충돌(Locked/Crossed) 시 Display Price를 1틱 뒤로 조정'],
            ['**NYSE (XNYS)**\n(하이브리드 옥션)', '• **Auction Collar 및 DMM 개입 등**\n• **DMM Pre-Opening Indication**\n• **DMM Interest 및 단계별 호가 제한**', '• Opening·Closing·Reopening 경매에서 기준가 중심 상·하한 Collar 설정. 잠정 체결가 이탈 시 자동 체결(Direct Open/Close) 차단 → DMM 개입(Manual Open/Close) 또는 연장 절차 작동\n• 밤사이 대형 공시 등으로 정각 개장이 어려우면 DMM이 예상 개장 범위(Indication Range)와 불균형 방향·수량을 의무 공시\n• 마감 직전(예: Closing 15:58 Regulatory Imbalance 공표 이후) D-Order·CO·DMM Interest의 신규·정정을 불균형 상쇄 방향 위주로 제한']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 가격제한폭(±30%) · CB · 사이드카 · VI vs. MWCB · LULD',
          us: [
            '**일일 상·하한가(가격제한폭) 없음** — 하루 수백% 급등·급락 가능',
            '거시: **MWCB** (S&P 500 `-7% / -13% / -20%`, 15분 정지·15:25 이후 1·2단계 미발동)',
            '개별: **LULD** (동적 밴드 도달 15초 지속 → **5분 매매정지** 후 상장거래소 재개 경매; 단 **15:50 이후에는 재개 없이 16:00 종가 경매 직행**)'
          ],
          kr: [
            '전일 종가 대비 **±30% 일일 가격제한폭** 존재',
            '거시: **CB** (KOSPI/KOSDAQ `-8% / -15% / -20%`, 1·2단계 20분 정지 + 10분 단일가·**`14:50` 이후 미발동**, 3단계 시각 무관 당일 종료, **KRX·NXT 연동 중단**), **사이드카** (선물 급변 시 5분 프로그램매매 효력 정지)',
            '개별: **VI(변동성완화장치)** — 정적(직전 단일가 ±10%) / 동적(직전 체결가 ±3~6% 등) 발동 시 **2분 단일가매매** 전환 (KRX 정규장·NXT 및 **2026년 9월 신설 KRX 애프터마켓(`16:00~20:00`)**에도 적용; 15:20 종가 동시호가 구간에 걸치면 단일가로 수렴)'
          ],
          takeaway: '미국은 상·하한가가 없는 대신 동적 밴드(LULD)에서 15초 완충 후 5분간 전 시장 거래를 멈추며, 마감 10분 전(15:50~16:00) 정지 종목은 만료 시각까지 연장하지 않고 16:00 종가 경매 특수 절차로 처리합니다.'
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
          type: 'callout',
          variant: 'note',
          title: '노트: 미국 시장에서 Auction 진행 방식의 주요 특징',
          list: [
            '**1-a) 상장 거래소 Opening / Closing**: `09:30`까지 Pre-Market 접속체결은 중단 없이 진행됩니다. **NASDAQ**은 `09:30`에 Pre-Market 미체결 유효 잔량 + Opening 전용 호가를 모아 Opening Auction 후 Regular 접속체결로 전환합니다. **NYSE(XNYS)**는 Tape A 종목에 대해 XNYS에서 Early Trading Session을 운영하지 않으므로 `06:30` 이후 대기 일반 주문 + Opening 전용 주문으로 `09:30` 경매를 진행합니다. *(단, XNYS 상장종목도 XNYS를 제외한 타 정규거래소들과 ATS에서는 Nasdaq 상장종목 등과 동일하게 Early Trading Session에서 거래됩니다.)* `16:00`까지 Regular 접속체결도 중단 없이 진행 후 미체결 잔량 + Closing 전용 호가로 Closing Auction을 수행합니다.',
            '**1-b) 비상장 거래소 및 ATS**: `09:30`에 상장거래소의 Opening Price 발표 여부와 무관하게 Regular Market으로 전환해 접속체결을 지속하고, `16:00`에도 Closing Price 발표 여부와 무관하게 After-Market으로 전환해 접속체결을 지속합니다.',
            '**2) MWCB, LULD Halt, Regulatory Halt 등에 의한 Auction**: Opening/Closing과 달리 시장관리상 매매체결 중단이 필요한 Event 경매는 상장거래소·비상장거래소·ATS **모든 Trading Venue에서 접속체결을 중단**한 상태에서 상장거래소에서만 독점 진행합니다.'
          ]
        },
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
            '같은 시간 동안 대체거래소 **NXT(ATS)에서도 거래가 중단**되어 시장 전체가 단일가 형성에만 집중(종가 확정 후에는 `15:30~16:00` 종가매매 및 `16:00~20:00` KRX·NXT 실시간 애프터마켓으로 전환)'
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
      title: 'Nasdaq(XNAS) 사례 (Opening Cross & Closing Cross)',
      pdfPage: 'p.79 ~ p.88',
      summary: '100% 완전 전산 단일가(Fully Electronic Cross)로 정상 시 불균형이 커도 09:30 / 16:00 정각에 체결되며, 15:50~16:00 정지 시에는 LULD Closing Cross(Rule 4754(b)(6)) 및 Hybrid Closing Cross(Rule 4754(b)(7)) 특수 트랙으로 16:00 정각 실행합니다.',
      blocks: [
        {
          type: 'table',
          caption: '표 2-2 Nasdaq(XNAS) 세션 구성 (2026년 12월 Overnight 포함)',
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
        { type: 'lab', labId: 'lab-late-limit' },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: IO(Imbalance Order) 처리 방식 & NOII 6대 항목',
          body: [
            '**IO 처리 규칙**: ① EP 결정에는 참여하지 않음, ② EP 결정 후 **불균형이 발생한 경우에 한해** 반대 방향 & 지정가가 EP와 같거나 더 유리한 IO만 가격-시간 우선순위로 불균형을 0으로 만들 때까지 체결, ③ 잔량은 자동 취소. *(예: `EP = $100.00`, Sell Imbalance `20,000주` → 매수 IO 중 `$100.00` 이상 주문만 Limit Price-제출시간 순 정렬 후 20,000주 범위 내 체결)*',
            '**NOII 6대 항목**: `Paired Shares`(즉시 체결 가능 수량) · `Imbalance Shares`(초과 주식 수) · `Imbalance Side`(B/S/0) · `Near Price`(전용호가+접속북 예상 체결가) · `Far Price`(전용호가만 예상 체결가) · `Current Reference Price`(Sliding 및 EP 기준가)'
          ]
        },
        {
          type: 'list',
          items: [
            { title: 'Opening Cross 연장 Case 2가지', desc: '① **개장 전 Regulatory Halt 유지**(Code T1 뉴스 대기 / IPO1 → 장중 Halt/IPO Cross 대체), ② **나스닥 시스템 장애(Rule 4752 Contingency)**(09:35/09:40 긴급 연기, 복구 불가 시 Bypass 후 정규 연속매매 첫 체결가 또는 SIP 첫 체결가를 공식 시가 NOOP로 대체).' },
            { title: '참고: LULD 및 MWCB와의 관계', desc: 'LULD 밴드는 정규장(`09:30` 이후) 산출되므로 프리마켓에서는 LULD Trading Pause 미발생. `09:30:00` 개장 직후 S&P 500 7% 폭락으로 MWCB가 발동되면 이미 체결된 Opening Cross는 유효 성립하고 `09:30:01` 이후 15분 매매 중단에 진입합니다.' }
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

        { type: 'h3', text: 'Closing Cross 연장 Case · MWCB 특이 Case · 특수 트랙 (2026.12.23 개정)' },
        { type: 'p', text: 'Nasdaq의 정규 Closing Cross는 원칙적으로 **`16:00:00 ET` 정각에 단 1회의 알고리즘 매칭으로 즉시 집행**되며, 수급 불균형이나 15:50~16:00 LULD/Halt만으로는 16:00을 넘겨 연장하지 않습니다. 다만 거래소 기술 장애(Systems Disruption)나 비상 재난 시나리오에서는 `Rule 4754` 등에 따라 지연·연장되거나 대체 절차(Contingency)로 전환됩니다.' },
        {
          type: 'list',
          items: [
            { title: '사례 예시: 시스템 장애 및 SIP 통신 두절 (Rule 4754 Contingency)', desc: 'INET 엔진·게이트웨이·SIP 장애 시 운영위원회가 수분간 지연(Delay/Hold) 공지. 지정 시각(통상 `16:15~16:30`)까지 복구 불가 시 크로스 취소 후 대안가로 공식 종가(NOCP) 확정: ① `16:00` 직전 Nasdaq 마지막 정규장 체결가 → ② Consolidated Tape 최근 체결가 → ③ 완전 다운 시 지정 백업 거래소(예: NYSE Arca)에 종가 산출 위임.' },
            { title: '특이 Case: MWCB 재개 경매가 15:50 이후까지 연장되는 경우 (Rule 4121)', desc: 'MWCB Level 1(-7%)·Level 2(-13%)는 `15:25` 이전에만 발동 가능(`15:25` 이후에는 Level 3만 가능). 예컨대 `15:24:00` Level 1 발동 → 15분 정지 → `15:39:00` 첫 재개 판단 시 불균형이 있으면 **`Rule 4121`**에 따라 **5분 단위 연장**하며 **불균형 쪽 Collar를 기준가격의 5%(주가 `$3` 이하 종목은 `$0.15`)씩 확대**합니다. LULD Pause·규제적 거래정지와 달리 **MWCB 정지 종목은 Hybrid Closing Cross 적용 대상이 아니며**, `Rule 4121`에도 `15:50` 기한이 없습니다(발생 가능성은 희박하나 `15:50` 이후까지 재개가 계속 연장될 때의 처리 방법은 규정에서 명시적으로 확인되지 않음).' }
          ]
        },
        {
          type: 'callout',
          variant: 'reform',
          title: '노트 [2026.12.23 신규]: Nasdaq Closing Cross의 특수 트랙 (15:50~16:00 접속체결 중단 시)',
          body: [
            '정상 시에는 접속체결이 병행되므로 접속 호가장의 BBO와 Last Sale Price를 참조해 15:55 이후 가격 이탈을 통제하지만, **`15:50 ~ 16:00` 사이에 접속체결이 중단된 경우**에는 참조가격 대체와 별도 트랙이 적용됩니다.'
          ]
        },
        {
          type: 'table',
          caption: 'Nasdaq 15:50~16:00 특수 트랙: LULD Closing Cross vs. Hybrid Closing Cross',
          headers: ['구분', '1. LULD Closing Cross (`Rule 4754(b)(6)`)', '2. Hybrid Closing Cross (`Rule 4754(b)(7)`)'],
          rows: [
            ['적용 대상', '`15:50 ~ 16:00` 사이에 **LULD Trading Pause**가 걸려있는 종목', '`15:50 ~ 16:00` 사이에 LULD Pause 이외 규정 열거 사유로 **Trading Halt** 지속 종목 (**MWCB 제외**)'],
            ['경매 처리', 'LULD Halt Cross 생략 → Closing Cross와 병합 진행', '일반 Trading Halt Cross 생략 → Closing Cross와 병합 진행'],
            ['가격 허용 범위', '최근 Auction Collar 또는 정지 시점 LULD 상/하한 밴드 + Nasdaq 임계치 = **Benchmark Price 범위**', '마지막 공표 Auction Collar를 **`max($1, 최초 Auction Reference Price × 일정 비율)`**만큼 넓힌 **Threshold Price 범위** *(주가 $1 이하 종목은 `$0.50` 사용)*'],
            ['범위 이탈 시 체결가', '불균형 있을 때: **Benchmark 경계 가격**\n불균형 없을 때: **가장 가까운 공표 밴드 가격**', '불균형 있을 때: **상/하한 Threshold Price**\n불균형 없을 때: **Auction Reference Price**'],
            ['실행 시각 & 연장', '**`16:00` 정각 실행 (연장하지 않음)**', '**`16:00` 정각 실행 (연장하지 않음)**'],
            ['공통: 우선순위 & 수량 부족', '체결 우선순위: **`가격 → 표시(Display) → 시간`** 순.\n체결 가능 수량 부족 시 Cross 없이 **Nasdaq 마지막 체결가**를 공식 종가로 확정.', '동일 (`가격 → 표시 → 시간`, 수량 부족 시 Nasdaq 마지막 체결가)'],
            ['공통: Late LOC 접수·Sliding', '• **접수 여부** (LULD 시작 시점 기준):\n  i) `15:50 이전` 시작: **접수 불가**\n  ii) `15:50~15:55` 시작: **First Reference Price** 있으면 접수\n  iii) `15:55 이후` 시작: **First 또는 Second Reference Price** 있으면 접수\n• **Sliding**: 주문자 옵션에 따라 Sliding 또는 거부\n• **중요**: First/Second Reference Price 산출 시 **Nasdaq BBO 미참조**', '동일 원칙 적용 (접속체결 중단으로 Nasdaq BBO 미참조, 옵션별 Sliding 또는 거부)']
          ]
        },
        { type: 'lab', labId: 'lab-nasdaq-cross' }
      ]
    },
    {
      id: 'p4-nyse-auction',
      number: '2.3',
      title: 'NYSE(XNYS) 사례 (Opening Auction & Closing Auction)',
      pdfPage: 'p.88 ~ p.102',
      summary: 'Floor의 DMM 재량과 D-Order가 결합된 하이브리드 옥션(Hybrid Auction)으로 Parity(1/N) 배분을 적용합니다. 15:50 이후에는 Reopening Auction을 실시하지 않고 정지 유지 상태로 16:00 Closing Auction을 진행합니다.',
      blocks: [
        { type: 'p', text: 'NYSE(XNYS)는 Nasdaq과 달리 Floor의 지정 마켓메이커(**DMM**)의 재량 및 **D-Order**가 결합된 하이브리드 옥션(Hybrid Auction) 방식으로 시가·종가를 결정합니다. *(참고: NYSE American(XASE)도 중소형 성장기업 상장거래소이므로 별도 설명이 필요하나, 본 문서에서는 **NYSE(XNYS)**만을 대상으로 살펴봅니다.)*' },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: NYSE의 시가·종가 결정 특징 vs. Nasdaq 비교',
          list: [
            '**NYSE (일상적 지연 가능)**: 객장 DMM 재량이 결합된 하이브리드 시장이므로 불균형이 크거나 호가 정리가 덜 끝나면 DMM 판단하에 `16:00:00`을 넘겨 `16:00:15~16:01:00`경에 수동/반자동으로 종가 옥션을 지연 체결시키는 일이 흔합니다.',
            '**Nasdaq (일상적 연장 없음)**: 100% 완전 전산 알고리즘으로 `15:55`(MOC 잠금·Late LOC Sliding), `15:58`(CIO만 허용) 단계적 락다운으로 사전 통제하므로, 정상 상태에서는 연장 없이 `16:00:00` 정각 즉시 일괄 체결합니다 *(단, 전산 장애 등 예외 Case는 존재)*.'
          ]
        },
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
            { title: '체결 가격대 수량 우선 — Parity(1/N) 배분', desc: '시간 우선 대신 **배분 단위**(`Book Participant` 전체=1, `Floor Broker` D-Order 각사별=1, `DMM Interest` 전체=1 [Manual Open만])로 남은 체결 수량을 **1/N 균등 배분** 후 잉여 수량 재분배 반복(배분 단위 내부는 시간 우선).' },
            { title: 'Opening 연장 Case 3가지', desc: '① **DMM 재량 Manual/Delayed Open**(09:31, 09:35, 10:00까지 지연 가능 + Pre-Opening Indication 의무 공시), ② **개장 전 Regulatory Halt 지속**(Code T1 → 공시 완료 후 Reopening Auction), ③ **시스템 장애(Rule 7.35C Contingency)**(DMM 통신 두절 시 Automated Open 전환, 완전 마비 시 NYSE Arca 백업 위임).' }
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
            { title: 'Closing 연장 Case 2가지', desc: '① **Manual Close 전환(외부 주문 완전 차단!)**: 16:00에 Direct Close 요건 미충족 시 DMM 워크스테이션으로 통제권 이관, 외부 신규·D-Order 전면 차단 후 수십 초~1~2분간 동결된 오더북에서 **DMM Interest만 조정**해 체결 지시. ② **시스템 장애(Rule 7.35C Contingency)**: 매칭엔진·Imbalance Feed 장애 시 공지 연장 시각까지 유예, 복구 불가 시 Contingency Closing으로 종가 산출.' }
          ]
        },
        {
          type: 'callout',
          variant: 'reform',
          title: '노트 [2026.12.23 정정]: NYSE의 Closing Auction 특수 사례 (15:50 이후 정지 종목)',
          body: [
            '**NYSE는 `15:50` 이후에는 Reopening Auction을 실시하지 않습니다.** 그때까지 재개되지 않은 종목과 `15:50 ~ 16:00` 사이에 정지되는 종목은 **정지를 유지한 채로 `16:00` Closing Auction을 진행**하여 종가를 결정합니다.'
          ],
          list: [
            '**만료 시각 연장 없음**: 정지 만료 시각이 `16:00`을 초과(예: `15:57` LULD Pause)하더라도 **만료시점(`16:02`)까지 Closing Auction을 연장하지 않습니다.**',
            '**호가 처리 (기존 오류 교정)**: **Reopening Auction용으로 제출된 호가는 취소**되며, **MOC / LOC / Closing D-Order의 입력·취소는 평소 Closing Auction 처리 규칙을 그대로 따릅니다.**',
            '**Collar 적용**: 평상시 Closing Collar 대신 **Reopening Auction에서 가장 최근에 넓혀진 Auction Collar**를 적용합니다.',
            '**체결 지연 가능성**: 단, **DMM의 Manual Close에 따라** 체결 시점이 지연될 수 있습니다.'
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
            '**Nasdaq**: 100% 전자 Cross, 15:50~16:00 정지 시 `LULD / Hybrid Closing Cross`로 `16:00` 정각 실행 (연장 없음)',
            '**NYSE**: DMM 재량 + Floor D-Order + Parity(1/N) 배분, 15:50 이후 Reopening 중단 후 정지 유지 상태로 `16:00` Closing 진행 (DMM Manual Close 지연만 가능)'
          ],
          kr: [
            'KRX 단일가(동시호가)는 **100% 전산 처리**, 가격 우선 → 동일 가격 시 **시간 우선**(Parity 없음)',
            'DMM·Floor Broker·D-Order 없음. 단일가 중 KRX·NXT 접속체결 전면 중단 및 예상체결가 실시간 공개(장후에는 2026년 9월 기존 시간외단일가 폐지 후 `16:00~20:00` KRX·NXT 애프터마켓 접속매매로 전환)'
          ],
          takeaway: '미국은 상장거래소마다 전혀 다른 경매 철학(Nasdaq 알고리즘 특수 트랙 vs. NYSE DMM 하이브리드)이 공존하며, 15:50~16:00 정지 종목 처리에서도 세밀한 규정 차이가 존재합니다.'
        }
      ]
    }
  ]
});
