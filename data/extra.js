/* ==========================================================
   EXTRA DATA — الخدمات، رحلة الرخصة، القاموس، الفيديوهات، خارج المملكة
   ========================================================== */
window.WA = "966506283420";

/* ---------- الخدمات (كل خدمة تفتح واتساب برسالة جاهزة) ---------- */
window.SERVICES = [
  { id: "concept", ic: "✎",
    ar: { t: "تصميم الفكرة المعمارية", d: "أحوّل متطلبات المالك ومساحة الأرض إلى فكرة معمارية متكاملة: توزيع فراغات ذكي، كتلة مدروسة، وواجهة تناسب الطراز المعتمد لمنطقتك.", b: ["مساقط أولية لجميع الأدوار", "دراسة الكتلة والواجهات", "جدول مساحات ومقارنة بالمسموح"], m: "السلام عليكم م. مجتبى، أرغب في خدمة *تصميم الفكرة المعمارية* لمشروعي." },
    en: { t: "Architectural concept design", d: "I turn the owner's brief and plot into a complete concept: smart space planning, a considered massing and a facade that fits the region's approved style.", b: ["Preliminary plans for all floors", "Massing and facade study", "Area schedule vs. allowances"], m: "Hello Eng. Mojtaba, I'd like your *concept design* service for my project." } },
  { id: "mutamad", ic: "✓", hot: true,
    ar: { t: "تعديل المخططات لمطابقة منصة معتمد", d: "أراجع وأعدّل مخططاتك المعمارية (DWG / Revit) لتطابق دليل الأمانة ومعايير الطبقات والعناصر، حتى تجتاز الفحص الآلي وتحصل على شهادة مطابقة التصاميم.", b: ["تنظيف الملف وفق دليل الأمانة", "تسمية الطبقات والبلوكات والعناصر", "معالجة ملاحظات تقرير الفحص حتى الاجتياز"], m: "السلام عليكم م. مجتبى، أحتاج *تعديل مخططات لمطابقة منصة معتمد* واستخراج شهادة مطابقة التصاميم." },
    en: { t: "Drawings fixed for the Mutamad platform", d: "I review and correct your architectural drawings (DWG / Revit) to match the Amanah guide, layer and element standards, so they pass the automated check and get the design-compliance certificate.", b: ["File clean-up per the Amanah guide", "Layer, block and element naming", "Fixing check-report comments until it passes"], m: "Hello Eng. Mojtaba, I need my *drawings fixed for the Mutamad platform* to obtain the design-compliance certificate." } },
  { id: "identity", ic: "◈", hot: true,
    ar: { t: "تصميم الهوية العمرانية حسب أمانتك", d: "واجهات وملف تطبيق موجهات العمارة السعودية للطراز المعتمد في مدينتك (الحجازي الساحلي، النجدي، الطائف، ...) مع لوحة الألوان والخامات جاهزة للرفع.", b: ["واجهات بالطراز المعتمد", "ملف تطبيق الموجهات التصميمية", "لوحة الألوان والخامات"], m: "السلام عليكم م. مجتبى، أرغب في *تصميم الهوية العمرانية* وملف تطبيق موجهات العمارة السعودية لمشروعي." },
    en: { t: "Urban identity design per Amanah", d: "Facades and the Saudi Architecture guideline-application file for your city's approved style (Hejazi coastal, Najdi, Taif, ...) plus a colour & material board ready for submission.", b: ["Facades in the approved style", "Design-guideline application file", "Colour & material board"], m: "Hello Eng. Mojtaba, I'd like *urban identity design* and the Saudi Architecture guideline file for my project." } },
  { id: "viz", ic: "◐",
    ar: { t: "إظهار ثلاثي الأبعاد واقعي", d: "لقطات نهارية وليلية ومناظير جوية وفيديو بجودة تسويقية باستخدام Lumion وUnreal Engine وأدوات الذكاء الاصطناعي.", b: ["لقطات نهارية وليلية", "مناظير جوية وداخلية", "فيديو جولة عند الطلب"], m: "السلام عليكم م. مجتبى، أحتاج *إظهار ثلاثي الأبعاد* لمشروعي." },
    en: { t: "Photoreal 3D visualisation", d: "Day, night and aerial views and walkthrough videos at marketing quality with Lumion, Unreal Engine and AI tools.", b: ["Day & night renders", "Aerial and interior views", "Walkthrough video on request"], m: "Hello Eng. Mojtaba, I need *3D visualisation* for my project." } },
  { id: "bim", ic: "▦",
    ar: { t: "نمذجة Revit / BIM وتجهيز IFC", d: "تحويل مخططات AutoCAD إلى نموذج Revit منظم بمعاملات الأمانة، وتصدير IFC للفحص الآلي، مع جداول كميات ومساحات.", b: ["نموذج معماري لجميع الأدوار", "معاملات وتسميات حسب الأمانة", "تصدير IFC وجداول"], m: "السلام عليكم م. مجتبى، أحتاج *نمذجة Revit / BIM* لمشروعي." },
    en: { t: "Revit / BIM modelling & IFC", d: "Converting AutoCAD drawings into an organised Revit model with Amanah parameters, IFC export for automated checking, plus schedules.", b: ["Architectural model, all floors", "Amanah parameters & naming", "IFC export and schedules"], m: "Hello Eng. Mojtaba, I need *Revit / BIM modelling* for my project." } },
  { id: "permit", ic: "▣",
    ar: { t: "مخططات رخصة البناء على بلدي", d: "مجموعة معمارية كاملة جاهزة للرفع: مساقط وواجهات وقطاعات وجدول مساحات، مطابقة لكود البناء واشتراطات الأمانة.", b: ["المجموعة المعمارية كاملة", "مطابقة SBC والاشتراطات البلدية", "متابعة الملاحظات حتى الاعتماد"], m: "السلام عليكم م. مجتبى، أحتاج *مخططات رخصة بناء* للرفع على بلدي." },
    en: { t: "Balady building-permit drawings", d: "A complete architectural set ready for submission: plans, elevations, sections and area table, compliant with the SBC and Amanah requirements.", b: ["Full architectural set", "SBC & municipal compliance", "Follow-up until approval"], m: "Hello Eng. Mojtaba, I need *building-permit drawings* for Balady." } },
  { id: "regul", ic: "↺",
    ar: { t: "تصحيح الوضع ورفع الوضع القائم", d: "رفع المبنى القائم بالطبيعة وإعداد المخططات المعدلة ومعالجة المخالفات تمهيداً لتصحيح الوضع أو شهادة الامتثال — كما في مشروع التحلية سكوير.", b: ["رفع الوضع القائم", "مخططات معدلة", "معالجة الملاحظات"], m: "السلام عليكم م. مجتبى، أحتاج خدمة *تصحيح وضع* لمبنى قائم." },
    en: { t: "Status regularisation & as-built", d: "Surveying an existing building, preparing amended drawings and resolving violations for regularisation or the compliance certificate — as in Tahlia Square.", b: ["As-built survey", "Amended drawings", "Resolving comments"], m: "Hello Eng. Mojtaba, I need *status regularisation* for an existing building." } },
  { id: "review", ic: "⌕", hot: true,
    ar: { t: "مراجعة مخططاتك قبل الرفع", d: "أدقق مخططاتك مقابل كود البناء واشتراطات أمانتك وموجهات الطراز، وأسلّمك تقريراً بالملاحظات وطريقة معالجتها قبل أن ترفضها المنصة.", b: ["تدقيق الامتثال للكود والاشتراطات", "تقرير ملاحظات مرقّم", "اقتراحات معالجة عملية"], m: "السلام عليكم م. مجتبى، أرغب في *مراجعة مخططاتي قبل الرفع*. سأرسل الملفات هنا." },
    en: { t: "Pre-submission drawing review", d: "I check your drawings against the SBC, your Amanah's requirements and the style guidelines, and send a numbered report with fixes before the platform rejects them.", b: ["Code & requirements check", "Numbered comment report", "Practical fixes"], m: "Hello Eng. Mojtaba, I'd like a *pre-submission review* of my drawings. I'll send the files here." } },
  { id: "freelance", ic: "⇄",
    ar: { t: "دعم المكاتب الهندسية (تعاون بين المكاتب)", d: "دعم مكتبكم وقت ضغط العمل — تصميم، تعديل، إظهار، أو تجهيز ملفات الرخص — بعقد رسمي بين مكتبكم والمكتب الذي أعمل فيه، مع سرية تامة.", b: ["عقد رسمي بين المكتبين", "تسليم سريع وسرية تامة", "التزام بمعاييركم"], m: "" },
    en: { t: "Support for engineering offices (B2B)", d: "Extra capacity when your office is overloaded — design, revisions, visualisation or permit files — under a formal contract between your office and mine, fully confidential.", b: ["Formal office-to-office contract", "Fast, confidential delivery", "Works to your standards"], m: "" } },
  { id: "build", ic: "⛫",
    ar: { t: "التنفيذ والمقاولات", d: "تنفيذ مشروعك بعد التصميم عبر مؤسسة تجويد البناء للتعمير — ذراع المقاولات للمكتب — بتنسيق مباشر مع فريق التصميم لضمان مطابقة التنفيذ للمخططات المعتمدة.", b: ["إنشاء المباني السكنية والتجارية والهناجر", "الترميم الإنشائي والتشطيبات", "تنسيق التصميم مع التنفيذ حتى التسليم"], m: "" },
    en: { t: "Construction & contracting", d: "Build your project after design through Tajweed Al-Binaa Construction — the office's contracting arm — coordinated directly with the design team so construction matches approved drawings.", b: ["Residential, commercial & hangars", "Structural restoration & finishing", "Design-build coordination to handover"], m: "" } },
  { id: "planning", ic: "⌗",
    ar: { t: "التخطيط العمراني وتقسيم الأراضي", d: "دراسات المواقع والمخططات التفصيلية وتقسيم الأراضي وتوزيع الخدمات واستعمالات الأراضي — من خبرتي كمخطط حضري.", b: ["مخطط موقع عام", "تقسيم وتوزيع القطع", "دراسة استعمالات الأراضي"], m: "السلام عليكم م. مجتبى، أحتاج خدمة *تخطيط عمراني / تقسيم أراضٍ*." },
    en: { t: "Urban planning & subdivision", d: "Site studies, detailed layouts, land subdivision, services distribution and land-use — from my background as an urban planner.", b: ["Master site plan", "Plot subdivision", "Land-use study"], m: "Hello Eng. Mojtaba, I need *urban planning / land subdivision* services." } }
];

