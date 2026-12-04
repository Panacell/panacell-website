const EMAIL = "info@panacellbio.com";
const KO = {
  ct_lead:"기술이전, 공동 연구개발, 투자, 언론 문의 등 어떤 내용이든 남겨주시면 담당 팀이 이메일로 답변드립니다.",
  f_type:"문의 유형", f_rd:"공동 연구개발", f_other:"기타",
  f_name:"이름", f_co:"회사명", f_phone:"전화번호", f_msg:"문의 내용",
  f_agree:"개인정보 수집·이용에 동의합니다 (필수)",
  f_c1:"수집 항목: 이름, 이메일, 문의 내용(필수) / 회사명, 전화번호(선택)",
  f_c2:"이용 목적: 문의 확인 및 답변",
  f_c3:"보유 기간: 문의 처리 완료 후 지체 없이 파기 (관계 법령에 따른 보존 의무가 있는 경우 해당 기간 보관)",
  f_c4:"동의를 거부할 수 있으나, 거부 시 문의에 답변드릴 수 없습니다.",
  pp:"개인정보처리방침", pp_eff:"시행일",
  f_err:"필수 항목을 입력하고 개인정보 수집·이용에 동의해 주세요.",
  f_send:"문의 보내기",
  f_note:"보내기를 누르면 작성한 내용이 담긴 이메일 앱이 열립니다. 그대로 info@panacellbio.com으로 보내주세요.",
  nr_lead:"공지, 파트너십, 연구 관련 보도를 전합니다.",
  nf_all:"전체", nr_items:"건",
  nr1:"양사는 엑소좀 원료를 활용한 제품 기획과 연구개발을 함께 추진하고, 국내외 시장 진출을 위한 브랜드·사업 전략을 공동으로 수립합니다.",
  nr2:"2024년 8월 7일 등록된 이 특허는 NK·NKT·T세포 공동배양 배양액에서 여과 방식으로 mL당 최대 4×10¹¹개의 엑소좀 입자를 분리하는 기술입니다.",
  nr3:"롱코비드 증상에 대한 세포 기반 접근법을 연구하는 프로그램이 소개되었습니다.",
  nr_empty:"이 분류에는 아직 소식이 없습니다.",
  mb_h:"언론 문의", mb_p:"인터뷰, 이미지, 회사 정보가 필요하시면 연락 주세요.",
  view_all:"전체 보기",
  tp_title:"연구기술",
  tp_lead:"세포를 안정적으로 키우고, 세포가 만들어내는 물질을 활용하는 하나의 역량에서 출발한 네 가지 플랫폼입니다.",
  tp1_p1:"중간엽 줄기세포(MSC)는 여러 종류의 세포로 분화할 수 있고, 자라는 배양액 속으로 다양한 신호물질을 분비합니다. 파나셀바이오텍은 인체 제대의 와튼젤리에서 유래한 중간엽 줄기세포를 배양하고, 지방유래 줄기세포(ADSC)를 연구합니다.",
  tp1_p2:"자체 연구진이 개발한 배양액 추출물은 국제화장품성분(INCI)에 공식 등록되어, 국제적으로 통용되는 화장품 성분명을 갖고 있습니다.",
  kv_src:"세포 출처", tp1_src:"인체 제대 와튼젤리 · 지방조직",
  kv_out:"결과물", tp1_out:"INCI 등록 줄기세포 배양액 추출물",
  kv_use:"활용 분야", tp1_use:"화장품 원료 · 재생의료 연구",
  tp2_p1:"엑소좀은 세포가 분비하는 약 30–150nm 크기의 소포체로, 단백질·지질·RNA를 다른 세포로 전달합니다. 활용 가치는 얼마나 많이, 얼마나 깨끗하게 회수하느냐에 달려 있습니다.",
  tp2_p2:"파나셀바이오텍의 특허 공정은 NK·NKT·T세포를 함께 배양할 때 나오는 배양액을 모아, 여과 방식으로 mL당 최대 4×10¹¹개의 엑소좀 입자를 분리합니다. 이 특허는 2024년 8월 7일 등록되었습니다.",
  tp2_fig:"mL당 엑소좀 입자 수",
  kv_pat:"특허", tp2_pat:"엑소좀 제조방법, 2024년 8월 등록",
  kv_app:"특허 출원", tp2_app:"자체 공정 엑소좀 함유 화장료 조성물 3건",
  kv_part:"파트너십", tp2_part:"파나셀라와 엑소좀 제품 공동개발 업무협약 (2026)",
  tp3_p1:"자연살해(NK)세포는 사전 감작 없이 비정상 세포를 스스로 인식하고 제거하는 선천 면역세포입니다. NK세포를 대량 배양하고, 수지상세포·NK세포·T세포를 함께 키우는 DC-NK-T 복합 면역세포를 배양합니다.",
  tp3_p2:"이 공동배양에서 나온 배양액은 엑소좀 공정의 원료가 되어, 두 플랫폼이 하나의 공급원을 공유합니다.",
  kv_cells:"세포 종류", tp3_cells:"NK · NKT · T세포 · 수지상세포",
  kv_res:"연구", tp3_res:"롱코비드 대상 NK세포·엑소좀·지방유래 줄기세포 연구 추진 (2022)",
  tp4_p1:"세포 배양과 처리는 2021년부터 식품의약품안전처 허가를 받은 세포처리시설에서 이루어집니다. 이 허가는 국내에서 첨단재생의료용 세포를 공급하기 위해 필요합니다.",
  tp4_p2:"2024년 첨단재생의료 실시기관으로 지정된 협력 의료기관과 함께, 세포 보관에서 배양, 활용까지의 과정을 함께합니다.",
  fl1:"보관", fl2:"배양", fl4:"활용",
  kv_lic:"허가", tp4_lic:"식약처 세포처리시설 (2021)",
  kv_iso:"인증", tp4_iso:"ISO 9001 · ISO 14001 (2022년 7월)",
  tp_cta:"기술 협력에 관심이 있으신가요?",
  a_title:"회사소개",
  a_lead:"세포 보관부터 배양, 활용까지. 파나셀바이오텍은 자체 개발한 기술로 전 과정을 한곳에서 제공합니다.",
  sn_over:"개요", sn_prof:"회사 현황", sn_cert:"인증", sn_hist:"연혁", sn_ci:"CI", sn_loc:"오시는 길",
  ov_h:"연구를 중심에 둔 재생의료·바이오메디컬 기업입니다.",
  ov_p1:"파나셀바이오텍은 세포 보관에서 배양, 활용까지 이어지는 원스톱 서비스를 제공합니다. 면역세포 활성화, 줄기세포 배양, 그리고 두피·피부 관리를 위한 세포 유래 소재 개발까지 연구하고 있습니다.",
  ov_p2:"연구개발을 가장 앞에 둡니다. 바이오 분야 전문가와 협력 의료기관이 함께하여, 실험실에서 얻은 성과가 환자와 고객에게 안전하게 닿도록 합니다.",
  pf_h:"한눈에 보기",
  pf1_k:"설립", pf1:"연구소 설립",
  pf2_k:"자본금", pf2_v:"50<span class=\"u\">억 원</span>", pf2:"자본금 50억 원",
  pf3_k:"품질·환경", pf3:"ISO 9001·14001 인증 (2022년 7월)",
  pf4_k:"규제", pf4:"2021년 식약처 세포처리시설 허가",
  ce_h:"허가와 인증",
  ce_p:"식품의약품안전처의 관리 아래 운영되는 세포면역치료 연구 전문 기업입니다.",
  ce1_h:"세포처리시설 허가", ce1_p:"식품의약품안전처",
  ce2_p:"품질경영시스템", ce3_p:"환경경영시스템",
  ce4_h:"국제화장품성분 등록", ce4_p:"와튼젤리 줄기세포 배양액 추출물",
  hi_h:"연혁",
  hi26:"파나셀라와 엑소좀 제품 공동개발 업무협약 체결",
  hi24a:"엑소좀 제조방법 특허 등록",
  hi24b:"협력 의료기관, 첨단재생의료 실시기관 지정",
  hi23:"기업부설연구소 인정",
  hi22a:"ISO 9001·ISO 14001 인증",
  hi22b:"성형외과 병원 세포연구부 설립",
  hi21:"식품의약품안전처 세포처리시설 허가",
  hi13:"파나셀바이오텍 출범",
  hi02:"연구소 설립",
  ci_h:"이름의 의미",
  ci_p1:"‘파나(Pana)’는 모든 병을 고치는 만병통치약, 파나시아(panacea)에서 왔습니다. 여러 방향으로 분화할 수 있는 줄기세포의 특성을 뜻합니다.",
  ci_p2:"심볼은 파나셀바이오텍의 머리글자 P와 B를 겹쳐 표현하고, 줄기세포의 분자 구조를 포인트로 담았습니다.",
  lo_h:"찾아오시는 길", lo_a:"주소", lo_e:"이메일", lo_m:"구글 지도에서 보기",
  n_company:"회사소개", n_tech:"연구기술", n_news:"뉴스룸", n_partner:"파트너십", contact:"문의하기",
  m_company:"인천에 위치한 세포 배양 전문 기업으로, 재생의료와 바이오 소재 분야를 연구합니다.",
  m_tech:"세포를 안정적으로 키우고, 세포가 만드는 물질을 활용하는 하나의 역량에서 출발한 네 가지 플랫폼.",
  m_news:"공지, 파트너십, 연구 관련 보도를 전합니다.",
  m_partner:"기술이전·공동개발·투자 문의는 담당 팀이 직접 답변드립니다.",
  l_about:"파나셀바이오텍 소개", l_why:"핵심 역량", l_facility:"세포처리시설", l_location:"오시는 길",
  l_latest:"최신 뉴스", l_press:"보도자료", l_lic:"기술이전 문의", l_ir:"투자 문의", l_about2:"회사소개",
  t1:"줄기세포", t2:"엑소좀", t3:"면역세포", t4:"세포처리",
  h_lbl:"파나셀바이오텍 · 인천", h_sub:"줄기세포와 면역세포를 배양하고, 세포가 만들어내는 물질을 응용 바이오 기술로 연결합니다.",
  h_foot:"줄기세포 · 엑소좀 · 면역세포 · 세포처리",
  p_lbl:"플랫폼", p_h:"세포 배양에서 응용 바이오까지",
  p_p:"파나셀바이오텍은 연구 윤리와 안전성을 원칙으로 재생의료와 바이오 소재를 연구하는 세포 배양 전문 기업입니다.",
  c1:"인체 제대 와튼젤리 유래 중간엽 줄기세포 배양.", c2:"세포 배양액에서 고농도 엑소좀을 여과 방식으로 분리.",
  c3:"NK세포 대량 배양과 DC-NK-T 복합 면역세포 배양.", c4:"식약처 허가 세포처리시설에서 세포를 배양·관리.",
  lm:"자세히 보기",
  s_lbl:"핵심 역량", s_h:"숫자로 보는 기술력",
  s1_k:"엑소좀 수율", s1:"특허 공정으로 여과 분리한 mL당 엑소좀 입자 수",
  s2_k:"특허 출원", s2:"자체 공정으로 생산한 엑소좀 함유 조성물 특허 출원",
  s3_k:"특허 등록", s3:"엑소좀 제조방법 특허, 원천기술로 등록",
  s4_k:"원료 등록", s4:"줄기세포 배양액 추출물 국제화장품성분(INCI) 공식 등록",
  tc_h:"하나의 역량, 네 개의 플랫폼",
  d1_h:"와튼젤리 줄기세포 플랫폼", d1_p:"인체 제대의 와튼젤리에서 유래한 중간엽 줄기세포를 배양합니다. 자체 연구진이 개발한 배양액 추출물은 국제화장품성분(INCI)에 공식 등록되어 있습니다.",
  d1_a:"와튼젤리 유래 중간엽 줄기세포", d1_b:"INCI 등록 줄기세포 배양액 추출물", d1_c:"지방유래 줄기세포(ADSC) 연구",
  d2_h:"특허 기반 엑소좀 분리", d2_p:"엑소좀은 세포가 분비하는 나노 크기의 소포체로, 단백질·지질·RNA를 다른 세포로 전달합니다. NK·NKT·T세포를 함께 배양하며 얻은 배양액에서 mL당 최대 4×10¹¹개의 엑소좀 입자를 여과 방식으로 분리하는 공정을 특허로 보유하고 있습니다.",
  d2_a:"제조방법 특허 등록 (2024년 8월)", d2_b:"여과 기반 고농도 분리 공정", d2_c:"화장품용 엑소좀 원료",
  d3_h:"NK · DC-NK-T 면역세포", d3_p:"비정상 세포를 스스로 인식하고 제거하는 선천 면역세포인 자연살해(NK)세포를 대량 배양하고, 수지상세포·NK세포·T세포를 함께 키우는 DC-NK-T 복합 면역세포를 배양합니다.",
  d3_a:"NK세포 대량 배양", d3_b:"DC-NK-T 복합 면역세포 배양", d3_c:"NK · NKT · T세포 공동배양 배양액",
  d4_h:"허가받은 세포처리시설", d4_p:"세포 배양과 처리는 식품의약품안전처 허가를 받은 세포처리시설에서 이루어집니다. 2024년 첨단재생의료 실시기관으로 지정된 협력 의료기관과 함께하고 있습니다.",
  d4_a:"식약처 허가 세포처리시설", d4_b:"첨단재생의료 실시기관 지정 협력 의료기관", d4_c:"연구 윤리와 안전성 우선",
  nw_h:"최신 소식", tag_p:"파트너십", tag_r:"보도자료", tag_m:"언론보도",
  nw1:"파나셀바이오텍, 파나셀라와 엑소좀 제품 공동개발 업무협약 체결",
  nw2:"파나셀바이오텍 엑소좀 제조방법 특허, 원천기술로 등록",
  nw3:"파나셀바이오텍, 롱코비드 대상 NK세포·엑소좀·지방유래 줄기세포 연구 추진",
  b_h:"파나셀바이오텍과 함께하세요", b_p:"기술이전, 공동 연구개발, 투자 문의를 담당 팀에 직접 보내주세요.",
  addr:"인천광역시 영종구 공항문화로 127, 인스파이어 엔터테인먼트 리조트 선타워 3층"
};
const ZH = {
  ct_lead:"技术转让、联合研发、投资、媒体咨询等任何事项，欢迎留言，相关团队将通过电子邮件回复您。",
  f_type:"咨询类型", f_rd:"联合研发", f_other:"其他",
  f_name:"姓名", f_co:"公司名称", f_phone:"电话号码", f_msg:"咨询内容",
  f_agree:"同意收集和使用个人信息（必选）",
  f_c1:"收集项目：姓名、电子邮件、咨询内容（必填）/ 公司名称、电话号码（选填）",
  f_c2:"使用目的：确认并回复咨询",
  f_c3:"保存期限：咨询处理完毕后立即销毁（如相关法律规定须保存，则按规定期限保存）",
  f_c4:"您可以拒绝同意，但拒绝后我们将无法回复您的咨询。",
  pp:"个人信息处理方针", pp_eff:"施行日期",
  f_err:"请填写必填项，并同意收集和使用个人信息。",
  f_send:"发送咨询",
  f_note:"点击发送后，将打开包含所填内容的邮件应用。请直接发送至 info@panacellbio.com。",
  nr_lead:"发布公告、合作伙伴关系及研究相关报道。",
  nf_all:"全部", nr_items:"条",
  nr1:"双方将共同推进利用外泌体原料的产品策划与研发，并携手制定面向国内外市场的品牌与业务战略。",
  nr2:"该专利于2024年8月7日注册，是一项通过过滤方式从NK·NKT·T细胞共培养液中分离每毫升最多4×10¹¹个外泌体颗粒的技术。",
  nr3:"介绍了一项针对长新冠症状、基于细胞方法的研究项目。",
  nr_empty:"该分类暂无消息。",
  mb_h:"媒体咨询", mb_p:"如需采访、图片或公司资料，请与我们联系。",
  view_all:"查看全部",
  tp_title:"研究技术",
  tp_lead:"源于同一项核心能力——稳定培养细胞并利用细胞所产生的物质——而建立的四大平台。",
  tp1_p1:"间充质干细胞（MSC）可分化为多种细胞，并向其生长的培养液中分泌多种信号物质。Panacell Biotech培养源自人脐带华通氏胶的间充质干细胞，并研究脂肪来源干细胞（ADSC）。",
  tp1_p2:"自主研发团队开发的培养液提取物已正式注册于国际化妆品原料目录（INCI），拥有国际通用的化妆品成分名称。",
  kv_src:"细胞来源", tp1_src:"人脐带华通氏胶 · 脂肪组织",
  kv_out:"成果", tp1_out:"INCI注册干细胞培养液提取物",
  kv_use:"应用领域", tp1_use:"化妆品原料 · 再生医学研究",
  tp2_p1:"外泌体是细胞分泌的约30–150nm大小的囊泡，可将蛋白质、脂质和RNA传递给其他细胞。其应用价值取决于能回收多少、回收得多纯净。",
  tp2_p2:"Panacell Biotech的专利工艺收集NK·NKT·T细胞共培养时产生的培养液，通过过滤方式分离每毫升最多4×10¹¹个外泌体颗粒。该专利于2024年8月7日注册。",
  tp2_fig:"每毫升外泌体颗粒数",
  kv_pat:"专利", tp2_pat:"外泌体制备方法，2024年8月注册",
  kv_app:"专利申请", tp2_app:"含自主工艺外泌体的化妆品组合物 3项",
  kv_part:"合作伙伴", tp2_part:"与Panacella签署外泌体产品联合开发合作协议（2026）",
  tp3_p1:"自然杀伤（NK）细胞是无需预先致敏即可自行识别并清除异常细胞的先天免疫细胞。我们大规模培养NK细胞，并培养将树突状细胞、NK细胞与T细胞共同培养的DC-NK-T复合免疫细胞。",
  tp3_p2:"该共培养产生的培养液成为外泌体工艺的原料，两个平台共享同一供应来源。",
  kv_cells:"细胞种类", tp3_cells:"NK · NKT · T细胞 · 树突状细胞",
  kv_res:"研究", tp3_res:"推进针对长新冠的NK细胞·外泌体·脂肪来源干细胞研究（2022）",
  tp4_p1:"细胞培养与处理自2021年起在获得韩国食品药品安全处许可的细胞处理设施中进行。该许可是在韩国供应先进再生医疗用细胞的必要条件。",
  tp4_p2:"与2024年被指定为先进再生医疗实施机构的合作医疗机构一起，共同完成从细胞储存、培养到应用的全过程。",
  fl1:"储存", fl2:"培养", fl4:"应用",
  kv_lic:"许可", tp4_lic:"韩国食药处细胞处理设施（2021）",
  kv_iso:"认证", tp4_iso:"ISO 9001 · ISO 14001（2022年7月）",
  tp_cta:"有意开展技术合作吗？",
  a_title:"公司介绍",
  a_lead:"从细胞储存到培养、应用。Panacell Biotech以自主研发的技术，在一处提供全流程服务。",
  sn_over:"概述", sn_prof:"公司概况", sn_cert:"认证", sn_hist:"发展历程", sn_ci:"CI", sn_loc:"交通指南",
  ov_h:"以研究为核心的再生医学与生物医学企业。",
  ov_p1:"Panacell Biotech提供从细胞储存到培养、应用的一站式服务。研究范围涵盖免疫细胞活化、干细胞培养，以及用于头皮和皮肤护理的细胞来源材料开发。",
  ov_p2:"我们将研发放在首位。与生物领域专家及合作医疗机构携手，确保实验室成果安全地惠及患者与客户。",
  pf_h:"一览",
  pf1_k:"成立", pf1:"研究所成立",
  pf2_k:"注册资本", pf2_v:"50<span class=\"u\">亿韩元</span>", pf2:"注册资本50亿韩元",
  pf3_k:"质量·环境", pf3:"ISO 9001·14001认证（2022年7月）",
  pf4_k:"监管", pf4:"2021年获韩国食药处细胞处理设施许可",
  ce_h:"许可与认证",
  ce_p:"在韩国食品药品安全处监管下运营的细胞免疫治疗研究专业企业。",
  ce1_h:"细胞处理设施许可", ce1_p:"韩国食品药品安全处",
  ce2_p:"质量管理体系", ce3_p:"环境管理体系",
  ce4_h:"国际化妆品原料注册", ce4_p:"华通氏胶干细胞培养液提取物",
  hi_h:"发展历程",
  hi26:"与Panacella签署外泌体产品联合开发合作协议",
  hi24a:"外泌体制备方法专利注册",
  hi24b:"合作医疗机构被指定为先进再生医疗实施机构",
  hi23:"获认定为企业附属研究所",
  hi22a:"获得ISO 9001·ISO 14001认证",
  hi22b:"整形外科医院设立细胞研究部",
  hi21:"获韩国食品药品安全处细胞处理设施许可",
  hi13:"Panacell Biotech成立",
  hi02:"研究所成立",
  ci_h:"名称的含义",
  ci_p1:"“Pana”源自能治愈百病的万灵药panacea，寓意干细胞可向多个方向分化的特性。",
  ci_p2:"标志将Panacell Biotech的首字母P与B重叠呈现，并以干细胞的分子结构作为点缀。",
  lo_h:"交通指南", lo_a:"地址", lo_e:"电子邮件", lo_m:"在谷歌地图中查看",
  n_company:"公司介绍", n_tech:"研究技术", n_news:"新闻中心", n_partner:"合作伙伴", contact:"联系我们",
  m_company:"位于韩国仁川的细胞培养专业企业，从事再生医学与生物材料领域的研究。",
  m_tech:"源于稳定培养细胞、利用细胞所产生物质这一核心能力的四大平台。",
  m_news:"发布公告、合作伙伴关系及研究相关报道。",
  m_partner:"技术转让、联合开发、投资咨询由相关团队直接回复。",
  l_about:"Panacell Biotech简介", l_why:"核心竞争力", l_facility:"细胞处理设施", l_location:"交通指南",
  l_latest:"最新消息", l_press:"新闻稿", l_lic:"技术转让咨询", l_ir:"投资咨询", l_about2:"公司介绍",
  t1:"干细胞", t2:"外泌体", t3:"免疫细胞", t4:"细胞处理",
  h_lbl:"Panacell Biotech · 仁川", h_sub:"培养干细胞与免疫细胞，并将细胞所产生的物质转化为应用生物技术。",
  h_foot:"干细胞 · 外泌体 · 免疫细胞 · 细胞处理",
  p_lbl:"平台", p_h:"从细胞培养到应用生物技术",
  p_p:"Panacell Biotech是一家以研究伦理与安全性为原则，从事再生医学与生物材料研究的细胞培养专业企业。",
  c1:"培养源自人脐带华通氏胶的间充质干细胞。", c2:"通过过滤方式从细胞培养液中分离高浓度外泌体。",
  c3:"NK细胞大规模培养与DC-NK-T复合免疫细胞培养。", c4:"在韩国食药处许可的细胞处理设施中培养和管理细胞。",
  lm:"了解更多",
  s_lbl:"核心竞争力", s_h:"用数字看技术实力",
  s1_k:"外泌体产量", s1:"经专利工艺过滤分离的每毫升外泌体颗粒数",
  s2_k:"专利申请", s2:"以自主工艺生产的含外泌体组合物专利申请",
  s3_k:"专利注册", s3:"外泌体制备方法专利，作为核心技术注册",
  s4_k:"原料注册", s4:"干细胞培养液提取物正式注册于国际化妆品原料目录（INCI）",
  tc_h:"一项能力，四大平台",
  d1_h:"华通氏胶干细胞平台", d1_p:"培养源自人脐带华通氏胶的间充质干细胞。自主研发团队开发的培养液提取物已正式注册于国际化妆品原料目录（INCI）。",
  d1_a:"华通氏胶来源间充质干细胞", d1_b:"INCI注册干细胞培养液提取物", d1_c:"脂肪来源干细胞（ADSC）研究",
  d2_h:"基于专利的外泌体分离", d2_p:"外泌体是细胞分泌的纳米级囊泡，可将蛋白质、脂质和RNA传递给其他细胞。我们拥有从NK·NKT·T细胞共培养液中，以过滤方式分离每毫升最多4×10¹¹个外泌体颗粒的专利工艺。",
  d2_a:"制备方法专利注册（2024年8月）", d2_b:"基于过滤的高浓度分离工艺", d2_c:"化妆品用外泌体原料",
  d3_h:"NK · DC-NK-T免疫细胞", d3_p:"大规模培养可自行识别并清除异常细胞的先天免疫细胞——自然杀伤（NK）细胞，并培养将树突状细胞、NK细胞与T细胞共同培养的DC-NK-T复合免疫细胞。",
  d3_a:"NK细胞大规模培养", d3_b:"DC-NK-T复合免疫细胞培养", d3_c:"NK · NKT · T细胞共培养液",
  d4_h:"获许可的细胞处理设施", d4_p:"细胞培养与处理在获得韩国食品药品安全处许可的细胞处理设施中进行。我们与2024年被指定为先进再生医疗实施机构的合作医疗机构携手合作。",
  d4_a:"韩国食药处许可细胞处理设施", d4_b:"先进再生医疗实施机构合作医疗机构", d4_c:"研究伦理与安全性优先",
  nw_h:"最新消息", tag_p:"合作伙伴", tag_r:"新闻稿", tag_m:"媒体报道",
  nw1:"Panacell Biotech与Panacella签署外泌体产品联合开发合作协议",
  nw2:"Panacell Biotech外泌体制备方法专利作为核心技术注册",
  nw3:"Panacell Biotech推进针对长新冠的NK细胞·外泌体·脂肪来源干细胞研究",
  b_h:"与Panacell Biotech携手合作", b_p:"技术转让、联合研发、投资咨询，请直接发送给相关团队。",
  addr:"韩国仁川广域市永宗区机场文化路127，INSPIRE娱乐度假村 Sun Tower 3层"
};
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(el => { EN[el.dataset.i18n] ??= el.innerHTML; });
const LANGS = ["en","ko","zh"];
function setLang(l){
  if (!LANGS.includes(l)) l = "en";
  const d = l === "ko" ? KO : l === "zh" ? ZH : EN;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = d[el.dataset.i18n]; if (v) el.innerHTML = v; });
  document.documentElement.lang = l;
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === l));
  try { localStorage.setItem("lang", l); } catch(e){}
}
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
// ?lang=zh / ?lang=ko / ?lang=en in the address picks the language (used by links from other sites)
(() => {
  let l = new URLSearchParams(location.search).get("lang");
  if (!LANGS.includes(l)) { try { l = localStorage.getItem("lang"); } catch(e){} }
  if (l && l !== "en" && LANGS.includes(l)) setLang(l);
  else if (l === "en") setLang("en");
})();

