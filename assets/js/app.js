/* Mojtaba Idris — site logic (no dependencies) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  /* ---------------- i18n ---------------- */
  const T = {
    ar: {
      brand: "م. مجتبى إدريس", nav_about: "نبذة", nav_projects: "المشاريع", nav_exp: "الخبرة", nav_hub: "المرجع الهندسي", nav_guides: "مكتبة الأدلة", gb_k: "جديد", gb_h: "مكتبة الأدلة الهندسية السعودية", gb_p: "أدلة مبسطة من المصادر الرسمية: رخصة البناء، الاشتراطات، كود البناء، الهوية العمرانية، وكل التخصصات ←", nav_contact: "تواصل",
      hero_kicker: "مهندس معماري · مخطط حضري · تنسيق التصميم و BIM", hero_name: "مجتبى محمد عبدالله إدريس",
      typed: ["مدير قسم التصميم المعماري — جدة", "من الفكرة إلى الرخصة على منصة بلدي", "عمارة حجازية بروح معاصرة", "Revit · AutoCAD · Lumion · AI"],
      cta_work: "استعرض الأعمال", cta_hub: "المرجع الهندسي", cta_cv: "تحميل السيرة الذاتية", cta_cv_en: "السيرة الذاتية بالإنجليزية",
      st1: "مشروع معماري", st2: "مشروعاً معروضاً", st3: "م² أكبر مشروع", st4: "تقليص دورة التصميم", st5: "طرازاً في دليل الهوية",
      ab_k: "نبذة", ab_h: "تصميم يحترم الهوية، ويلتزم بالكود، ويصل إلى الرخصة.",
      ab_p1: "مهندس معماري ومخطط حضري معتمد من الهيئة السعودية للمهندسين، ومدير قسم التصميم المعماري في مكتب المرحلة الأولى للاستشارات الهندسية بجدة. أقود المشروع من الفكرة والتصميم والإظهار ثلاثي الأبعاد حتى الرفع على منصات الأمانة واستخراج الرخصة، مع تنسيق كامل بين التخصصات.",
      ab_p2: "أعمل على المشاريع السكنية والتجارية والصناعية والعمارة الحجازية، وأدمج أدوات الذكاء الاصطناعي ومنهجيات BIM لرفع الجودة وتسريع التسليم.",
      pr_k: "الأعمال", pr_h: "مشاريع مختارة", pr_pdf: "تحميل ملف الأعمال PDF",
      f_all: "الكل", f_residential: "سكني", f_commercial: "تجاري", f_industrial: "صناعي", f_hejazi: "طابع حجازي", f_interior: "داخلي",
      ex_k: "المسيرة", ex_h: "الخبرة العملية",
      hb_k: "مرجع مفتوح لكل مهندس", hb_h: "المرجع الهندسي السعودي",
      hb_p: "كود البناء، اشتراطات وزارة البلديات والإسكان، منصة بلدي، الطرز الـ19 للعمارة السعودية، وأمانات المملكة الـ17 — في مكان واحد، بروابط رسمية مباشرة.",
      hb_search: "ابحث: كود، رخصة، مصانع، الحجازية، جدة...",
      tb_links: "المكتبة", tb_styles: "الطرز الـ19", tb_amanat: "الأمانات الـ17", tb_tools: "أدوات المهندس", tb_saved: "المحفوظات ★",
      all: "الكل", open: "فتح", copied: "تم نسخ الرابط", r_central: "الوسطى", r_west: "الغربية", r_east: "الشرقية", r_north: "الشمالية", r_south: "الجنوبية",
      st_note: "تطبيق الموجهات التصميمية إلزامي للحصول على رخص البناء في المدن المشمولة بمراحل التطبيق. راجع صفحة الطراز للأدلة التطبيقية (الفلل، المباني منخفضة الارتفاع) وخرائط التوزيع.",
      am_note: "الروابط تؤدي للموقع الرسمي لكل أمانة، وما لم يتسنَّ التحقق من رابطه يؤدي إلى دليل الأمانات في وزارة البلديات والإسكان.",
      t1_h: "حاسبة مسطحات البناء", t1_p: "أدخل القيم المسموحة لموقعك من القرار المساحي واشتراطات المنطقة.", t1_land: "مساحة الأرض (م²)", t1_cov: "نسبة البناء المسموحة (%)", t1_fl: "عدد الأدوار المتكررة", t1_an: "نسبة الملحق من الدور (%)",
      c_fp: "مسطح الدور", c_an: "مسطح الملحق", c_tot: "إجمالي المسطحات", c_far: "معامل البناء (FAR)",
      t2_h: "قائمة تدقيق قبل الرفع على بلدي", t2_p: "قائمة استرشادية — تُحفظ في متصفحك.", t2_reset: "إعادة تعيين",
      chk: ["صك الملكية ساري ومطابق لبيانات المالك", "القرار المساحي حديث ومطابق للطبيعة", "المخطط المعماري: مساقط وواجهات وقطاعات وجدول مساحات", "تطبيق موجهات العمارة السعودية للطراز المعتمد", "لوحة الألوان والخامات وملف تطبيق الموجهات", "المخططات الإنشائية وتقرير التربة", "مخططات الكهرباء والصحي والتكييف", "متطلبات الوقاية من الحريق حسب الاستخدام", "مواقف السيارات وفق الاشتراطات", "تدقيق تسمية الطبقات والملفات وفق دليل الأمانة"],
      t3_h: "محوّل الوحدات", t3_v: "القيمة", t3_t: "التحويل",
      sv_empty: "اضغط ★ على أي مرجع لحفظه هنا.",
      hb_disc: "هذا المرجع تجميع شخصي لروابط رسمية لتسهيل الوصول، وليس بديلاً عن النصوص الرسمية. تحقق دائماً من آخر إصدار لدى الجهة المختصة.",
      ct_k: "لنعمل معاً", ct_h: "لديك مشروع أو فرصة؟", ct_p: "متاح لفرص العمل والتعاون في التصميم المعماري واستخراج الرخص والهوية العمرانية.", ct_mail: "البريد", ct_vcf: "حفظ جهة الاتصال",
      ft: "© 2026 م. مجتبى محمد عبدالله إدريس · جدة، المملكة العربية السعودية", top: "↑ للأعلى", pv: "الخصوصية",
      m_client: "العميل", m_loc: "الموقع", m_type: "النوع", m_area: "مساحة الأرض", m_year: "السنة", m_scope: "نطاق العمل", noResult: "لا توجد نتائج — جرّب كلمة أخرى.",
      skills: [["Revit / BIM", "خبير", 95], ["AutoCAD", "خبير", 95], ["Lumion", "متقدم", 85], ["SketchUp", "متقدم", 85], ["3ds Max + V-Ray", "متقدم", 80], ["Unreal Engine", "متقدم", 75], ["بلدي ومعتمد والرخص", "خبير", 92], ["الذكاء الاصطناعي", "متقدم", 88]]
    },
    en: {
      brand: "Eng. Mojtaba Idris", nav_about: "About", nav_projects: "Projects", nav_exp: "Experience", nav_hub: "Engineering Hub", nav_guides: "Guides", gb_k: "New", gb_h: "Saudi Engineering Guides Library", gb_p: "Plain-language guides from official sources (Arabic): building permits, regulations, SBC, urban identity and every discipline →", nav_contact: "Contact",
      hero_kicker: "Architect · Urban Planner · Design Coordination & BIM", hero_name: "Mojtaba Mohammed Abdullah Idris",
      typed: ["Head of Architectural Design — Jeddah", "From concept to Balady permit", "Hejazi architecture, contemporary spirit", "Revit · AutoCAD · Lumion · AI"],
      cta_work: "View work", cta_hub: "Engineering hub", cta_cv: "Download CV", cta_cv_en: "English CV (ATS)",
      st1: "architectural projects", st2: "projects showcased", st3: "m² largest project", st4: "shorter design cycle", st5: "styles in the identity guide",
      ab_k: "About", ab_h: "Design that respects identity, follows the code, and gets permitted.",
      ab_p1: "Licensed architect and urban planner (Saudi Council of Engineers) and Head of Architectural Design at First Phase Engineering Consultants, Jeddah. I lead projects from concept, design and 3D visualisation through municipal platforms to the building permit, with full multidisciplinary coordination.",
      ab_p2: "My work spans residential, commercial, industrial and Hejazi-identity projects, using BIM methods and AI tools to raise quality and speed up delivery.",
      pr_k: "Work", pr_h: "Selected projects", pr_pdf: "Download portfolio PDF",
      f_all: "All", f_residential: "Residential", f_commercial: "Commercial", f_industrial: "Industrial", f_hejazi: "Hejazi identity", f_interior: "Interior",
      ex_k: "Career", ex_h: "Experience",
      hb_k: "An open reference for every engineer", hb_h: "Saudi Engineering Hub",
      hb_p: "The Saudi Building Code, MOMAH municipal requirements, Balady, the 19 styles of Saudi Architecture and all 17 Amanat — in one place, with direct official links.",
      hb_search: "Search: code, permit, factories, Hejazi, Jeddah...",
      tb_links: "Library", tb_styles: "19 Styles", tb_amanat: "17 Amanat", tb_tools: "Tools", tb_saved: "Saved ★",
      all: "All", open: "Open", copied: "Link copied", r_central: "Central", r_west: "Western", r_east: "Eastern", r_north: "Northern", r_south: "Southern",
      st_note: "Design guidelines are mandatory for building permits in cities covered by the rollout phases. Each style page has application handbooks (villas, low-rise) and distribution maps.",
      am_note: "Links go to each Amanah's official site; where a site could not be verified, the link opens the MOMAH Amanat directory.",
      t1_h: "Built-up area calculator", t1_p: "Enter the allowances for your plot from the survey decision and zoning rules.", t1_land: "Plot area (m²)", t1_cov: "Allowed coverage (%)", t1_fl: "Typical floors", t1_an: "Annex as % of floor",
      c_fp: "Floor footprint", c_an: "Annex area", c_tot: "Total built-up area", c_far: "Floor area ratio (FAR)",
      t2_h: "Pre-submission checklist (Balady)", t2_p: "Indicative list — saved in your browser.", t2_reset: "Reset",
      chk: ["Valid title deed matching owner data", "Recent survey decision matching site", "Architectural set: plans, elevations, sections, area table", "Saudi Architecture guidelines for the assigned style", "Colour & material board and guideline file", "Structural drawings and soil report", "Electrical, plumbing and HVAC drawings", "Fire-protection requirements by occupancy", "Parking per requirements", "Layer and file naming per Amanah guide"],
      t3_h: "Unit converter", t3_v: "Value", t3_t: "Convert",
      sv_empty: "Tap ★ on any reference to save it here.",
      hb_disc: "This hub is a personal collection of official links for convenience, not a substitute for the official texts. Always check the latest edition with the competent authority.",
      ct_k: "Let's work together", ct_h: "Have a project or an opportunity?", ct_p: "Open to roles and collaborations in architectural design, permitting and urban identity.", ct_mail: "Email", ct_vcf: "Save contact",
      ft: "© 2026 Eng. Mojtaba Mohammed Abdullah Idris · Jeddah, Saudi Arabia", top: "↑ Top", pv: "Privacy",
      m_client: "Client", m_loc: "Location", m_type: "Type", m_area: "Plot area", m_year: "Year", m_scope: "Scope", noResult: "No results — try another word.",
      skills: [["Revit / BIM", "Expert", 95], ["AutoCAD", "Expert", 95], ["Lumion", "Advanced", 85], ["SketchUp", "Advanced", 85], ["3ds Max + V-Ray", "Advanced", 80], ["Unreal Engine", "Advanced", 75], ["Balady, Mutamad & permits", "Expert", 92], ["AI tools", "Advanced", 88]]
    }
  };
  /* ---------------- i18n additions (v3) ---------------- */
  Object.assign(T.ar, {
    nav_srv: "الخدمات", st6: "لقطة ومخطط معروض", st4: "سنوات خبرة في بلدين",
    pr_all: "الأرشيف الكامل", pr_search: "ابحث باسم المشروع أو الحي...", pr_lead: (n, i) => `${n} مشروعاً و${i} لقطة ومخططاً — من مراكز التسوق والمجمعات الصناعية إلى الفلل الحجازية والتصميم الداخلي.`,
    imgs: "لقطة", explore: "استكشف المشروع", renders: "المناظير", drawings: "المخططات واللوحات", all_imgs: "الكل",
    next_p: "المشروع التالي", of: "من", featured: "مميز",
    sv_k: "مجالات خبرتي", sv_h: "مجالات خبرتي والخدمات عبر المكتب", sv_p: (o) => `هذه مجالات خبرتي المهنية. تُقدَّم الخدمات الهندسية رسمياً من خلال ${o.name} — الجهة المرخصة التي أعمل فيها ${o.role}. اختر الخدمة وسيصلنا طلبك عبر واتساب برسالة جاهزة.`,
    sv_btn: "اطلب عبر المكتب", sv_hot: "الأكثر طلباً", off_badge: "مكتب هندسي مرخص", off_cr: "سجل تجاري", off_lic: "ترخيص", off_via: (o) => `الخدمات تُقدَّم عبر ${o.name}`,
    wa_srv: (x, o) => `السلام عليكم م. مجتبى، أرغب في خدمة «${x}» من ${o.name}.`,
    wa_sim: (x, o) => `السلام عليكم م. مجتبى، شاهدت مشروع «${x}» في موقعك وأرغب في مشروع مشابه عن طريق ${o.name}.`,
    wa_rev: (o) => `السلام عليكم م. مجتبى، أرغب في *مراجعة مخططاتي* عن طريق ${o.name}.`,
    pt_k: "شريك", pt_h: "شركاء التنفيذ والرعاة", pt_wa: "تواصل عبر م. مجتبى", wa_pt: (n) => `السلام عليكم م. مجتبى، أرغب في التواصل بخصوص تنفيذ مشروع مع ${n}.`, pt_sp: "إعلان", pt_adv: "أعلن في المرجع الهندسي", ad_lbl: "إعلان",
    how: [["تواصل", "أرسل الخدمة وتفاصيل المشروع عبر واتساب"], ["دراسة", "أراجع الملفات والقرار المساحي واشتراطات أمانتك"], ["عرض", "عرض واضح للنطاق والمدة والتكلفة"], ["تسليم", "تسليم منظم ومتابعة حتى الاعتماد"]],
    ex_sa: "المملكة العربية السعودية", ex_sd: "جمهورية السودان",
    tb_assist: "✦ مساعد المطابقة", tb_journey: "رحلة الرخصة", tb_gloss: "القاموس", tb_videos: "فيديوهات تعليمية",
    as_h: "أخبرني عن مشروعك", as_p: "٦ أسئلة سريعة، وأجهّز لك المراجع الرسمية الخاصة بأمانتك وقائمة تدقيق لمخططاتك.",
    as_ksa: "داخل المملكة", as_abroad: "خارج المملكة", as_amanah: "الأمانة", as_city: "المدينة / المحافظة / الحي", as_city_ph: "مثال: جدة — حي البشائر",
    as_style: "الطراز المعماري المعتمد", as_country: "الدولة", as_type: "نوع المبنى", as_stage: "المرحلة / الطلب", as_floors: "عدد الأدوار",
    as_drop: "ارفع مخططاتك هنا (PDF / DWG / RVT / IFC)", as_drop2: "تبقى الملفات على جهازك — لا تُرسل لأي خادم. ستُرفق أسماؤها في طلب المراجعة، وترسل الملفات نفسها في واتساب.",
    as_style_auto: "حسب الأمانة — اختر الطراز", as_style_unknown: "لا أعرف / حدده لي",
    types: { villa: "فيلا سكنية", resb: "عمارة سكنية", comm: "مبنى تجاري / معارض", mixed: "متعدد الاستخدامات", ind: "مصنع", wh: "مستودع", social: "خدمات اجتماعية", dc: "مركز بيانات" },
    stages: { new: "رخصة بناء جديدة", reg: "تصحيح وضع مبنى قائم", add: "إضافة / ترميم", cert: "شهادة مطابقة التصاميم (الفحص الآلي)", comp: "شهادة امتثال مبنى قائم", ident: "واجهات وهوية عمرانية فقط" },
    ao_title: "تقرير مشروعك", ao_refs: "المراجع الرسمية لحالتك", ao_check: "قائمة تدقيق ذاتي لمخططاتك", ao_area: "مؤشرات المسطحات",
    ao_score: (a, b) => `اجتزت ${a} من ${b} بنداً`, ao_req: "اطلب مراجعة احترافية لمخططاتك", ao_copy: "نسخ التقرير", ao_print: "طباعة / PDF",
    ao_hint: "علّم على كل بند تأكدت منه في مخططاتك. البنود غير المعلّمة تُرسل تلقائياً ضمن طلب المراجعة.",
    ao_ai: "المراجعة الآلية الكاملة للمخططات بالذكاء الاصطناعي قادمة في الإصدار القادم — حالياً يراجعها مهندس فعلي.",
    ao_far: "معامل البناء", ao_fp: "مسطح الدور", ao_tot: "إجمالي تقريبي",
    ao_styles: "طرز العمارة في منطقتك", ao_mk: "مكة المكرمة لها طراز خاص — تأكد من اشتراطات الهيئة الملكية.",
    jr_note: "مسار استرشادي عام؛ تختلف التفاصيل بين الأمانات ونوع المبنى. ارجع دائماً لمنصة بلدي وأمانتك.",
    vd_note: "كل بطاقة تفتح أحدث الفيديوهات على يوتيوب في الموضوع نفسه، فتبقى محدثة دائماً.", vd_go: "شاهد على يوتيوب",
    gl_search: "ابحث في المصطلحات...",
    hc_h: "هل وجدت هذا المرجع مفيداً؟", hc_p: "شاركه مع زملائك، واقترح رابطاً رسمياً أو صحّح معلومة لتعم الفائدة.", hc_share: "مشاركة المرجع", hc_sug: "اقترح رابطاً",
    qf_name: "الاسم / اسم المكتب", qf_city: "المدينة", qf_msg: "نبذة عن المشروع أو الفرصة...", qf_send: "إرسال عبر واتساب ↗", qf_any: "فرصة عمل / تعاون",
    ct_p: "متاح لفرص العمل والتعاون المهني. أما طلبات الخدمات الهندسية فتُقدَّم رسمياً عبر المكتب الذي أعمل فيه.",
    wa_hello: "السلام عليكم م. مجتبى، تواصلت معك من موقعك الشخصي.", shared: "تم نسخ رابط المرجع"
  });
  Object.assign(T.en, {
    nav_srv: "Services", st6: "images & drawings shown", st4: "years across two countries",
    pr_all: "Full archive", pr_search: "Search project or district...", pr_lead: (n, i) => `${n} projects and ${i} images and drawings — from shopping centres and industrial camps to Hejazi villas and interiors.`,
    imgs: "images", explore: "Explore project", renders: "Renders", drawings: "Drawings & boards", all_imgs: "All",
    next_p: "Next project", of: "of", featured: "Featured",
    sv_k: "Areas of expertise", sv_h: "My expertise & services through the office", sv_p: (o) => `These are my professional areas of expertise. Engineering services are delivered officially through ${o.name} — the licensed firm where I work as ${o.role}. Pick a service and your request reaches us on WhatsApp.`,
    sv_btn: "Request via the office", sv_hot: "Most requested", off_badge: "Licensed engineering office", off_cr: "CR", off_lic: "Licence", off_via: (o) => `Services are delivered through ${o.name}`,
    wa_srv: (x, o) => `Hello Eng. Mojtaba, I'd like the “${x}” service from ${o.name}.`,
    wa_sim: (x, o) => `Hello Eng. Mojtaba, I saw “${x}” on your website and would like a similar project through ${o.name}.`,
    wa_rev: (o) => `Hello Eng. Mojtaba, I'd like a *drawing review* through ${o.name}.`,
    pt_k: "Partner", pt_h: "Construction partners & sponsors", pt_wa: "Contact via Eng. Mojtaba", wa_pt: (n) => `Hello Eng. Mojtaba, I'd like to discuss building a project with ${n}.`, pt_sp: "Sponsored", pt_adv: "Advertise in the hub", ad_lbl: "Advertisement",
    how: [["Reach out", "Send the service and project details on WhatsApp"], ["Study", "I review your files, survey decision and Amanah rules"], ["Proposal", "Clear scope, timeline and fee"], ["Delivery", "Organised delivery and follow-up to approval"]],
    ex_sa: "Saudi Arabia", ex_sd: "Republic of Sudan",
    tb_assist: "✦ Compliance assistant", tb_journey: "Permit journey", tb_gloss: "Glossary", tb_videos: "Video lessons",
    as_h: "Tell me about your project", as_p: "Six quick questions and I'll prepare the official references for your Amanah and a self-check list for your drawings.",
    as_ksa: "Inside Saudi Arabia", as_abroad: "Outside Saudi Arabia", as_amanah: "Amanah", as_city: "City / district", as_city_ph: "e.g. Jeddah — Al-Bashaer",
    as_style: "Approved architectural style", as_country: "Country", as_type: "Building type", as_stage: "Stage / request", as_floors: "Floors",
    as_drop: "Drop your drawings here (PDF / DWG / RVT / IFC)", as_drop2: "Files stay on your device — nothing is uploaded. Their names are added to the review request; send the files themselves on WhatsApp.",
    as_style_auto: "By Amanah — choose style", as_style_unknown: "Not sure / decide for me",
    types: { villa: "Villa", resb: "Residential building", comm: "Commercial / showroom", mixed: "Mixed-use", ind: "Factory", wh: "Warehouse", social: "Social services", dc: "Data centre" },
    stages: { new: "New building permit", reg: "Status regularisation", add: "Addition / renovation", cert: "Design-compliance certificate (automated check)", comp: "Compliance certificate (existing)", ident: "Facades & urban identity only" },
    ao_title: "Your project report", ao_refs: "Official references for your case", ao_check: "Self-check list for your drawings", ao_area: "Area indicators",
    ao_score: (a, b) => `${a} of ${b} items checked`, ao_req: "Request a professional drawing review", ao_copy: "Copy report", ao_print: "Print / PDF",
    ao_hint: "Tick each item you've verified. Unticked items are sent automatically with your review request.",
    ao_ai: "Fully automated AI drawing review is coming in the next release — for now a real engineer reviews them.",
    ao_far: "FAR", ao_fp: "Floor footprint", ao_tot: "Approx. total",
    ao_styles: "Architectural styles in your region", ao_mk: "Makkah has a special style — check the Royal Commission requirements.",
    jr_note: "A general, indicative path; details vary by Amanah and building type. Always check Balady and your Amanah.",
    vd_note: "Each card opens the latest YouTube videos on that topic, so it never goes stale.", vd_go: "Watch on YouTube",
    gl_search: "Search terms...",
    hc_h: "Found this hub useful?", hc_p: "Share it with colleagues, and suggest an official link or a correction.", hc_share: "Share the hub", hc_sug: "Suggest a link",
    qf_name: "Name / office", qf_city: "City", qf_msg: "About the project or opportunity...", qf_send: "Send on WhatsApp ↗", qf_any: "Job / collaboration",
    ct_p: "Open to roles and professional collaboration. Engineering service requests are handled officially through the office where I work.",
    wa_hello: "Hello Eng. Mojtaba, I'm reaching out from your website.", shared: "Hub link copied"
  });
  T.ar.jobs = [
    { c: "sa", d: "أبريل 2026 — الآن", h: "مدير قسم التصميم المعماري", o: "مكتب المرحلة الأولى للاستشارات الهندسية — جدة", tag: "دوام كامل",
      l: ["إدارة قسم التصميم المعماري كاملاً: من استلام متطلبات المالك والقرار المساحي حتى الرخصة", "توزيع المهام على الفريق ومراجعة الجودة قبل أي تسليم أو رفع", "إعداد ملفات تطبيق موجهات العمارة السعودية ولوحات الألوان والخامات (الطراز الحجازي الساحلي وغيره)", "تجهيز الملفات للفحص الآلي ومنصات الأمانة وبلدي", "دمج BIM وأدوات الذكاء الاصطناعي في سير العمل لتسريع التصميم والإظهار"] },
    { c: "sa", d: "يناير 2024 — مارس 2026", h: "مهندس معماري — مصمم", o: "شركة أرضون للاستشارات الهندسية — جدة", tag: "دوام كامل",
      l: ["إدارة أكثر من 15 مشروعاً سكنياً وتجارياً وصناعياً", "مجمع سالكو الصناعي في خليص (≈98,800 م²) ومجمع فلل البشائر ومركز التحلية سكوير", "دورة التراخيص كاملة عبر منصة بلدي والامتثال لكود البناء", "تنسيق التخصصات وكشف التعارضات قبل التنفيذ", "تقليص دورة التصميم 25% عبر BIM والأتمتة، وإظهار واقعي بـ Lumion وUnreal Engine"] },
    { c: "sa", d: "يناير 2023 — يناير 2024", h: "مصمم معماري (معاون)", o: "مكتب رسم البناء للاستشارات الهندسية — الطائف", tag: "تعاون غير رسمي",
      l: ["عمل تعاوني بصفة معاون مع المكتب — وليس وظيفة رسمية — في فترة الانتقال إلى المملكة", "المساعدة في إعداد المخططات المعمارية والواجهات لمشاريع سكنية", "التعرّف العملي على اشتراطات الأمانات وإجراءات منصة بلدي وطراز الطائف"] },
    { c: "sd", d: "2021 — 2022", h: "المدير التنفيذي لقسم التخطيط والتصميم المعماري", o: "شركة آرتس بيورتي الهندسية — السودان", tag: "إدارة",
      l: ["قيادة القسم وإدارة فريق المصممين والرسامين، وتوزيع المهام ومتابعة الجداول الزمنية", "استقبال العملاء وتحليل احتياجاتهم وتحويلها إلى برامج فراغية وأفكار تصميمية", "الإشراف على التصميم المعماري لمشاريع سكنية وتجارية من الفكرة حتى المخططات التنفيذية", "إعداد دراسات المواقع والمخططات العامة وتقسيم الأراضي للمشاريع السكنية", "إعداد العروض الفنية والمالية وتقدير أتعاب التصميم", "مراجعة جودة المخططات ومطابقتها للوائح البناء قبل تقديمها للجهات المختصة", "زيارات ميدانية لمتابعة التنفيذ ومعالجة الملاحظات في الموقع"] },
    { c: "sd", d: "2020 — 2021", h: "مهندس تخطيط مدن", o: "وزارة التخطيط العمراني — ولاية النيل الأبيض، مدينة ربك · قسم تصميم وتوزيع الأراضي", tag: "قطاع حكومي",
      l: ["إعداد وتصميم المخططات التفصيلية للأحياء والخطط الإسكانية الجديدة", "تقسيم الأراضي إلى قطع سكنية وتجارية وخدمية وفق معايير التخطيط واستعمالات الأراضي", "تحديد مواقع الخدمات العامة (مدارس، مساجد، مراكز صحية، ساحات) وشبكة الطرق", "إعداد كشوفات توزيع القطع ومطابقتها مع أعمال المساحة على الطبيعة", "دراسة طلبات تعديل الاستخدام ومعالجة التعديات والنزاعات على الحدود", "إعداد الخرائط والمخططات رقمياً بـ AutoCAD ونظم المعلومات الجغرافية", "التنسيق مع إدارات المساحة والأراضي والجهات الخدمية"] },
    { c: "sd", d: "2020", h: "بكالوريوس التخطيط الحضري والإقليمي — مرتبة الشرف", o: "جامعة الزعيم الأزهري — كلية العمارة", tag: "تعليم", l: [] }
  ];
  T.en.jobs = [
    { c: "sa", d: "Apr 2026 — Present", h: "Head of Architectural Design", o: "First Phase Engineering Consultants — Jeddah", tag: "Full-time",
      l: ["Runs the architecture department from owner brief and survey decision to permit", "Assigns work across the team and quality-checks every submission", "Saudi Architecture guideline files and colour & material boards (Hejazi coastal and more)", "Prepares files for automated checking, Amanah platforms and Balady", "Integrates BIM and AI tools to speed up design and visualisation"] },
    { c: "sa", d: "Jan 2024 — Mar 2026", h: "Architectural Designer", o: "Ardon Engineering Consultants — Jeddah", tag: "Full-time",
      l: ["Managed 15+ residential, commercial and industrial projects", "SALCO industrial camp, Khulais (~98,800 m²), Al-Bashaer villas and Tahlia Square", "Full Balady permitting cycle with SBC compliance", "Multidisciplinary coordination and clash detection", "25% shorter design cycles via BIM and automation; photoreal visualisation in Lumion & Unreal"] },
    { c: "sa", d: "Jan 2023 — Jan 2024", h: "Architectural Designer (collaborator)", o: "Rasm Al-Binaa Engineering Consultants — Taif", tag: "Informal collaboration",
      l: ["Worked with the office as a collaborator — not formal employment — while relocating to the Kingdom", "Helped prepare architectural plans and facades for residential projects", "Hands-on exposure to Amanah requirements, Balady procedures and the Taif style"] },
    { c: "sd", d: "2021 — 2022", h: "Executive Manager, Planning & Architectural Design", o: "Arts Beauty Engineering Co. — Sudan", tag: "Management",
      l: ["Led the department: managed designers and draftsmen, assigned work and tracked schedules", "Met clients, analysed needs and turned them into space programmes and concepts", "Oversaw architectural design of residential and commercial projects from concept to construction drawings", "Prepared site studies, master plans and land subdivision for housing projects", "Prepared technical and financial proposals and design-fee estimates", "Quality-checked drawings for compliance with building regulations before submission", "Site visits to follow construction and resolve issues"] },
    { c: "sd", d: "2020 — 2021", h: "Urban Planning Engineer", o: "Ministry of Urban Planning — White Nile State, Rabak · Land Design & Distribution Dept.", tag: "Government",
      l: ["Prepared and designed detailed layout plans for new neighbourhoods and housing schemes", "Subdivided land into residential, commercial and service plots per planning and land-use standards", "Located public services (schools, mosques, clinics, open spaces) and the road network", "Prepared plot-allocation schedules and reconciled them with field surveys", "Reviewed change-of-use requests and resolved encroachments and boundary disputes", "Produced digital maps and plans in AutoCAD and GIS", "Coordinated with survey, lands and utility departments"] },
    { c: "sd", d: "2020", h: "BSc Urban & Regional Planning (Honours)", o: "Al-Zaiem Al-Azhari University — Faculty of Architecture", tag: "Education", l: [] }
  ];

  let L = store.get("lang", (navigator.language || "ar").startsWith("ar") ? "ar" : "ar");
  const t = k => T[L][k] ?? k;

  function applyLang() {
    document.documentElement.lang = L;
    document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
    $("#langBtn").textContent = L === "ar" ? "EN" : "ع";
    $$("[data-href-"+L+"]").forEach(e => { e.setAttribute("href", e.getAttribute("data-href-"+L)); });
    $$("[data-i18n]").forEach(e => { const v = T[L][e.dataset.i18n]; if (typeof v === "string") e.textContent = v; else if (typeof v === "function" && v.length === 1) e.textContent = v(OFFICE[L]); });
    $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
    renderAll();
  }

  /* ---------------- theme ---------------- */
  let theme = store.get("theme", "dark");
  const applyTheme = () => { document.documentElement.dataset.theme = theme; $("#themeBtn").textContent = theme === "dark" ? "☀" : "☾"; };

  /* ---------------- hero slideshow ---------------- */
  const HERO = ["p02", "p01", "p07", "p03", "p06", "p04"].map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
  let si = 0, sTimer;
  function buildSlides() {
    $("#slides").innerHTML = HERO.map((p, i) => `<div style="background-image:url('${p.images[0].s}')" class="${i === si ? "on" : ""}"></div>`).join("");
    $("#dots").innerHTML = HERO.map((_, i) => `<i class="${i === si ? "on" : ""}" data-i="${i}"></i>`).join("");
    setCap();
  }
  function setCap() { const p = HERO[si]; $("#slideCap").textContent = `${p.n} — ${p[L].title} · ${p[L].location}`; }
  function go(i) {
    si = (i + HERO.length) % HERO.length;
    $$("#slides div").forEach((d, k) => d.classList.toggle("on", k === si));
    $$("#dots i").forEach((d, k) => d.classList.toggle("on", k === si));
    setCap(); clearInterval(sTimer); sTimer = setInterval(() => go(si + 1), 6500);
  }
  $("#dots").addEventListener("click", e => { if (e.target.dataset.i) go(+e.target.dataset.i); });

  /* ---------------- blueprint canvas ---------------- */
  function gridCanvas() {
    const c = $("#grid"), x = c.getContext("2d"); let w, h, lines = [], mouse = { x: -999, y: -999 };
    const rs = () => { w = c.width = c.offsetWidth * devicePixelRatio; h = c.height = c.offsetHeight * devicePixelRatio; lines = Array.from({ length: 26 }, () => ({ v: Math.random() < .5, p: Math.random(), s: (Math.random() * .0006 + .0002) * (Math.random() < .5 ? 1 : -1), a: Math.random() * .5 + .2 })); };
    rs(); addEventListener("resize", rs);
    c.parentElement.addEventListener("mousemove", e => { const r = c.getBoundingClientRect(); mouse = { x: (e.clientX - r.left) * devicePixelRatio, y: (e.clientY - r.top) * devicePixelRatio }; });
    (function f() {
      x.clearRect(0, 0, w, h); const g = 60 * devicePixelRatio;
      x.strokeStyle = "rgba(201,166,107,.08)"; x.lineWidth = 1; x.beginPath();
      for (let i = 0; i < w; i += g) { x.moveTo(i, 0); x.lineTo(i, h); } for (let j = 0; j < h; j += g) { x.moveTo(0, j); x.lineTo(w, j); } x.stroke();
      lines.forEach(l => { l.p += l.s; if (l.p > 1) l.p = 0; if (l.p < 0) l.p = 1; x.strokeStyle = `rgba(231,207,159,${l.a})`; x.beginPath(); if (l.v) { const X = l.p * w; x.moveTo(X, 0); x.lineTo(X, h); } else { const Y = l.p * h; x.moveTo(0, Y); x.lineTo(w, Y); } x.stroke(); });
      const R = 160 * devicePixelRatio, grd = x.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R);
      grd.addColorStop(0, "rgba(201,166,107,.35)"); grd.addColorStop(1, "rgba(201,166,107,0)"); x.fillStyle = grd; x.fillRect(mouse.x - R, mouse.y - R, R * 2, R * 2);
      requestAnimationFrame(f);
    })();
  }

  /* ---------------- typed ---------------- */
  let ty = { i: 0, c: 0, del: false, timer: null };
  function typeLoop() {
    const arr = t("typed"), s = arr[ty.i % arr.length];
    ty.c += ty.del ? -1 : 1; $("#typed").textContent = s.slice(0, ty.c);
    let d = ty.del ? 30 : 60;
    if (!ty.del && ty.c >= s.length) { ty.del = true; d = 1800; }
    else if (ty.del && ty.c <= 0) { ty.del = false; ty.i++; d = 400; }
    ty.timer = setTimeout(typeLoop, d);
  }

  /* ---------------- counters ---------------- */
  function counters() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1800;
      (function f(n) { const k = Math.min(1, (n - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        el.textContent = (el.dataset.sep ? v.toLocaleString("en-US") : v) + suf; if (k < 1) requestAnimationFrame(f); })(t0);
    }), { threshold: .5 });
    $$("[data-count]").forEach(e => io.observe(e));
  }

  /* ---------------- reveal ---------------- */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } }), { threshold: .12 });
  const observeReveal = () => $$(".reveal:not(.in), .skills:not(.in)").forEach(e => rio.observe(e));

  /* ---------------- skills & timeline ---------------- */
  function renderSkills() { $("#skills").innerHTML = t("skills").map(([n, l, w]) => `<div class="sk"><b>${n}<em>${l}</em></b><i style="--w:${w}%"></i></div>`).join(""); }


  /* ---------------- projects: showcase ---------------- */
  const FEAT = ["p01", "p24", "p05", "p02", "p03", "p06", "p07", "p08", "p12", "p23"].map(id => PROJECTS.find(p => p.id === id)).filter(Boolean);
  const renders = p => p.images.filter(x => x.k === "render");
  const totalImgs = PROJECTS.reduce((a, p) => a + p.images.length, 0);
  let fi = 0, fImg = 0, fTimer, fPaused = false;
  function renderShow() {
    $("#prLead").textContent = t("pr_lead")(PROJECTS.length, totalImgs);
    $("#showList").innerHTML = FEAT.map((p, i) => `<li class="${i === fi ? "on" : ""}" data-i="${i}" tabindex="0"><span class="n">${p.n}</span><div><b>${p[L].title}</b><em>${p[L].location} · ${p.year}</em></div><span class="c">${p.images.length}</span></li>`).join("");
    showStage(true);
  }
  function showStage(reset) {
    const p = FEAT[fi], rs = renders(p).slice(0, 8);
    if (reset) { fImg = 0;
      $("#ssImgs").innerHTML = rs.map((im, k) => `<div class="${k === 0 ? "on" : ""}" style="background-image:url('${k < 2 ? im.s : im.t}')" data-full="${im.s}"></div>`).join("");
      const d = p[L];
      $("#ssInfo").innerHTML = `<div class="big-n">${p.n}</div><span class="chip">${d.type}</span><h3>${d.title}</h3><p>${d.location} · ${p.year}${p.area[L] ? " · " + p.area[L] : ""}</p>
        <div class="strip">${rs.slice(0, 6).map((im, k) => `<img src="${im.t}" data-k="${k}" class="${k ? "" : "on"}" alt="">`).join("")}</div>
        <button class="btn gold sm" data-open="${p.id}">${t("explore")} · ${p.images.length} ${t("imgs")} ↗</button>`;
      $$("#showList li").forEach((li, k) => li.classList.toggle("on", k === fi));
    }
    const divs = $$("#ssImgs div");
    divs.forEach((d, k) => { if (k === fImg && !d.dataset.up) { d.style.backgroundImage = `url('${d.dataset.full}')`; d.dataset.up = 1; } d.classList.toggle("on", k === fImg); });
    $$("#ssInfo .strip img").forEach((im, k) => im.classList.toggle("on", k === fImg));
    const bar = $("#ssBar"); bar.style.transition = "none"; bar.style.width = "0"; void bar.offsetWidth; bar.style.transition = "width 3.6s linear"; bar.style.width = "100%";
    clearTimeout(fTimer);
    fTimer = setTimeout(() => { if (fPaused) return showStage(false); fImg++; if (fImg >= divs.length) { fi = (fi + 1) % FEAT.length; showStage(true); } else showStage(false); }, 3600);
  }
  $("#showList").addEventListener("click", e => { const li = e.target.closest("li"); if (!li) return; fi = +li.dataset.i; showStage(true); });
  $("#showList").addEventListener("mouseover", e => { const li = e.target.closest("li"); if (!li || +li.dataset.i === fi) return; fi = +li.dataset.i; showStage(true); });
  $("#show").addEventListener("click", e => {
    const k = e.target.closest(".strip img"); if (k) { fImg = +k.dataset.k; showStage(false); return; }
    const o = e.target.closest("[data-open]"); if (o) return openCase(o.dataset.open);
    if (e.target.closest(".ss-imgs, .ss-shade")) openCase(FEAT[fi].id);
  });
  $("#showStage").addEventListener("mouseenter", () => fPaused = true);
  $("#showStage").addEventListener("mouseleave", () => fPaused = false);

  /* ---------------- projects: archive ---------------- */
  let filter = "all", pq = "";
  function renderFilters() {
    const cats = ["all", "residential", "commercial", "industrial", "hejazi", "interior"];
    $("#filters").innerHTML = cats.map(c => { const n = c === "all" ? PROJECTS.length : PROJECTS.filter(p => p.cats.includes(c)).length; return `<button data-f="${c}" class="${c === filter ? "on" : ""}">${t("f_" + c)} <small>${n}</small></button>`; }).join("");
  }
  $("#filters").addEventListener("click", e => { const f = e.target.closest("button")?.dataset.f; if (!f) return; filter = f; renderFilters(); applyFilter(); });
  $("#pq").addEventListener("input", e => { pq = e.target.value.trim(); applyFilter(); });
  function applyFilter() {
    $$(".pc").forEach(el => { const p = PROJECTS.find(x => x.id === el.dataset.id), d = p[L];
      const okC = filter === "all" || p.cats.includes(filter), okQ = !pq || [d.title, d.location, d.type, p.en.title, p.ar.title].some(x => norm(x).includes(norm(pq)));
      el.classList.toggle("hide", !(okC && okQ)); });
  }
  function renderProjects() {
    $("#pgrid").innerHTML = PROJECTS.map((p, i) => {
      const d = p[L], rs = renders(p), size = p.tier === "A" ? "a" : p.tier === "B" ? "b" : "c";
      return `<article class="pc reveal s-${size}" data-id="${p.id}" tabindex="0" style="--d:${(i % 6) * 60}ms">
        <div class="pimg"><img loading="lazy" src="${(rs[0] || p.images[0]).t}" alt="${d.title}">${rs[1] ? `<img loading="lazy" class="alt" src="${rs[1].t}" alt="">` : ""}</div>
        <span class="tag">${d.type}</span><span class="cnt">${p.vid ? `<i class="film" title="${L === "ar" ? "فيلم المشروع" : "Project film"}">▶</i> ` : ""}▣ ${p.images.length}</span>
        <div class="meta"><div class="n">${p.n}</div><h3>${d.title}</h3><div class="sub">${d.location} · ${p.year}</div><div class="dots">${rs.slice(0, 6).map(() => "<i></i>").join("")}</div></div></article>`;
    }).join("");
    applyFilter();
    $$(".pc").forEach(el => {
      el.addEventListener("click", () => openCase(el.dataset.id));
      el.addEventListener("keydown", e => { if (e.key === "Enter") openCase(el.dataset.id); });
      const p = PROJECTS.find(x => x.id === el.dataset.id), rs = renders(p).slice(0, 6), img = el.querySelector(".pimg img");
      el.addEventListener("mousemove", e => { if (rs.length < 2) return; const r = el.getBoundingClientRect(); let k = Math.floor(((e.clientX - r.left) / r.width) * rs.length); if (L === "ar") k = rs.length - 1 - k; k = Math.max(0, Math.min(rs.length - 1, k));
        if (img.dataset.k != k) { img.dataset.k = k; img.src = rs[k].t; $$(".dots i", el).forEach((d, j) => d.classList.toggle("on", j === k)); } });
      el.addEventListener("mouseleave", () => { if (rs[0]) { img.src = rs[0].t; img.dataset.k = 0; } $$(".dots i", el).forEach(d => d.classList.remove("on")); });
    });
  }

  /* ---------------- case study ---------------- */
  let cp = null, cTab = "all", lbList = [], lbI = 0;
  function openCase(id) {
    cp = PROJECTS.find(p => p.id === id); cTab = "all"; const d = cp[L], rs = renders(cp), dw = cp.images.filter(x => x.k !== "render");
    const idx = PROJECTS.indexOf(cp);
    $("#csIdx").textContent = `${cp.n} ${t("of")} ${String(PROJECTS.length).padStart(2, "0")}`;
    $("#csHero").style.backgroundImage = `url('${(rs[0] || cp.images[0]).s}')`;
    $("#csHero").innerHTML = (cp.vid ? `<video class="ch-vid" src="${cp.vid}" autoplay muted loop playsinline></video>` : "") + `<div class="ch-in"><span class="chip">${d.type}</span><h2>${d.title}</h2><p>${d.location} · ${cp.year}</p></div><div class="ch-n">${cp.n}</div>`;
    const row = (k, v) => v ? `<div><dt>${t(k)}</dt><dd>${v}</dd></div>` : "";
    $("#csInfo").innerHTML = `<em class="alt-t">${L === "ar" ? cp.en.title : cp.ar.title}</em><dl>${row("m_client", d.client)}${row("m_loc", d.location)}${row("m_type", d.type)}${row("m_area", cp.area[L])}${row("m_year", cp.year)}${row("m_scope", d.scope)}</dl><p>${d.desc}</p>
      <div class="cs-count"><b>${rs.length}</b><span>${t("renders")}</span>${dw.length ? `<b>${dw.length}</b><span>${t("drawings")}</span>` : ""}</div>
      ${(cp.book || []).length ? `<div class="cs-books">${cp.book.map(b => `<a class="cs-book" target="_blank" rel="noopener" href="${b.href}" data-book="${cp.id}"><span class="bk-ic">PDF</span><span><b>${b[L]}</b><small>${b.pages} ${L === "ar" ? "صفحة" : "pages"} · ${b.mb} ${L === "ar" ? "ميجابايت" : "MB"}</small></span></a>`).join("")}</div>` : ""}
      <a class="btn gold sm" target="_blank" rel="noopener" href="${waLink(t("wa_sim")(d.title, OFFICE[L]))}">${L === "ar" ? "أريد مشروعاً مشابهاً" : "I want something similar"} ↗</a>`;
    $("#csTabs").innerHTML = dw.length ? ["all", "renders", "drawings"].map(k => `<button data-t="${k}" class="${k === cTab ? "on" : ""}">${t(k === "all" ? "all_imgs" : k)} <small>${k === "all" ? cp.images.length : k === "renders" ? rs.length : dw.length}</small></button>`).join("") : "";
    renderCaseGal();
    const nx = PROJECTS[(idx + 1) % PROJECTS.length], nr = renders(nx)[0] || nx.images[0];
    $("#csNextCard").innerHTML = `<button data-next="${nx.id}" style="background-image:url('${nr.t}')"><span>${t("next_p")} →</span><b>${nx.n} · ${nx[L].title}</b></button>`;
    $("#cs").classList.add("open"); $("#csScroll").scrollTop = 0; document.body.style.overflow = "hidden";
    track("open_project", { id });
  }
  function renderCaseGal() {
    const list = cp.images.filter(x => cTab === "all" || (cTab === "renders" ? x.k === "render" : x.k !== "render"));
    lbList = list;
    $("#csGal").innerHTML = list.map((im, i) => `<figure class="${im.k !== "render" ? "dw" : ""} ${im.r > 1.9 ? "wide" : ""}" data-i="${i}" style="--r:${im.r}"><img loading="lazy" src="${im.t}" alt=""></figure>`).join("");
    $$("#csTabs button").forEach(b => b.classList.toggle("on", b.dataset.t === cTab));
  }
  $("#cs").addEventListener("click", e => {
    if (e.target.closest("[data-close]")) return closeCase();
    const tb = e.target.closest("#csTabs button"); if (tb) { cTab = tb.dataset.t; renderCaseGal(); return; }
    const f = e.target.closest("#csGal figure"); if (f) return openLb(+f.dataset.i);
    const n = e.target.closest("[data-next]"); if (n) return openCase(n.dataset.next);
  });
  const stepCase = s => { const i = PROJECTS.indexOf(cp); openCase(PROJECTS[(i + s + PROJECTS.length) % PROJECTS.length].id); };
  $("#csPrev").addEventListener("click", () => stepCase(L === "ar" ? 1 : -1));
  $("#csNext").addEventListener("click", () => stepCase(L === "ar" ? -1 : 1));
  const closeCase = () => { const v = $("#csHero video"); if (v) v.pause(); $("#cs").classList.remove("open"); document.body.style.overflow = ""; };
  function openLb(i) { lbI = i; $("#lb").classList.add("open"); showLb(); }
  function showLb() { const im = $("#lbImg"); im.style.opacity = 0; const src = lbList[lbI].s; const tmp = new Image(); tmp.onload = () => { im.src = src; im.style.opacity = 1; }; tmp.src = src; $("#lbCap").textContent = `${cp[L].title} — ${lbI + 1} / ${lbList.length}`;
    [1, -1].forEach(d => { const n = lbList[(lbI + d + lbList.length) % lbList.length]; if (n) (new Image()).src = n.s; });
    window.dispatchEvent(new CustomEvent("lb:show", { detail: { list: lbList, i: lbI, go: j => { lbI = j; showLb(); } } })); }
  const lbStep = s => { lbI = (lbI + s + lbList.length) % lbList.length; showLb(); };
  $("#lb").addEventListener("click", e => { if (e.target.closest("[data-lbclose]") || (e.target === $("#lb") && !window.__lbZoomed)) $("#lb").classList.remove("open"); if (e.target.closest(".lb-n")) lbStep(L === "ar" ? -1 : 1); if (e.target.closest(".lb-p")) lbStep(L === "ar" ? 1 : -1); });
  let tx = null; $("#lb").addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
  $("#lb").addEventListener("touchend", e => { if (tx === null || window.__lbZoomed || e.changedTouches.length > 1) { tx = null; return; } const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) lbStep((dx < 0) === (L === "en") ? 1 : -1); tx = null; });
  addEventListener("keydown", e => {
    const lbOpen = $("#lb").classList.contains("open"), csOpen = $("#cs").classList.contains("open");
    if (!lbOpen && !csOpen) { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); location.hash = "#hub"; $("#q").focus(); } return; }
    const fwd = L === "ar" ? "ArrowLeft" : "ArrowRight", back = L === "ar" ? "ArrowRight" : "ArrowLeft";
    if (e.key === "Escape") { if (lbOpen) $("#lb").classList.remove("open"); else closeCase(); }
    if (lbOpen) { if (e.key === fwd) lbStep(1); if (e.key === back) lbStep(-1); }
  });

  /* ---------------- WhatsApp + analytics hook ---------------- */
  const waLink = msg => `https://wa.me/${window.WA}?text=${encodeURIComponent(msg)}`;
  function track(ev, data) { try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: "event/" + ev + (data && data.id ? "/" + data.id : ""), event: true }); if (window.gtag) gtag("event", ev, data || {}); } catch {} }
  document.addEventListener("click", e => { const a = e.target.closest('a[href*="wa.me"]'); if (a) track("whatsapp_click", { id: a.dataset.srv || a.dataset.wa || "link" }); });

  /* ---------------- services ---------------- */
  function renderServices() {
    $("#svgrid").innerHTML = SERVICES.filter(x => x.id !== "build" || OFFICE.contracting).map((s, i) => { const d = s[L];
      return `<a class="sv reveal ${s.hot ? "hot" : ""}" style="--d:${(i % 5) * 70}ms" data-srv="${s.id}" href="${waLink(s.id === "build" && OFFICE.contractor ? t("wa_pt")(OFFICE.contractor[L]) : t("wa_srv")(d.t, OFFICE[L]))}" target="_blank" rel="noopener">
        ${s.hot ? `<span class="hotb">${t("sv_hot")}</span>` : ""}<span class="ic">${s.ic}</span><h3>${d.t}</h3><p>${d.d}</p><ul>${d.b.map(x => `<li>${x}</li>`).join("")}</ul><span class="go">${t("sv_btn")} <b>↗</b></span></a>`; }).join("");
    const O = OFFICE[L];
    $("#officeBand").innerHTML = `<div class="ob-ic">▣</div><div><span class="chip">${t("off_badge")}</span><b>${O.name}</b><span>${O.city}${OFFICE.cr ? ` · ${t("off_cr")} ${OFFICE.cr}` : ""}${OFFICE.lic ? ` · ${t("off_lic")} ${OFFICE.lic}` : ""}</span></div><p>${t("off_via")(O)}${OFFICE.addr ? `<br><small>${OFFICE.addr[L]}</small>` : ""}</p><div class="ob-links">${OFFICE.web ? `<a href="${OFFICE.web}" target="_blank" rel="noopener">${host(OFFICE.web)} ↗</a>` : ""}${OFFICE.phone ? `<a href="tel:${OFFICE.phone.replace(/\s/g, "")}" dir="ltr">${OFFICE.phone}</a>` : ""}${OFFICE.email ? `<a href="mailto:${OFFICE.email}" dir="ltr">${OFFICE.email}</a>` : ""}</div>`;
    renderPartners(); renderAds();
    $("#howSteps").innerHTML = t("how").map(([h, p], i) => `<div><b>${String(i + 1).padStart(2, "0")}</b><h4>${h}</h4><p>${p}</p></div>`).join("");
    $("#qSrv").innerHTML = `<option value="">${t("qf_any")}</option>` + SERVICES.map(s => `<option value="${s.id}">${s[L].t}</option>`).join("");
    $$('[data-wa="hello"]').forEach(a => a.href = waLink(t("wa_hello")));
  }
  $("#qSend").addEventListener("click", () => {
    const s = SERVICES.find(x => x.id === $("#qSrv").value), lines = [t("wa_hello")];
    if ($("#qName").value) lines.push((L === "ar" ? "الاسم: " : "Name: ") + $("#qName").value);
    lines.push((L === "ar" ? "الطلب: " : "Request: ") + (s ? s[L].t + (L === "ar" ? " — عبر " : " — via ") + OFFICE[L].name : t("qf_any")));
    if ($("#qCity").value) lines.push((L === "ar" ? "المدينة: " : "City: ") + $("#qCity").value);
    if ($("#qMsg").value) lines.push($("#qMsg").value);
    track("whatsapp_click", { id: "form" }); open(waLink(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------------- partners & ads ---------------- */
  function renderPartners() {
    const box = $("#partners"); if (!box) return;
    const has = PARTNERS.length > 0;
    box.hidden = !has && !ADS.showAdvertiseCTA;
    $("#ptGrid").innerHTML = PARTNERS.map(p => { const href = p.viaMe ? waLink(t("wa_pt")(p[L].n)) : (p.url || waLink(p[L].n));
      return `<div class="card pt">${p.sponsored ? `<span class="pt-sp">${t("pt_sp")}</span>` : `<span class="pt-sp">${t("pt_k")}</span>`}<b>${p[L].n}</b><span>${p[L].d}</span><div class="pt-act"><a class="btn gold sm" href="${href}" target="_blank" rel="noopener${p.sponsored ? " sponsored" : ""}" data-srv="partner-${p.tag || ""}">${t("pt_wa")} ↗</a>${p.web ? `<a href="${p.web}" target="_blank" rel="noopener" class="pt-web">${host(p.web)}</a>` : ""}</div></div>`; }).join("")
      + (ADS.showAdvertiseCTA ? `<a class="card pt adv" target="_blank" rel="noopener" href="${waLink(L === "ar" ? `السلام عليكم، نرغب في الإعلان في المرجع الهندسي عن طريق ${OFFICE.ar.name}.` : `Hello, we'd like to advertise in the engineering hub through ${OFFICE.en.name}.`)}"><b>＋ ${t("pt_adv")}</b></a>` : "");
  }
  let adsLoaded = false;
  function renderAds() {
    if (!ADS.client) return;
    if (!adsLoaded) { const sc = document.createElement("script"); sc.async = true; sc.crossOrigin = "anonymous"; sc.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADS.client; document.head.append(sc); adsLoaded = true; }
    $$(".adslot").forEach(el => { const slot = ADS.slots[el.dataset.slot]; if (!slot || el.dataset.done) return; el.hidden = false; el.dataset.done = 1;
      el.innerHTML = `<small>${t("ad_lbl")}</small><ins class="adsbygoogle" style="display:block" data-ad-client="${ADS.client}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {} });
  }

  /* ---------------- timeline ---------------- */
  function renderTimeline() {
    let last = "";
    $("#timeline").innerHTML = t("jobs").map(j => { const hd = j.c !== last ? `<div class="tl-country reveal"><span class="flag ${j.c}"></span>${t("ex_" + j.c)}</div>` : ""; last = j.c;
      return hd + `<div class="tl reveal ${j.c}"><div class="d">${j.d}<span class="tg">${j.tag}</span></div><h3>${j.h}</h3><div class="o">${j.o}</div>${j.l.length ? `<ul>${j.l.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}</div>`; }).join("");
  }

  /* ---------------- compliance assistant ---------------- */
  const TYPE_REF = { villa: [9], resb: [9], comm: [6, 26], mixed: [9, 6, 26], ind: [10, 26], wh: [11, 26], social: [13, 26], dc: [14, 26] };
  const R = i => REFERENCES[i];
  const byUrl = u => REFERENCES.find(r => r.url === u);
  const CHK = {
    ar: {
      base: ["الارتدادات ونسبة البناء وعدد الأدوار مطابقة للقرار المساحي واشتراطات المنطقة", "جدول المساحات يطابق المساقط ولا يتجاوز المسموح (بما فيه الملحق والبروزات)", "ارتفاعات الأدوار والدرج (القائمة والنائمة والعرض والدرابزين) وفق كود البناء", "مخارج الطوارئ ومسافات الوصول وعرض الممرات حسب الاستخدام", "التهوية والإضاءة الطبيعية للغرف والحمامات والمطابخ", "متطلبات الوصول الشامل لذوي الإعاقة حيث تنطبق", "العزل الحراري للغلاف وكفاءة الطاقة (SBC 601/602)", "مواقف السيارات بالعدد والأبعاد المطلوبة", "تنسيق المعماري مع الإنشائي والكهروميكانيكي دون تعارضات", "تسمية الطبقات والملفات وفق دليل الأمانة"],
      villa: ["خصوصية الجيران: ارتفاع الأسوار ومواقع النوافذ المطلة", "نسبة الملحق العلوي ومساحته من الدور الذي تحته"],
      resb: ["الفصل بين الوحدات ومتطلبات الحريق بين الشقق", "المصعد والدرج وعدد المخارج حسب عدد الأدوار", "خزانات المياه وغرف الخدمات والعدادات"],
      comm: ["الواجهات التجارية واللوحات وفق اشتراطات الأمانة", "متطلبات الدفاع المدني ومنصة سلامة للاستخدام التجاري", "مواقف العملاء ومداخل التحميل والتنزيل"],
      mixed: ["فصل مداخل ومسارات السكن عن التجاري", "فصل الحريق بين الاستخدامات المختلفة", "مواقف كل استخدام على حدة"],
      ind: ["الاشتراطات البلدية للمصانع: الارتدادات والمساحات المكشوفة", "تصنيف خطورة النشاط ومتطلبات الحريق", "المرافق العمالية والسلامة المهنية"],
      wh: ["اشتراطات المستودعات: الارتفاعات وأبواب التحميل", "تخزين المواد حسب خطورتها ومتطلبات الإطفاء"],
      social: ["اشتراطات الخدمات الاجتماعية الخاصة بالنشاط", "الوصول الشامل والمواقف"],
      dc: ["الاشتراطات البلدية لمراكز البيانات التجارية", "التبريد والطاقة الاحتياطية والسلامة"],
      ident: ["الواجهات بالطراز المعتمد: نسب الكتلة والفتحات والعناصر المميزة", "لوحة الألوان والخامات ضمن المسموح للطراز", "ملف تطبيق الموجهات التصميمية مكتمل البنود"],
      cert: ["الملف منظم وفق دليل الفحص الآلي للأمانة (الطبقات/العناصر/المعاملات)", "إزالة العناصر غير اللازمة والطبقات الفارغة قبل الرفع", "مراجعة تقرير الفحص السابق ومعالجة كل ملاحظة"],
      reg: ["رفع الوضع القائم بدقة ومطابقته للصك والقرار المساحي", "حصر المخالفات وطريقة معالجتها"],
      comp: ["مطابقة الواجهة لاشتراطات شهادة الامتثال على الشوارع التجارية", "اللوحات والمظلات والأرصفة وفق الاشتراطات"],
      add: ["أثر الإضافة على المسطحات المسموحة", "سلامة الإنشاء القائم لتحمل الإضافة (تقرير إنشائي)"]
    },
    en: {
      base: ["Setbacks, coverage and floors match the survey decision and zoning", "Area table matches the plans and stays within allowances (incl. annex & projections)", "Floor heights and stairs (riser, tread, width, guards) per the SBC", "Exits, travel distances and corridor widths per occupancy", "Natural light and ventilation for rooms, baths and kitchens", "Accessibility requirements where applicable", "Envelope insulation and energy efficiency (SBC 601/602)", "Parking count and dimensions", "Architecture coordinated with structure and MEP, no clashes", "Layer and file naming per the Amanah guide"],
      villa: ["Neighbour privacy: fence heights and overlooking windows", "Roof-annex ratio relative to the floor below"],
      resb: ["Separation and fire rating between apartments", "Lift, stairs and number of exits for the height", "Water tanks, service rooms and meters"],
      comm: ["Shopfronts and signage per Amanah requirements", "Civil Defense / Salama requirements for commercial use", "Customer parking and loading access"],
      mixed: ["Separate residential and commercial entrances", "Fire separation between uses", "Parking for each use"],
      ind: ["Municipal requirements for factories: setbacks and open areas", "Hazard classification and fire requirements", "Worker facilities and occupational safety"],
      wh: ["Warehouse requirements: heights and loading doors", "Storage by hazard and suppression requirements"],
      social: ["Social-services requirements for the activity", "Accessibility and parking"],
      dc: ["Municipal requirements for commercial data centres", "Cooling, backup power and safety"],
      ident: ["Facades in the approved style: massing, openings, signature elements", "Colours and materials within the style palette", "Guideline-application file complete"],
      cert: ["File organised per the Amanah automated-check guide (layers/elements/parameters)", "Remove unused elements and empty layers before upload", "Address every comment in the previous check report"],
      reg: ["Accurate as-built survey matching deed and survey decision", "List violations and how each is resolved"],
      comp: ["Facade meets compliance-certificate rules on commercial streets", "Signs, canopies and sidewalks per requirements"],
      add: ["Impact of the addition on allowed areas", "Existing structure can carry the addition (structural report)"]
    }
  };
  let asState = store.get("asState", { where: "ksa", am: 1, style: "", type: "villa", stage: "new", country: "ae-dxb", land: "", fl: "", cov: "" });
  let asChk = store.get("asChk", []), asFiles = [];
  function asInit() {
    $("#asAm").innerHTML = AMANAT.map((a, i) => `<option value="${i}">${L === "ar" ? a.ar : a.en + " Amanah"}</option>`).join("");
    $("#asType").innerHTML = Object.entries(t("types")).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
    $("#asStage").innerHTML = Object.entries(t("stages")).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
    $("#asCountry").innerHTML = INTL.map(c => `<option value="${c.k}">${c[L]}</option>`).join("");
    $("#asAm").value = asState.am; $("#asType").value = asState.type; $("#asStage").value = asState.stage; $("#asCountry").value = asState.country;
    $("#asLand").value = asState.land; $("#asFl").value = asState.fl; $("#asCov").value = asState.cov; $("#asCity").value = asState.city || "";
    asStyles(); asRender();
  }
  function asStyles() {
    const a = AMANAT[asState.am], list = STYLES.filter(s => s.region === a.region);
    $("#asStyle").innerHTML = `<option value="">${t("as_style_unknown")}</option>` + list.map(s => `<option value="${s.url}">${L === "ar" ? s.ar : s.en}</option>`).join("");
    if (list.some(s => s.url === asState.style)) $("#asStyle").value = asState.style; else asState.style = "";
  }
  $("#asWhere").addEventListener("click", e => { const v = e.target.dataset.v; if (!v) return; asState.where = v; asRender(); });
  $("#asForm").addEventListener("input", e => {
    const id = e.target.id;
    const map = { asAm: "am", asType: "type", asStage: "stage", asCountry: "country", asLand: "land", asFl: "fl", asCov: "cov", asStyle: "style", asCity: "city" };
    if (map[id]) asState[map[id]] = id === "asAm" ? +e.target.value : e.target.value;
    if (id === "asAm") asStyles();
    if (id === "asType" || id === "asStage") { asChk = []; store.set("asChk", asChk); }
    asRender();
  });
  $("#asFile").addEventListener("change", e => { asFiles = [...e.target.files].map(f => `${f.name} (${(f.size / 1048576).toFixed(1)} MB)`); $("#asFiles").innerHTML = asFiles.map(f => `<li>📎 ${f}</li>`).join(""); asRender(); });
  ["dragover", "dragleave", "drop"].forEach(ev => $("#asDrop").addEventListener(ev, e => $("#asDrop").classList.toggle("over", ev === "dragover")));
  function asItems() {
    const c = CHK[L], s = asState; let it = [...c.base, ...(c[s.type] || [])];
    if (s.where === "ksa") it.push(...c.ident);
    if (c[s.stage] && s.stage !== "ident") it.push(...c[s.stage]);
    if (s.stage === "ident") it = [...c.ident, ...c.base.slice(0, 2)];
    return it;
  }
  function asRender() {
    store.set("asState", asState);
    $$("#asWhere button").forEach(b => b.classList.toggle("on", b.dataset.v === asState.where));
    $(".as-ksa").hidden = asState.where !== "ksa"; $(".as-abroad").hidden = asState.where === "ksa";
    const s = asState, a = AMANAT[s.am];
    let refs = [];
    if (s.where === "ksa") {
      refs.push({ t: L === "ar" ? a.ar : a.en + " Amanah", d: L === "ar" ? "الموقع الرسمي لأمانتك — التعاميم والأدلة الخاصة بها" : "Your Amanah's official site — its circulars and guides", u: a.url, hot: 1 });
      refs.push(...[4, 5, 0, 3].map(R).map(r => ({ t: r[L].t, d: r[L].d, u: r.url })));
      (TYPE_REF[s.type] || []).forEach(i => { const r = R(i); refs.push({ t: r[L].t, d: r[L].d, u: r.url }); });
      if (s.stage === "comp") { const r = R(6); refs.push({ t: r[L].t, d: r[L].d, u: r.url }); }
      const st = STYLES.find(x => x.url === s.style);
      if (st) refs.push({ t: (L === "ar" ? "موجهات " : "Guidelines: ") + (L === "ar" ? st.ar : st.en), d: L === "ar" ? "الأدلة التطبيقية للطراز (فلل، مبانٍ منخفضة الارتفاع)" : "Style handbooks (villas, low-rise)", u: st.url, hot: 1 });
      else refs.push({ t: R(18)[L].t, d: R(18)[L].d, u: R(18).url });
      if (/مكة|makkah/i.test(a.ar + a.en)) refs.push({ t: R(22)[L].t, d: t("ao_mk"), u: R(22).url });
    } else {
      const c = INTL.find(x => x.k === s.country);
      c.l.forEach(([ar, en, u]) => refs.push({ t: L === "ar" ? ar : en, d: host(u), u }));
    }
    refs = refs.filter((r, i, arr) => arr.findIndex(x => x.u === r.u) === i);
    const items = asItems(), done = items.filter((_, i) => asChk.includes(i)).length;
    const land = +s.land, fl = +s.fl, cov = +s.cov;
    const area = land && cov ? (() => { const fp = land * cov / 100, tot = fp * (fl || 1), f = n => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
      return `<div class="ao-area"><div><span>${t("ao_fp")}</span><b>${f(fp)} m²</b></div><div><span>${t("ao_tot")}</span><b>${f(tot)} m²</b></div><div><span>${t("ao_far")}</span><b>${(tot / land).toFixed(2)}</b></div></div>`; })() : "";
    const sum = s.where === "ksa" ? [L === "ar" ? a.ar : a.en, s.city, t("types")[s.type], t("stages")[s.stage]] : [INTL.find(x => x.k === s.country)[L], t("types")[s.type], t("stages")[s.stage]];
    $("#asOut").innerHTML = `<div class="card ao">
      <div class="ao-h"><span class="eyebrow">${t("ao_title")}</span><div class="ao-sum">${sum.filter(Boolean).map(x => `<span>${x}</span>`).join("")}</div></div>
      ${area}
      <h4>${t("ao_refs")}</h4><div class="ao-refs">${refs.map(r => `<a href="${r.u}" target="_blank" rel="noopener" class="${r.hot ? "hot" : ""}"><b>${r.t}</b><span>${r.d}</span><i>↗</i></a>`).join("")}</div>
      <h4>${t("ao_check")} <small>${t("ao_score")(done, items.length)}</small></h4><p class="muted sm">${t("ao_hint")}</p>
      <div class="bar"><i style="width:${items.length ? done / items.length * 100 : 0}%"></i></div>
      <ul class="check ao-chk">${items.map((x, i) => `<li data-i="${i}" class="${asChk.includes(i) ? "ok" : ""}"><i>${asChk.includes(i) ? "✓" : ""}</i><span>${x}</span></li>`).join("")}</ul>
      <div class="cta"><a class="btn gold" id="asReq" target="_blank" rel="noopener" data-srv="review">${t("ao_req")} ↗</a><button class="btn ghost sm" id="asCopy">${t("ao_copy")}</button><button class="btn ghost sm" id="asPrint">${t("ao_print")}</button></div>
      <p class="note">${t("ao_ai")}</p></div>`;
    $("#asReq").href = waLink(asReport(items, true));
  }
  function asReport(items, forWa) {
    const s = asState, a = AMANAT[s.am], A = L === "ar";
    const st = STYLES.find(x => x.url === s.style);
    const L1 = [forWa ? t("wa_rev")(OFFICE[L]) : t("ao_title"), ""];
    if (s.where === "ksa") { L1.push((A ? "الأمانة: " : "Amanah: ") + (A ? a.ar : a.en)); if (s.city) L1.push((A ? "المدينة/الحي: " : "City: ") + s.city); L1.push((A ? "الطراز: " : "Style: ") + (st ? (A ? st.ar : st.en) : t("as_style_unknown"))); }
    else L1.push((A ? "الدولة: " : "Country: ") + INTL.find(x => x.k === s.country)[L]);
    L1.push((A ? "نوع المبنى: " : "Type: ") + t("types")[s.type], (A ? "الطلب: " : "Request: ") + t("stages")[s.stage]);
    if (s.land) L1.push((A ? "مساحة الأرض: " : "Plot: ") + s.land + " m²"); if (s.fl) L1.push((A ? "الأدوار: " : "Floors: ") + s.fl);
    const open = items.filter((_, i) => !asChk.includes(i));
    if (open.length) { L1.push("", A ? "بنود أحتاج التأكد منها:" : "Items I need checked:"); open.forEach(x => L1.push("• " + x)); }
    if (asFiles.length) { L1.push("", A ? "الملفات (سأرسلها هنا):" : "Files (sending here):"); asFiles.forEach(f => L1.push("📎 " + f)); }
    return L1.join("\n");
  }
  $("#asOut").addEventListener("click", e => {
    const li = e.target.closest(".ao-chk li"); if (li) { const i = +li.dataset.i; asChk = asChk.includes(i) ? asChk.filter(x => x !== i) : [...asChk, i]; store.set("asChk", asChk); asRender(); return; }
    if (e.target.id === "asCopy") { navigator.clipboard?.writeText(asReport(asItems(), false)); toast(t("copied").replace(/الرابط|Link/, L === "ar" ? "التقرير" : "Report")); }
    if (e.target.id === "asPrint") { document.body.classList.add("print-ao"); print(); setTimeout(() => document.body.classList.remove("print-ao"), 500); }
  });

  /* ---------------- journey / glossary / videos ---------------- */
  function renderJourney() { $("#journey").innerHTML = JOURNEY.map((j, i) => `<li class="reveal"><span class="jn">${String(i + 1).padStart(2, "0")}</span><div><h4>${j[L][0]}</h4><p>${j[L][1]}</p><a href="${j.u}" target="_blank" rel="noopener">${host(j.u)} ↗</a></div></li>`).join(""); }
  function renderGloss() {
    const list = GLOSSARY.filter(g => match(g[0], g[1], g[2]));
    $("#ggrid").innerHTML = list.map(g => `<div class="card gl"><b>${L === "ar" ? g[0] : g[1]}</b><em dir="auto">${L === "ar" ? g[1] : g[0]}</em><p>${g[2]}</p></div>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }
  function renderVideos() {
    $("#vgrid").innerHTML = VIDEOS.filter(v => match(v.ar[0], v.en[0], v.q)).map(v => `<a class="card vd" href="https://www.youtube.com/results?search_query=${encodeURIComponent(v.q)}" target="_blank" rel="noopener"><span class="play">▶</span><div><b>${v[L][0]}</b><span>${v[L][1]}</span><em>${t("vd_go")} ↗</em></div></a>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }
  $("#shareHub").addEventListener("click", async () => { const u = location.href.split("#")[0] + "?tab=assist#hub"; try { if (navigator.share) await navigator.share({ title: t("hb_h"), url: u }); else { await navigator.clipboard.writeText(u); toast(t("shared")); } } catch {} });


  /* ---------------- HUB ---------------- */
  let cat = "all", q = "", region = "all", saved = store.get("saved", []);
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const typeLabel = ty => ({ pdf: "PDF", site: L === "ar" ? "موقع" : "Site", platform: L === "ar" ? "منصة" : "Platform" }[ty]);
  const norm = s => (s || "").toLowerCase().replace(/[ًٌٍَُِّْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  function refCard(r) {
    const d = r[L], on = saved.includes(r.url);
    return `<div class="card ref"><div class="top"><span>${REF_CATS[r.cat].icon} ${REF_CATS[r.cat][L]}</span><span class="ty ${r.type}">${typeLabel(r.type)}</span></div>
      <h4>${d.t}</h4><p>${d.d}</p>
      <div class="act"><a class="go" href="${r.url}" target="_blank" rel="noopener">${t("open")} ↗</a><span class="dom">${host(r.url)}</span>
      <span><button class="copy" data-u="${r.url}" title="copy">⧉</button> <button class="star ${on ? "on" : ""}" data-u="${r.url}" title="save">★</button></span></div></div>`;
  }
  function renderCats() {
    $("#cats").innerHTML = [`<button data-c="all" class="${cat === "all" ? "on" : ""}">${t("all")} (${REFERENCES.length})</button>`]
      .concat(Object.entries(REF_CATS).map(([k, v]) => `<button data-c="${k}" class="${cat === k ? "on" : ""}">${v.icon} ${v[L]}</button>`)).join("");
  }
  $("#cats").addEventListener("click", e => { const c = e.target.closest("button")?.dataset.c; if (!c) return; cat = c; renderCats(); renderRefs(); });
  const match = (...s) => !q || s.some(x => norm(x).includes(norm(q)));
  function renderRefs() {
    const list = REFERENCES.filter(r => (cat === "all" || r.cat === cat) && match(r.ar.t, r.ar.d, r.en.t, r.en.d, r.url, REF_CATS[r.cat].ar, REF_CATS[r.cat].en));
    $("#rgrid").innerHTML = list.map(refCard).join("") || `<p class="note">${t("noResult")}</p>`;
    const sv = REFERENCES.filter(r => saved.includes(r.url));
    $("#sgrid2").innerHTML = sv.map(refCard).join(""); $("#savedEmpty").style.display = sv.length ? "none" : "";
  }
  const PAT = { central: "repeating-linear-gradient(45deg,#c9a66b 0 2px,transparent 2px 14px)", west: "repeating-linear-gradient(90deg,#c9a66b 0 3px,transparent 3px 12px)", east: "radial-gradient(circle,#c9a66b 2px,transparent 2.5px) 0 0/14px 14px", north: "repeating-linear-gradient(0deg,#c9a66b 0 2px,transparent 2px 12px)", south: "repeating-linear-gradient(-45deg,#c9a66b 0 2px,transparent 2px 10px),repeating-linear-gradient(45deg,#c9a66b 0 2px,transparent 2px 10px)" };
  function renderRegions() {
    const rs = ["all", "central", "west", "east", "north", "south"];
    $("#regions").innerHTML = rs.map(r => `<button data-r="${r}" class="${r === region ? "on" : ""}">${r === "all" ? t("all") : t("r_" + r)}</button>`).join("");
  }
  $("#regions").addEventListener("click", e => { const r = e.target.dataset.r; if (!r) return; region = r; renderRegions(); renderStyles(); renderAmanat(); });
  function renderStyles() {
    $("#sgrid").innerHTML = STYLES.filter(s => (region === "all" || s.region === region) && match(s.ar, s.en)).map((s, i) =>
      `<a class="card style ${s.special ? "special" : ""}" href="${s.url}" target="_blank" rel="noopener" style="--pat:${PAT[s.region]}"><span class="rg">${s.special ? "★" : String(i + 1).padStart(2, "0")} · ${t("r_" + s.region)}</span><h4>${L === "ar" ? s.ar : s.en}</h4><em>${L === "ar" ? s.en : s.ar}</em></a>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }
  function renderAmanat() {
    $("#agrid").innerHTML = AMANAT.filter(a => match(a.ar, a.en)).map(a =>
      `<a class="card am" href="${a.url}" target="_blank" rel="noopener"><span class="ic">${a.ar.replace(/^أمانة (منطقة|محافظة|المنطقة|العاصمة)?\s*/, "").trim().charAt(0)}</span><div><b>${L === "ar" ? a.ar : a.en + " Amanah"}</b><span>${host(a.url)} · ${t("r_" + a.region)}</span></div></a>`).join("") || `<p class="note">${t("noResult")}</p>`;
  }
  $("#hub").addEventListener("click", e => {
    const b = e.target.closest(".star, .copy"); if (!b) return; e.preventDefault();
    if (b.classList.contains("star")) { const u = b.dataset.u; saved = saved.includes(u) ? saved.filter(x => x !== u) : [...saved, u]; store.set("saved", saved); renderRefs(); }
    else { navigator.clipboard?.writeText(b.dataset.u); toast(t("copied")); }
  });
  $("#q").addEventListener("input", e => {
    q = e.target.value.trim(); renderRefs(); renderStyles(); renderAmanat(); renderGloss(); renderVideos();
    const cur = $(".tabs .on").dataset.tab; if (q && (cur === "saved" || cur === "assist" || cur === "journey" || cur === "tools")) setTab("links");
  });
  function setTab(k) { $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === k)); $$(".pane").forEach(p => p.classList.toggle("on", p.id === "pane-" + k)); }
  $("#tabs").addEventListener("click", e => { const k = e.target.dataset.tab; if (k) setTab(k); });

  /* ---------------- tools ---------------- */
  function calc() {
    const land = +$("#c_land").value || 0, cov = +$("#c_cov").value || 0, fl = +$("#c_fl").value || 0, an = +$("#c_an").value || 0;
    const fp = land * cov / 100, ann = fp * an / 100, tot = fp * fl + ann, far = land ? tot / land : 0, f = n => n.toLocaleString("en-US", { maximumFractionDigits: 1 });
    $("#c_out").innerHTML = `<div><span>${t("c_fp")}</span><b>${f(fp)} m²</b></div><div><span>${t("c_an")}</span><b>${f(ann)} m²</b></div><div><span>${t("c_tot")}</span><b>${f(tot)} m²</b></div><div><span>${t("c_far")}</span><b>${far.toFixed(2)}</b></div>`;
  }
  $$("#pane-tools input, #pane-tools select").forEach(i => i.addEventListener("input", () => { calc(); conv(); }));
  let chk = store.get("chk", []);
  function renderCheck() {
    const items = t("chk");
    $("#checklist").innerHTML = items.map((s, i) => `<li data-i="${i}" class="${chk.includes(i) ? "ok" : ""}"><i>${chk.includes(i) ? "✓" : ""}</i><span>${s}</span></li>`).join("");
    $("#chkbar").style.width = (chk.length / items.length * 100) + "%";
  }
  $("#checklist").addEventListener("click", e => { const li = e.target.closest("li"); if (!li) return; const i = +li.dataset.i; chk = chk.includes(i) ? chk.filter(x => x !== i) : [...chk, i]; store.set("chk", chk); renderCheck(); });
  $("#chkReset").addEventListener("click", () => { chk = []; store.set("chk", chk); renderCheck(); });
  function conv() {
    const v = +$("#u_v").value || 0, k = { m2ft2: [10.7639, "ft²"], ft2m2: [1 / 10.7639, "m²"], mft: [3.28084, "ft"], ftm: [1 / 3.28084, "m"], kNkgf: [101.972, "kgf"], mpapsi: [145.038, "psi"] }[$("#u_t").value];
    $("#u_out").textContent = (v * k[0]).toLocaleString("en-US", { maximumFractionDigits: 3 }) + " " + k[1];
  }

  /* ---------------- vCard ---------------- */
  $("#vcard").addEventListener("click", () => {
    const v = ["BEGIN:VCARD", "VERSION:3.0", "N:Idris;Mojtaba;Mohammed Abdullah;Eng.;", "FN:Eng. Mojtaba Idris", "TITLE:Architect & Urban Planner — Head of Architectural Design", "TEL;TYPE=CELL:+966506283420", "EMAIL:eng.mojtaba369@gmail.com", "URL:https://www.linkedin.com/in/mojtaba-mohammed-10b83537b", "ADR;TYPE=WORK:;;;Jeddah;;;Saudi Arabia", "END:VCARD"].join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" })); a.download = "Mojtaba_Idris.vcf"; a.click();
  });

  /* ---------------- toast ---------------- */
  function toast(m) { let el = $("#toast"); if (!el) { el = document.createElement("div"); el.id = "toast"; Object.assign(el.style, { position: "fixed", bottom: "24px", left: "50%", transform: "translateX(-50%)", background: "var(--gold)", color: "#0b1320", padding: "10px 20px", borderRadius: "30px", fontWeight: 600, zIndex: 400, transition: ".4s", opacity: 0 }); document.body.append(el); } el.textContent = m; el.style.opacity = 1; clearTimeout(el._t); el._t = setTimeout(() => el.style.opacity = 0, 1600); }

  /* ---------------- nav / scroll ---------------- */
  const secs = ["about", "projects", "experience", "services", "hub", "contact"].map(id => document.getElementById(id));
  addEventListener("scroll", () => {
    const y = scrollY; $("#nav").classList.toggle("solid", y > 40);
    $("#progress").style.width = (y / (document.documentElement.scrollHeight - innerHeight) * 100) + "%";
    let cur = ""; secs.forEach(s => { if (s.offsetTop - 140 <= y) cur = s.id; });
    $$(".links a").forEach(a => a.classList.toggle("act", a.getAttribute("href") === "#" + cur));
  }, { passive: true });
  addEventListener("mousemove", e => { const g = $("#glow"); g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px"; }, { passive: true });
  $("#menuBtn").addEventListener("click", () => $("#links").classList.toggle("open"));
  $$("#links a").forEach(a => a.addEventListener("click", () => $("#links").classList.remove("open")));
  $("#langBtn").addEventListener("click", () => { L = L === "ar" ? "en" : "ar"; store.set("lang", L); clearTimeout(ty.timer); ty = { i: 0, c: 0, del: false }; applyLang(); typeLoop(); });
  $("#themeBtn").addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; store.set("theme", theme); applyTheme(); });

  function renderAll() { renderSkills(); renderTimeline(); renderShow(); renderFilters(); renderProjects(); renderServices(); asInit(); renderJourney(); renderGloss(); renderVideos(); $("#suggestLink").href = waLink(L === "ar" ? "السلام عليكم م. مجتبى، أقترح إضافة هذا الرابط الرسمي إلى المرجع الهندسي: " : "Hello Eng. Mojtaba, I suggest adding this official link to the hub: "); $("#stImgs").dataset.count = totalImgs; renderCats(); renderRefs(); renderRegions(); renderStyles(); renderAmanat(); renderCheck(); calc(); conv(); setCap(); observeReveal(); }

  document.addEventListener("pointermove", e => { const c = e.target.closest && e.target.closest(".sv"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px"); }, { passive: true });

  /* ---------------- init ---------------- */
  applyTheme(); buildSlides(); applyLang(); gridCanvas(); typeLoop(); counters(); go(0);
  const hash = new URLSearchParams(location.search).get("tab"); if (hash) setTab(hash);
})();