/* ---------- رحلة رخصة البناء (استرشادية) ---------- */
window.JOURNEY = [
  { ar: ["الصك والقرار المساحي", "تأكد من سريان الصك وحداثة القرار المساحي ومطابقته للطبيعة؛ منه تُستخرج الارتدادات ونسبة البناء وعدد الأدوار المسموح."], en: ["Deed & survey decision", "Check the deed is valid and the survey decision is recent and matches the site; setbacks, coverage and floors come from it."], u: "https://balady.gov.sa" },
  { ar: ["التصميم وفق الكود والاشتراطات", "صمّم وفق كود البناء السعودي والاشتراطات البلدية لنوع المبنى، وراجع متطلبات الوقاية من الحريق للاستخدام."], en: ["Design to the code", "Design to the Saudi Building Code and the municipal requirements for the building type, including fire-protection by occupancy."], u: "https://www.sbc.gov.sa" },
  { ar: ["تطبيق موجهات العمارة السعودية", "حدد الطراز المعتمد لمدينتك، وطبّق موجهاته في الواجهات، وجهّز ملف تطبيق الموجهات ولوحة الألوان والخامات."], en: ["Apply Saudi Architecture guidelines", "Identify your city's approved style, apply its guidelines to the facades and prepare the guideline file and material board."], u: "https://architsaudi.dasc.gov.sa/ar/design-guidelines" },
  { ar: ["المخططات الإنشائية والكهروميكانيكية", "مخططات إنشائية مع تقرير التربة، ومخططات الكهرباء والصحي والتكييف، منسّقة مع المعماري دون تعارضات."], en: ["Structural & MEP drawings", "Structural drawings with the soil report and coordinated MEP drawings, free of clashes with the architecture."], u: "https://www.sbc.gov.sa" },
  { ar: ["الفحص الآلي / شهادة المطابقة", "في الأمانات التي تطبّق الفحص الآلي للتصاميم (مثل جدة)، تُرفع الملفات بالمعايير المطلوبة حتى تجتاز وتصدر شهادة مطابقة التصاميم."], en: ["Automated check / compliance certificate", "Where the Amanah runs automated design checking (e.g. Jeddah), files are uploaded to its standards until they pass and the certificate is issued."], u: "https://www.jeddah.gov.sa" },
  { ar: ["الرفع على منصة بلدي", "يرفع المكتب الهندسي المؤهل الطلب على خدمة رخصة البناء، ثم تُعالج الملاحظات حتى الاعتماد وسداد الرسوم وإصدار الرخصة."], en: ["Submit on Balady", "The qualified engineering office submits the building-permit request, resolves comments, pays the fees and the permit is issued."], u: "https://balady.gov.sa/ar/all-products/10544" },
  { ar: ["الإشراف على التنفيذ", "مكتب إشراف معتمد يتابع التنفيذ وفق المخططات المعتمدة والكود، ويلتزم بموجهات الهوية في الواجهات المنفذة."], en: ["Construction supervision", "An accredited supervising office follows construction against the approved drawings, the code and the identity guidelines."], u: "https://saudieng.sa" },
  { ar: ["الإشغال وشهادة الامتثال", "بعد اكتمال التنفيذ: شهادات الإشغال والسلامة، وشهادة امتثال المباني للمباني الواقعة على الشوارع التجارية المشمولة."], en: ["Occupancy & compliance certificate", "After completion: occupancy and safety certificates, and the building-compliance certificate for buildings on covered commercial streets."], u: "https://momah.gov.sa/sites/default/files/2026-02/dlyl_ajraat_shhadt_amtthal_almbany_.pdf" }
];