document.querySelectorAll("[data-mail]").forEach(a => { a.href = "contact.html?type=" + a.dataset.mail; });

// tabs
const tabs = [...document.querySelectorAll(".tab")], panels = [...document.querySelectorAll(".panel")];
function showTab(i){
  tabs.forEach((t,j) => t.setAttribute("aria-selected", i === j));
  panels.forEach((p,j) => p.classList.toggle("on", i === j));
}
tabs.forEach((t,i) => t.addEventListener("click", () => showTab(i)));
document.querySelectorAll("[data-tab]").forEach(el => el.addEventListener("click", e => {
  showTab(+el.dataset.tab);
  document.body.classList.remove("nav-open");
}));

// mobile nav
document.querySelector(".burger").addEventListener("click", () => document.body.classList.toggle("nav-open"));
document.querySelectorAll(".mnav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));

// header shadow
const hd = document.getElementById("hd");
addEventListener("scroll", () => hd.classList.toggle("scrolled", scrollY > 40), {passive:true});

// reveal + count-up
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  e.target.querySelectorAll("[data-count]").forEach(n => {
    const to = +n.dataset.count, from = to > 100 ? to - 12 : 0, t0 = performance.now();
    const step = t => { const k = Math.min(1,(t-t0)/1400), ease = 1 - Math.pow(1-k,3); n.textContent = Math.round(from + (to-from)*ease); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}), {threshold:.15});
document.querySelectorAll(".rv").forEach(el => io.observe(el));
document.querySelectorAll(".cards .card").forEach((c,i) => c.style.transitionDelay = i*0.09 + "s");

document.getElementById("yr").textContent = new Date().getFullYear();

const sn = [...document.querySelectorAll(".subnav a")];
if (sn.length) {
  const secs = sn.map(a => document.querySelector(a.getAttribute("href")));
  addEventListener("scroll", () => {
    let i = 0; secs.forEach((s,j) => { if (s.getBoundingClientRect().top < 160) i = j; });
    sn.forEach((a,j) => a.classList.toggle("on", i === j));
  }, {passive:true});
}

// whole card opens its technology page
document.querySelectorAll(".card").forEach(c => c.addEventListener("click", e => { if (!e.target.closest("a")) location.href = c.querySelector(".more").href; }));

// newsroom filter
const fbtn = [...document.querySelectorAll(".filters button")];
if (fbtn.length) {
  const items = [...document.querySelectorAll(".nlist li")], empty = document.querySelector(".empty"), n = document.getElementById("nr-n");
  const apply = f => {
    let c = 0;
    items.forEach(li => { const show = f === "all" || li.dataset.cat === f; li.hidden = !show; if (show) c++; });
    fbtn.forEach(b => b.classList.toggle("on", b.dataset.f === f));
    n.textContent = c; empty.hidden = c > 0;
  };
  fbtn.forEach(b => b.addEventListener("click", () => { apply(b.dataset.f); history.replaceState(null, "", b.dataset.f === "all" ? location.pathname : "#" + b.dataset.f); }));
  const h = location.hash.slice(1); if (["press","partner","media"].includes(h)) apply(h);
}
// Korean-language article links when KOR is selected
function swapHrefs(){ const ko = document.documentElement.lang === "ko";
  document.querySelectorAll("[data-ko-href]").forEach(a => { a.dataset.enHref ??= a.getAttribute("href"); a.href = ko ? a.dataset.koHref : a.dataset.enHref; }); }
document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", swapHrefs)); swapHrefs();

// contact form -> opens the visitor's email app
const cf = document.getElementById("cform");
if (cf) {
  const t = new URLSearchParams(location.search).get("type");
  const r = t && cf.querySelector(`input[name=type][value="${t}"]`); if (r) r.checked = true;
  cf.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    cf.querySelectorAll("[required]").forEach(f => {
      const good = f.type === "checkbox" ? f.checked : f.value.trim() && (f.type !== "email" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value.trim()));
      (f.type === "checkbox" ? cf.querySelector(".consent") : f.closest(".fld")).classList.toggle("bad", !good);
      if (!good) ok = false;
    });
    document.getElementById("ferr").hidden = ok;
    if (!ok) return;
    const d = new FormData(cf), typeLabel = cf.querySelector("input[name=type]:checked + span").textContent;
    const body = [typeLabel, "", d.get("message"), "", "—", d.get("name"), d.get("company"), d.get("email"), d.get("phone")].filter(v => v !== null && v !== undefined).join("\n");
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("[Website] " + typeLabel + " — " + d.get("name")) + "&body=" + encodeURIComponent(body);
  });
  cf.querySelectorAll("input,textarea").forEach(f => f.addEventListener("input", () => { const p = f.closest(".fld"); if (p) p.classList.remove("bad"); }));
}
