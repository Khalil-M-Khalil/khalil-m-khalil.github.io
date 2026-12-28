/* ==========================================================================
   KHALIL KHALIL — PORTFOLIO BILINGUAL ENGINE (EN / AR RTL)
   Non-destructive DOM translation preserving all markup, SVGs, analytics,
   lightbox hooks, and security triage modal state.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'khalil_portfolio_lang_v1';
  var originals = new WeakMap();
  var attrOriginals = new WeakMap();
  var mutatedNodes = new Set();

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function norm(str) {
    return (str || '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\u00A0/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&rarr;/g, '→')
      .replace(/&larr;/g, '←')
      .replace(/\s+/g, ' ')
      .replace(/>\s+</g, '><')
      .trim();
  }

  function snapshotEl(el) {
    if (!originals.has(el)) {
      originals.set(el, el.innerHTML);
    }
    mutatedNodes.add(el);
  }

  function snapshotAttr(el, attr) {
    var map = attrOriginals.get(el);
    if (!map) {
      map = {};
      attrOriginals.set(el, map);
    }
    if (!(attr in map)) {
      map[attr] = el.getAttribute(attr);
    }
    mutatedNodes.add(el);
  }

  function restoreEl(el) {
    if (originals.has(el)) {
      el.innerHTML = originals.get(el);
    }
    var map = attrOriginals.get(el);
    if (map) {
      Object.keys(map).forEach(function (attr) {
        if (map[attr] === null) el.removeAttribute(attr);
        else el.setAttribute(attr, map[attr]);
      });
    }
  }

  /* Mark horizontal-arrow SVGs so CSS flips them cleanly in RTL */
  function markDirectionalSvgs() {
    var svgs = document.querySelectorAll('a svg, button svg, .card-link svg, .case-link svg');
    svgs.forEach(function (svg) {
      var html = svg.innerHTML || '';
      if (
        html.indexOf('M5 12h14') !== -1 ||
        html.indexOf('m12 5 7 7') !== -1 ||
        html.indexOf('M13 5l7 7') !== -1 ||
        html.indexOf('M9 18l6-6') !== -1 ||
        html.indexOf('M15 18l-6-6') !== -1 ||
        html.indexOf('polyline points="9 18 15 12 9 6"') !== -1 ||
        html.indexOf('polyline points="15 18 9 12 15 6"') !== -1
      ) {
        svg.classList.add('icon-flip-rtl');
      }
    });
  }

  /* ========================================================================
     COMPLETE VERBATIM DICTIONARY (EN -> AR)
     ======================================================================== */
  var RAW_DICT = {
    /* --- Shared Brand, Nav & Common UI --- */
    'Khalil Khalil': 'خليل خليل',
    'Khalil Mohammad Khalil': 'خليل محمد خليل',
    'Home': 'الرئيسية',
    'Overview': 'نظرة عامة',
    'Paths': 'المسارات',
    'Protocols': 'البروتوكولات',
    'Courses': 'الكورسات',
    'Contact': 'تواصل',
    'Creative': 'الإبداعي',
    'Creative & Cinema': 'الإبداعي والسينما',
    'AI Solutions': 'الحلول التقنية',
    'AI Systems & Software': 'أنظمة الذكاء الاصطناعي والبرمجيات',
    'Graphic & Brand': 'التصميم الغرافيكي',
    'Graphic Design & Motion': 'التصميم الغرافيكي والموشن',
    'Software, AI & Security': 'البرمجيات، AI والأمن',
    'Software, AI & Security →': 'البرمجيات، AI والأمن ←',
    'Software & AI →': 'البرمجيات و AI ←',
    '← Design': '→ التصميم',
    '← Design & Motion': '→ التصميم والموشن',
    'Explore Design Work': 'استكشف أعمال التصميم',
    'Explore Software & Security': 'استكشف البرمجيات والأمن',
    'GRAPHIC DESIGN · BRANDING · MOTION': 'التصميم الغرافيكي · الهوية · الموشن',
    'Graphic Design, Branding & Motion': 'التصميم الغرافيكي، الهوية والموشن',
    'Strategic graphic design, Arabic calligraphy logo systems, visual identities, kinetic motion, UI design, and AI hybrid filmmaking.':
      'تصميم غرافيكي استراتيجي، شعارات خط عربي، هويات بصرية متكاملة، موشن جرافيك، واجهات استخدام، وصناعة أفلام هجينة بالذكاء الاصطناعي.',
    'Graphic Design': 'تصميم غرافيكي',
    'Brand Identity': 'هوية بصرية',
    'Motion Graphics': 'موشن جرافيك',
    'SOFTWARE · AI SYSTEMS · CYBERSECURITY': 'البرمجيات · أنظمة AI · الأمن السيبراني',
    'Shipped Windows & web software (C#/.NET, Python, WebGL), modular AI engineering (USDS), prompt workflows, and digital forensics & security research.':
      'برمجيات وتطبيقات منشورة لويندوز والويب (C#/.NET, Python, WebGL)، هندسة أنظمة AI معيارية (USDS)، مسارات أوامر، وأبحاث أمن سيبراني وتحقيق رقمي.',
    'Software Dev': 'تطوير البرمجيات',
    'Software Development': 'تطوير البرمجيات',
    'Cybersecurity': 'الأمن السيبراني',
    'Cybersecurity Research': 'أبحاث الأمن السيبراني',
    'Graphic & Brand Designer · Software, AI & Security': 'مصمم غرافيك وهويات · برمجيات وذكاء اصطناعي وأمن سيبراني',
    "I'm <strong>Khalil Mohammad Khalil</strong> (Khalil Khalil), based in Syria and working with founders across the Arab world and internationally. I specialize across two disciplines: <strong>Graphic Design, Branding & Motion</strong> (including AI cinema), and <strong>Software, AI Systems & Cybersecurity</strong> — shipping desktop/web software, modular AI workflows, and digital forensics tools.":
      'أنا <strong>خليل محمد خليل</strong> (خليل خليل)، مقيم في سوريا وأعمل مع شركات ومؤسسين في العالم العربي ودولياً. أتخصص في مسارين واضحين: <strong>التصميم الغرافيكي، الهوية البصرية والموشن</strong> (مع سينما الذكاء الاصطناعي)، و<strong>البرمجيات، أنظمة الذكاء الاصطناعي والأمن السيبراني</strong> — وتطوير تطبيقات سطح المكتب والويب ومسارات AI وأدوات التحقيق الرقمي.',
    'AI & Software →': 'الأنظمة والبرمجيات ←',
    'AI Systems & Software →': 'أنظمة الذكاء الاصطناعي والبرمجيات ←',
    'Explore AI Systems': 'استكشف الأنظمة والبرمجيات',
    'AI Solutions →': 'الحلول التقنية ←',
    'AI Solutions & Tools →': 'الحلول التقنية والأدوات ←',
    'AI solutions page →': 'صفحة الحلول التقنية ←',
    '← Creative': '→ المسار الإبداعي',
    '← Creative & Cinema': '→ الإبداعي والسينما',
    'Work': 'الأعمال',
    'Selected Work': 'أعمال مختارة',
    'Web & UI': 'الويب والواجهات',
    'Motion': 'الموشن',
    'Film': 'الأفلام',
    'Photography': 'التصوير',
    'Services': 'الخدمات',
    'Process': 'منهجية العمل',
    'Numbers': 'الأرقام',
    'About': 'نبذة عني',
    'Capabilities': 'القدرات',
    'Research': 'الأبحاث',
    'Recognition': 'التكريمات',
    'Certificates': 'الشهادات',
    'Certifications': 'الشهادات المهنية',
    'Projects': 'المشاريع',
    'Testimonials': 'آراء العملاء',
    'Triage': 'التشخيص الأمني',
    'Get in touch': 'تواصل معي',
    'Contact me': 'تواصل معي',
    'Direct Channels': 'قنوات التواصل المباشر',
    'View CV': 'عرض السيرة الذاتية',
    'Creative CV': 'السيرة الإبداعية',
    'Technical CV': 'السيرة التقنية',
    'View Resume': 'عرض السيرة الذاتية',
    'Download CV': 'تحميل السيرة الذاتية',
    'View proof': 'عرض الإثبات',
    'Open': 'فتح',
    'Message': 'مراسلة',
    'View': 'عرض',
    'Get In Touch': 'تواصل معي',
    "Let's <span class=\"serif\">connect.</span>": 'لنتواصل <span class="serif">معاً.</span>',
    "Let’s <span class=\"serif\">connect.</span>": 'لنتواصل <span class="serif">معاً.</span>',
    'connect.': 'معاً.',
    'LinkedIn': 'لينكدإن',
    'GitHub': 'جيت هب',
    'Instagram': 'إنستغرام',
    'Facebook': 'فيسبوك',
    'WhatsApp': 'واتساب',
    'Available for Remote & International Work': 'متاح للعمل عن بُعد ومشاريع دولية',
    'Available for Freelance & Full-Time': 'متاح للعمل الحر أو بدوام كامل',

    /* ======================================================================
       PAGE 1: INDEX.HTML (Landing Hub)
       ====================================================================== */
    'AI Solutions Builder & Visual Designer': 'مطور حلول ذكاء اصطناعي ومصمم بصري',
    'I build <span class="nowrap">AI-powered</span> products, <br class="desk-br"><span class="serif">and the brand systems behind them.</span>':
      'أبني منتجات مدعومة <span class="nowrap">بالذكاء الاصطناعي،</span> <br class="desk-br"><span class="serif">والأنظمة الإبداعية التي تقف خلفها.</span>',
    "I'm <strong>Khalil Mohammad Khalil</strong> (Khalil Khalil), based in Syria and working with founders across the Arab world and internationally. I build across two areas: Brand Identity & Generative Film, and AI-Assisted Software Delivery, turning practical problems into shipped tools through structured LLM workflows and rapid prototyping.":
      'أنا <strong>خليل محمد خليل</strong> (خليل خليل)، مقيم في سوريا وأعمل مع مؤسسين وشركات في العالم العربي وحول العالم. أجمع بين مجالين متكاملين: تصميم الهويات البصرية والسينما بالذكاء الاصطناعي، وهندسة وتطوير البرمجيات المدعومة بالذكاء الاصطناعي عبر مسارات LLM المهيكلة والنمذجة السريعة.',
    'Choose your path': 'اختر مسارك',
    'AI & CREATIVE': 'ذكاء اصطناعي وإبداع',
    'Tools': 'أدوات',
    'Workflows': 'مسارات عمل',
    'Identity': 'هوية بصرية',
    'Explore Paths': 'استكشاف المسارات',
    'Select a Path': 'اختيار المسار',
    'Two disciplines. <span class="serif">One standard.</span>': 'تخصصان متكاملان. <span class="serif">بمعيار واحد.</span>',
    'Choose a direction below to explore focused case studies, live systems, verified credentials, and client work.':
      'اختر المسار المناسب أدناه لاستعراض دراسات الحالة، الأنظمة البرمجية المنشورة، الشهادات الموثّقة، وأعمال العملاء.',

    'PATH 01': 'المسار 01',
    'BRAND DESIGN & AI FILM': 'تصميم العلامات التجارية وأفلام AI',
    'Brand architecture, Arabic calligraphy logo systems, kinetic motion, and AI hybrid filmmaking combining on-location camera direction with generative video.':
      'هندسة العلامات التجارية، أنظمة شعارات الخط العربي، الموشن التايبوغرافي، وصناعة أفلام الذكاء الاصطناعي الهجينة التي تدمج التصوير الميداني مع الفيديو التوليدي.',
    'AI Hybrid Film': 'أفلام AI الهجينة',
    'Brand Architecture': 'هندسة الهوية',
    'Kinetic Motion': 'موشن جرافيك',
    'Visual Design': 'تصميم بصري',
    'Explore creative work': 'استكشف الأعمال الإبداعية',

    'PATH 02': 'المسار 02',
    'AI SOLUTIONS & ENGINEERING': 'هندسة وحلول الذكاء الاصطناعي',
    'AI Systems & Software': 'أنظمة الذكاء الاصطناعي والبرمجيات',
    'Phase-gated modular AI engineering (USDS), citation-grounded prompt workflows, shipped Windows & web apps, and digital forensics.':
      'منظومات تطوير مهيكلة بالذكاء الاصطناعي (USDS)، مسارات أوامر موثّقة بالمصادر، برمجيات ويندوز وويب منشورة، والتحقيق الجنائي الرقمي.',
    'USDS (73 Skills)': 'منظومة USDS (73 مهارة)',
    'USDS · 73 Modular Skills': 'USDS · 73 مهارة معيارية',
    'AI SOLUTIONS & SOFTWARE': 'حلول الذكاء الاصطناعي والبرمجيات',
    'AI & Software Tools': 'أدوات الذكاء الاصطناعي والبرمجيات',
    'AI-assisted desktop and web tools, citation-grounded prompt workflows, rapid prototyping, and digital forensics.':
      'أدوات سطح مكتب وتطبيقات ويب مدعومة بالذكاء الاصطناعي، مسارات أوامر موثّقة بالمصادر، نمذجة سريعة، والتحقيق الجنائي الرقمي.',
    'AI Solutions Builder': 'تطوير حلول AI',
    'Citation-Grounded AI': 'ذكاء اصطناعي موثّق',
    'Desktop & Web Tools': 'أدوات سطح مكتب وويب',
    'Digital Forensics': 'التحقيق الرقمي',
    'Explore AI solutions': 'استكشف الحلول التقنية',

    /* Index Marquee & Protocols */
    'AI Hybrid Filmmaking': 'صناعة أفلام AI الهجينة',
    'Logic-Flaw Triage': 'تحليل الثغرات المنطقية',
    'Prompt Workflows': 'هندسة مسارات الأوامر',
    'Prompt Engineering': 'هندسة الأوامر',
    'Workflow Automation': 'أتمتة سير العمل',
    'Agentic Workflows': 'أنظمة الوكلاء الأذكياء',
    'Rapid Prototyping': 'النمذجة السريعة',
    'Account Recovery': 'استعادة الحسابات',
    'Remotion Compositing': 'الدمج البرمجي (Remotion)',
    'Creative Direction': 'الإدارة الإبداعية',
    'Visual Storytelling': 'السرد البصري',

    'Modular AI Engineering & Open-Source Protocols': 'هندسة الذكاء الاصطناعي المعيارية والبروتوكولات المفتوحة',
    'Repeatable AI systems <span class="serif">grounded in evidence.</span>':
      'أنظمة ذكاء اصطناعي <span class="serif">مبنية على الأدلة والهيكلة.</span>',
    'Platform-independent skills ecosystems, phase-gated validation frameworks, and structured LLM workflows built to enforce verification, modularity, and zero-fabrication evidence gates.':
      'منظومات مهارات مستقلة عن المنصات، أطر تحقق قائمة على المراحل، ومسارات عمل مهيكلة لنماذج اللغة تفرض التحقق والاعتمادية ومنع التلفيق.',
    'Prompt Engineering & Open-Source AI': 'هندسة الأوامر والذكاء الاصطناعي مفتوح المصدر',
    'Repeatable AI protocols <span class="serif">grounded in evidence.</span>':
      'بروتوكولات ذكاء اصطناعي <span class="serif">مبنية على الأدلة.</span>',
    'Open-source validation frameworks and structured prompt workflows designed to steer Large Language Models (LLMs) toward citation-backed research, step-by-step verification, and explicit uncertainty flags.':
      'أطر تحقق مفتوحة المصدر ومسارات عمل منظمة لتوجيه النماذج اللغوية الكبيرة (LLMs) نحو أبحاث موثّقة بالمصادر، تحقق خطوة بخطوة، وتنبيه صريح عند عدم اليقين.',
    '01 / PROMPT WORKFLOWS': '01 / مسارات الأوامر',
    'Citation-grounded analysis': 'تحليل موثّق بالمصادر',
    'Structured prompt constraints requiring step-by-step reasoning, referenced sources, verified salary ranges, and dated market feasibility checks.':
      'قيود أوامر مهيكلة تُلزم النموذج بالتفكير المتسلسل، إرفاق المصادر، الرواتب الموثّقة، وفحص جدوى السوق بتواريخ محدثة.',
    '02 / AGENTIC WORKFLOWS': '02 / مسارات الوكلاء الأذكياء',
    'USDS Modular Skills Ecosystem': 'منظومة المهارات المعيارية (USDS)',
    '73 approved phase-gated skills (15 Core + 58 Specialized across 5 domains), 21 templates, and automated CI validation — built in plain Markdown & YAML.':
      '73 مهارة معتمدة بمراحل وبوابات فحص (15 أساسية + 58 متخصصة عبر 5 مجالات)، 21 قالباً، وفحص آلي عبر CI — مبنية بالكامل بصيغة Markdown و YAML.',
    'Modular skill system': 'نظام مهارات معياري',
    'Reusable XML and Markdown specs built for AI coding assistants, Anthropic Claude workflows, and modern IDEs.':
      'مواصفات قابلة لإعادة الاستخدام بصيغتي XML و Markdown مبنية لمساعدي البرمجة الأذكياء وتطبيقات Claude وبيئات التطوير الحديثة.',
    '03 / FLAGS UNCERTAINTY': '03 / كشف عدم اليقين',
    'Repeatable, schema-checked outputs': 'مخرجات متكررة ومفحوصة بالبنية',
    'Replaces unverified guesswork with repeatable research workflows, source-check prompts, structured rubrics, and explicit uncertainty flags.':
      'يستبدل التخمين العشوائي بمسارات بحث قابلة للتكرار، معايير تقييم واضحة، وتنبيهات صريحة لأي معلومة غير مؤكدة.',

    'VERIFIED RESEARCH REPOSITORIES': 'مستودعات أبحاث موثّقة',
    'Engineered and archived over 100 comprehensive research roadmaps, feasibility blueprints, and technical syllabi using open-source agentic protocols.':
      'تصميم وأرشفة أكثر من 100 خارطة طريق بحثية شاملة، مخططات جدوى، ومناهج تقنية باستخدام بروتوكولات وكلاء ذكاء اصطناعي مفتوحة المصدر.',
    'FLAGSHIP OPEN-SOURCE ECOSYSTEM · v1.0.0': 'المنظومة المفتوحة المصدر الرئيسية · v1.0.0',
    'Universal Structured Development System (USDS)': 'منظومة التطوير المهيكل الشاملة (USDS)',
    'Platform-independent, phase-gated AI engineering methodology (MIT License): 73 approved skills, 21 canonical templates, Mode 1–4 governance, 14 ADRs, and automated CI validation (1,291 structural checks + 13/13 negative-path defect tests).':
      'منهجية تطوير بالذكاء الاصطناعي مستقلة عن المنصات وقائمة على المراحل والأدلة برخصة MIT: تضم 73 مهارة معتمدة، و21 قالباً قياسياً، وحوكمة Mode 1–4، و14 قراراً معمارياً (ADR)، وفحص CI آلي (1,291 فحصاً بنيوياً + 13/13 اختبار مسارات سلبية).',
    'USDS on GitHub': 'USDS على GitHub',
    'Career Protocol': 'بروتوكول المسار المهني',
    'App Validation': 'فحص أفكار التطبيقات',
    '21 Templates': '21 قالباً قياسياً',
    'Phase-Gated CI': 'فحص CI عبر المراحل',
    'FEATURED OPEN-SOURCE FRAMEWORK': 'إطار عمل مفتوح المصدر مميز',
    'Market-Driven Career Roadmap Protocol': 'بروتوكول خارطة المسار المهني المبني على السوق',
    'An open-source AI skill framework engineered to evaluate technological viability, verify real-world market metrics, and synthesize multi-tier career progression blueprints.':
      'إطار مهارات ذكاء اصطناعي مفتوح المصدر مصمم لتقييم الجدوى التقنية، فحص مؤشرات السوق الفعلية، وبناء خطط تدرج مهني دقيقة.',
    'Protocol on GitHub': 'البروتوكول على GitHub',
    'App Validation Protocol': 'بروتوكول فحص أفكار التطبيقات',
    'Core Research Domains': 'مجالات البحث الأساسية',
    'Chain-of-Thought (CoT)': 'سلسلة التفكير المنطقي (CoT)',
    'Citation Grounding': 'التوثيق بالمصادر',
    'Flags Uncertainty': 'تمييز حالات عدم اليقين',
    'Structured JSON/XML': 'هيكلة JSON/XML',
    'Interested in collaborating on open prompt protocols, AI-assisted tools, or workflow consulting?':
      'هل ترغب بالتعاون في بروتوكولات الأوامر المفتوحة، الأدوات المدعومة بالذكاء الاصطناعي، أو استشارات الأتمتة؟',
    'Discuss Collaboration': 'ناقش مشروعاً مشتركاً',
    'Have a project in mind, need an AI-assisted tool or brand identity, or want help resolving a social media account issue? I work remotely across Syria, the Gulf, the wider Arab world, and internationally.':
      'لديك مشروع، تحتاج أداة ذكاء اصطناعي أو هوية بصرية متكاملة، أو مساعدة في مشكلة أمنية لحسابك؟ أعمل عن بُعد مع عملاء في سوريا، الخليج، العالم العربي، ودولياً.',

    /* ======================================================================
       PAGE 2: TECHNICAL.HTML
       ====================================================================== */
    'AI Solutions Builder & Rapid Prototyping': 'مطور حلول ذكاء اصطناعي والنمذجة السريعة',
    'AI Systems, Software & Security Research': 'أنظمة الذكاء الاصطناعي، البرمجيات والأبحاث الأمنية',
    'Software Developer · AI Systems & Cybersecurity Researcher': 'مطور برمجيات · أنظمة الذكاء الاصطناعي والأمن السيبراني',
    'Shipped software, <br class="desk-br">structured AI systems, <br class="desk-br"><span class="serif">& security research.</span>':
      'برمجيات منشورة، <br class="desk-br">أنظمة ذكاء اصطناعي مهيكلة، <br class="desk-br"><span class="serif">وأبحاث أمن سيبراني.</span>',
    "I'm <strong>Khalil Mohammad Khalil</strong> (Khalil Khalil). Combining a legal background from Al Hawash Private University (HPU) with Computer Science studies at University of the People (UoPeople; English CEFR B2+ certified), I develop desktop and web software (C#/.NET on the Microsoft Store, Python, WebGL), architect modular AI systems (USDS), build citation-grounded prompt pipelines, and conduct digital forensics & cybersecurity research.":
      'أنا <strong>خليل محمد خليل</strong> (خليل خليل). أجمع بين الخلفية القانونية من جامعة الحواش الخاصة (HPU) ودراسة علوم الحاسوب في جامعة الشعب الأمريكية (UoPeople — مع شهادة إنجليزية بمستوى CEFR B2+)، وأطوّر برمجيات سطح مكتب وويب (C#/.NET على متجر مايكروسوفت، Python، WebGL)، وأبني أنظمة ذكاء اصطناعي معيارية (USDS)، ومسارات أوامر موثّقة بالمصادر، وأبحاث تحقيق جنائي رقمي وأمن سيبراني.',
    'Desktop & Web Software Development': 'تطوير برمجيات سطح المكتب والويب',
    'Developing focused desktop applications and web suites across Python, C# / .NET (certified and published on the Microsoft Store), WebGL, and SQLite with local-first privacy.':
      'تطوير تطبيقات سطح مكتب وأنظمة ويب عملية بلغات Python و C# / .NET (معتمدة ومنشورة على متجر مايكروسوفت) و WebGL و SQLite بخصوصية محلية كاملة.',
    'AI-assisted software, <br class="desk-br">repeatable workflows, <br class="desk-br"><span class="serif">& shipped utility tools.</span>':
      'برمجيات مدعومة بالذكاء الاصطناعي، <br class="desk-br">مسارات عمل متقنة، <br class="desk-br"><span class="serif">وأدوات عملية منشورة.</span>',
    "I'm <strong>Khalil Mohammad Khalil</strong> (Khalil Khalil). Combining a legal background from Al Hawash Private University (HPU) with Computer Science studies at University of the People (UoPeople; English CEFR B2+ certified), I work as an AI Solutions Builder. I spot everyday user friction, direct AI workflows to ship functional desktop and web tools (Python, .NET, WebGL), build citation-grounded prompt pipelines, and handle digital forensics and account recovery.":
      'أنا <strong>خليل محمد خليل</strong> (خليل خليل). أجمع بين الخلفية القانونية من جامعة الحواش الخاصة (HPU) ودراسة علوم الحاسوب في جامعة الشعب الأمريكية (UoPeople — مع شهادة إنجليزية بمستوى CEFR B2+)، وأعمل كمطور حلول ذكاء اصطناعي. أرصد المشكلات اليومية التي يواجهها المستخدمون، وأوجّه مسارات الذكاء الاصطناعي لبناء تطبيقات سطح مكتب وويب فعلية (Python, .NET, WebGL)، وتطوير أنظمة أوامر موثّقة بالمصادر، وإدارة التحقيق الرقمي واستعادة الحسابات.',
    'Request Assessment': 'طلب تقييم وحل حالة',
    '<span class="status-pulse"></span>ILLUSTRATIVE': '<span class="status-pulse"></span>محاكاة توضيحية',
    '<span class="t-ok">[SAMPLE]</span> Prompt Workflows & Schema Gates (Citation-Grounded)':
      '<span class="t-ok">[عينة]</span> مسارات الأوامر وبوابات التحقق (موثّقة بالمصادر)',
    '<span class="t-ok">[SAMPLE]</span> Repeatable LLM Workflows & Task Automation':
      '<span class="t-ok">[عينة]</span> مسارات نماذج اللغة القابلة للتكرار وأتمتة المهام',
    '<span class="t-ok">[SAMPLE]</span> Digital Forensics & Platform Account Recovery':
      '<span class="t-ok">[عينة]</span> التحقيق الجنائي الرقمي واستعادة حسابات المنصات',
    '<span class="t-pulse-sm"></span>ILLUSTRATIVE WORKFLOW VIEW': '<span class="t-pulse-sm"></span>عرض توضيحي لسير العمل',
    'khalil@ai-builder: ~ (illustrative)': 'khalil@ai-builder: ~ (نموذج توضيحي)',
    'LOCAL • PRIVACY-FIRST': 'معالجة محلية • خصوصية أولاً',
    'Featured Project • Threat Intelligence & Forensics': 'مشروع مميز • استخبارات التهديدات والتحقيق الرقمي',
    'ARABIC ↔ ENGLISH': 'عربي ↔ إنجليزي',
    'Windows Desktop Application • Microsoft Store': 'تطبيق ويندوز لسطح المكتب • متجر مايكروسوفت',
    'Arabic • English': 'عربي • إنجليزي',
    'SOFTWARE ONLY, LOCAL': 'برمجي بالكامل، محلياً',
    'Room quiet, protection active': 'الغرفة هادئة، الحماية نشطة',
    '“Khalil is one of the sharpest people when it comes to technology solutions... he built my entire platform and handled our technical needs.”':
      '«خليل من أذكى الأشخاص عندما يتعلق الأمر بالحلول التقنية... قام ببناء منصتي بالكامل وتولّى جميع احتياجاتنا التقنية.»',
    '“If you’re dealing with compromised accounts or security issues, this guy is an absolute beast!”':
      '«إذا كنت تواجه مشكلة اختراق حساب أو قضية أمنية، فهذا الشخص محترف استثنائي بكل معنى الكلمة!»',
    'Social Media Recovery & Takedowns': 'استعادة حسابات التواصل وإزالة الانتحال',
    'Select Incident / Request Category (اختر نوع الحالة)': 'اختر نوع الحالة أو الطلب',
    'Describe Your Case / اشرح حالتك بالتفصيل': 'اشرح حالتك بالتفصيل',
    'Your Name / Handle (Optional)': 'الاسم أو المعرّف (اختياري)',
    'Urgency Level': 'درجة الاستعجال',
    'CS // UoPeople (CEFR B2+)': 'علوم حاسوب // UoPeople (CEFR B2+)',

    'AI Solutions & Tooling': 'حلول الذكاء الاصطناعي والأدوات',
    'AI Systems & Engineering': 'أنظمة الذكاء الاصطناعي والهندسة البرمجية',
    'What I build <span class="serif">& solve.</span>': 'ما أبنيه <span class="serif">وأقدّم له حلولاً.</span>',
    'Combining analytical legal rigor with structured AI orchestration to build repeatable agent workflows, ship focused desktop and web tools, automate browser tasks, and support digital forensics and platform account recovery.':
      'دمج الدقة التحليلية القانونية مع توجيه الذكاء الاصطناعي المهيكل لبناء مسارات وكلاء متكررة، نشر أدوات سطح مكتب وويب متخصصة، أتمتة المتصفح، ودعم التحقيق الرقمي واستعادة الحسابات.',
    '01 / WORKFLOWS & PROMPT DESIGN': '01 / هندسة الأوامر ومسارات العمل',
    'Structured Prompts & Repeatable Workflows': 'أوامر مهيكلة ومسارات عمل متكررة',
    'Directing AI assistants with step-by-step verification prompts, JSON/XML output schemas, citation-grounded constraints, and explicit uncertainty flags instead of unchecked guessing.':
      'توجيه مساعدي الذكاء الاصطناعي عبر خطوات تحقق متسلسلة، هياكل مخرجات JSON/XML، وقيود التوثيق بالمصادر بدلاً من التخمين غير المنضبط.',
    '02 / DESKTOP & WEB TOOLS': '02 / أدوات سطح المكتب والويب',
    'AI-Assisted Software & Local Apps': 'برمجيات مدعومة بالذكاء الاصطناعي وتطبيقات محلية',
    'Building focused desktop utilities and web suites via AI-guided development across Python, C# / .NET (certified and published on the Microsoft Store), WebGL, and SQLite with local-first privacy.':
      'بناء أدوات سطح مكتب وتطبيقات ويب مركّزة عبر لغات Python و C# / .NET (معتمدة على متجر مايكروسوفت) و WebGL و SQLite بخصوصية محلية كاملة.',
    '03 / BROWSER & TASK AUTOMATION': '03 / أتمتة المتصفح والمهام',
    'Automated Pipelines & Research Ingestion': 'خطوط أتمتة واستخلاص بيانات البحث',
    'Configuring agent-driven browser workflows for structured data collection, competitor review mining, market intelligence checks, and repeatable operational automations.':
      'إعداد مسارات متصفح ذكية لجمع البيانات المنظمة، تحليل مراجعات المنافسين، فحص مؤشرات السوق، وأتمتة المهام التشغيلية المتكررة.',
    '04 / DIGITAL FORENSICS & ACCOUNT RECOVERY': '04 / التحقيق الرقمي واستعادة الحسابات',
    'Account Recovery & Logic-Flaw Documentation': 'استعادة الحسابات وتوثيق الثغرات المنطقية',
    'Resolving compromised or restricted social media accounts, handling impersonation takedowns, competing in digital forensics (#1 SY at Horizon Lab), and documenting reproducible web logic flaws.':
      'معالجة الحسابات المخترقة أو المقيّدة، إزالة حسابات الانتحال، المنافسة في التحقيق الجنائي الرقمي (#1 في سوريا على Horizon Lab)، وتوثيق ثغرات الويب المنطقية.',
    'Core competencies & toolchain': 'الكفاءات الأساسية وحقيبة الأدوات',
    'Prompt Workflows & CoT': 'مسارات الأوامر و CoT',
    'Browser & Task Automation': 'أتمتة المتصفح والمهام',
    'C# / .NET (MS Store)': 'C# / .NET (متجر مايكروسوفت)',
    'Digital Forensics (Phoenix)': 'التحقيق الرقمي (Phoenix)',
    'Account Recovery & Takedowns': 'استعادة الحسابات وإزالة الانتحال',
    'Bug Documentation (OffSec)': 'توثيق الثغرات (OffSec)',

    /* Vulnerability Research */
    'Vulnerability Research': 'أبحاث الثغرات الأمنية',
    'Findings, <span class="serif">documented.</span>': 'نتائج <span class="serif">موثّقة بالأدلة.</span>',
    'Each finding is written up and reported responsibly, with proof attached.': 'كل ثغرة يتم توثيقها والإبلاغ عنها بشكل مسؤول مع إرفاق إثبات التشغيل.',
    '01 / RACE CONDITION': '01 / ثغرة سباق زمني (RACE CONDITION)',
    'Facebook: Race Condition Vulnerability': 'فيسبوك: ثغرة سباق زمني (Race Condition)',
    '<dt>Finding</dt><dd>A race condition in an email confirmation workflow.</dd>':
      '<dt>الاكتشاف</dt><dd>ثغرة Race Condition في مسار تأكيد البريد الإلكتروني.</dd>',
    '<dt>What I did</dt><dd>Documented the issue and wrote a full technical report covering the exploit methodology and its impact.</dd>':
      '<dt>ما قمت به</dt><dd>توثيق الثغرة وكتابة تقرير تقني كامل يشرح منهجية الاستغلال وأثرها الأمني.</dd>',
    '<dt>Outcome</dt><dd>Highlighted by OffSec in March 2026.</dd>':
      '<dt>النتيجة</dt><dd>تم تسليط الضوء عليها من OffSec في مارس 2026.</dd>',
    '<dt>Outcome</dt><dd>Reported under the responsible disclosure process.</dd>':
      '<dt>النتيجة</dt><dd>تم الإبلاغ عنها وفق مسار الإفصاح المسؤول المعتمد.</dd>',
    '02 / OPEN REDIRECT': '02 / إعادة توجيه مفتوحة (OPEN REDIRECT)',
    'TikTok: Open Redirect Vulnerability': 'تيك توك: ثغرة إعادة توجيه مفتوحة (Open Redirect)',
    '<dt>Finding</dt><dd>An open redirect vulnerability on the platform.</dd>':
      '<dt>الاكتشاف</dt><dd>ثغرة إعادة توجيه مفتوحة (Open Redirect) على المنصة.</dd>',
    '<dt>What I did</dt><dd>Recorded a video proof of concept and documented how the redirect behaves.</dd>':
      '<dt>ما قمت به</dt><dd>تسجيل فيديو إثبات مفهوم (PoC) وتوثيق سلوك إعادة التوجيه بدقة.</dd>',

    /* Recognition & Standing */
    'How I got <span class="serif">there.</span>': 'كيف حققت <span class="serif">هذه النتائج.</span>',
    'Three results, with what I did to earn each one.': 'ثلاث محطات رئيسية مع الجهد العملي الذي قاد إلى كل منها.',
    '01 / OFFSEC': '01 / إبراز OFFSEC الرسمي',
    'Highlighted by OffSec': 'إبراز رسمي من OffSec',
    '<dt>Result</dt><dd>Race condition on a Meta platform highlighted by OffSec, March 2026.</dd>':
      '<dt>النتيجة</dt><dd>تسليط الضوء من OffSec على ثغرة Race Condition في منصة Meta، مارس 2026.</dd>',
    '<dt>How</dt><dd>It came from the research above: discovering the issue and documenting it.</dd>':
      '<dt>الآلية</dt><dd>جاءت نتيجة البحث الأمني المذكور أعلاه عبر اكتشاف الخلل وتوثيقه بدقة.</dd>',
    '02 / HORIZON LAB': '02 / مسابقة HORIZON LAB',
    '#1 in Syria, #177 worldwide': '#1 في سوريا، و #177 عالمياً',
    '<dt>Result</dt><dd>First in Syria and 177th worldwide, with a 93% score in digital forensics.</dd>':
      '<dt>النتيجة</dt><dd>المركز الأول في سوريا والمركز 177 عالمياً بدرجة 93% في التحقيق الجنائي الرقمي.</dd>',
    '<dt>How</dt><dd>I competed using Phoenix, the digital forensics tool I built, shown in the next section.</dd>':
      '<dt>الآلية</dt><dd>شاركت باستخدام أداة التحقيق الجنائي الرقمي Phoenix التي طورتها والمعروضة في القسم التالي.</dd>',
    '03 / FAVIKON': '03 / تصنيف FAVIKON',
    '#1 cybersecurity creator in Syria': 'صانع محتوى الأمن السيبراني #1 في سوريا',
    '<dt>Result</dt><dd>Ranked first in cybersecurity in Syria and in the Top 50 creators in the Arab world.</dd>':
      '<dt>النتيجة</dt><dd>المصنف أولاً في الأمن السيبراني بسوريا وضمن أفضل 50 صانع محتوى تقني في العالم العربي.</dd>',
    '<dt>How</dt><dd>By publishing Arabic cybersecurity content and Linux training material that makes technical topics easier to follow.</dd>':
      '<dt>الآلية</dt><dd>عبر نشر محتوى عربي متخصص في الأمن السيبراني وشروحات لينكس بأسلوب مبسط وعملي.</dd>',

    /* Certifications */
    'Credentials, <span class="serif">verified.</span>': 'شهادات <span class="serif">موثّقة ومعتمدة.</span>',
    'A curated selection of verified technical accreditations, defensive credentials, and hands-on offensive security certifications.':
      'مجموعة منتقاة من الاعتمادات التقنية الموثّقة وشهادات الأمن السيبراني الدفاعية والهجومية التطبيقية.',
    'SECSTEIN SECURITY': 'أكاديمية SECSTEIN SECURITY',
    'Mobile System Pentesting (MSPT)': 'اختبار اختراق أنظمة الهواتف المحمولة (MSPT)',
    'Specialized certificate in mobile application penetration testing, system security assessments, and mobile vulnerability discovery.':
      'شهادة متخصصة في اختبار اختراق تطبيقات الموبايل، تقييم أمان الأنظمة، واكتشاف ثغرات الأجهزة الذكية.',
    'Open certificate': 'عرض الشهادة',
    'Intelligence Gathering & Hacking (IGH)': 'جمع الاستخبارات والاختراق الأخلاقي (IGH)',
    'Certificate in advanced OSINT reconnaissance, intelligence gathering workflows, and targeted security evaluations.':
      'شهادة في الاستطلاع الاستخباراتي المتقدم (OSINT)، مسارات جمع المعلومات، والتقييمات الأمنية الموجهة.',
    'IBM SKILLSBUILD': 'منصة IBM SKILLSBUILD',
    'Cybersecurity Fundamentals': 'أساسيات الأمن السيبراني',
    'Foundation certificate covering core cybersecurity principles, network defenses, and threat analysis.':
      'شهادة تأسيسية تغطي مبادئ الأمن السيبراني الأساسية، دفاعات الشبكات، وتحليل التهديدات.',
    'CISCO NETWORKING ACADEMY': 'أكاديمية سيسكو للشبكات (CISCO)',
    'Networking Basics': 'أساسيات الشبكات',
    'Certificate covering foundational networking protocols, packet flow analysis, and infrastructure practice.':
      'شهادة تغطي بروتوكولات الشبكات الأساسية، تحليل حزم البيانات، وتطبيقات البنية التحتية.',
    'ACADEMIC & LANGUAGE ACCREDITATION': 'اعتماد أكاديمي ولغوي رسمي',
    'UNIVERSITY OF THE PEOPLE (USA)': 'جامعة الشعب الأمريكية (UoPeople)',
    'English Language Proficiency (CEFR B2+)': 'إتقان اللغة الإنجليزية (CEFR B2+)',
    'Official letter of completion issued by the Office of the Registrar certifying successful mastery of competencies for Intermediate English 2, mapping to the Common European Framework of Reference for Languages (CEFR) scale of B2+.':
      'خطاب إتمام رسمي صادر عن مكتب المسجل في الجامعة يوثّق اجتياز كفاءات اللغة الإنجليزية المتقدمة ومطابقتها للمعيار الأوروبي بمستوى B2+.',
    'Open document': 'فتح الوثيقة',
    'Verify on Google Drive': 'تحقق عبر Google Drive',
    'More certificates include Linux, cybersecurity awareness, ethical hacking and additional networking coursework.':
      'تشمل الشهادات الإضافية مساقات في لينكس، التوعية السيبرانية، الاختراق الأخلاقي، والشبكات.',
    'View full certificate archive': 'عرض أرشيف الشهادات الكامل',

    /* Projects: Phoenix, Nabra, Sada, Protocols, GitHub */
    'LIVE SIGNAL MAP': 'خريطة الإشارات الحية',
    'LOCAL ANALYSIS': 'تحليل محلي بالكامل',
    'Phoenix, a local <span class="serif">forensic & threat suite.</span>':
      'أداة Phoenix: منصة محلية <span class="serif">للتحقيق الجنائي والتهديدات.</span>',
    'An open-source defensive reconnaissance suite engineered for digital forensics, telecom carrier fraud detection, and deep link uncloaking. Deployed in the Horizon Lab competition to achieve #1 in Syria and #177 globally (93% score). Combines local-first telemetry with zero-cloud verification.':
      'أداة استطلاع دفاعية مفتوحة المصدر مصممة للتحقيق الجنائي الرقمي، كشف احتيال أرقام الاتصال، وفك تمويه الروابط المشبوهة. استُخدمت في مسابقة Horizon Lab لتحقيق المركز الأول في سوريا و #177 عالمياً (93%) مع معالجة محلية بدون سحابة.',
    'Threat Intelligence': 'استخبارات التهديدات',
    'VoIP Detection': 'كشف أرقام VoIP',
    'Brand Spoofing': 'كشف انتحال العلامات',
    'Local-First': 'معالجة محلية أولاً',
    'Explore Phoenix <span aria-hidden="true">↗</span>': 'استكشف Phoenix <span aria-hidden="true">↖</span>',
    'View on GitHub': 'عرض على GitHub',
    'View on GitHub <span aria-hidden="true">↗</span>': 'عرض على GitHub <span aria-hidden="true">↖</span>',

    'Nabra <b>نبْرة</b>': 'نبْرة <b>Nabra</b>',
    'TYPED IN THE WRONG LAYOUT': 'كُتب بوضع لوحة مفاتيح خاطئ',
    'CORRECTED TEXT': 'النص المصحح تلقائياً',
    'STORE CERTIFIED': 'معتمد في المتجر',
    'NO INTERNET REQUIRED': 'يعمل بدون إنترنت',
    'WINDOWS DESKTOP APP': 'تطبيق سطح مكتب لويندوز',
    'MICROSOFT STORE PUBLISHED': 'منشور على متجر مايكروسوفت',
    'Get on Microsoft Store': 'احصل عليه من متجر مايكروسوفت',
    'Nabra, fix the <span class="serif">keyboard layout.</span>': 'نبْرة (Nabra)، لتصحيح <span class="serif">لغة لوحة المفاتيح.</span>',
    'A Windows utility I designed to correct text typed with the wrong Arabic or English keyboard layout. Select the text and use a keyboard shortcut to convert it by key position, without translation or AI. Officially certified and published on the Microsoft Store.':
      'أداة ويندوز طورتها لتصحيح النصوص المكتوبة بلغة لوحة مفاتيح خاطئة بين العربية والإنجليزية. حدد النص واضغط الاختصار للتحويل حسب موضع المفتاح فورياً دون ترجمة أو إنترنت. معتمدة ومنشورة رسمياً على متجر مايكروسوفت.',
    '<dt>Product idea</dt><dd>A lightweight background app that makes accidental layout switches quick to fix.</dd>':
      '<dt>فكرة المنتج</dt><dd>تطبيق خفيف يعمل بالخلفية يجعل تصحيح تبديل لغة الكيبورد غير المقصود فورياً.</dd>',
    '<dt>Privacy by design</dt><dd>Conversion happens locally. The app does not need internet access and does not upload or store the text.</dd>':
      '<dt>الخصوصية بالتصميم</dt><dd>التحويل يتم محلياً بالكامل دون اتصال بالإنترنت ودون رفع أو تخزين أي نص.</dd>',
    '<dt>Store distribution</dt><dd>Certified and officially published on the Microsoft Store for seamless 1-click Windows installation.</dd>':
      '<dt>التوزيع الرسمي</dt><dd>معتمد ومنشور رسمياً على متجر مايكروسوفت لتثبيت آمن بضغطة زر على ويندوز.</dd>',
    'Windows App': 'تطبيق ويندوز',

    'WI-FI MOTION SENSING': 'استشعار الحركة عبر Wi-Fi',
    'Concept & Desktop Application': 'مفهوم وتطبيق سطح مكتب',
    'Sada, sense motion from <span class="serif">Wi-Fi signal.</span>':
      'صدى (Sada)، استشعار الحركة عبر <span class="serif">إشارة الواي فاي.</span>',
    'A Python tool that detects motion from the change in Wi-Fi signal strength between a phone hotspot and a laptop. No extra hardware, no accounts, no cloud. Everything stays on your machine.':
      'أداة بايثون تستشعر الحركة عبر تغيّر قوة إشارة الواي فاي بين نقطة اتصال الهاتف واللابتوب. بدون أي عتاد إضافي أو حسابات أو سحابة — كل شيء يعمل محلياً على جهازك.',
    '<dt>How it measures</dt><dd>The laptop reads signal strength every ~0.5 s. After a 15-second calibration of the still room, it compares current fluctuation with the calm baseline. Three readings in a row above the threshold means motion.</dd>':
      '<dt>آلية القياس</dt><dd>يقرأ الحاسوب قوة الإشارة كل نصف ثانية تقريباً. بعد 15 ثانية من معايرة هدوء الغرفة، يقارن التذبذب الحالي بالمستوى الهادئ؛ وثلاث قراءات متتالية فوق الحد تعني وجود حركة.</dd>',
    '<dt>Zone estimation</dt><dd>You train three zones (near phone, middle, near laptop). Sada stores a fingerprint of each and classifies new motion by the closest match, then measures its own accuracy and says “not reliable” when it cannot tell.</dd>':
      '<dt>تقدير النطاق</dt><dd>يتم تدريب ثلاث مناطق (قرب الهاتف، المنتصف، قرب اللابتوب)، لتسجّل الأداة بصمة كل منطقة وتصنّف الحركة الجديدة مع تقييم دقة التنبؤ تلقائياً.</dd>',
    '<dt>Privacy by design</dt><dd>The server listens on localhost only and rejects requests from other pages. No tracking, no uploads.</dd>':
      '<dt>الخصوصية بالتصميم</dt><dd>يعمل الخادم على العنوان المحلي localhost فقط ويرفض أي طلبات خارجية — دون تتبع أو رفع بيانات.</dd>',
    'Calibrating the quiet room': 'معايرة هدوء الغرفة المرجعية',
    'Mild change detected': 'رصد تغيّر طفيف في الإشارة',
    'Motion detected near phone': 'تم رصد حركة قرب الهاتف',
    'Localhost Server': 'خادم محلي',
    'Try Sada <span aria-hidden="true">↗</span>': 'جرّب Sada <span aria-hidden="true">↖</span>',

    'Skills Ecosystem & Agent Specs': 'منظومة المهارات ومواصفات الوكلاء',
    'MIT OPEN SOURCE': 'مفتوح المصدر · MIT',
    'FLAGSHIP · v1.0.0': 'الإصدار الرئيسي · v1.0.0',
    '<span class="proto-badge proto-badge-gold">FLAGSHIP · v1.0.0</span> <strong>Universal Structured Development System (USDS)</strong>':
      '<span class="proto-badge proto-badge-gold">الإصدار الرئيسي · v1.0.0</span> <strong>منظومة التطوير المهيكل الشاملة (USDS)</strong>',
    'Platform-independent, phase-gated Markdown/YAML AI methodology spanning Mode 1–4 lifecycles and P0–P3 verification gates.':
      'منهجية ذكاء اصطناعي مستقلة عن المنصات بصيغتي Markdown/YAML تغطي دورات حياة Mode 1–4 وبوابات تحقق P0–P3.',
    '73 Skills (15 Core + 58 Spec.)': '73 مهارة (15 أساسية + 58 متخصصة)',
    '1,291 CI Checks PASS': '1,291 فحص CI ناجح',
    'MODE 1–4 GOVERNANCE': 'حوكمة MODE 1–4',
    'CI VALIDATED (10/10 · 13/13)': 'فحص CI معتمد (10/10 · 13/13)',
    '73 MODULAR SKILLS · 21 TEMPLATES': '73 مهارة معيارية · 21 قالباً',
    'Modular Skills Ecosystem & Open-Source Protocols': 'منظومة المهارات المعيارية والبروتوكولات المفتوحة',
    'Guiding AI systems with <span class="serif">structured architecture.</span>':
      'توجيه أنظمة الذكاء الاصطناعي <span class="serif">بهندسة برمجية مهيكلة.</span>',
    'I architect platform-independent AI engineering systems — led by <strong>USDS</strong> (73 modular Markdown/YAML skills, 21 templates, and CI validation), alongside citation-grounded prompt workflows and schema-checked LLM protocols.':
      'أبني أنظمة هندسة ذكاء اصطناعي مستقلة عن المنصات — في مقدمتها منظومة <strong>USDS</strong> (73 مهارة معيارية بـ Markdown/YAML، و21 قالباً، وفحص CI آلي)، إلى جانب مسارات الأوامر الموثّقة بالمصادر وبروتوكولات الفحص المهيكلة.',
    '<dt>Universal Structured Development System (USDS v1.0.0)</dt> <dd>A vendor-neutral, phase-gated AI development operating system built in Markdown & YAML: 15 Core lifecycle skills + 58 Specialized domain skills (Game, Web, App, AI, Business), 21 canonical templates, 14 ADRs, 3 worked example suites, and automated CI validation (10/10 groups / 1,291 checks + 13/13 negative-path defect tests). Static validation verified; live multi-host execution disclosed transparently as unverified.</dd>':
      '<dt>منظومة التطوير المهيكل الشاملة (USDS v1.0.0)</dt> <dd>نظام تشغيل هندسي مستقل للتطوير بالذكاء الاصطناعي بصيغتي Markdown و YAML: يضم 15 مهارة أساسية لدورة الحياة + 58 مهارة متخصصة (الألعاب، الويب، التطبيقات، الذكاء الاصطناعي، والأعمال)، و21 قالباً مرجعياً، و14 قراراً معمارياً (ADR)، و3 أمثلة مشروع متكاملة، وفحص CI آلي (10/10 مجموعات / 1,291 فحصاً + 13/13 اختبار مسارات سلبية)، مع إفصاح صريح عن محدودية التنفيذ الحي على المنصات.</dd>',
    '73 Modular Skills': '73 مهارة معيارية',
    '21 Canonical Templates': '21 قالباً مرجعياً',
    'Mode 1–4 Governance': 'حوكمة Mode 1–4',
    'Prompt Workflows & Agent Specs': 'مسارات الأوامر ومواصفات الوكلاء',
    'OPEN SOURCE': 'مفتوح المصدر',
    'PROTOCOL 01': 'البروتوكول 01',
    '<span class="proto-badge">PROTOCOL 01</span> <strong>Career Roadmap Protocol</strong>':
      '<span class="proto-badge">البروتوكول 01</span> <strong>بروتوكول خارطة المسار المهني</strong>',
    'Citation-Grounded': 'موثّق بالمصادر',
    'MIT License': 'رخصة MIT',
    'Prompt workflow enforcing step-by-step reasoning, cited benchmarks, and uncertainty flags.':
      'مسار أوامر يفرض الاستدلال المتسلسل، الاستشهاد بالمراجع، وتنبيهات عدم اليقين.',
    'PROTOCOL 02': 'البروتوكول 02',
    '<span class="proto-badge">PROTOCOL 02</span> <strong>App Idea Validation Protocol</strong>':
      '<span class="proto-badge">البروتوكول 02</span> <strong>بروتوكول تقييم أفكار التطبيقات</strong>',
    '12-Stage Pipeline': 'خط فحص من 12 مرحلة',
    'Few-Shot Prompting': 'التلقين بالأمثلة (Few-Shot)',
    '12-stage validation pipeline: mines competitor reviews, pre-validates market demand, and enforces JSON output gates.':
      'منهجية تحقق من 12 مرحلة: تستخرج نقاط ألم عملاء المنافسين، تفحص طلب السوق، وتفرض بوابات تحقق بصيغة JSON.',
    'PROMPT WORKFLOWS': 'مسارات الأوامر',
    'CITATION-GROUNDED OUTPUTS': 'مخرجات موثّقة بالمصادر',
    'PROMPT ENGINEERING & AI WORKFLOWS': 'هندسة الأوامر ومسارات AI',
    'CITATION-GROUNDED': 'موثّق بالمصادر',
    'Prompt Workflows & Open-Source AI Protocols': 'مسارات الأوامر وبروتوكولات AI مفتوحة المصدر',
    'Guiding LLMs with <span class="serif">repeatable workflows.</span>':
      'توجيه النماذج اللغوية عبر <span class="serif">مسارات عمل متكررة.</span>',
    'I design structured prompt workflows, Chain-of-Thought (CoT) verification instructions, and Claude skills that guide Large Language Models (LLMs) toward citation-backed outputs and structured JSON/XML schemas, requiring models to flag uncertainty and unverified claims rather than guess.':
      'أصمم مسارات أوامر مهيكلة، تعليمات تحقق Chain-of-Thought (CoT)، ومهارات لبيئة Claude تقود النماذج اللغوية نحو مخرجات موثّقة بالمصادر ضمن قوالب JSON/XML، مع إلزام النموذج بالإبلاغ عن عدم اليقين.',
    '<dt>Career Learning Roadmap Protocol</dt> <dd>An evidence-oriented prompt workflow for LLMs that cross-checks tech career paths against referenced market sources and generates structured roadmaps while flagging unverified salary or role claims.</dd>':
      '<dt>بروتوكول خارطة المسار المهني</dt> <dd>مسار أوامر قائم على الأدلة لنماذج اللغة، يقاطع المسارات التقنية مع مصادر السوق الفعلية ويُنشئ خطط تعلم مهيكلة مع تمييز أي معلومات غير موثّقة.</dd>',
    '<dt>App Idea Validation Protocol</dt> <dd>A 12-stage prompt validation pipeline that replaces guesswork with structured checks: mines 1–2 star competitor friction points, applies few-shot market heuristics, and enforces explicit go/no-go checkpoints before building.</dd>':
      '<dt>بروتوكول تقييم أفكار التطبيقات</dt> <dd>خط تحقق من 12 مرحلة يستبدل التخمين بفحوصات منهجية: تحليل شكاوى المنافسين ذات التقييم المنخفض وتطبيق بوابات قرار واضحة قبل بدء البرمجة.</dd>',
    'Career Protocol': 'بروتوكول المسار المهني',
    'Validation Protocol': 'بروتوكول تقييم التطبيقات',
    'MORE / WEB & CODE': 'المزيد / الويب والبرمجة',
    'GitHub projects': 'مشاريع GitHub',
    'Web projects, landing pages and security experiments, built with HTML, CSS and JavaScript.':
      'مشاريع ويب، صفحات هبوط، وتجارب أمنية مبنية بلغات HTML و CSS و JavaScript.',
    'Open GitHub': 'افتح GitHub',

    /* Testimonials */
    'Client Endorsements': 'شهادات وتزكيات العملاء',
    'Real words from <span class="serif">clients & partners.</span>': 'كلمات حقيقية من <span class="serif">العملاء والشركاء.</span>',
    'Direct video testimonials from clients and partners highlighting custom web platforms, technology solutions, and hands-on resolution for social media accounts, impersonation, and account recovery cases.':
      'شهادات فيديو مباشرة من عملاء وشركاء تسلّط الضوء على منصات الويب المخصصة، الحلول التقنية، والمعالجة الفعلية لمشاكل اختراق الحسابات والانتحال.',
    '01 / WEB PLATFORM & CONSULTING': '01 / منصة ويب واستشارات تقنية',
    'Trading Coach & Market Mentor': 'مدرب تداول ومحلل أسواق مالية',
    'Built a comprehensive custom website showcasing subscription packages, student results, and personal services. In this video, he speaks about our collaboration, commends the technical delivery, and directs anyone with technical inquiries or project needs to reach out to me.':
      'تم تطوير موقع متكامل ومخصص يعرض باقات الاشتراك، نتائج الطلاب، والخدمات الشخصية. يتحدث العميل في الفيديو عن تجربة التعاون، ويشيد بدقة التسليم التقني، ويوصي بالتواصل معي لأي مشاريع أو استشارات تقنية.',
    'Custom Web Platform': 'منصة ويب مخصصة',
    'Student Track Record': 'توثيق نتائج الطلاب',
    'Technical Advisory': 'استشارات تقنية',
    '02 / ACCOUNT RECOVERY & PLATFORM SUPPORT': '02 / استعادة الحسابات ودعم المنصات',
    'Social Media Account Recovery & Takedowns': 'استعادة حسابات التواصل وإزالة الانتحال',
    'Specialized support and hands-on resolution for compromised accounts, impersonation takedowns, and account restrictions across social media platforms. In this video, an active creator publicly endorses Khalil on Instagram as the go-to specialist for resolving complex social media account issues.':
      'دعم متخصص وحلول عملية للحسابات المخترقة، إزالة حسابات الانتحال، ومعالجة القيود عبر منصات التواصل. في هذا الفيديو يزكي أحد صناع المحتوى خليل علناً على إنستغرام لحل أصعب قضايا الحسابات.',
    'Impersonation Takedowns': 'إزالة حسابات الانتحال',
    'Platform Support': 'دعم حسابات المنصات',
    'Client Verified': 'موثّق من العميل',

    'Verified Case Proofs': 'إثباتات حالات موثّقة',
    'Verified platform resolutions & account defense.': 'حلول منصات موثّقة وحماية حسابات العملاء.',
    'Selected documentation and verified community recommendations covering impersonation takedowns, extortion defense, account recovery, and respectful memorialization.':
      'توثيقات مختارة وتزكيات مجتمعية حقيقية تغطي إزالة انتحال الشخصية، التصدي للابتزاز الرقمي، استعادة الحسابات، ومعالجة حسابات المتوفين بخصوصية واحترام.',
    'Identity Protection': 'حماية الهوية',
    'Impersonation Removal': 'إزالة حساب منتحل',
    'Official confirmation from Facebook after verifying identity: Removal of an unauthorized impersonating profile.':
      'تأكيد رسمي من فيسبوك بعد التحقق من الهوية: تمت إزالة الحساب المنتحل غير المصرح به.',
    'Rapid Response': 'استجابة سريعة',
    'Identity Fraud Mitigation': 'معالجة انتحال الهوية',
    'Swift profile takedown executed following formal identity submission to eliminate fraudulent impersonation.':
      'إزالة سريعة لحساب منتحل عقب تقديم إثباتات الهوية الرسمية لإيقاف الاحتيال فوراً.',
    'Client Relief': 'تأكيد العميل',
    'Account Deletion Relief': 'إغلاق حساب مسيء',
    "Client confirms unauthorized account elimination: “Are you kidding?! It's gone?! Bless your hands, thank you!”":
      'رد العميل فور التأكد من إزالة الحساب المنتحل: "معقول?! طار?! الله يسلم إيديك شكراً كتير!"',
    'Threat Defense': 'دفاع ضد التهديد',
    'Direct Case Resolution': 'حسم مباشر للحالة',
    'Direct client response upon confirming the takedown of an abusive account: “Long live the champ, bless your hands.”':
      'تفاعل العميل بعد إزالة الحساب المسيء مباشرة: "عاش البطل، الله يعطيك العافية."',
    'Privacy & Memorial': 'الخصوصية وإحياء الذكرى',
    'Deceased Account Closure': 'إغلاق أو تأمين حساب متوفى',
    "Public endorsement by Batoul: “If you have a deceased loved one's page to close, Khalil is your guy... thank you.”":
      'تزكية علنية من بتول: "إذا عندكن صفحة حدا متوفى بدكن تسكروها، خليل هو الشخص المناسب... شكراً إلك."',
    'Account Support': 'دعم الحسابات',
    'Legacy Account Closure': 'معالجة حسابات قديمة',
    "Recommendation by Farah: “Anyone with an account problem or needing to close a deceased person's page, contact Khalil.”":
      'توصية من فرح: "أي حدا عندو مشكلة بحسابو أو بدو يسكر صفحة لشخص متوفى يتواصل مع خليل."',
    'Extortion Defense': 'مكافحة الابتزاز',
    'Anti-Extortion & Recovery': 'التصدي للابتزاز والاستعادة',
    'Story endorsement by Raghad: “For account recovery or cyber extortion, contact Khalil; he is an expert who helped many.”':
      'تزكية عبر ستوري من رغد: "لاسترجاع الحسابات أو حالات الابتزاز الإلكتروني تواصلوا مع خليل، خبير وساعد كتير ناس."',
    'Platform Security': 'أمان المنصات',
    'Facebook Account Advisory': 'استشارات حسابات فيسبوك',
    'Recommendation by Karam: “Anything regarding Facebook accounts, talk to Khalil. Trustworthy and helps immensely.”':
      'توصية من كرم: "أي شي بخص حسابات فيسبوك احكوا مع خليل، ثقة وبيساعد بشكل كبير."',
    'Incident Support': 'دعم الحوادث',
    'Account Troubleshooting': 'حل مشاكل الحسابات',
    'Peer endorsement by Joliana: “Anyone with an issue regarding their account, Khalil will help you out.”':
      'شهادة من جوليانا: "أي حدا عندو مشكلة بحسابو، خليل رح يساعدك وتنحل."',
    'Technical Resolution': 'حلول تقنية',
    'Platform Problem Solver': 'حلّال مشكلات المنصات',
    'Creator endorsement by mo_fit_pro: “Anyone facing social media issues, talk to Khalil. Exceptionally skilled at fixing issues.”':
      'توصية صانع المحتوى mo_fit_pro: "أي شخص عندو مشاكل بالسوشال ميديا يتواصل مع خليل، شاطر كتير بحل هالمشاكل."',

    /* Security Triage Assessment & Modal */
    'CASE TRIAGE & CONSULTATION': 'تشخيص الحالات والاستشارات',
    "Need an AI workflow, custom utility tool, or account recovery? <span class=\"serif\">Let's triage it.</span>":
      'هل تحتاج مسار ذكاء اصطناعي، أداة مخصصة، أو استعادة حساب؟ <span class="serif">لنُشخّص الحالة.</span>',
    'Whether you are looking to build repeatable AI workflows and custom utility tools, inspect suspicious links or manipulated media, or resolve a social media account issue (compromised access, impersonation, or restrictions), reach out for an initial assessment and action plan.':
      'سواء كنت تبحث عن بناء مسارات ذكاء اصطناعي وأدوات مخصصة، فحص روابط مشبوهة أو وسائط معدّلة، أو حل مشكلة حساب على منصات التواصل (اختراق، انتحال، أو تقييد)، تواصل معي للحصول على تقييم مبدئي وخطة تحرك واضحة.',
    'AI Workflows & Utility Prototyping': 'مسارات الذكاء الاصطناعي والنمذجة البرمجية',
    'Practical collaboration for founders and creators looking to automate repetitive browser tasks, design citation-grounded prompt workflows, or build focused desktop and web utility tools.':
      'تعاون عملي للمؤسسين وصنّاع المحتوى لأتمتة مهام المتصفح المتكررة، تصميم أوامر موثّقة، أو تطوير أدوات سطح مكتب وويب متخصصة.',
    'Browser & Repetitive Task Automation': 'أتمتة المتصفح والمهام المتكررة',
    'Citation-Grounded Prompt Pipelines': 'أنظمة أوامر موثّقة بالمصادر',
    'AI-Assisted Tool & Prototype Builds': 'بناء أدوات ونماذج أولية بالذكاء الاصطناعي',
    'Digital Forensics & Evidence Triage': 'التحقيق الجنائي الرقمي وتدقيق الأدلة',
    'Hands-on inspection of suspicious links, lookalike domains, fraudulent VoIP numbers, and manipulated media using local forensic workflows (like Phoenix), alongside clear bug and evidence documentation.':
      'فحص عملي للروابط المشبوهة، النطاقات المنتحلة، أرقام VoIP المزيفة، والوسائط المفبركة عبر أدوات محلية (مثل Phoenix) مع توثيق تقني واضح.',
    'Phishing Link & Punycode Inspection': 'فحص روابط التصيد ونطاقات Punycode',
    'Image Forensics (EXIF / ELA) & VoIP Checks': 'تحليل جنائي للصور (EXIF / ELA) وأرقام VoIP',
    'Reproducible Bug & Proof Documentation': 'توثيق الثغرات وإثباتات التشغيل',
    'Urgent triage for compromised, restricted, or disabled accounts across Meta, Instagram, and Facebook, plus evidence preparation for impersonation takedowns, legacy closures, and digital extortion cases.':
      'تشخيص عاجل للحسابات المخترقة أو المقيّدة أو المعطّلة عبر Meta وإنستغرام وفيسبوك، مع تجهيز ملفات إزالة الانتحال وحالات الابتزاز.',
    'Account Recovery & Unban Appeals': 'استعادة الحسابات وطعون فك الحظر',
    'Impersonation & Phishing Takedowns': 'إزالة حسابات الانتحال والتصيد',
    'Extortion Evidence & Legacy Closures': 'أدلة الابتزاز وإغلاق الحسابات القديمة',
    '<strong>Initial Confidential Triage:</strong> Severity review, feasibility check, and remediation roadmap.':
      '<strong>التشخيص المبدئي السري:</strong> تقييم خطورة الحالة، فحص إمكانية الاسترجاع، ورسم خطة المعالجة.',

    'Research, recognition and technical projects. A separate creative CV is on the design page.':
      'الأبحاث والتكريمات والمشاريع التقنية. توجد سيرة إبداعية مستقلة في صفحة الأعمال التصميمية.',
    'Have a project in mind, want to collaborate, or want to talk creative/security ideas? I work remotely across Syria, the Gulf, the wider Arab world, and internationally.':
      'لديك مشروع، أو فكرة تعاون تقني أو أمني؟ أعمل عن بُعد في سوريا، الخليج، العالم العربي، وعالمياً.',

    /* Triage Modal */
    'Confidential Intake': 'استقبال سري للحالات',
    'Request Case Triage & Consultation': 'طلب تشخيص حالة واستشارة',
    'Describe your AI workflow goal, software prototype idea, suspicious link/media check, or social media account issue in your preferred language or dialect. We will review scope and outline next steps.':
      'اشرح هدفك في أتمتة الذكاء الاصطناعي، فكرة الأداة البرمجية، الرابط أو الملف المشبوه، أو مشكلة حسابك بأسلوبك وباللغة التي تفضلها، لنراجع النطاق ونحدد الخطوات التالية.',
    '1. Issue Category': '1. تصنيف المشكلة / الطلب',
    '2. Brief Description': '2. وصف مختصر للحالة',
    '3. Your Name / Handle (Optional)': '3. الاسم أو المعرّف (اختياري)',
    '4. Urgency Level': '4. مستوى الاستعجال',
    'Send via WhatsApp': 'إرسال عبر واتساب',
    'Send to WhatsApp (متابعة عبر واتساب)': 'متابعة عبر واتساب',
    'Send via Email': 'إرسال عبر البريد الإلكتروني',
    'All submissions are strictly confidential. We never share case details or user handles.':
      'جميع الطلبات تعامل بسرية تامة — لا نشارك تفاصيل الحالات أو المعرّفات مع أي طرف.',

    /* ======================================================================
       PAGE 3: DESIGN.HTML
       ====================================================================== */
    'Creative Director · Brand Systems & Visual Identity': 'مخرج إبداعي · أنظمة الهوية والتصميم البصري',
    'Graphic & Brand Designer • Motion & Creative Director': 'مصمم غرافيك وهويات بصرية • مخرج موشن وإبداع بصري',
    'Graphic design, <br class="desk-br"><span class="serif">branding, motion & AI</span> cinema.':
      'التصميم الغرافيكي، <br class="desk-br"><span class="serif">الهوية البصرية، الموشن</span> وسينما AI.',
    'Based in Syria, working with brands and agencies across the Arab world and globally. I work as a Graphic & Brand Designer and Creative Director blending visual identities, Arabic calligraphy logos, social campaigns, and kinetic motion with AI-native cinematography that audiences recognise and remember.':
      'مقيم في سوريا وأعمل مع علامات تجارية ووكالات في العالم العربي وحول العالم كمصمم غرافيك وهويات بصرية ومخرج إبداعي، أجمع بين الهويات البصرية وشعارات الخط العربي وتصاميم الحملات والموشن جرافيك مع الإخراج السينمائي بالذكاء الاصطناعي.',
    'Looking for my software development, AI systems (USDS), and cybersecurity research? Explore Software, AI & Security →':
      'هل تبحث عن تطوير البرمجيات، أنظمة الذكاء الاصطناعي (USDS)، والأبحاث الأمنية؟ استكشف قسم البرمجيات، AI والأمن ←',
    'Graphic Design & Brand Architecture': 'التصميم الغرافيكي وهندسة الهوية',
    'Graphic design, social media campaigns, logos, Arabic calligraphy systems, complete brand books, and visual foundations built to make businesses memorable.':
      'التصميم الغرافيكي، حملات السوشال ميديا، الشعارات، أنظمة الخط العربي، كتب الهوية البصرية، والأسس التصميمية التي ترسّخ حضور العلامات التجارية.',
    "I'm <strong>Khalil Mohammad Khalil</strong> (Khalil Khalil), a graphic & brand designer, motion director, and <strong>AI hybrid filmmaker</strong> based in Syria, working with clients across the Arab world and beyond. I work fluently in <strong>English and Arabic</strong>, so the work feels native in both.":
      'أنا <strong>خليل محمد خليل</strong> (خليل خليل)، مصمم غرافيك وهويات بصرية، مخرج موشن، و<strong>صانع أفلام هجينة بالذكاء الاصطناعي</strong> مقيم في سوريا وأعمل مع عملاء في العالم العربي وخارجه بطلاقة باللغتين <strong>العربية والإنجليزية</strong>.',
    'I am a law graduate from <strong>Al Hawash Private University (HPU)</strong> in Syria, and I am currently studying Computer Science at <strong>University of the People (UoPeople)</strong> (English: <strong>CEFR B2+</strong> certified). I also develop desktop/web software, architect modular AI systems (USDS), and conduct digital forensics & cybersecurity research, which shapes how I plan, structure and deliver every project. That work lives on the <a class="inline-link" href="technical.html">Software, AI & Security page →</a>.':
      'أحمل إجازة في الحقوق من <strong>جامعة الحواش الخاصة (HPU)</strong> في سوريا، وأدرس حالياً علوم الحاسوب في <strong>جامعة الشعب الأمريكية (UoPeople)</strong> (مع شهادة لغة إنجليزية <strong>CEFR B2+</strong>). كما أطوّر برمجيات سطح مكتب وويب، وأبني أنظمة ذكاء اصطناعي معيارية (USDS)، وأعمل في التحقيق الرقمي والأمن السيبراني، مما ينعكس انضباطاً وهيكلة واضحة على كل عمل إبداعي. يمكنك استعراض هذا الجانب في <a class="inline-link" href="technical.html">صفحة البرمجيات، AI والأمن ←</a>.',
    'Graphic design, brand identity, and motion. A separate technical CV is on the Software, AI & Security page.':
      'التصميم الغرافيكي، بناء الهوية البصرية، والموشن جرافيك. وتوجد سيرة تقنية منفصلة في صفحة البرمجيات، AI والأمن.',
    'Creative Director • Generative Media & Brand Systems': 'مخرج إبداعي • الوسائط التوليدية وأنظمة الهوية',
    'Looking for my AI engineering systems, software tools, and security research? Explore AI Systems & Software →':
      'هل تبحث عن أنظمة الذكاء الاصطناعي، الأدوات البرمجية والأبحاث الأمنية؟ استكشف قسم الأنظمة والبرمجيات ←',
    'Looking for my AI-assisted software tools, prompt workflows, and digital forensics? Explore AI Solutions →':
      'هل تبحث عن أدواتي المدعومة بالذكاء الاصطناعي ومسارات الأوامر والتحقيق الرقمي؟ استكشف الحلول التقنية ←',
    '16:9 BEFORE / AFTER • WEB REDESIGN': 'مقارنة 16:9 (قبل / بعد) • إعادة تصميم ويب',
    'Hero • Bento About • Body Map • Timeline': 'افتتاحية • شبكة Bento • خريطة الجسم • خط زمني',
    'Cinematic Direction • Hybrid Filmmaking & Original IP': 'إخراج سينمائي • صناعة أفلام هجينة وأعمال أصلية',
    '16:9 WIDESCREEN • HYBRID AI FILM': 'شاشة عريضة 16:9 • فيلم AI هجين',
    '9:16 VERTICAL • HYBRID AI FILM': 'تنسيق عمودي 9:16 • فيلم AI هجين',
    '9-Angle 2K Matrix • Multi-View Identity': 'مصفوفة 9 زوايا 2K • تثبيت الهوية',
    '9:16 VERTICAL • IN PRE-PRODUCTION': 'تنسيق عمودي 9:16 • قيد التحضير للإنتاج',
    '78 Pages • 22 Shots • Remotion Code': '78 صفحة • 22 لقطة • برمجة Remotion',
    '75–90s Target Runtime • 22 Shots': 'المدة المستهدفة 75–90 ثانية • 22 لقطة',
    'Brand architecture, <br class="desk-br"><span class="serif">motion & AI cinematic</span> direction.':
      'هندسة العلامات التجارية، <br class="desk-br"><span class="serif">الموشن والسينما</span> بالذكاء الاصطناعي.',
    'Based in Syria, working with brands and agencies across the Arab world and globally. I operate as a Creative Director blending strategic visual identity, Arabic calligraphy logos, and kinetic motion with AI-native cinematography that audiences recognise and remember.':
      'مقيم في سوريا وأعمل مع علامات تجارية ووكالات في العالم العربي وحول العالم. أعمل كمخرج إبداعي يدمج بين بناء الهوية الاستراتيجية، شعارات الخط العربي، والموشن جرافيك مع الإخراج السينمائي بالذكاء الاصطناعي لابتكار أعمال تبقى في الذاكرة.',
    'CREATIVE TIMELINE': 'الخط الزمني الإبداعي',
    'Social': 'التواصل الاجتماعي',
    'AI-assisted workflows': 'مسارات معزّزة بالذكاء الاصطناعي',

    /* Selected Work */
    'Identity, logos <span class="serif">& social.</span>': 'الهوية البصرية، الشعارات <span class="serif">ومحتوى السوشال.</span>',
    'Three projects that show how I work, from a brand\'s visual identity to the posts it publishes.':
      'ثلاثة مشاريع توضّح أسلوب عملي المتكامل، من تأسيس الهوية البصرية للشعار حتى تصاميم الحملات الرقمية.',
    '01 / VISUAL IDENTITY': '01 / هوية بصرية',
    'Almira': 'الميرا (Almira)',
    'Arabic calligraphic logo and campaign artwork for a Saudi brand, with a deep green and gold palette carried from the logo into the imagery.':
      'شعار بخط عربي وتصاميم حملة إعلانية لعلامة سعودية، باعتماد لوحة ألوان الأخضر العميق والذهبي من الشعار إلى كامل المخرجات البصرية.',
    '<b>Role</b> Visual identity design': '<b>الدور</b> تصميم الهوية البصرية',
    '<b>Role</b> Sole brand &amp; social designer': '<b>الدور</b> مصمم الهوية والسوشال (عمل فردي)',
    '<b>Key decision</b> Anchored the whole campaign on one Arabic calligraphic grid and green-and-gold palette so every ad and print asset reads instantly as Almira.': '<b>القرار الأهم</b> توحيد الحملة كاملة على شبكة خط عربي واحدة ولوحة الأخضر والذهبي لتمييز علامة ألميرا فوراً عبر الإعلانات والمطبوعات.',
    '<b>Role</b> Sole logo &amp; identity designer': '<b>الدور</b> مصمم الشعار والهوية (عمل فردي)',
    '<b>Key decision</b> Built a single geometric monogram where the question mark resolves into a Z, keeping the mark legible from app icons to stationery.': '<b>القرار الأهم</b> دمج علامة الاستفهام وحرف Z في مونوغرام هندسي واحد واضح من أيقونة التطبيق وحتى المطبوعات الرسمية.',
    '<b>Role</b> Sole social media designer': '<b>الدور</b> مصمم حملات السوشال (عمل فردي)',
    '<b>Key decision</b> Used a road-sign metaphor on the brand\'s yellow-and-black palette so viewers grasp the campaign message in under 2 seconds while scrolling.': '<b>القرار الأهم</b> توظيف استعارة لوحة الطريق باللونين الأصفر والأسود لفهم رسالة الإعلان خلال أقل من ثانيتين أثناء التصفح.',
    '<b>Role:</b> Creator &amp; Sole Developer': '<b>الدور:</b> المؤسس والمطوّر الوحيد',
    '<b>Key decision:</b> Kept all EXIF/ELA and phishing link checks 100% local so sensitive evidence never leaves the investigator\'s machine.': '<b>القرار الأهم:</b> تنفيذ كل فحوص EXIF/ELA وروابط التصيّد محلياً 100% حتى لا تغادر الأدلة الحساسة جهاز المحقّق.',
    '<b>Role:</b> Product Designer &amp; Developer (C#/.NET)': '<b>الدور:</b> مصمم المنتج والمطوّر (C#/.NET)',
    '<b>Key decision:</b> Mapped keys deterministically by position offline instead of calling AI/cloud APIs — instant, private, and Store-certified.': '<b>القرار الأهم:</b> تحويل الأحرف حسب موقع المفتاح محلياً بدون سحابة أو ذكاء اصطناعي — أسرع، أكثر خصوصية، ومعتمد بمتجر مايكروسوفت.',
    '<b>Role:</b> Sole Researcher &amp; Builder (Python/WebGL)': '<b>الدور:</b> الباحث والمطوّر الوحيد (Python/WebGL)',
    '<b>Key decision:</b> Added a 15-second baseline calibration and explicit "not reliable" fallback instead of forcing false-positive motion alerts.': '<b>القرار الأهم:</b> إضافة معايرة أولية لمدة 15 ثانية وإظهار «غير موثوق» بدلاً من إطلاق إنذارات حركة كاذبة.',
    '<b>Role:</b> Systems Architect &amp; Maintainer': '<b>الدور:</b> مهندس الأنظمة والمطوّر الرئيسي',
    '<b>Key decision:</b> Built USDS in plain Markdown/YAML with 1,291 CI checks and negative-path defect tests so skills stay vendor-neutral and verifiable.': '<b>القرار الأهم:</b> بناء USDS بصيغة Markdown/YAML مع 1,291 فحص CI واختبارات أخطاء سلبية لتبقى المهارات مستقلة وقابلة للتحقق.',
    '<b>Brief</b> Craft a luxurious Arabic calligraphic mark and visual system tailored for the Saudi market.':
      '<b>الملخص</b> ابتكار علامة خطية عربية فاخرة ونظام بصري يلائم السوق السعودي.',
    '<b>Outcome</b> Cohesive green-and-gold identity translated across high-impact campaign artwork.':
      '<b>النتيجة</b> هوية متناسقة بالأخضر والذهبي انعكست بانسجام على جميع المواد الترويجية.',

    '02 / LOGO & BRAND IDENTITY': '02 / الشعار وهوية العلامة',
    'Logos: WHY Z': 'هوية وشعار WHY Z',
    'Identity for WHY Z, a creative marketing agency: a question mark that resolves into a Z, a deep green palette, a type system, and applications from business cards to stationery.':
      'هوية وكالة التسويق الإبداعي WHY Z: علامة استفهام تنساب بصرياً لتتحول إلى حرف Z، مع لوحة ألوان خضراء عميقة ونظام خطوط ومطبوعات رسمية متكاملة.',
    '<b>Role</b> Logo and identity design': '<b>الدور</b> تصميم الشعار والهوية الكاملة',
    '<b>Brief</b> Build an agency brand bridging creative curiosity ("Why") with complete execution ("Z").':
      '<b>الملخص</b> بناء هوية لوكالة إبداعية تجمع بين الشغف بالتساؤل ("Why") والتنفيذ المتكامل حتى النهاية ("Z").',
    '<b>Outcome</b> A distinctive logo mark resolving ? into Z, backed by a unified stationery and type system.':
      '<b>النتيجة</b> شعار مبتكر يحول علامة الاستفهام إلى Z مع منظومة مطبوعات وخطوط موحدة.',

    '03 / SOCIAL MEDIA DESIGN': '03 / تصاميم السوشال ميديا',
    'Take Car Taxi': 'تيك كار تاكسي (Take Car Taxi)',
    'A campaign post for a taxi brand, built on its yellow and black identity: a bold headline, a road-sign metaphor for the months ahead, and the logo applied to the vehicle.':
      'تصميم حملة إعلانية لخدمة نقل تعتمد هويتها الصفراء والسوداء: عنوان جريء، استعارة ذكية من إشارات الطرق، وتطبيق الشعار مباشرة على المركبة.',
    '<b>Role</b> Social media design': '<b>الدور</b> تصميم حملات التواصل الاجتماعي',
    '<b>Brief</b> Design an attention-grabbing social campaign reinforcing a bold yellow-and-black taxi brand.':
      '<b>الملخص</b> تصميم محتوى بصري خاطف للأنظار يعزز حضور الهوية الصفراء والسوداء للخدمة.',
    '<b>Outcome</b> High-contrast visuals with road-sign metaphors and vehicle branding that boosted recall.':
      '<b>النتيجة</b> تصاميم عالية التباين باستعارات مرورية عزّزت تذكّر العلامة التجارية.',
    'More work on Google Drive': 'المزيد من الأعمال على Google Drive',

    /* Web UI: Luna Pharmacist */
    'Web Architecture & Interactive UI': 'هندسة الويب وواجهات الاستخدام التفاعلية',
    'Interfaces built <span class="serif">to convert.</span>': 'واجهات صُممت <span class="serif">لتصنع التحويل.</span>',
    'Full-stack frontend redesign transforming static landing pages into high-trust, brand-faithful interactive web experiences with section-by-section transition storytelling.':
      'إعادة هندسة وتصميم متكاملة للواجهات الأمامية لتحويل صفحات الهبوط الجامدة إلى تجارب ويب تفاعلية عالية الموثوقية تحافظ على روح الهوية.',
    'PRODUCED 00:00:24': 'تم الإنتاج 00:00:24',
    'REDESIGNED UI SCREENS': 'شاشات الواجهة المعاد تصميمها',
    'Luna Pharmacist <span class="serif">لونا — تصميم وتطوير تجربة تفاعلية متكاملة</span>':
      'الصيدلانية لونا — <span class="serif">تصميم وتطوير تجربة تفاعلية متكاملة</span>',
    'Status: Completed (2026)': 'الحالة: مكتمل (2026)',
    'HTML5 / CSS3 / Vanilla JS (RTL)': 'HTML5 / CSS3 / Vanilla JS (دعم RTL)',
    'Brand-Faithful UI & Motion Reel': 'واجهة متطابقة مع الهوية وفيديو عرض حركي',
    'Case Study Brief': 'ملخص دراسة الحالة',
    '<span class="film-quote-mark">“</span>Re-engineering a static clinical consultation landing page into a multi-section interactive Arabic RTL platform — preserving 100% of the pharmacist\'s rose-cream-gold identity, medical protocols, and contact channels while elevating conversion clarity.<span class="film-quote-mark">”</span>':
      '<span class="film-quote-mark">«</span>إعادة هندسة صفحة هبوط استشارية ساكنة وتحويلها إلى منصة عربية تفاعلية متعددة الأقسام (RTL) — مع الحفاظ التام على الهوية اللونية الوردية والذهبية والبروتوكولات الطبية وقنوات الحجز مع مضاعفة وضوح التحويل.<span class="film-quote-mark">»</span>',
    'Editorial Hero & Bento Proof': 'قسم افتتاحي تحريري وشبكة Bento',
    'Built an architectural hero studio frame with floating pill navigation, 3-lens portrait switcher, live consultation glass widget, and split <strong>Bento</strong> stats preserving her exact brand palette.':
      'بناء واجهة افتتاحية متكاملة بشريط تنقل عائم، محوّل عرض ثلاثي الأنماط، بطاقة استشارة زجاجية فورية، وإحصائيات Bento متناغمة مع ألوان الهوية بدقة.',
    'Interactive Clinical Architecture': 'بنية استشارية طبية تفاعلية',
    'Engineered an orbital SVG Body-Signals protocol map, numbered glass principles (01–03), interactive Myth vs Fact deck, and a glowing vertical milestone timeline leading directly to WhatsApp booking.':
      'هندسة خريطة إشارات الجسم التفاعلية بـ SVG، بطاقات مبادئ زجاجية مرقمة (01–03)، بطاقات مقارنة الخرافة والحقيقة، وخط زمني مضيء يقود مباشرة إلى الحجز عبر واتساب.',
    'Real Before/After Transition Film': 'فيديو مقارنة حقيقي (قبل / بعد)',
    'Produced a 1080p section-by-section transition showcase comparing live desktop captures across slider wipes, split screens, and calibrated <strong>−14 LUFS</strong> UI sound effects.':
      'إنتاج فيديو عرض بدقة <span dir="ltr">1080p</span> يقارن قسماً بقسم بين التصميم القديم والنسخة الجديدة عبر انتقالات انسيابية ومؤثرات صوتية معايرة عند <strong dir="ltr">−14 LUFS</strong>.',
    'Explore Live Website & Case Deliverables:': 'استكشف الموقع الفعلي ومخرجات المشروع:',
    'Open Live Interactive Site': 'افتح الموقع التفاعلي الحي',
    'Open Drive Portfolio Archive': 'افتح أرشيف التصميم على Drive',
    'View Redesigned UI Sheet': 'عرض لوحة شاشات الواجهة',

    /* Motion Graphics */
    'Motion Graphics': 'الموشن جرافيك',
    'Identities in <span class="serif">motion.</span>': 'هويات بصرية <span class="serif">في حركة حية.</span>',
    'Animated brand reveals, dynamic visual identities, UI product demonstrations, and kinetic motion reels built to hold attention.':
      'إظهار متحرك للشعارات، هويات بصرية ديناميكية، استعراض تفاعلي لواجهات التطبيقات، وفيديوهات موشن مصممة لجذب الانتباه.',
    '01 / BRAND & SOCIAL MOTION': '01 / موشن العلامات والسوشال',
    'SUB Coffee Identity Motion': 'موشن هوية SUB Coffee',
    'Kinetic social motion reel capturing the coffee craft, vibrant brand typography, and dynamic packaging reveal for SUB Coffee.':
      'فيديو موشن إعلاني سريع الإيقاع يبرز حرفة القهوة، التايبوغرافي الحيوي، وكشف التغليف الحديث لعلامة SUB Coffee.',
    'Client Work': 'عمل عميل',
    'Brand Motion': 'موشن الهوية',
    'Social Reel': 'ريل للسوشال',
    '@subcoffee1 on Instagram': '@subcoffee1 على إنستغرام',

    '02 / KINETIC IDENTITY': '02 / هوية حركية',
    'Movo Dynamic Motion': 'موشن Movo الديناميكي',
    'Energetic delivery brand logo reveal with rhythmic pacing, bold geometric transitions, and sound-synced kinetic elements.':
      'تحريك شعار علامة توصيل بإيقاع سريع، انتقالات هندسية جريئة، وتناغم بصري متزامن مع المؤثرات الصوتية.',
    'Delivery Brand': 'علامة توصيل',
    'Identity System': 'نظام هوية',
    '@movo.delivery on Instagram': '@movo.delivery على إنستغرام',

    '03 / PRODUCT & UI MOTION': '03 / موشن المنتجات والواجهات',
    'Radd Application Demo': 'عرض تطبيق ردّ (Radd)',
    'Product motion design demonstrating interface workflows, screen transitions, and feature interactions in motion.':
      'تصميم موشن تعريفي لمنتج رقمي يوضح مسارات الواجهة، انتقالات الشاشات، وتفاعل المزايا بانسيابية.',
    'Concept': 'تصور إبداعي',
    'UI/UX Motion': 'موشن UI/UX',
    'App Walkthrough': 'جولة داخل التطبيق',
    'Product Demo': 'عرض المنتج',

    '04 / COMMERCIAL PRODUCT MOTION': '04 / موشن تجاري للمنتجات',
    'MaHawa Products & Packaging': 'منتجات وتغليف MaHawa',
    'Commercial product motion showcasing premium food and beverage packaging, natural ingredients, and lifestyle presentation for MaHawa (UAE).':
      'موشن تجاري يبرز تغليف المنتجات الغذائية الفاخرة، المكونات الطبيعية، وأسلوب العرض التجاري لعلامة MaHawa الإماراتية.',
    'Product Motion': 'موشن المنتجات',
    'F&B Commercial': 'إعلان أغذية ومشروبات',
    'Gulf Market': 'السوق الخليجي',
    'Official Website: mahawa.ae': 'الموقع الرسمي: mahawa.ae',
    '@mahawa.ae on Instagram': '@mahawa.ae على إنستغرام',

    '05 / LOGO ANIMATION': '05 / تحريك الشعارات',
    'Zuhal Identity Animation': 'تحريك هوية زُحَل (Zuhal)',
    'Orbital celestial logo reveal with smooth kinetic typography, atmospheric depth, and fluid particle motion for Saturn Shop.':
      'تحريك شعار مداري بإيحاء فلكي، نصوص حركية ناعمة، عمق بصري، وحركة جزيئات متدرجة لمتجر Saturn Shop.',
    'Logo Animation': 'تحريك الشعار',
    '@saturn_shop0 on Instagram': '@saturn_shop0 على إنستغرام',

    '06 / SHOWCASE REEL': '06 / ريل استعراضي',
    'Evolution: Old to New': 'التطور البصري: من القديم إلى الجديد',
    'Side-by-side progression reel capturing the transformation from initial creative explorations into clean, modern brand systems.':
      'ريل مقارنة يوثّق مسيرة التطور من البدايات التجريبية إلى بناء أنظمة هوية بصرية حديثة ومتماسكة.',
    'Evolution Reel': 'ريل تطور الأعمال',
    'Showcase': 'عرض أعمال',

    /* AI Films */
    'Cinema, <span class="serif">narrative & hybrid.</span>': 'السينما، <span class="serif">السرد والإنتاج الهجين.</span>',
    'Original cinematic short films, on-location mobile filmmaking, and AI-native multi-view pipelines engineered for widescreen cinema and vertical screens.':
      'أفلام سينمائية قصيرة أصلية، تصوير ميداني بالهاتف الذكي، وخطوط إنتاج متعددة الزوايا بالذكاء الاصطناعي مهيأة للشاشات العرضية والعمودية.',
    'PRODUCED 00:01:00': 'المدة المنتجة 00:01:00',
    'DUAL FACIAL IDENTITY MATRIX': 'مصفوفة ثبات الملامح الثنائية',
    '8-Angle & 9-Angle Multi-View Identity': 'هوية متعددة الزوايا (8 و 9 زوايا)',
    'Stronger Than Us <span class="serif">أقوى منا: سينما الذكاء الاصطناعي الهجينة</span>':
      'أقوى منا (Stronger Than Us) <span class="serif">سينما الذكاء الاصطناعي الهجينة</span>',
    'Starring Khalil Khalil & Lead Actress': 'بطولة خليل خليل والبطلة المشاركة',
    '16:9 Cinematic Widescreen': 'قياس سينمائي عريض 16:9',
    'Multi-Angle Generative Video Synthesis': 'تركيب فيديو توليدي متعدد الزوايا',
    'Narrative Logline': 'الملخص الدرامي (Logline)',
    '<span class="film-quote-mark">“</span>Two souls suspended above the slumber of a glowing city. Between a clenched hand on cold stone and a tender embrace against the skyline, an unspoken connection emerges that defies the weight of the world below.<span class="film-quote-mark">”</span>':
      '<span class="film-quote-mark">«</span>روحان معلّقتان فوق سكون مدينة متوهجة. بين قبضة مشدودة على حجر بارد وعناق صامت أمام الأفق، يولد رابط خفي يتحدى ثقل العالم بالأسفل.<span class="film-quote-mark">»</span>',
    'Dual-Actor Identity Preservation': 'الحفاظ على ملامح الممثلين بدقة',
    'Engineered multi-angle 8-angle and 9-angle studio matrices for both actors, achieving zero facial drift, consistent bone structure, and seamless emotional coherence across all three generative scenes.':
      'تطوير مصفوفات استوديو بـ 8 و 9 زوايا لكلا الممثلين لضمان صفر تغيّر في الملامح وثبات تام لتفاصيل الوجه عبر كافة المشاهد التوليدية.',
    'Chiaroscuro & City Bokeh Composition': 'إضاءة درامية وتكوين أفق المدينة',
    'Atmospheric night lighting featuring cool rim lights, volumetric rooftop mist, and creamy city light circles contrasting against deep obsidian shadows.':
      'إضاءة ليلية جوية مع إضاءة حواف باردة، ضباب سطوح سينمائي، وعزل أضواء المدينة مقابل ظلال عميقة متباينة.',
    'Pacing & Cinematic Audio Design': 'الإيقاع وتصميم الصوت السينمائي',
    'Edited and scored in CapCut with dynamic spatial audio, building from quiet intimate tension to an expansive emotional resolution overlooking the rooftop panorama.':
      'مونتاج ومكساج صوتي ديناميكي يتصاعد من توتر حميمي هادئ إلى ذروة عاطفية واسعة فوق المشهد الليلي.',
    'Explore Production Pipeline & Assets:': 'استكشف خط الإنتاج والملفات:',
    'Open Drive Film Archive': 'فتح أرشيف الفيلم على Drive',
    'View Dual Identity Matrix': 'عرض مصفوفة الملامح الثنائية',
    'Watch Master on Drive': 'مشاهدة النسخة الأصلية على Drive',

    'FACIAL IDENTITY CONDITIONING': 'توجيه وتثبيت ملامح الشخصية',
    'Zanzibar: The Hybrid Reel <span class="serif">رحلة زنجبار: سينما الذكاء الاصطناعي الهجينة</span>':
      'رحلة زنجبار: الريل الهجين <span class="serif">سينما الذكاء الاصطناعي الهجينة</span>',
    'Filmed in Zanzibar, Tanzania': 'صُوّر ميدانياً في زنجبار، تنزانيا',
    'iPhone 15 Pro • Blackmagic Camera': 'iPhone 15 Pro • تطبيق Blackmagic Camera',
    'Hugging Face Generative Video': 'فيديو توليدي عبر Hugging Face',
    'Concept • Morning in Stone Town': 'الفكرة • صباح في المدينة الحجرية',
    '<span class="film-quote-mark">“</span>A waking ritual unfolding from golden equatorial curtains to the historic coral-stone alleys of Zanzibar. Real-world mobile cinematography anchored with an AI-generated identity matrix to expand narrative B-roll without morphing or synthetic drift.<span class="film-quote-mark">”</span>':
      '<span class="film-quote-mark">«</span>طقس استيقاظ ينساب من ستائر استوائية ذهبية نحو أزقة زنجبار الحجرية العريقة؛ سينما موبايل حقيقية مدعومة بمصفوفة ملامح ذكية لتوسيع اللقطات السردية دون أي تشوّه بصري.<span class="film-quote-mark">»</span>',
    'Mobile 4K Cinematography': 'سينما موبايل بدقة 4K',
    'Shot on iPhone 15 Pro with the <strong>Blackmagic Camera</strong> app for uncompressed tonal control, intentional chiaroscuro lighting, and high-frame-rate water macro choreography.':
      'تصوير على iPhone 15 Pro بتطبيق <strong>Blackmagic Camera</strong> لضمان تحكم لوني سينمائي غير مضغوط وتباين ضوئي مقصود مع لقطات ماكرو عالية الإطارات.',
    '2K Facial Identity Matrix': 'مصفوفة ملامح بدقة 2K',
    'A multi-angle 9-view reference matrix engineered to anchor character consistency and facial structure, allowing generative models to produce cinematic transitions without uncanny morphing.':
      'مصفوفة مرجعية من 9 زوايا صُممت لتثبيت بنية الوجه والهوية البصرية كي تنتج النماذج التوليدية انتقالات سينمائية سلسة دون تشوه.',
    'Rhythmic Foley & Cyclical Framing': 'مؤثرات صوتية وتأطير دائري',
    'Spatial Foley design paired with cyclical visual symmetry: beginning with the slit of morning curtains and concluding with the shut of an antique carved Swahili Zanzibar door.':
      'تصميم صوتي فراغي متناغم مع تناظر بصري دائري يبدأ بانشقاق ستائر الصباح ويُختم بإغلاق باب زنجباري أثري منقوش.',
    'Open Drive Pipeline Archive': 'فتح أرشيف العمل على Drive',
    'Watch Master Reel on Drive (HD)': 'مشاهدة النسخة الكاملة على Drive',
    'View 2K Face Matrix': 'عرض مصفوفة الملامح 2K',

    'REC 03:17:41': 'تسجيل 03:17:41',
    'EXECUTIVE PRODUCTION BIBLE': 'ملف الإنتاج التنفيذي الشامل',
    'The Last Reflection <span class="serif">الانعكاس الأخير</span>':
      'الانعكاس الأخير <span class="serif">فيلم رعب نفسي قصير</span>',
    'Status: In Pre-Production': 'الحالة: في مرحلة ما قبل الإنتاج',
    'Written & Directed by Khalil Khalil & Yazed Mlhem': 'تأليف وإخراج: خليل خليل ويزيد ملحم',
    '9:16 Smartphone Format': 'تنسيق سينمائي عمودي 9:16',
    '<span class="film-quote-mark">“</span>Two parallel rooms, two mirrors, and reflections that stop obeying their owners. What begins as a half-second latency escalates into an eerie, synchronized communication between the mirrors across both houses.<span class="film-quote-mark">”</span>':
      '<span class="film-quote-mark">«</span>غرفتان متوازيتان، مرآتان، وانعكاسات تتوقف عن إطاعة أصحابها. ما يبدأ بتأخير زمني قدره نصف ثانية يتصاعد إلى تواصل غامض ومتزامن بين المرآتين عبر المنزلين.<span class="film-quote-mark">»</span>',
    'Two-Layer Mirror Composite': 'دمج مرآتي ثنائي الطبقات',
    'Locked-tripod Take A (real actor) and Take B (reflection) composited with sub-pixel polygon masks via custom <strong>Remotion (React)</strong> code and After Effects to overcome optical mirror constraints.':
      'لقطتان بثبات كامل للكاميرا — الواقع والانعكاس — مدمجتان بأقنعة دقيقة عبر برمجة <strong>Remotion (React)</strong> و After Effects لتجاوز قيود التصوير أمام المرايا.',
    'Cinema-Grade Audio Architecture': 'هندسة صوتية بمعيار سينمائي',
    'Calibrated to strict broadcast loudness: Dialogue at <strong>−16 LUFS</strong>, True Peak at <strong>−3 dBFS</strong>, and a binaural <strong>55Hz Sub Drone</strong> engineered to generate visceral psychological dread.':
      'صوت معاير بمواصفات البث الاحترافية: حوار عند <strong dir="ltr">−16 LUFS</strong>، وقمة <strong dir="ltr">−3 dBFS</strong>، مع طبقة تردد عميقة <strong dir="ltr">55Hz Sub Drone</strong> لتعزيز التوتر النفسي.',
    '111-Page Companion Novel (PDF) & AI Spec': 'رواية مرافقة (111 صفحة) ودليل اللقطات',
    'A full-length companion psychological thriller exploring the metaphysical lore of the mirrors, accompanied by an 11-page shot-by-shot AI visual prompt guide for production prototyping.':
      'رواية إثارة نفسية كاملة من 111 صفحة تستكشف عالم المرايا، مرفقة بدليل أوامر AI مفصّل من 11 صفحة لقطة بلقطة لنمذجة المشاهد.',
    'Explore Official Production Artifacts:': 'استكشف وثائق الإنتاج الرسمية:',
    'Production Bible (EN Edition)': 'ملف الإنتاج التنفيذي (PDF)',
    'Companion Novel (111p PDF)': 'الرواية الكاملة (111 صفحة)',
    'AI Prompts Guide (11p PDF)': 'دليل أوامر AI (11 صفحة)',

    /* Photography Section & Filter Tabs */
    'Visual Direction & Photography': 'الإخراج البصري والتصوير الفوتوغرافي',
    'Fashion & <span class="serif">editorial.</span>': 'الأزياء والتصوير <span class="serif">التحريري.</span>',
    'Commercial lookbooks, editorial lighting studies, and street-style aesthetic direction captured with cinematic color grading and precision natural light.':
      'مجموعات تصوير تجارية للأزياء، دراسات إضاءة تحريرية، وإخراج بصري بأساليب ستريت وير وتصحيح لوني سينمائي.',
    'All Works <span>(12)</span>': 'كافة الأعمال <span>(12)</span>',
    'Editorial & Sunlight': 'تحريري وإضاءة شمس',
    'Automotive & Luxury': 'سيارات وفخامة',
    'Urban Streetwear': 'أزياء شوارع حضرية',
    'Beauty & Couture': 'جمال وأزياء راقية',

    'Editorial Lighting': 'إضاءة تحريرية',
    'Geometric Shadows & Sunlight': 'ظلال هندسية وإضاءة طبيعية',
    'Hard directional natural light, staircase shadow play, and high-fashion monochromatic styling.':
      'إضاءة شمس طبيعية حادة وتكوين ظلال هندسية مع تنسيق أزياء أحادي اللون.',
    'Luxury Automotive': 'سيارات فاخرة',
    'Automotive Fashion Exterior': 'بورتريه أزياء خارجي مع سيارة رياضية',
    'Dark sports coupe silhouette, leather styling, and moody atmospheric tone.':
      'تكوين سينمائي مع سيارة كوبيه رياضية داكنة وإطلالة جلدية بأجواء غامقة.',
    'Low-Angle Streetwear Hero': 'لقطة ستريت وير بزاوية منخفضة',
    'Low-angle dynamic framing, industrial rustic textures, and rugged streetwear lookbook.':
      'تأطير ديناميكي بزاوية منخفضة مع خامات صناعية وتنسيق أزياء عصري.',
    'Beauty & Retouch': 'تجميل ومعالجة لونية',
    'Glamour & Beauty Retouch': 'بورتريه تجميلي ومعالجة احترافية',
    'Natural outdoor beauty portrait with botanical depth and precision color retouching.':
      'بورتريه جمالي خارجي بعمق ميداني طبيعي ومعالجة دقيقة للبشرة والألوان.',
    'Golden Hour': 'الساعة الذهبية',
    'Golden Hour Railing Silhouette': 'سيلويت الغروب الذهبي',
    'Warm directional sunset light and architectural ironwork framing.':
      'ضوء غروب دافئ موجه وتأطير معماري متقن.',
    'Haute Couture': 'أزياء راقية (Haute Couture)',
    'Royal Haute Couture Gown': 'فستان سهرة راقٍ بإخراج خارجي',
    'Grand volumetric gown showcase capturing textile texture and outdoor majesty.':
      'إبراز تفاصيل القماش والحجم الفاخر لفستان سهرة في فضاء خارجي مفتوح.',
    'Cinematic Portrait': 'بورتريه سينمائي',
    'Coupe Cockpit Portrait': 'بورتريه داخل مقصورة السيارة',
    'Close-up interior automotive fashion portrait with rich color grading.':
      'لقطة قريبة داخل مقصورة السيارة مع تدرج لوني دافئ وغني.',
    'Lookbook Direction': 'إخراج Lookbook',
    'Architectural Streetwear': 'أزياء حضرية وخلفية معمارية',
    'Contrasting modern streetwear elements against classical architectural stone.':
      'تباين بصري بين أزياء الشارع الحديثة والحجر المعماري الكلاسيكي.',
    'Fashion Lookbook': 'مجموعة أزياء',
    'Contemporary Minimalist Chic': 'أناقة معاصرة وبساطة حديثة',
    'Modern minimalist backdrop, relaxed tailoring, and urban lifestyle aesthetics.':
      'خلفية حديثة مبسّطة وتنسيق أزياء مريح بطابع عصري.',
    'Bridal Editorial': 'تصوير فساتين الزفاف',
    'Evening Lace Textile Detail': 'تفاصيل الدانتيل والإضاءة الرومانسية',
    'Intricate lace embroidery and soft romantic color grading in natural light.':
      'توثيق نقوش الدانتيل الدقيقة بتدرج لوني ناعم وإضاءة طبيعية.',
    'Fashion Portrait': 'بورتريه أزياء',
    'Outdoor Fashion Silhouette': 'بورتريه أزياء خارجي',
    'Bold textile patterns, natural outdoor setting, and warm portrait tones.':
      'نقوش جريئة وبيئة مفتوحة مع درجات لونية دافئة.',
    'Streetwear Direction': 'إخراج ستريت وير',
    'Urban Lifestyle & Casual Tailoring': 'أسلوب حياة حضري وإطلالة كاجوال',
    'Relaxed streetwear styling, neutral studio palette, and natural editorial poise.':
      'تنسيق ستريت وير مريح بلوحة ألوان محايدة وحضور بصري طبيعي.',

    /* Services, Process, Numbers, About */
    'What I <span class="serif">do best.</span>': 'مجالات <span class="serif">تميّزي.</span>',
    'Logos, Arabic calligraphy systems, complete brand books, and visual foundations built to make businesses memorable.':
      'تصميم الشعارات، أنظمة الخط العربي، كتب الهوية البصرية، والأسس التصميمية التي ترسّخ حضور العلامات التجارية.',
    'AI Cinema & Photography': 'سينما الذكاء الاصطناعي والتصوير',
    '4K mobile cinematography, commercial editorial photography, and generative multi-view AI video pipelines for high-end campaigns.':
      'تصوير سينمائي بالهاتف بدقة 4K، تصوير تجاري وتحريري، وإنتاج فيديو توليدي متعدد الزوايا للحملات الإعلانية.',
    'Motion & Kinetic Video': 'الموشن جرافيك والفيديو الحركي',
    'Animated logo reveals, kinetic typography, and high-retention short-form video assets engineered to stop the scroll.':
      'تحريك الشعارات، التايبوغرافي الحركي، وفيديوهات قصيرة عالية الاحتفاظ مصممة لإيقاف التمرير وجذب المشاهد.',
    'Content Strategy & Growth': 'استراتيجية المحتوى والنمو',
    'Full social media management, persuasive copywriting, competitor mining, and 30-day organic growth engines designed to drive real sales.':
      'إدارة شاملة للمحتوى، كتابة نصوص إعلانية مقنعة، تحليل المنافسين، وخطط نمو لمدة 30 يوماً تركز على النتائج.',
    'Specialized execution capabilities': 'مهارات التنفيذ المتخصصة',
    '30-Day Growth Engines': 'خطط نمو 30 يوماً',
    'Commercial Photography': 'التصوير التجاري',
    'Social Media Management': 'إدارة منصات التواصل',
    'Ad Copywriting & Scripts': 'كتابة الإعلانات والسيناريو',
    'Arabic Calligraphy': 'الخط العربي',
    'Performance Creatives': 'تصاميم الأداء الإعلاني',
    'Brand Guidelines': 'أدلّة الهوية البصرية',

    'How I Work': 'كيف أعمل',
    'Four steps, <span class="serif">no surprises.</span>': 'أربع خطوات واضحة <span class="serif">دون مفاجآت.</span>',
    'no surprises.': 'دون مفاجآت.',
    'Discuss': 'مناقشة الفكرة',
    'We talk through goals, audience and constraints.': 'نتناقش حول الأهداف، الجمهور المستهدف، والمحددات الأساسية.',
    'Direction, references and a first visual route.': 'رسم التوجه الإبداعي، المراجع البصرية، والمسار الأولي.',
    'Execution': 'التنفيذ والإتقان',
    'Design, edit and motion, produced and refined.': 'إنتاج التصميم والمونتاج والموشن ومراجعته حتى الوصول للجودة المطلوبة.',
    'Delivery': 'التسليم النهائي',
    'Final files in every format you need.': 'تسليم الملفات النهائية بكافة الصيغ والمقاسات المطلوبة للنشر والطباعة.',

    'By The Numbers': 'أرقام ودراسات موثّقة',
    'Why design <span class="serif">pays off.</span>': 'لماذا يصنع التصميم <span class="serif">فرقاً حقيقياً.</span>',
    'Published research and industry data, not client claims. Each figure links to its source.':
      'بيانات منشورة ودراسات قطاعية موثّقة بمصادرها المباشرة.',
    "The time it takes people to form a lasting judgment of a page's visual appeal.":
      'الوقت الذي يستغرقه الزائر لتكوين انطباع دائم عن جاذبية التصميم البصري.',
    'Nature, 2006: Lindgaard et al.': 'دراسة Nature (2006): Lindgaard وآخرون',
    'Revenue growth that surveyed marketers attribute to presenting a brand consistently. A survey estimate, not a guarantee.':
      'نمو في العوائد يعزوه المسوّقون في الاستطلاعات إلى اتساق تقديم الهوية البصرية للعلامة.',
    'Lucidpress, via Contently (2021)': 'تقرير Lucidpress عبر Contently (2021)',
    'Of consumers say they want to see more video from the brands they follow.':
      'من المستهلكين يؤكدون رغبتهم بمشاهدة المزيد من محتوى الفيديو من العلامات التي يتابعونها.',
    'Wyzowl State of Video Marketing 2026': 'تقرير Wyzowl لتسويق الفيديو 2026',
    'Social media user identities in Saudi Arabia in October 2025, equal to 111% of the population (accounts, not unique people).':
      'حساب نشط على منصات التواصل في السعودية (أكتوبر 2025)، بما يعادل 111% من السكان.',
    'DataReportal, Digital 2026: Saudi Arabia': 'تقرير DataReportal الرقمي 2026: السعودية',

    'About Me': 'نبذة عني',
    'Visual thinker. <span class="serif">Creative builder.</span>': 'مفكر بصري. <span class="serif">ومنفذ مشاريع إبداعية.</span>',
    "I'm <strong>Khalil Mohammad Khalil</strong> (Khalil Khalil), a brand architect, visual director, and <strong>AI hybrid filmmaker</strong> based in Syria, working with clients across the Arab world and beyond. I work fluently in <strong>English and Arabic</strong>, so the work feels native in both.":
      'أنا <strong>خليل محمد خليل</strong> (خليل خليل)، مصمم أنظمة هوية، مخرج بصري، و<strong>صانع أفلام هجينة بالذكاء الاصطناعي</strong> مقيم في سوريا وأعمل مع عملاء في العالم العربي وخارجه، وأنجز المشاريع بطلاقة باللغتين <strong>العربية والإنجليزية</strong>.',
    'I am a law graduate from <strong>Al Hawash Private University (HPU)</strong> in Syria, and I am currently studying Computer Science at <strong>University of the People (UoPeople)</strong> (English: <strong>CEFR B2+</strong> certified). I also build AI-assisted software tools, design prompt workflows, and work in digital forensics and bug documentation, which shapes how I plan, structure and deliver every project. That work lives on the <a class="inline-link" href="technical.html">AI Systems & Software page →</a>.':
      'أحمل إجازة في الحقوق من <strong>جامعة الحواش الخاصة (HPU)</strong> في سوريا، وأدرس حالياً علوم الحاسوب في <strong>جامعة الشعب الأمريكية (UoPeople)</strong> (مع شهادة لغة إنجليزية <strong>CEFR B2+</strong>). كما أطور أدوات برمجية بالذكاء الاصطناعي وأعمل في التحقيق الرقمي، مما ينعكس انضباطاً وهيكلة واضحة على كل عمل إبداعي. يمكنك استعراض هذا الجانب في <a class="inline-link" href="technical.html">صفحة أنظمة الذكاء الاصطناعي والبرمجيات ←</a>.',
    'Design, brand identity, and motion. A separate technical CV is on the AI Systems & Software page.':
      'التصميم، بناء الهوية البصرية، والموشن جرافيك. وتوجد سيرة تقنية منفصلة في صفحة أنظمة الذكاء الاصطناعي والبرمجيات.',
    'I am a law graduate from <strong>Al Hawash Private University (HPU)</strong> in Syria, and I am currently studying Computer Science at <strong>University of the People (UoPeople)</strong> (English: <strong>CEFR B2+</strong> certified). I also build AI-assisted software tools, design prompt workflows, and work in digital forensics and bug documentation, which shapes how I plan, structure and deliver every project. That work lives on the <a class="inline-link" href="technical.html">AI solutions page →</a>.':
      'أحمل إجازة في الحقوق من <strong>جامعة الحواش الخاصة (HPU)</strong> في سوريا، وأدرس حالياً علوم الحاسوب في <strong>جامعة الشعب الأمريكية (UoPeople)</strong> (مع شهادة لغة إنجليزية <strong>CEFR B2+</strong>). كما أطور أدوات برمجية بالذكاء الاصطناعي وأعمل في التحقيق الرقمي، مما ينعكس انضباطاً وهيكلة واضحة على كل عمل إبداعي. يمكنك استعراض هذا الجانب في <a class="inline-link" href="technical.html">صفحة الحلول التقنية ←</a>.',
    'Design, brand identity, and motion. A separate technical CV is on the AI solutions page.':
      'التصميم، بناء الهوية البصرية، والموشن جرافيك. وتوجد سيرة تقنية منفصلة في صفحة الحلول التقنية.'
  };

  /* Build normalized dictionary lookup */
  var DICT = Object.create(null);
  Object.keys(RAW_DICT).forEach(function (k) {
    DICT[norm(k)] = RAW_DICT[k];
  });

  var PAGE_META = {
    'index': {
      title_ar: 'خليل خليل — مصمم غرافيك وهويات · برمجيات، أنظمة AI وأمن سيبراني',
      desc_ar: 'الموقع الرسمي لخليل خليل: مصمم غرافيك وهويات بصرية وموشن، ومطور برمجيات وأنظمة ذكاء اصطناعي (USDS) وباحث أمن سيبراني.'
    },
    'technical': {
      title_ar: 'خليل خليل — مطور برمجيات، أنظمة AI وأمن سيبراني',
      desc_ar: 'برمجيات ويندوز وويب منشورة (Nabra، Phoenix، Sada)، منظومة المهارات المعيارية USDS، أبحاث أمنية لدى Meta و TikTok، وتحقيق جنائي رقمي.'
    },
    'design': {
      title_ar: 'خليل خليل — مصمم غرافيك وهويات بصرية ومخرج موشن',
      desc_ar: 'بورتفوليو التصميم الغرافيكي، الهويات البصرية، شعارات الخط العربي، الموشن جرافيك، واجهات الاستخدام، وأفلام الذكاء الاصطناعي.'
    }
  };

  function detectPageKey() {
    var path = (window.location.pathname || '').toLowerCase();
    if (path.indexOf('technical') !== -1) return 'technical';
    if (path.indexOf('design') !== -1) return 'design';
    return 'index';
  }

  function applySpecialControls(lang) {
    var msgInput = document.getElementById('triageMessage');
    if (msgInput) {
      snapshotAttr(msgInput, 'placeholder');
      if (lang === 'ar') {
        msgInput.setAttribute('placeholder', 'اشرح باختصار ما حدث: متى بدأ المشكل؟ هل تم تغيير الإيميل أو رقم الهاتف؟ ما الرسالة الظاهرة؟');
      }
    }
    var nameInput = document.getElementById('triageName');
    if (nameInput) {
      snapshotAttr(nameInput, 'placeholder');
      if (lang === 'ar') {
        nameInput.setAttribute('placeholder', 'الاسم أو اسم الحساب @username (اختياري)');
      }
    }
    var urgency = document.getElementById('triageUrgency');
    if (urgency) {
      Array.prototype.forEach.call(urgency.options, function (opt) {
        snapshotEl(opt);
        if (lang === 'ar') {
          var v = opt.value || '';
          if (v.indexOf('Standard') !== -1) opt.textContent = 'عادي — خلال 24 ساعة';
          else if (v.indexOf('Urgent') !== -1 || v.indexOf('Critical') !== -1) opt.textContent = '🚨 طارئ وعاجل';
        }
      });
    }

    var chipMapAr = {
      'Compromised': '🚨 حساب مخترق أو مقيّد',
      'Impersonation': '🛡️ انتحال شخصية أو حساب مزور',
      'Extortion': '⚠️ ابتزاز رقمي أو تهديد خصوصية',
      'Suspicious Link': '🔍 فحص رابط مشبوه أو أدلة رقمية',
      'AI Solutions': '🤖 حلول ذكاء اصطناعي وأتمتة',
      'General': '💬 استشارة تقنية عامة'
    };
    document.querySelectorAll('.chip-btn').forEach(function (chip) {
      snapshotEl(chip);
      if (lang === 'ar') {
        var val = chip.getAttribute('data-val') || '';
        Object.keys(chipMapAr).forEach(function (k) {
          if (val.indexOf(k) !== -1) {
            chip.textContent = chipMapAr[k];
          }
        });
      }
    });

    var lbPrev = document.getElementById('lbPrev');
    var lbNext = document.getElementById('lbNext');
    var lbClose = document.getElementById('lbClose');
    var menuBtn = document.getElementById('menuBtn');
    [
      [lbPrev, 'الصورة السابقة'],
      [lbNext, 'الصورة التالية'],
      [lbClose, 'إغلاق العارض'],
      [menuBtn, 'فتح أو إغلاق القائمة']
    ].forEach(function (pair) {
      if (!pair[0]) return;
      snapshotAttr(pair[0], 'aria-label');
      if (lang === 'ar') pair[0].setAttribute('aria-label', pair[1]);
    });
  }

  /* Match semantic text-bearing elements regardless of wrapper class, safely skipping UI widgets */
  var TARGET_SELECTORS = [
    '.brand > span:not(.brand-mark)',
    'h1', 'h2', 'h3', 'h4',
    'p', 'li', 'dl > div', 'dt', 'dd',
    'figcaption', 'label', 'blockquote',
    'a', 'button', 'b', 'span',
    '.terminal-status', '.t-line', '.triage-privacy-notice',
    '.cert-badge-academic', '.assessment-badge', '.proto-header',
    '.nabra-label', '.film-rec-label', '.film-book-badge', '.film-book-stats',
    '.film-tag', '.film-logline-tag', '.film-actions-heading',
    '.photo-card-badge', '.photo-card-expand', '.landing-choice-badge',
    '.protocol-status', '.proto-badge', '.triage-pill'
  ].join(',');

  function translateElement(el) {
    if (!el || el.closest('.lang-switch') || el.hasAttribute('data-no-i18n')) return;
    if (el.id === 'nabraRaw' || el.id === 'nabraFixed' || el.closest('.tech-terminal-body')) return;

    /* Case A: exact HTML match */
    var kHtml = norm(el.innerHTML);
    if (DICT[kHtml]) {
      snapshotEl(el);
      el.innerHTML = DICT[kHtml];
      return;
    }

    /* Case B: element contains only direct inline <svg> icon(s) + text node */
    var svgs = el.querySelectorAll('svg');
    if (svgs.length > 0 && el.children.length === svgs.length) {
      var textOnly = norm(el.textContent);
      if (DICT[textOnly]) {
        snapshotEl(el);
        var nodes = [];
        Array.prototype.forEach.call(el.childNodes, function (cn) {
          if (cn.nodeType === 1 && cn.tagName.toLowerCase() === 'svg') {
            nodes.push(cn.cloneNode(true));
          }
        });
        var firstChild = el.firstChild;
        var startsWithSvg = (el.firstElementChild && firstChild && (firstChild === el.firstElementChild || (firstChild.nodeType === 3 && !firstChild.nodeValue.trim())));
        el.textContent = '';
        if (nodes.length === 2 && startsWithSvg) {
          el.appendChild(nodes[0]);
          el.appendChild(document.createTextNode(' ' + DICT[textOnly] + ' '));
          el.appendChild(nodes[1]);
        } else if (startsWithSvg) {
          nodes.forEach(function (c) { el.appendChild(c); });
          el.appendChild(document.createTextNode(' ' + DICT[textOnly]));
        } else {
          el.appendChild(document.createTextNode(DICT[textOnly] + ' '));
          nodes.forEach(function (c) { el.appendChild(c); });
        }
        return;
      }
    }

    /* Case C: plain leaf text node */
    if (el.children.length === 0) {
      var kText = norm(el.textContent);
      if (DICT[kText]) {
        snapshotEl(el);
        el.textContent = DICT[kText];
      }
    }
  }

  function applyLang(lang) {
    lang = lang === 'ar' ? 'ar' : 'en';
    var root = document.documentElement;

    try {
      markDirectionalSvgs();

      var pageKey = detectPageKey();
      var titleEl = document.querySelector('title');
      var metaDesc = document.querySelector('meta[name="description"]');

      if (lang === 'en') {
        root.lang = 'en';
        root.dir = 'ltr';

        mutatedNodes.forEach(restoreEl);
        mutatedNodes.clear();
      } else {
        root.lang = 'ar';
        root.dir = 'rtl';

        if (titleEl && PAGE_META[pageKey]) {
          snapshotEl(titleEl);
          titleEl.textContent = PAGE_META[pageKey].title_ar;
        }
        if (metaDesc && PAGE_META[pageKey]) {
          snapshotAttr(metaDesc, 'content');
          metaDesc.setAttribute('content', PAGE_META[pageKey].desc_ar);
        }

        document.querySelectorAll(TARGET_SELECTORS).forEach(translateElement);
        applySpecialControls('ar');
        markDirectionalSvgs();
      }

      document.querySelectorAll('.lang-btn[data-set-lang]').forEach(function (btn) {
        var isTarget = btn.getAttribute('data-set-lang') === lang;
        btn.classList.toggle('is-active', isTarget);
        btn.setAttribute('aria-pressed', isTarget ? 'true' : 'false');
      });

      saveLang(lang);
      document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: lang } }));
    } finally {
      root.classList.remove('lang-loading');
    }
  }

  function bindLangButtons() {
    document.querySelectorAll('.lang-btn[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-set-lang') || 'en';
        applyLang(next);
        try {
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'lang_switch', { language: next, page: detectPageKey() });
          }
          if (typeof window.clarity === 'function') {
            window.clarity('set', 'language', next);
          }
        } catch (e) {}
      });
    });
  }

  function init() {
    bindLangButtons();
    applyLang(getSavedLang());
  }

  window.PortfolioI18n = {
    getLang: getSavedLang,
    setLang: applyLang
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