/* ---------- قاموس المصطلحات ---------- */
window.GLOSSARY = [
  ["كود البناء السعودي", "Saudi Building Code (SBC)", "مجموعة الأكواد الملزمة للتصميم والتنفيذ في المملكة، ومنها SBC 201 (العام) و1101/1102 (السكني)."],
  ["القرار المساحي", "Survey decision", "وثيقة تحدد أبعاد القطعة وحدودها ومساحتها على الطبيعة وفق المخطط المعتمد."],
  ["الصك", "Title deed", "وثيقة إثبات الملكية العقارية."],
  ["نسبة البناء", "Building coverage", "نسبة مسطح الدور الأرضي إلى مساحة الأرض."],
  ["معامل البناء", "Floor Area Ratio (FAR)", "إجمالي المسطحات المبنية مقسوماً على مساحة الأرض."],
  ["الارتداد", "Setback", "المسافة الإلزامية بين حد الملكية وخط البناء."],
  ["الملحق العلوي", "Roof annex", "بناء جزئي على السطح بنسبة محددة من مسطح الدور الذي تحته."],
  ["الطراز المعماري", "Architectural style", "أحد طرز العمارة السعودية الـ19 المعتمدة حسب المنطقة."],
  ["الموجهات التصميمية", "Design guidelines", "قواعد تطبيق الطراز: الكتلة، الفتحات، الزخارف، الألوان والخامات."],
  ["الروشان", "Rawshan", "مشربية خشبية بارزة مميزة للعمارة الحجازية."],
  ["المشربية", "Mashrabiya", "شبك خشبي للتهوية والخصوصية."],
  ["الطابع العمراني", "Urban character", "الصورة البصرية المميزة لمنطقة أو مدينة."],
  ["رخصة البناء", "Building permit", "الترخيص النظامي لبدء أعمال البناء."],
  ["تصحيح الوضع", "Status regularisation", "معالجة وضع مبنى قائم مخالف أو غير مرخص."],
  ["شهادة الامتثال", "Compliance certificate", "شهادة تؤكد التزام المبنى القائم بالاشتراطات، خاصة على الشوارع التجارية."],
  ["شهادة الإشغال", "Occupancy certificate", "شهادة صلاحية المبنى للاستخدام بعد التنفيذ."],
  ["المكتب المصمم", "Design office", "المكتب الهندسي المؤهل المسؤول عن المخططات."],
  ["المكتب المشرف", "Supervising office", "المكتب المسؤول عن الإشراف على التنفيذ وفق المعتمد."],
  ["الاستخدام / الإشغال", "Occupancy group", "تصنيف المبنى حسب استخدامه (سكني، تجاري، صناعي...)."],
  ["مخرج الطوارئ", "Means of egress", "مسار آمن ومستمر للخروج من المبنى عند الطوارئ."],
  ["مسافة الوصول للمخرج", "Travel distance", "أقصى مسافة يقطعها الشخص للوصول إلى مخرج."],
  ["الوصول الشامل", "Universal access", "تصميم يتيح استخدام المبنى لذوي الإعاقة وكبار السن."],
  ["العزل الحراري", "Thermal insulation", "متطلبات كفاءة الطاقة في الغلاف الخارجي (SBC 601/602)."],
  ["نمذجة معلومات البناء", "BIM", "نموذج رقمي ثلاثي الأبعاد غني بالبيانات للمبنى طوال دورة حياته."],
  ["IFC", "Industry Foundation Classes", "صيغة مفتوحة لتبادل نماذج BIM بين البرامج والمنصات."],
  ["كشف التعارضات", "Clash detection", "اكتشاف تعارض العناصر بين التخصصات قبل التنفيذ."],
  ["LOD", "Level of Development", "مستوى تفصيل واعتمادية عناصر النموذج."],
  ["تقرير التربة", "Geotechnical report", "دراسة خصائص التربة لتصميم الأساسات."],
  ["المسقط الأفقي", "Floor plan", "رسم أفقي يوضح توزيع الفراغات في دور."],
  ["الواجهة", "Elevation", "رسم يوضح المظهر الخارجي لجهة من المبنى."],
  ["القطاع", "Section", "رسم رأسي يقطع المبنى ليظهر الارتفاعات والطبقات."],
  ["الموقع العام", "Site plan", "رسم يوضح المبنى داخل حدود الأرض والشوارع والمواقف."],
  ["جدول المساحات", "Area schedule", "حصر مسطحات كل دور ومقارنتها بالمسموح."],
  ["لوحة الألوان والخامات", "Colour & material board", "لوحة توضح الألوان والمواد المعتمدة للواجهات."],
  ["الدور الميزانين", "Mezzanine", "دور وسيط جزئي داخل ارتفاع دور."],
  ["المخطط التفصيلي", "Detailed layout plan", "مخطط تقسيم الأراضي واستعمالاتها وشبكة الطرق."]
];

