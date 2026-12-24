window.USCM = window.USCM || {};

window.USCM.COMPARISONS = [
  {
    id: 'cmp-legal',
    category: '법규·규제',
    title: '1. 법률 및 하위 규정 체계',
    us: [
      '기능별 다수 연방법으로 분법화: Securities Act of 1933(발행), Exchange Act of 1934(유통), Investment Company Act of 1940(펀드), Investment Advisers Act of 1940(자문), CEA(파생상품)',
      'SEC가 17 C.F.R. Part 230/240/242(Reg NMS, Reg ATS, Reg SHO, Reg SCI 등) 행정규칙 직접 제정',
      'FINRA·정규거래소(SRO)가 방대한 Rulebook 운영 (Form 19b-4 제출·승인)'
    ],
    kr: [
      '「자본시장과 금융투자업에 관한 법률(자본시장법)」 단일 통합법 및 포괄주의 규율 체계',
      '법률 → 대통령령(시행령) → 금융투자업규정(금융위 고시) → KRX/NXT 업무규정·시행세칙 수직 위임',
      '증권·파생·자산운용·투자자문이 동일 법률 체계 내에서 규율'
    ],
    takeaway: '미국은 법령의 역사적 분화가 깊고 17 C.F.R. Part 242에 시장 미시구조 룰이 집약된 반면, 한국은 통합 자본시장법으로 일관된 구조를 갖습니다.',
    ref: 'p1-legal-system'
  },
  {
    id: 'cmp-regulators',
    category: '법규·규제',
    title: '2. 감독기관 및 자율규제기구(SRO)',
    us: [
      '연방 독립 규제기관 이원화: 증권(**SEC**) vs. 선물·옵션·스왑(**CFTC**)',
      '자율규제 이원화: 비거래소 브로커·장외 감독(**FINRA**) vs. 개별 거래소(**SROs**)',
      '청산기관(NSCC·DTC·FICC) 및 지방채규칙위원회(MSRB)도 SRO 성격 보유'
    ],
    kr: [
      '통합 감독 체계: **금융위원회(FSC)** 정책·규정 + **금융감독원(FSS)** 검사·집행 (증권·파생 통합)',
      '자율규제기구: **한국거래소(KRX)**(시장운영·감시) 및 **금융투자협회(KOFIA)**(금융투자회사 자율규제·K-OTC)'
    ],
    takeaway: '미국은 현·선물 규제기관이 분리되어 크로스 마켓 시세조종 감시 공조가 필수입니다.',
    ref: 'p2-regulators'
  },
  {
    id: 'cmp-venues',
    category: '시장구조',
    title: '3. 거래소 경쟁 및 대체거래소(ATS) 규제',
    us: [
      '정규거래소 **16개+**(ICE/NYSE·Nasdaq·Cboe·IEX·MEMX 등) + ATS **약 40여 개** + Wholesaler 다층 경쟁',
      'ATS는 Broker-Dealer 등록제(Reg ATS) + **Form ATS-N(EDGAR 전면 공개)** 철학',
      '비공개 **Dark Pool** 및 주문 세그멘테이션 허용; 점유율 상한 없음(단, 5% 초과 + Display 시 호가 공시·공정접근 의무)'
    ],
    kr: [
      '**KRX**(정규거래소) + **NXT/넥스트레이드**(ATS, 2025년 3월 출범) 2원 경쟁 구조',
      '자본시장법상 금융위 **인가제**이며 투명한 **Lit 시장**으로만 운영(다크풀·주문 세그멘테이션 불허)',
      'ATS 시장점유율 상한 존재: 전체 거래량 **15%**, 개별 종목 **30%** 초과 제한'
    ],
    takeaway: '미국은 전체 거래대금의 약 절반(OTC 35~38% + ATS 11~14%)이 장외에서 체결되나, 한국은 양대 Lit 시장 중심으로 투명성을 유지합니다.',
    ref: 'p2-ats'
  },
  {
    id: 'cmp-sip',
    category: '시장구조',
    title: '4. 통합 시세(SIP) 및 최우선호가(NBBO)',
    us: [
      'Reg NMS Rule 602·603에 따라 **공적 단일 SIP**(Tape A/B: SIAC, Tape C: Nasdaq)가 공식 **NBBO** 및 Consolidated Tape 산출·배포',
      '5% 초과 + Display ATS도 FINRA ADF 또는 거래소 경유로 SIP에 참여',
      'MDI Rule로 민간 Competing Consolidator 경쟁·Round Lot 세분화(40/10/1주)·5단계 공개 추진'
    ],
    kr: [
      'KRX와 NXT 시세를 취합해 공식 단일 NBBO를 배포하는 **공적 SIP 기구 부재**',
      '각 증권사가 양 시장 시세 피드를 직접 수신하여 자체 **SOR 내부에서 통합 호가** 비교·판단'
    ],
    takeaway: '미국은 SIP가 법적 최선호가의 기준점이지만, 수백 μs~ms 지연 때문에 HFT는 Direct Feed로 Synthetic NBBO를 자체 연산합니다.',
    ref: 'p3-sip-sor'
  },
  {
    id: 'cmp-bestex',
    category: '법규·규제',
    title: '5. Trade-through 방지 및 최선집행의무',
    us: [
      '현행 **Rule 611**(기계적 Trade-through 금지) + **FINRA Rule 5310**(6대 요소 평가, 최소 분기별 품질 감사) 병행',
      'SEC Regulation Best Execution 제안(Rule 1100-1102)은 **2025년 6월 17일 철회**',
      '**2026년 6월 11일** SEC가 Rule 611 & 610(e) 폐지하고 FINRA 5310 중심 전환 제안 (심의 중, 현행 유지)'
    ],
    kr: [
      '별도 기계적 Rule 611식 ISO·Price Display Sliding 체계 없음',
      '**자본시장법 제68조 최선집행의무** 명문화: 가격·총비용·체결가능성 종합 판단, 기준 공표 및 **3개월마다 점검**',
      '증권사 SOR이 최선집행기준에 따라 KRX·NXT에 자동주문전송'
    ],
    takeaway: '향후 미국에서 Rule 611 폐지안이 확정된다면 한·미 모두 브로커의 최선집행의무 중심으로 규율 철학이 수렴하게 됩니다.',
    ref: 'p1-best-ex'
  },
  {
    id: 'cmp-tick',
    category: '주문·체결',
    title: '6. 최소 호가단위(Tick Size) 및 Sub-Penny',
    us: [
      'Rule 612: 주당 **`$1.00` 이상 일괄 `$0.01`(1센트)**, `$1.00` 미만 `$0.0001`',
      '일정 요건 `$1+` 주식 `$0.005` 호가단위 도입(2024년 개정)은 **2027년 11월 첫 영업일로 연장**',
      'Lit 호가장 제시는 금지되나 **Wholesaler 내부화·Midpoint Peg** 체결은 `$0.0001` 서브페니 가능'
    ],
    kr: [
      '주가 구간별 **계단식 호가단위** 적용 (2,000원 미만 1원 ~ 500,000원 이상 1,000원)',
      'KRX·NXT 동일 호가단위 적용(장외 내부화 부재, NXT 중간가 호가는 0.5틱 체결 가능)'
    ],
    takeaway: '미국은 단일 1센트 호가 때문에 저가주(넓은 상대 틱)와 고가주(좁은 상대 틱) 간 미시구조 차이가 큽니다.',
    ref: 'p1-reg-nms'
  },
  {
    id: 'cmp-retail',
    category: '주문·체결',
    title: '7. 리테일 주문 흐름(Retail Flow) 및 PFOF',
    us: [
      '리테일 브로커 → **Wholesaler**(Citadel Sec, Virtu 등) 라우팅 → 독성 평가 후 Clean Flow **내부화(Internalization)**',
      '고객에 NBBO 대비 **Price Improvement** + 매매수수료 무료(**Zero Commission**), 브로커에 **PFOF** 지급(전체의 70~80%가 옵션)',
      'Rule 605(월별 체결품질)·Rule 606(분기별 PFOF/라우팅) 투명 공시 의무'
    ],
    kr: [
      '**PFOF 및 Wholesaler 장외 내부화 전면 불허**',
      '개인 주문 전량이 증권사 → KRX 또는 NXT **장내 매칭엔진**으로 제출·경합',
      '증권사는 위탁매매수수료를 주 수익원으로 삼으며 거래 투명성 확보'
    ],
    takeaway: '미국 개인은 표면 수수료 0원과 서브페니 가격개선을 누리지만 Lit 호가장 독성 오염과 이해상충 논란이 상존합니다.',
    ref: 'p3-retail'
  },
  {
    id: 'cmp-fees',
    category: '시장구조',
    title: '8. 거래소 수수료 모델 (Maker-Taker vs. 저수수료)',
    us: [
      '**Type 1 Maker-Taker**: Taker 징수(상한 `$0.0030`, 2027년 11월 `$0.001` 인하 예정) → Maker 환급(`$0.0020~$0.0029`)',
      '**Type 2 Inverted (Taker-Maker)**: Maker 징수 → Taker 환급 (짧은 큐 우선순위 수요)',
      '**Type 3 Flat-Fee / Speed-Bump**: IEX 단일 고정 요율(`$0.0009`), 리베이트 이해상충 배제'
    ],
    kr: [
      '리베이트 환급형(Maker-Taker / Inverted) 모델 부재',
      'KRX 단일 수수료 구조 대비, **NXT**가 약 20~40% 저렴한 Maker/Taker 차등 수수료(지정가가 더 저렴)로 경쟁'
    ],
    takeaway: '미국의 Maker-Taker·Inverted 분화는 복잡한 리베이트 최적화형 SOR을 탄생시켰습니다.',
    ref: 'p2-exchanges'
  },
  {
    id: 'cmp-clearing',
    category: '청산·결제',
    title: '9. 청산·예탁 인프라 및 결제주기',
    us: [
      '민간 지주회사 **DTCC** 산하에 **NSCC**(주식 CCP)·**FICC**(국채 CCP)·**DTC**(CSD) 통합 지배',
      '**2024년 5월 28일 T+1 결제** 시행 완료 (Novation은 T일 수용 시점 발동, CNS 순상계율 약 98%)',
      '청산회원 3계층: **GCM**(Apex/Pershing 등 제3자 청산 대행) · **DCM** · **NCM**'
    ],
    kr: [
      '청산(CCP: **한국거래소 KRX**)과 예탁·결제(CSD: **한국예탁결제원 KSD**) 이원 구조',
      '주식 결제주기 현행 **T+2** 유지',
      '대부분 국내 증권사가 KRX 직접 결제회원 자격 보유'
    ],
    takeaway: '미국의 T+1 전환은 글로벌 자금 이동·환전 일정과 해외주식 결제 실무에 직접적인 시차 영향을 미칩니다.',
    ref: 'p2-clearing'
  },
  {
    id: 'cmp-stabilization',
    category: '가격안정·경매',
    title: '10. 가격안정화 장치 (상·하한가·CB·VI·LULD)',
    us: [
      '**일일 가격제한폭 없음**',
      '**MWCB**: S&P 500 `-7% / -13% / -20%` (1·2단계 15분 정지, 15:25 이후 미발동 / 3단계 당일 종료)',
      '**LULD**: 직전 5분 평균 기준 동적 밴드 도달 15초 지속 → **5분 전 시장 매매정지** 후 상장거래소 재개 단일가 (단, **15:50~16:00 정지 종목은 장중 재개·연장 없이 `16:00` 종가 경매로 종가 확정**)'
    ],
    kr: [
      '전일 종가 대비 **±30% 일일 가격제한폭** 존재',
      '**CB**: KOSPI/KOSDAQ `-8% / -15% / -20%` (20분 정지 + 10분 단일가) + **사이드카**(선물 급변 시 5분 프로그램매매 정지)',
      '**VI(변동성완화장치)**: 정적/동적 괴리 발생 시 **2분 단일가매매** 전환'
    ],
    takeaway: '미국은 상·하한가 없이 급변 시 5분 전면 정지로 냉각하며, 한국은 ±30% 고정 범위 안에서 2분 단일가 VI를 빈번히 작동시킵니다.',
    ref: 'p4-stabilization'
  },
  {
    id: 'cmp-hours',
    category: '가격안정·경매',
    title: '11. 거래시간 및 야간장 (Overnight)',
    us: [
      '정규장 `09:30~16:00 ET` + Pre-Market(`04:00~09:30`) + After-Market(`16:00~20:00`)',
      '**2026년 12월 6일~**: Nasdaq·NYSE Arca·Cboe EDGX·MEMX·24X 정규거래소도 `21:00~04:00` **Overnight Session** 개시 (일~목, ±20%, 지정가만, Rule 611 미적용) → **하루 23시간 거래**'
    ],
    kr: [
      'KRX 정규장 `09:00~15:30 KST`',
      'NXT(ATS) 출범으로 **프리마켓(`08:00~08:50`) + 메인마켓(`09:00:30~15:20`) + 애프터마켓(`15:40~20:00`)** 하루 12시간 거래 체제'
    ],
    takeaway: '미국은 ATS(Blue Ocean 등)가 독점하던 야간장까지 정규거래소가 진출해 사실상 24시간 글로벌 가격 발견 체제에 진입했습니다.',
    ref: 'p4-nyse-auction'
  },
  {
    id: 'cmp-auction',
    category: '가격안정·경매',
    title: '12. 시가·종가 경매 방식 및 동시성',
    us: [
      '상장거래소가 독점 수행하되 **경매 중에도 접속체결 병행** (NYSE XNYS Tape A 시가 세션 제외; MWCB/LULD Halt는 전면 중단)',
      '**Nasdaq(XNAS)**: 100% 전자 Cross, Late LOO/LOC Sliding, IO 상쇄, 15:50~16:00 정지 시 `LULD / Hybrid Closing Cross`로 16:00 정각 실행',
      '**NYSE(XNYS)**: DMM 재량 + Floor **D-Order**(스텔스 재량) + **Parity(1/N) 배분**, 15:50 이후 Reopening 미실시·16:00 Closing 직행(DMM Manual Close 지연 가능)'
    ],
    kr: [
      'KRX 시가(`08:30~09:00`)·종가(`15:20~15:30`) 단일가 중 **KRX 접속체결 및 NXT(ATS) 거래 전면 중단**',
      '100% 전산 처리, 가격 우선 → 동일 가격 시 **시간 우선** (DMM·D-Order·Parity 없음)'
    ],
    takeaway: '미국은 경매 중 접속체결 병행으로 NOII 기반 차익거래 유동성을 끌어들이는 반면, 한국은 단일가 구간을 완전히 분리해 순수 수급 수렴을 추구합니다.',
    ref: 'p4-auction-overview'
  }
];
