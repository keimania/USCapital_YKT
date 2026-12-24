window.USCM = window.USCM || {};
window.USCM.PARTS = window.USCM.PARTS || [];

window.USCM.PARTS.push({
  id: 'part1',
  number: 'PART I',
  title: '자본시장 관련 법규',
  subtitle: '미국의 연방 제정법(U.S.C.)·행정규칙(C.F.R.) 체계와 1933/1934년 법, Regulation NMS·ATS 및 최선집행의무',
  pdfPages: 'p.1 ~ p.18',
  sections: [
    {
      id: 'p1-legal-system',
      number: '1',
      title: '법규 체계',
      pdfPage: 'p.2 ~ p.4',
      summary: '미국 증권 관련 법규는 의회가 제정한 연방 법전(U.S.C. Title 15), SEC가 제정한 연방행정규칙(17 C.F.R.), 자율규제기구(SRO) 하위 규정으로 구성되는 3계층 구조입니다.',
      blocks: [
        { type: 'p', text: '미국의 법률 체계는 크게 의회가 제정한 **의회 제정법(Statutes)**과 행정기관이 위임받아 제정한 **행정규칙(Regulations/Rules)**으로 나뉩니다.' },
        { type: 'p', text: '연방의회를 통과한 법률은 주제별로 54개의 Title로 분류된 **연방 법전(U.S.C.; United States Code)**에 수록되는데, 증권 관련 법률은 **Title 15(Commerce and Trade)**에 배정되어 있습니다. 행정규칙은 **연방행정규칙(C.F.R.; Code of Federal Regulations)**에 수록되며 증권 관련 행정규칙은 **SEC(증권거래위원회)**가 제정합니다.' },
        {
          type: 'table',
          caption: '미국 증권시장 법 체계 vs. 한국 자본시장법 체계 비교',
          headers: ['구분', '미국 법규 체계', '한국 법규 체계'],
          rows: [
            ['법 (Statutes)', '• Securities Act of 1933\n• Securities Exchange Act of 1934\n• Investment Company Act of 1940\n• Investment Advisers Act of 1940', '자본시장과 금융투자업에 관한 법률 (자본시장법)'],
            ['시행규칙 / 행정규칙', 'SEC Rules (17 CFR Part 230 / 240 / 242 등)\n• 참고(파생상품): CFTC Rules', '• 자본시장법 시행령\n• 금융투자업규정 (금융위 고시)'],
            ['하위 규정', 'SRO Rulebooks (FINRA / Nasdaq / NYSE)', '한국거래소 업무규정 및 시행세칙 등']
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: 미국 법규 쓰기 및 읽기',
          body: [
            '**1. 의회 제정법 (Statutes)**',
            '• 기본 표기법: `[Title 번호] + [U.S.C.] + [§] + [조항 번호] + [(발행연도 - 선택)]`',
            '• 조항 번호 계층: `Section: §` → `Subsection: (a)` → `Paragraph: (1)` → `Subparagraph: (A)` → `Clause: (i)`',
            '• 기술 예: `15 U.S.C. § 78m(d)(1)(A)(i)`, `15 U.S.C. § 78j(b) (2018)`',
            '• 읽는 방법 예: "Title fifteen, U.S.C., Section seventy-eight-m, subsection d, paragraph 1, subparagraph A, Clause i"',
            '• 조항 범위 표현: `§§78a - 78rr`',
            '• 실무 호칭 관례: U.S.C. 번호 대신 원법률 명칭과 당해 법률 내 섹션 번호를 주로 사용합니다. Exchange Act는 `15 U.S.C. § 78a`부터 알파벳 순서로 배정되어 있으며, `15 U.S.C. § 78j(b)`는 **"Exchange Act Section ten-b"**라고 읽습니다.',
            '**2. 연방 행정규칙 (C.F.R.)**',
            '• 기본 표기법: `[Title 번호] + [C.F.R.] + [§] + [파트 번호] + [.] + [Rule/Section 번호]`',
            '• 기술 예: `17 C.F.R. §242.611`',
            '• 읽는 방법 예: "Title seventeen, C.F.R., Section two-forty-two point six-eleven"',
            '• 실무 호칭 관례: C.F.R. 전체를 부르기보다 규정 약칭과 룰 번호로 부릅니다. 예: **"Regulation NMS Rule six-eleven"**'
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 분법주의(미국) vs. 통합법 체계(한국)',
          us: [
            '발행(1933년 법), 유통·거래소·중개(1934년 법), 펀드(1940년 투자회사법), 자문(1940년 투자자문업법), 파생상품(CEA/CFTC) 등 기능별 다수 법률로 분화',
            '시장 미시구조 규칙(Reg NMS/ATS/SHO/SCI)은 SEC가 17 C.F.R. Part 242에 세부 규정으로 직접 명문화',
            'SRO(FINRA·개별 거래소)가 방대한 자체 Rulebook을 제정하고 SEC 승인(Form 19b-4)을 거쳐 운영'
          ],
          kr: [
            '2009년 시행 「자본시장법」으로 옛 증권거래법·선물거래법·간접투자자산운용업법 등을 단일 통합하고 금융투자상품에 대한 포괄주의 도입',
            '법률 → 시행령(대통령령) → 금융투자업규정(금융위 고시) → KRX/NXT 업무규정·시행세칙의 수직적 위임 구조',
            '증권과 파생상품이 동일 법률·감독당국(금융위·금감원) 및 동일 거래소(KRX) 체계 아래 통합 규율'
          ],
          takeaway: '미국은 증권·파생·자산운용 법률과 규제기관이 분리되어 크로스 마켓 규율(예: Reg NMS vs CEA)이 중요한 반면, 한국은 자본시장법 단일 우산 아래 통합적으로 규율됩니다.'
        }
      ]
    },
    {
      id: 'p1-1933-act',
      number: '2.1',
      title: 'Securities Act of 1933 (1933년 증권법)',
      pdfPage: 'p.5',
      summary: '발행시장(Primary Market)에서의 증권 등록 및 투자자 정보 공시를 규율하는 연방법으로 실무에서 "’33 Act"로 불립니다.',
      blocks: [
        {
          type: 'callout',
          variant: 'note',
          title: '개요 노트',
          body: [
            '• 공식 명칭: **Securities Act of 1933**',
            '• 실무 호칭: `"Securities Act Section 5"`, `"Section 5 of the \'33 Act"`',
            '• 목적: **발행시장**에서의 증권 등록 및 투자자 정보 공시를 규율하기 위함',
            '• 편철 위치: `15 U.S.C. Chapter 2A (§§ 77a ~ 77aa)` — 연방 법률집 15권 Chapter 2A에 Section 77a부터 Section 77aa까지 수록'
          ]
        },
        {
          type: 'table',
          caption: '1933년 증권법 의회 제정법 및 행정규칙 구조',
          headers: ['구분', '의회 제정법 (Statutes)', '행정규칙 (Regulations/Rules)'],
          rows: [
            ['편철 위치', '15 U.S.C. Chapter 2A (§§77a ~ 77aa)', '17 C.F.R. Part 230 (§§230.100 ~ 230.1001)'],
            ['제정 주체', '미국 연방의회 (Congress)', '증권거래위원회 (SEC)'],
            ['공식 법전', 'U.S.C. (United States Code; 연방 법전)', 'C.F.R. (Code of Federal Regulations; 연방 행정규칙집)'],
            ['실무 호칭 (대표 조항)', '• Securities Act Section 4(a)(2): 사모발행 면제 조항 (`15 U.S.C. §77d(a)(2)`)\n• Securities Act Section 5: 증권 등록 및 투자설명서 교부 의무 (`15 U.S.C. §77e`)\n• Securities Act Section 11: 증권신고서 허위기재에 대한 민사책임 (`15 U.S.C. §77k`)', '• Regulation D: 사모 자금조달 면제 규정 (`17 C.F.R. §§230.500 ~ 230.508`)\n• Regulation S: 해외 역외발행 면제 규정 (`17 C.F.R. §§230.901 ~ 230.905`)']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 발행시장 공시 규제',
          us: [
            '1933년 증권법(Section 5)에 따라 원칙적으로 SEC 등록(S-1 등) 및 투자설명서 교부 의무 부여',
            'Reg D(적격투자자 등 사모 면제), Reg S(미국 외 역외 발행 면제)를 통해 방대한 글로벌 자금조달 면제 경로 발달',
            '허위·누락 기재 시 Section 11에 따라 발행인 등에 무과실에 가까운 엄격한 민사책임 부과'
          ],
          kr: [
            '자본시장법 제3편(발행공시)에 따라 청약 권유 대상 **50인 이상**이면 모집·매출(공모)로 보아 금융위원회(FSC·금감원 접수) 증권신고서 제출 의무 발생',
            '50인 미만 또는 전문투자자 대상 등 사모 발행 시 신고서 면제(대신 1년 전매제한 등 조치)',
            '거짓 기재·중요사항 누락 시 자본시장법 제125조에 따라 배상책임 부과'
          ],
          takeaway: '미국과 한국 모두 "원칙적 등록/신고 + 사모·역외 면제 + 허위기재 민사책임"의 기본 골격은 유사하나, 미국은 독립 법률과 Reg D/S의 세밀한 세이프하버(Safe Harbor) 체계가 발달했습니다.'
        }
      ]
    },
    {
      id: 'p1-1934-act',
      number: '2.2',
      title: 'Securities Exchange Act of 1934 (개요)',
      pdfPage: 'p.6 ~ p.7',
      summary: '유통시장(Secondary Market), 거래소, 브로커-딜러, 공시 및 불공정거래를 총괄하며 Regulation NMS/ATS/SHO/SCI의 모법이 됩니다.',
      blocks: [
        {
          type: 'callout',
          variant: 'note',
          title: '개요 노트',
          body: [
            '• 공식 명칭: **Securities Exchange Act of 1934**',
            '• 실무 호칭: `"Exchange Act"`, `"34 Act"`',
            '• 목적: **유통시장(Secondary Market)**, 거래소, 브로커-딜러, 공시 및 불공정거래를 규율하기 위함',
            '• 편철 위치: `15 U.S.C. Chapter 2B (§§ 78a ~ 78rr)` — 연방 법률집 15권 Chapter 2B에 Section 78a부터 Section 78rr까지 수록'
          ]
        },
        {
          type: 'table',
          caption: '1934년 증권거래소법 의회 제정법 및 행정규칙 구조',
          headers: ['구분', '의회 제정법 (Statutes)', '행정규칙 (Regulations/Rules)'],
          rows: [
            ['편철 위치', '15 U.S.C. Chapter 2B (§§78a ~ 78rr)', '• 일반규칙: `17 C.F.R. Part 240` (§§240.0-1 ~ 240.36a1-2)\n• 시장 미시구조 및 거래 규정: `17 C.F.R. Part 242` (§§242.100 ~ 242.1007)'],
            ['제정 주체', '미국 연방의회 (Congress)', '증권거래위원회 (SEC)'],
            ['공식 법전', 'U.S.C. (United States Code; 연방 법전)', 'C.F.R. (Code of Federal Regulations; 연방 행정규칙집)'],
            ['대표 조항 (실무 호칭 기준)', '• Exchange Act Section 6: 전국등록거래소 등록 요건 및 SRO 자격 (`15 U.S.C. §78f`)\n• Exchange Act Section 10(b): 사기 및 시세조종 행위 포괄적 금지 (`15 U.S.C. §78j(b)`)\n• Exchange Act Section 13(d): 5% 이상 대량보유 보고 의무 (`15 U.S.C. §78m(d)`)\n• Exchange Act Section 15: 중개회사(Broker-Dealer) 규율\n• Exchange Act Section 15A: FINRA(증권업협회) 규율', '• **Regulation NMS**: 전국 시장 시스템 규정 (`17 C.F.R. §§242.600 ~ 242.614`)\n• **Regulation ATS**: 대체거래소 규정 (`17 C.F.R. §§242.300 ~ 242.304`)\n• **Regulation SHO**: 공매도 규정 (`17 C.F.R. §§242.200 ~ 242.204`)\n• **Regulation SCI** (System Compliance and Integrity): 핵심 금융인프라의 시스템 안정성, 보안 장애 보고를 강제하는 전산 규정 (`17 C.F.R. §§242.1000 ~ 242.1007`)']
          ]
        }
      ]
    },
    {
      id: 'p1-reg-nms',
      number: '2.2.1',
      title: 'Regulation NMS (Part 242) 주요 내용',
      pdfPage: 'p.7 ~ p.15',
      summary: '파편화된 미국 다중 거래소·ATS 시장을 하나의 가상 단일 시장처럼 연계하는 핵심 미시구조 규정(Rule 602~613)입니다.',
      blocks: [
        { type: 'h3', text: 'Rule 602 (17 C.F.R. §242.602) : Quote Rule (호가 규칙)' },
        {
          type: 'list',
          items: [
            { title: 'Rule 602(b) — 확정호가(Firm Quote) 의무', desc: '책임 브로커-딜러(responsible broker or dealer)가 공표한 최우선 매수·매도 호가와 수량은 단순 참고용이 아닌 법적 확정호가입니다. 제3자가 해당 호가를 보고 체결 주문을 제출하면 반드시 게시된 가격 및 최소 제시 수량 범위 내에서 체결해 주어야 합니다.' },
            {
              title: 'Rule 602(a) — 거래소 호가 수집·처리·배포 절차',
              desc: '전국증권거래소와 전국증권협회는 자사 시장에서 거래되는 모든 NMS 주식에 대해 다음 절차를 유지해야 합니다.',
              subitems: [
                '최우선 호가 지속 산출: 회원사 유효 주문 중 BBO(Best Bid and Offer) 가격과 수량을 실시간 집계',
                '집계한 BBO 데이터를 공인 벤더와 단일 프로세서(SIP)에 누락 없이 즉시 전송',
                '즉시 체결 가능한 자동화 호가(Automated Quotation)인지, 수동 개입 호가인지, 매매거래 정지 상태인지 등의 메타데이터 함께 제공'
              ]
            }
          ]
        },
        {
          type: 'flow',
          title: 'Rule 602 → NBBO 산출 3단계 흐름',
          steps: [
            { badge: 'STEP 1', title: 'Broker-Dealer 확정호가', detail: '법적 확정호가(Firm Quote)를 제출하여 매칭 가능한 주문 유입 시 체결을 강제합니다.' },
            { badge: 'STEP 2', title: '정규 거래소(SRO) 집계', detail: '회원사들이 제시한 확정호가를 집계해 최우선 BBO와 메타데이터를 SIP에 전송합니다.', highlight: true },
            { badge: 'STEP 3', title: 'SIP의 NBBO 산출', detail: '각 정규 거래소들이 제출한 BBO를 최종 집계해 전국 최우선호가(NBBO)를 공표합니다.', highlight: true }
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: SRO (Self-Regulatory Organization, 자율규제기구)',
          body: [
            '정부 규제 당국으로부터 법적 권한을 위임받아 자체 규칙을 제정하고 회원사 영업행위를 감독하며 시장 감시·징계 권한을 행사하는 민간 또는 비영리 자율기구입니다.',
            '**1. 미국 SRO** (근거: 1934년 증권거래소법)',
            'a) **FINRA**(Financial Industry Regulatory Authority): 최대 비거래소 자율규제기관. 모든 브로커-딜러(ATS 운영사 포함)는 의무 가입하여 영업 및 장외 거래 보고(TRF/CAT 등) 규제를 받음',
            'b) **정규 거래소**(National Securities Exchange): SEC 등록 거래소. 상장 심사, 공시 감독, 자사 시장 내 거래 감시 권한 직접 보유',
            'c) **등록 청산기관**: NSCC, DTC, FICC 등',
            'd) **MSRB**: 지방채 시장 규칙 제정기관',
            '**2. 한국 SRO** (근거: 자본시장과 금융투자업에 관한 법률)',
            'a) 금융투자협회(KOFIA)  /  b) 한국거래소(KRX) 등'
          ]
        },

        { type: 'h3', text: 'Rule 603 (17 C.F.R. §242.603) : Consolidated Market Data (통합 시세)' },
        { type: 'p', text: '모든 시장 참여자가 전국 단위의 단일한 호가와 체결 상태를 공정하고 비차별적인 조건으로 파악할 수 있도록 통합 시세의 집계·분배 체계를 규율합니다.' },
        { type: 'p', text: '**SIP(Securities Information Processor) 체계 의무화**: 정규 거래소 및 일정 요건 보고 대상자들은 최우선 매수·매도 호가(Top-of-Book)와 체결 데이터를 실시간으로 SIP에 전송하며, SIP는 각 참가 거래소의 BBO를 취합해 **전국 최우선호가(NBBO; National Best Bid and Offer)**와 **통합 체결 테이프(Consolidated Tape)**를 산출·배포합니다.' },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: Regulation ATS와의 관계 (5% 거래량 기준 및 호가 공시)',
          body: [
            'ATS는 원칙적으로 비공개(Non-displayed, Dark) 또는 가입자 전용 망으로 호가를 운영할 수 있어 자체 호가를 SIP에 공개할 의무가 없습니다. 다만 **Regulation ATS Rule 301(b)(3)** (Order Display and Execution Access Rule)에 따라 아래 두 요건을 **모두** 충족하면 호가 공개 의무가 발생합니다.',
            '1) 특정 NMS 주식에 대해 해당 ATS의 거래량이 직전 6개월 중 최소 4개월 동안 **전국 일평균 거래량(ADTV)의 5% 이상**을 차지하고,',
            '2) 해당 ATS가 그 주식의 주문 호가를 **ATS 직원 이외의 사람(any person other than employees of the ATS)**에게 표시(Display)하고 있는 경우 → 자사 BBO 정보를 정규거래소 또는 **FINRA ADF(Alternative Display Facility)**를 통해 SIP에 의무 전송·공개해야 합니다.',
            '반면 오더북 호가를 누구에게도 표시하지 않고(**Zero Display**) 매칭 엔진 내부에서 NBBO 중간가(Midpoint) 등으로만 매칭하는 **순수 Dark Pool**은 표시 요건에 해당하지 않아 5% 기준을 넘더라도 호가 공시 의무가 면제됩니다.'
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 공적 단일 SIP(미국) vs. 증권사 자체 취합(한국)',
          us: [
            'SEC 규정(Rule 602·603)에 따라 모든 정규거래소와 5% 초과 표시 ATS가 의무적으로 SIP(CTA/CQ, UTP)에 호가·체결을 집중 전송',
            '시장 전체를 아우르는 법적·공식 단일 NBBO와 통합 체결 테이프(Consolidated Tape) 존재'
          ],
          kr: [
            '미국 Reg NMS처럼 법정 공식 NBBO를 산출·배포하는 공적 단일 SIP 기구는 없음',
            '각 증권사가 KRX와 NXT 시세 피드를 직접 수신하거나 **코스콤(Koscom) 통합시세·K-SOR 인프라** 등을 활용해 자체 SOR 시스템 내부에서 통합 최선호가를 비교·판단'
          ],
          takeaway: '미국은 공적 통합 시세망(SIP)이 시장 연계의 법적 척도이며, 한국은 양대 시장(KRX·NXT) 시세를 증권사별 SOR이 직접 취합하는 구조입니다.'
        },

        { type: 'h3', text: 'Rule 605 & Rule 606 (17 C.F.R. §§242.605 - 242.606) : 체결 품질 및 라우팅 투명성 공시' },
        {
          type: 'list',
          items: [
            { title: 'Rule 605 (Execution Quality, 월별 공시)', desc: '거래소, ATS, 마켓메이커 등 체결 시설(Market Center) 및 일정 규모 이상 대형 Broker-Dealer는 주문 유형·규모별로 체결 유효 스프레드(Effective Spread), 가격 개선율(Price Improvement), 체결 속도(Execution Speed), 실현 스프레드(Realized Spread) 등을 월 단위로 표준화하여 공시해야 합니다.' },
            { title: 'Rule 606 (Order Routing, 분기별 공시)', desc: '리테일 증권사가 고객 주문을 어느 거래소나 마켓메이커로 보냈는지, 그 과정에서 수취한 PFOF(Payment for Order Flow)나 거래소 리베이트 금액이 얼마인지를 분기별로 투명하게 공시하도록 강제합니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'formula',
          title: '노트: Rule 605 핵심지표와 슬리피지(Slippage)의 구분',
          body: [
            '**1. 체결 유효 스프레드 (Effective Spread)** — 기준가격: 주문이 해당 Trading Center에 도달한 시점의 NBBO 중간가',
            '• 매수주문: `2 × (Executed Price − NBBO Midpoint)`',
            '• 매도주문: `2 × (NBBO Midpoint − Executed Price)`',
            '• 의미: 매수 주문이 NBO에 그대로 체결되면 호가 스프레드와 같아지며, 중간가에 체결되면 `0`, 중간가보다 유리하게 체결되면 마이너스(`−`)가 됩니다.',
            '**2. 가격 개선 (Price Improvement)** — 기준가격: 주문 도달 시점의 타방 최우선호가',
            '• 매수주문: `NBO − Executed Price`',
            '• 매도주문: `Executed Price − NBB`',
            '• 의미: 투자자가 NBBO에 그대로 체결될 때 대비 실제로 절감한 비용을 뜻합니다.',
            '**3. 일반적 개념의 슬리피지 (Slippage)**',
            '실무에서 슬리피지는 주문 제출 시점의 기대가격과 실제 체결가격 간 차이로, 주로 ① 실행 지연시간(Execution Latency) 동안 NBBO 변동, ② 호가창 두께(Order Book Depth) 부족으로 차상위 호가까지 체결, ③ 시장 변동성 확대 시 시장가 주문 체결에서 발생합니다. 알고리즘 트레이딩 및 거래비용 분석에서는 ① 미체결 기회비용(**Implementation Shortfall / Opportunity Cost**), ② 체결 직후 가격이 불리하게 움직이는 **역선택 위험(Adverse Selection Risk)** 등 암묵적 거래비용 관점도 함께 사용합니다.'
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: PFOF (Payment for Order Flow)',
          body: [
            '개인 고객 주문을 접수한 리테일 증권사(Robinhood, Charles Schwab 등)가 이를 정규 거래소로 바로 보내지 않고 특정 도매 Market Maker(Wholesaler: Citadel Securities, Virtu Financial 등)에 넘겨주는 대가로 수취하는 리베이트(현금 보상)입니다. 주문 유형 및 최종 체결 방식에 따라 리베이트가 달라지는 계약 구조를 가집니다.',
            '• **1. 개인 주문의 특성(Uninformed Flow)**: HFT·기관 알고리즘 대비 방향성을 주도하지 않는 비지향적 물량이므로 마켓메이커의 역선택 위험이 매우 낮아 매매 스프레드를 안전하게 수취할 수 있습니다.',
            '• **2. 수익의 분배**: Bid-Ask Spread 마진 중 일부를 증권사에는 PFOF로 지급하고, 개인 투자자에게는 NBBO 대비 미세하게 유리한 가격(Sub-Penny 가격 개선)으로 체결해 줍니다.',
            '• **3. 수수료 무료화의 원천**: 리테일 증권사는 고객 매매 수수료 무료(Zero Commission) 대신 PFOF를 주된 수익원으로 삼습니다.',
            '• **규제적 쟁점**: (1) 이해상충(가장 많은 PFOF를 주는 도매업자에게 주문을 몰아줄 유인), (2) 공시 의무(Rule 606 분기 전면 공시 + FINRA 최선집행의무 상시 감독).'
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: PFOF·체결 품질 공시',
          us: [
            '리테일 주문의 도매 마켓메이커(Wholesaler) 내부화 및 PFOF 수수료 수취 허용(단, Rule 606으로 분기 공시 강제)',
            'Rule 605로 체결 유효 스프레드·가격 개선율 등 표준화 지표를 매월 공개'
          ],
          kr: [
            '금융당국 규정 및 자본시장법상 **PFOF 및 개인 주문의 장외 내부화(Wholesaler 모델) 불허**',
            '모든 개인 주식 주문은 KRX 또는 NXT 장내 매칭엔진으로 전달되며, 증권사는 위탁 매매수수료를 수취'
          ],
          takeaway: '미국은 수수료 무료(Zero Commission)와 Sub-penny 가격개선이 발달했지만 이해상충·투명성 논란이 상존합니다. 한국은 투명한 장내 단일 매칭 구조를 유지합니다.'
        },

        { type: 'h3', text: 'Rule 610 (17 C.F.R. §242.610) : Access Rule (호가 접근 규정 및 수수료 상한)' },
        {
          type: 'list',
          items: [
            { title: '호가 접근 보장 (Rule 610(a)·(b))', desc: '정규거래소 및 보고 대상 시장이 공시하는 보호호가(Protected Quotation)에 시장 참여자가 부당하게 차별받지 않고 접근·체결할 수 있도록 보장합니다. (참고: 일정 거래량 기준 충족 ATS의 일반적 가입 개방 의무인 Fair Access Rule은 Regulation ATS Rule 301(b)(5)에서 별도 규율)' },
            { title: '접속 수수료 상한제 (Access Fee Cap: Rule 610(c))', desc: '보호호가 등에 부과하는 Taker 접근 수수료 상한선을 **주당 $0.003(0.3센트, 100주당 30센트)**로 제한합니다. Rule 611 때문에 NBBO 게시 소규모 거래소로 주문을 보냈을 때 과도한 숨은 수수료를 부과하는 비정상 행위를 방지하는 안전장치이며, 이 상한선 안에서 거래소 간 Maker-Taker 리베이트 경쟁이 발달했습니다.' },
            { title: '잠금 및 교차 호가 방지 (Locked/Crossed Markets: Rule 610(e))', desc: '한 거래소의 최우선 매수호가가 타 거래소 최우선 매도호가와 같아지거나(Locked) 더 높아지는(Crossed) 비정상적 호가 상태를 사전에 방지하도록 규칙을 수립해야 합니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'reform',
          title: '2024년 개정안 → 2026년 6월 준수기한 연장',
          body: [
            '2024년 SEC가 접속 수수료 상한을 **주당 $0.001**($1 미만 주식은 호가 가격의 **0.1%**)로 인하하는 개정안을 채택했으나, **2026년 6월 SEC 결정에 따라 준수기한이 2027년 11월 첫 영업일까지 연장**되어 현행 상한($0.003)이 유지되고 있습니다.'
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '팁: 밀(mil) 단위의 혼선 주의',
          body: [
            '표준 통화 단위에서 `1 mil = $0.001 = $1 / 1,000` (0.1센트)입니다.',
            '그런데 미국 증권업계 실무 관행에서는 현행 규정상 최소 수수료 단위인 `$1 / 10,000 ($0.0001)`를 1 mil로 칭하는 경우가 많아 혼선이 발생하며, 이를 방지하기 위해 규정에서는 `$`로만 표기합니다.',
            '실무에서 수수료 상한을 **"주당 30 mil"**이라 표현하지만, 표준 통화 단위로는 **`3 mil = $0.003`**이 정확한 수치입니다.'
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: '노트: Fair Access (정규 거래소 vs. ATS)',
          body: [
            '**• 정규 거래소**: 회원으로부터만 호가를 제출받되, 비회원이 타 회원 경유로 접근할 때 부당하게 비용적/기술적으로 차별해서는 안 됩니다. 또한 Trade-through 금지 준수를 위해 타 거래소로 호가를 라우팅할 수 있도록 SEC 인가 별도 자회사 Broker-Dealer를 설립해 타 거래소 정식 회원 자격을 사전 취득해 둡니다.',
            '  - NYSE: **Archipelago Securities LLC** / Nasdaq: **Nasdaq Execution Services, LLC** / Cboe: **Cboe Trading, Inc.**',
            '**• ATS**: 일반적인 소형 ATS와 Dark Pool은 사설 Broker-Dealer 시스템으로 자체 기준에 따라 가입자(Onboarding)를 선택할 수 있습니다. 그러나 **5% 룰 초과 시** `Regulation ATS Rule 301(b)(5)`(Fair Access Rule)이 발동하여 자본금 등 객관적 요건을 충족한 Broker-Dealer라면 차별 없이 가입자로 받아들여야 합니다.'
          ]
        },

        { type: 'h3', text: 'Rule 611 (17 C.F.R. §242.611) : Order Protection Rule (Trade-through 방지)' },
        { type: 'p', text: '특정 매칭 엔진(정규 거래소, ATS, 장외 플랫폼 모두 적용)이 타 시장에 공시된 더 유리한 가격의 **보호호가(Protected Quote)**를 무시하고 자체 시장 내 열위한 호가와 체결시키는 행위(**Trade-through**)를 법적으로 금지합니다.' },
        {
          type: 'list',
          items: [
            { title: '자동호가 (Automated Quotation)', desc: 'Trading Center가 인간 개입 없이 즉각·자동으로 수신 주문을 체결·취소하고 결과를 회신해 Order Book을 갱신하는 호가입니다. 과거 NYSE 객장 플로어 브로커/스페셜리스트가 수~수십 초 후 체결 여부를 결정하던 **수동호가(Manual Quotation)**와 대비되며, 수동호가는 보호호가 대상에서 제외됩니다.' },
            { title: '보호호가 (Protected Quote)', desc: '정규거래소 또는 FINRA ADF를 통해 SIP에 공시되는 최우선(Top-of-Book) 자동호가입니다. 5% 기준을 넘은 ATS 호가도 이 경로로 공시되면 보호호가가 됩니다.' },
            { title: '라우팅(Routing) 의무', desc: '인입 주문을 체결하려는 플랫폼 가격이 NBBO보다 열위라면 직접 체결할 수 없고, 타 시장 보호호가로 즉시 라우팅하거나 거부/취소 또는 **표시 가격 조정(Price display sliding)** 처리를 해야 합니다. 일반적으로 사용자가 라우팅 옵션을 켜지 않으면 NBBO보다 열위의 가격으로 Sliding해 호가장에 보관합니다.' }
          ]
        },
        {
          type: 'callout',
          variant: 'note',
          title: 'Rule 611(b) 5대 주요 예외',
          list: [
            '① **단일가 체결(Single-Priced Auction)**: Opening, Reopening, Closing Auction. 수급 수렴·가격 형성 기능 보호를 위해 경매 절차 자체에는 예외가 적용됩니다(단, Opening/Closing 진행 중 별도로 발생하는 **접속체결**은 예외 미적용). 단일가 체결 시점의 혼란스러운 상황에서도 타 시장 연속매매 호가와 가격 차이가 나도 위반이 아닙니다.',
            '② **Crossed Market 상태**',
            '③ **직전 1초 내 급변 호가 (Flickering Quotes)**',
            '④ **특정 거래소 응답 지연(1초 초과) 시 선언하는 Self-Help 예외**',
            '⑤ **ISO (Intermarket Sweep Order)**: 발주자가 타 시장의 모든 보호호가 잔량을 동시 소진하겠다고 선언하고 제출하는 주문'
          ]
        },
        {
          type: 'callout',
          variant: 'tip',
          title: '노트: Price Display Sliding (실제 매칭가와 외부 공개가 이원화)',
          body: [
            '실제 매칭 가격(**Working/Ranked Price**)과 외부 공개 가격(**Display Price**)을 이원화하여 관리하는 기법입니다. NYSE의 **ALO Sliding**, Nasdaq의 **Price to Comply**, Cboe의 **Hide Not Slide / Display-Price Sliding**이 이에 해당합니다.',
            '**Nasdaq Price to Comply 예시:**',
            '1. **초기 슬라이딩(Initial Slide-Down)**: 전국 NBO가 `$100.00`일 때 자사에 Post-Only 매수 `$100.00` 유입 → 외부 공개가를 `$99.99`로 밀어서 SIP에 전송',
            '2-1. **자사 매도 `$100.00` 유입 시**: 내부 Working Price인 `$100.00`로 즉시 체결',
            '2-2. **원상복구(Unsliding / Re-pricing)**: NBO가 `$100.01`로 변경 공개되면 SIP 표시가를 다시 `$100.00`으로 수정 전송'
          ]
        },
        { type: 'lab', labId: 'lab-sliding' },
        {
          type: 'callout',
          variant: 'reform',
          title: '규제 개혁 동향: Rule 611 및 Rule 610(e) 폐지 제안 (2026년 6월)',
          body: [
            'SEC는 **2026년 6월** 초고속 전자 라우팅 환경에서 기계적인 Trade-through 금지가 오히려 주문 유형 복잡성과 시장 파편화를 심화시킨다고 보고, **Rule 611과 Rule 610(e)를 폐지하고 브로커의 최선집행의무(FINRA Rule 5310) 중심으로 전환**하는 개정안을 공식 제안했습니다(2026.6.11 제안, 의견 제출 2026.8.17 마감).',
            '다만 **2026년 12월 현재 심의 중인 제안 단계**이므로 최종 확정·시행 전까지는 현행 Rule 611과 Rule 610(e)가 그대로 유효합니다.'
          ]
        },

        { type: 'h3', text: 'Rule 612 (17 C.F.R. §242.612) : Sub-Penny Rule (최소 호가단위 규정)' },
        { type: 'p', text: '호가 단위의 과도한 세분화로 인해 큐(시간) 우선순위가 무력화되는 것을 방지합니다. 주당 가격 **$1.00 이상 주식은 $0.01(1센트) 미만 단위(Sub-Penny)**의 호가 제시·주문 제출·호가 표시를 전면 금지합니다. ($1.00 미만 동전주는 최소 `$0.0001` 단위까지 허용)' },
        {
          type: 'callout',
          variant: 'reform',
          title: '팁: Sub-Penny 관련 규정 변경 & 내부화 비대칭 논쟁',
          body: [
            '• **2027년 11월로 연장**: 2024년 SEC가 접근 수수료 상한 인하(`$1 이상 주당 $0.001`, `$1 미만 0.1%`)와 함께 일정 요건의 `$1 이상` NMS 주식에 **`$0.005` 최소 호가단위**를 도입하는 규정을 개정했으나, 2026년 6월 SEC 결정으로 준수기한이 **2027년 11월 첫 영업일**로 연장되었습니다.',
            '• **내부화(Internalization)와의 비대칭 논쟁**: Lit 거래소 호가창에는 Sub-Penny 호가를 게시할 수 없으나, Wholesaler가 Broker로부터 주문을 받아 자체 체결할 때는 **`$0.0001` 단위**의 가격 개선 체결을 제공할 수 있어 거래소와 도매업자 간 오랜 규제 형평성 논란의 원인이 되고 있습니다(Retail Order Flow 및 PFOF와 밀접).'
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 호가 가격 단위(Tick Size)',
          us: [
            '$1.00 이상 모든 주식에 **일괄 $0.01** 단일 호가단위 적용 (일정 요건 종목 $0.005 도입은 2027년 11월로 연장)',
            '장내 호가 제시는 금지되나 Wholesaler 내부화 및 Midpoint Peg 체결 시 $0.0001 서브페니 체결 가능'
          ],
          kr: [
            'KRX와 NXT 모두 **주가 수준별 계단식 호가단위** 적용 (예: 2,000원 미만 1원, 2,000~5,000원 5원, 5,000~20,000원 10원, 20,000~50,000원 50원, 50,000~200,000원 100원, 200,000~500,000원 500원, 500,000원 이상 1,000원)',
            '**2025년 3월 4일부터 KRX·NXT 양 시장 모두 중간가 호가·스톱지정가 호가를 동시 도입**하여, 1틱 스프레드 구간에서 예외적으로 **0.5 호가단위 체결** 가능(예: 호가단위 10원 종목의 5원 단위; 단 2,000원 미만 1원 호가 종목은 원 미만 절사)'
          ],
          takeaway: '미국은 1센트 일괄 체계 때문에 저가주와 고가주 간 상대 틱 크기(bps) 격차가 크며, 이로 인해 Sub-Penny 및 Round Lot 개혁 논의가 지속됩니다.'
        },

        { type: 'h3', text: 'Rule 613 (17 C.F.R. §242.613) : Consolidated Audit Trail (CAT, 통합 감사 추적)' },
        { type: 'p', text: '2010년 **플래시 크래시(Flash Crash)** 이후 파편화된 다자간 시장의 모니터링 공백을 해소하기 위해 도입되었습니다. 미국 전역의 거래소, ATS, 브로커-딜러가 접수·취소·정정·라우팅·체결하는 모든 호가와 주문의 생애주기 데이터를 **최소 밀리초 단위**(시스템이 더 세밀하게 기록하면 그 정밀도)의 공통 타임스탬프로 단일 중앙 데이터베이스(CAT)에 매일 보고하도록 강제합니다. 이를 기반으로 SEC와 FINRA가 교차 시장(Cross Market) 불공정거래 탐지 및 시세조종 감시를 수행합니다.' },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 통합 시장감시 인프라',
          us: [
            '수십 개 거래소·ATS·수천 개 브로커-딜러에 흩어진 주문을 단일 중앙 DB인 **CAT**에 통합 보고하여 교차 시장 감시 수행'
          ],
          kr: [
            'KRX 시장감시위원회 및 금융감독원이 통합 감시 체계를 운영하며, 복수시장(KRX·NXT) 통합 감시와 **2025년 3월 31일 공매도 전면 재개와 함께 가동된 공매도 중앙점검시스템(NSDS)** 등으로 불공정거래를 추적'
          ],
          takeaway: '미국은 시장 파편화 수준이 극심해 CAT 같은 초대형 주문 생애주기 중앙 저장소가 필수 인프라로 구축되었습니다.'
        }
      ]
    },
    {
      id: 'p1-reg-ats',
      number: '2.2.2',
      title: 'Regulation ATS (Part 242) 주요 내용',
      pdfPage: 'p.16 ~ p.17',
      summary: '정규 거래소 등록 면제를 받은 대체거래소(ATS)의 5% 임계치 규제, 감사 추적 보관(3년), 그리고 Form ATS-N 전면 공개 의무를 규율합니다.',
      blocks: [
        { type: 'h3', text: 'Rule 301 (17 C.F.R. §242.301) : Operational Requirements (등록요건 및 거래량 임계치)' },
        {
          type: 'list',
          items: [
            { title: '1. 기본요건', desc: 'Exchange Act Section 15에 따라 등록된 Broker-Dealer여야 하며, FINRA 회원사 자격을 유지해야 합니다.' },
            {
              title: '2. 5% 거래량 임계치 규제 (Market Impact Threshold)',
              desc: '직전 6개월 중 최소 4개월 동안 해당 증권 또는 증권군의 **전국 일평균 거래량(ADTV)의 5% 이상**일 때 발동합니다.',
              subitems: [
                '**a) Order Display Rule (Rule 301(b)(3))**: NMS 주식 ATS가 ATS 직원 이외의 사람에게 호가를 표시(Display)하는 경우, 자사 BBO를 정규거래소 또는 FINRA ADF를 통해 SIP에 의무 전송·공개하여 NBBO 형성에 참여해야 함',
                '**b) Fair Access Rule (Rule 301(b)(5))**: 객관적이고 공정한 서면 가입 기준을 수립·차별 없이 적용해 적격 브로커-딜러의 호가 열람·체결 접근을 보장해야 함 (NMS 주식 외 규정상 Fair Access 대상 증권군에도 5% 충족 시 적용)'
              ]
            },
            { title: '3. 전산 안정성 및 무결성 (Rule 301(b)(6))', desc: '직전 6개월 중 4개월 동안 지방채(Municipal) 또는 회사채(Corporate) 거래량의 **20% 이상**을 차지하는 ATS는 전산시스템 안정성·무결성(Capacity, Integrity, Security) 요건을 강제받습니다.' },
            { title: '참고: Regulation SCI ATS 기준', desc: 'NMS 주식 ATS의 전산시스템 안정성·무결성 의무는 Regulation SCI의 **SCI ATS 기준**(직전 6개월 중 4개월 이상 단일 NMS 주식 5% 이상 & 전체 NMS 주식 0.25% 이상, 또는 전체 NMS 주식 1% 이상)에 따라 판단합니다.' }
          ]
        },
        { type: 'h3', text: 'Rule 302 & Rule 303 : 감사 추적 및 기록 보관 의무' },
        {
          type: 'list',
          items: [
            { title: 'Rule 302', desc: '인입된 모든 주문의 접수 시점, 가격, 수량, 체결 상대방, 취소 내역 등 완벽한 **Audit Trail**을 전자적으로 생성·기록할 의무를 부여합니다.' },
            { title: 'Rule 303', desc: 'Audit Trail 보관 기한을 **최소 3년**(최초 2년은 즉각 열람 가능한 장소 보관)으로 강제하며, SEC·FINRA 불시 검사 시 즉각 제출 가능하도록 유지해야 합니다.' }
          ]
        },
        { type: 'h3', text: 'Rule 304 (17 C.F.R. §242.304) : Form ATS-N (NMS Stock 공시 규정)' },
        { type: 'p', text: '기존 SEC 내부 열람용 대외비 문서였던 Form ATS를 대체해, NMS 주식을 취급하는 ATS는 SEC의 **EDGAR 시스템**을 통해 일반 대중에 100% 공개되는 **Form ATS-N**을 제출해야 합니다. SEC는 특정 비즈니스 모델을 금지하지 않고 **완전 투명 공개(Full Disclosure)**를 통해 시장 참여자가 체결 품질을 스스로 판단·선택하도록 설계했습니다. 공시와 실제 운영이 다르면 공시 의무 위반 및 사안별 법적 요건 충족 시 사기/부정거래(`Section 10(b)`, `Rule 10b-5`) 대상이 될 수 있습니다.' },
        {
          type: 'table',
          caption: 'Form ATS-N 4대 핵심 공시 항목',
          headers: ['핵심 항목', '공개 내용'],
          rows: [
            ['1. 운영사와의 이해상충', '운영 증권사의 자체 트레이딩 부서(Prop Desk)나 계열사(Affiliate)가 일반 가입자 대비 특혜·우선순위를 받는지 여부'],
            ['2. 매칭 알고리즘 및 오더 타입', '주문 우선순위, 숨은 호가 처리 로직, 페깅(Pegging) 주문 방식'],
            ['3. 시장 데이터 피드', '매칭 및 NBBO 계산 시 SIP 데이터를 쓰는지, 특정 거래소의 다이렉트 피드를 쓰는지 여부'],
            ['4. 주문 세그멘테이션', '주문을 HFT 플로우, 리테일 플로우 등으로 분류해 특정 참여자끼리만 매칭되도록 분리하는지 여부']
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 대체거래소(ATS) 설립·공시·다크풀 규제',
          us: [
            'Broker-Dealer 등록 후 Reg ATS 준수·Form ATS-N 제출로 운영 가능(등록제 성격)',
            '비공개 **Dark Pool** 및 주문 세그멘테이션 전면 허용 (대신 EDGAR 전면 공시)',
            '단일 종목 5% 초과 + Display 시 호가 공시·공정접근 의무 발동 (점유율 상한 없음)'
          ],
          kr: [
            '자본시장법상 금융위원회의 **다자간매매체결회사(ATS) 인가** 필요 (2025년 3월 넥스트레이드 NXT 출범)',
            '원칙적으로 호가 투명성이 확보되는 **Lit 시장**으로 운영되며 미국식 비공개 다크풀·주문 세그멘테이션 불허',
            '법령상 점유율 상한(전체 **15%**, 개별 종목 **30%**)이 존재하나, **금융위 비조치의견서(2025.9 발급, 2026년 유예 연장 추진)**로 종목별 30% 룰은 KRX 거래량의 100% 이하 조건으로 한시 유예, 전체 15% 일시 초과 시 2개월 내 해소 유예 적용'
          ],
          takeaway: '미국은 "자유로운 모델 + 철저한 사후 공시(Full Disclosure)", 한국은 "인가제 + 사전 투명성 및 점유율 상한" 철학을 취합니다.'
        }
      ]
    },
    {
      id: 'p1-best-ex',
      number: '2.2.3 & 2.3',
      title: '최선집행의무 (Duty of Best Execution) 및 기타 법규',
      pdfPage: 'p.17 ~ p.18',
      summary: 'FINRA Rule 5310은 단순 NBBO 충족만으로 최선집행을 인정하지 않으며 6대 요소 평가와 최소 분기별 품질 감사를 강제합니다.',
      blocks: [
        { type: 'p', text: '미국 시장에서 브로커의 최선집행의무는 ① **FINRA Rule 5310**을 핵심 자율규제 기준으로 삼고, ② Regulation NMS의 가격 보호(**Rule 611**) 및 체결 품질·라우팅 공시(**Rule 605·606**) 제도가 이를 뒷받침하는 구조입니다.' },
        { type: 'h3', text: 'FINRA Rule 5310 : Reasonable Diligence와 6대 평가 요소' },
        { type: 'p', text: 'Broker가 고객 주문을 처리할 때 *"당시 시장 상황에서 고객에게 가능한 한 가장 유리한 가격(as favorable as possible under prevailing market conditions)으로 체결될 수 있도록 최선의 시장을 확인하고 집행하는 데 합리적인 주의(Reasonable Diligence)를 기울여야 한다"*고 명시합니다. 단순한 NBBO 충족만으로는 의무를 다했다고 인정하지 않습니다.' },
        {
          type: 'list',
          ordered: true,
          items: [
            { title: '가격 및 가격 개선 가능성', desc: 'NBBO보다 유리한 가격을 받을 수 있는 실행 경로를 탐색했는가?' },
            { title: '체결 속도', desc: '시장 급변 시 지연 없이 즉시 체결되어 슬리피지를 막았는가?' },
            { title: '체결 가능성', desc: '지정가·대량 주문이 미체결로 남지 않고 실제 소화될 확률이 높은 Trading Venue로 라우팅했는가?' },
            { title: '시장 성격 및 유동성 깊이', desc: '해당 종목의 거래량, 스프레드, 변동성에 적합한 시장을 선택했는가?' },
            { title: '주문 크기', desc: '소액 리테일 주문인지 시장 충격을 유발하는 기관 블록 주문인지에 따라 라우팅 경로를 차별화했는가?' },
            { title: '거래 비용', desc: '거래소 수수료와 리베이트 구조가 고객 체결 품질을 해치는 방향으로 작용하지 않았는가?' }
          ]
        },
        { type: 'p', text: 'Broker는 자사 주문을 받는 Wholesaler 및 거래소들의 체결 품질을 **최소 분기별**로 정밀 비교·감사해야 하며, 지속적인 가격개선 격차가 발생하면 라우팅 비중을 조정해야 합니다. 이를 방치하면 거액의 과징금을 부과받습니다.' },
        {
          type: 'callout',
          variant: 'reform',
          title: '팁: SEC의 Proposed Rules 1100-1102 철회',
          body: [
            '최선집행 기준을 연방 행정규칙 차원에서 명문화하려던 **SEC Regulation Best Execution 제안**은 2022년 12월 발표된 뒤, **2025년 6월 17일 공식적으로 철회**되었습니다. 따라서 현행 체계에서는 FINRA Rule 5310이 핵심 기준으로 유지됩니다.'
          ]
        },
        { type: 'h3', text: '2.3 기타 관련 연방법' },
        {
          type: 'callout',
          variant: 'note',
          title: '투자회사법 & 투자자문업법',
          body: [
            '**1) Investment Company Act of 1940 (투자회사법)** — 실무 호칭: `"The 1940 Act"` / 편철 위치: `15 U.S.C §80a-1 et seq.`',
            '**2) Investment Advisers Act of 1940 (투자자문업법)** — 실무 호칭: `"The Advisers Act"` / 편철 위치: `15 U.S.C §80b-1 et seq.`'
          ]
        },
        {
          type: 'krCompare',
          title: '한국 제도 비교: 최선집행의무 (자본시장법 제68조)',
          us: [
            '연방 행정규칙 제정안(Rule 1100-1102)은 2025년 철회되었고 자율규제기구 **FINRA Rule 5310** + Rule 605/606 공시 조합으로 집행',
            'Wholesaler·ATS·16개+ 정규거래소를 포괄하는 분기별 품질 감사 필수'
          ],
          kr: [
            '**자본시장법 제68조**에 최선집행의무를 직접 명문화(ATS 자체는 법령 정비로 제외, **증권사(투자중개업자)**에 가격·비용·체결가능성·규모 종합 기준 수립·공표 의무 부여)',
            'NXT 출범(2025.3) 및 KRX 애프터마켓 신설(2026.9)에 맞춰 금융감독원 가이드라인에 따라 증권사 SOR이 KRX·NXT 간 최선집행 수행 및 **3개월마다** 기준 적정성 점검'
          ],
          takeaway: '미국은 2026년 6월 제안대로 Rule 611 폐지 시 최선집행의무(FINRA 5310)의 비중이 한국과 유사하게 더욱 핵심적인 규율 수단으로 부상할 전망입니다.'
        }
      ]
    }
  ]
});