/* ---------- فيديوهات تعليمية (روابط بحث يوتيوب تبقى محدثة دائماً) ---------- */
window.VIDEOS = [
  { ic: "▶", ar: ["شرح كود البناء السعودي", "مقدمة وأجزاء الكود وكيف تقرأه"], en: ["Saudi Building Code explained", "Overview and how to read it"], q: "شرح كود البناء السعودي SBC" },
  { ic: "▶", ar: ["رخصة البناء على منصة بلدي", "خطوات الطلب والمرفقات والملاحظات"], en: ["Building permit on Balady", "Steps, attachments and comments"], q: "شرح اصدار رخصة بناء منصة بلدي" },
  { ic: "▶", ar: ["موجهات العمارة السعودية", "تطبيق الطرز الـ19 وملف الموجهات"], en: ["Saudi Architecture guidelines", "Applying the 19 styles"], q: "موجهات العمارة السعودية شرح تطبيق" },
  { ic: "▶", ar: ["العمارة الحجازية", "الرواشين والكتلة والتفاصيل"], en: ["Hejazi architecture", "Rawashin, massing and details"], q: "العمارة الحجازية الرواشين تصميم" },
  { ic: "▶", ar: ["شهادة امتثال المباني", "المتطلبات والإجراءات"], en: ["Building compliance certificate", "Requirements and steps"], q: "شهادة امتثال المباني بلدي شرح" },
  { ic: "▶", ar: ["الفحص الآلي للمخططات BIM", "تجهيز الملفات للفحص الآلي في الأمانات"], en: ["Automated BIM checking", "Preparing files for Amanah checks"], q: "منصة معتمد امانة جدة فحص المخططات BIM" },
  { ic: "▶", ar: ["Revit معماري بالعربي", "من الصفر حتى الإخراج"], en: ["Revit architecture (Arabic)", "From zero to sheets"], q: "دورة ريفيت معماري كاملة بالعربي" },
  { ic: "▶", ar: ["AutoCAD للمعماريين", "رسم ومعايير الطبقات"], en: ["AutoCAD for architects", "Drafting and layer standards"], q: "دورة اوتوكاد معماري كاملة بالعربي" },
  { ic: "▶", ar: ["Lumion إظهار واقعي", "إضاءة وخامات ولقطات"], en: ["Lumion photoreal rendering", "Lighting, materials, shots"], q: "شرح لوميون اظهار معماري احترافي" },
  { ic: "▶", ar: ["Unreal Engine للمعماريين", "Twinmotion وUnreal للإظهار"], en: ["Unreal Engine for architects", "Real-time visualisation"], q: "unreal engine architecture visualization tutorial" },
  { ic: "▶", ar: ["الدفاع المدني ومنصة سلامة", "اشتراطات الحماية من الحريق"], en: ["Civil Defense & Salama", "Fire-protection requirements"], q: "اشتراطات الدفاع المدني منصة سلامة شرح" },
  { ic: "▶", ar: ["الذكاء الاصطناعي في العمارة", "أدوات تسرّع التصميم والإظهار"], en: ["AI in architecture", "Tools that speed up design"], q: "الذكاء الاصطناعي في التصميم المعماري" },
  { ic: "▶", ar: ["حساب مسطحات البناء", "نسبة البناء والملاحق والارتدادات"], en: ["Built-up area calculation", "Coverage, annexes, setbacks"], q: "حساب مسطحات البناء نسبة البناء الملحق" },
  { ic: "▶", ar: ["اختبار الهيئة السعودية للمهندسين", "الاعتماد المهني والاختبار"], en: ["SCE accreditation exam", "Professional accreditation"], q: "اختبار الاعتماد المهني الهيئة السعودية للمهندسين" }
];

/* ---------- خارج المملكة ---------- */
window.INTL = [
  { k: "ae-dxb", ar: "الإمارات — دبي", en: "UAE — Dubai", l: [
    ["منشورات اشتراطات البناء — بلدية دبي", "Building regulation publications — Dubai Municipality", "https://www.dm.gov.ae/municipality-business/building-publications/"],
    ["خطوات رخصة البناء — بلدية دبي", "Building permit steps — Dubai Municipality", "https://dm.gov.ae/building-permit-steps/"]] },
  { k: "ae-auh", ar: "الإمارات — أبوظبي وبقية الإمارات", en: "UAE — Abu Dhabi & other emirates", l: [
    ["أكواد الإمارات (ICC) — كل إمارة لها كودها", "UAE codes overview (ICC) — each emirate enforces its own", "https://www.iccsafe.org/international/global-building-codes/united-arab-emirates/"]] },
  { k: "gcc", ar: "قطر / الكويت / البحرين / عُمان", en: "Qatar / Kuwait / Bahrain / Oman", l: [
    ["أداة الأكواد العالمية: كود كل دولة ومصدره الرسمي (ICC)", "Global Building Codes tool: each country's code & source (ICC)", "https://www.iccsafe.org/about/overview/international-code-adoption-tool/"]] },
  { k: "other", ar: "دولة أخرى", en: "Another country", l: [
    ["أداة الأكواد العالمية حسب الدولة (ICC)", "Global Building Codes tool by country (ICC)", "https://www.iccsafe.org/about/overview/international-code-adoption-tool/"],
    ["مجلس الكود الدولي ICC (IBC وغيرها)", "International Code Council (IBC etc.)", "https://www.iccsafe.org"],
    ["ISO 19650 — إدارة معلومات BIM", "ISO 19650 — BIM information management", "https://www.iso.org/standard/68078.html"]] }
];

/* ==========================================================
   OFFICE — الجهة المرخصة التي تُقدَّم الخدمات من خلالها
   عند الانتقال لجهة جديدة: عدّل الاسم والأرقام هنا فقط.
   cr = رقم السجل التجاري · lic = رقم ترخيص المكتب الهندسي (يظهران فقط إذا عُبئا)
   contracting = true يُظهر خدمة التنفيذ (قسم المقاولات) عند موافقة المكتب
   ========================================================== */
window.OFFICE = {
  ar: { name: "مكتب المرحلة الأولى للاستشارات الهندسية", short: "مكتب المرحلة الأولى", city: "جدة", role: "مدير قسم التصميم المعماري" },
  en: { name: "First Phase Office for Engineering Consultants", short: "First Phase Office", city: "Jeddah", role: "Head of Architectural Design" },
  wa: "966506283420",
  cr: "4030415206", lic: "5100001025",
  phone: "+966 12 612 4414", email: "office@firstphase.net", web: "https://firstphase.net/",
  addr: { ar: "عمرو بن أبي وقاص، حي الرحمانية، جدة 23763", en: "Amr Ibn Abi Waqqas St, Al-Rahmaniyah, Jeddah 23763" },
  contracting: true,
  contractor: { ar: "مؤسسة تجويد البناء للتعمير", en: "Tajweed Al-Binaa Construction Est.", web: "https://taajweed.com/" }
};

/* ==========================================================
   PARTNERS — مساحات الشركاء/الرعاة (مقاولون، موردون...)
   لا تُعرض إلا إذا أُضيفت عناصر هنا. ضعها فقط بعد عقد رسمي عبر جهة مرخصة.
   مثال:
   { ar:{n:"قسم المقاولات — مكتب المرحلة الأولى", d:"تنفيذ الفلل والمباني السكنية"}, en:{n:"...", d:"..."},
     url:"https://...", wa:"9665xxxxxxx", tag:"contracting", sponsored:true }
   ========================================================== */
window.PARTNERS = [
  { ar: { n: "مؤسسة تجويد البناء للتعمير", d: "شريك التنفيذ — إنشاء المباني السكنية والتجارية، الهناجر، الترميم الإنشائي والتشطيبات. التواصل عبر م. مجتبى." },
    en: { n: "Tajweed Al-Binaa Construction", d: "Construction partner — residential & commercial buildings, hangars, structural restoration and finishing. Contact via Eng. Mojtaba." },
    viaMe: true, tag: "contracting", sponsored: false }
];

/* ==========================================================
   ADS — إعلانات Google AdSense (معطلة حتى يُفعَّل حساب باسم الجهة المرخصة)
   client = "ca-pub-XXXXXXXXXXXXXXXX" · slots = أرقام الوحدات الإعلانية
   ========================================================== */
window.ADS = { client: "", slots: { hub: "", projects: "" }, showAdvertiseCTA: false };
