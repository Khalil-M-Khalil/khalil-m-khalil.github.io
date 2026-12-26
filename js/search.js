/* ==========================================================================
   KHALIL KHALIL — SMART BILINGUAL INTENT SEARCH (HOME HERO)
   Instant cross-language (AR <-> EN) search across HR roles, technical skills,
   creative services, shipped software, security triage, and casual queries.
   Zero external dependencies. Live-synced with js/i18n.js language switcher.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'khalil_portfolio_lang_v1';

  /* Exact verified portfolio routes, sections, PDFs & external links */
  var INDEX = [
    /* --- DESIGN / CREATIVE / GRAPHIC DESIGN --- */
    {
      id: 'graphic-design',
      cat: 'design',
      url: 'design.html#services',
      title: { en: 'Graphic Design & Brand Architecture', ar: 'التصميم الغرافيكي وهندسة الهوية' },
      desc: {
        en: 'Logos, social media campaigns, Arabic calligraphy, posters, brand books & visual systems.',
        ar: 'شعارات، تصاميم سوشال ميديا، خط عربي، بوسترات، أدلّة هوية بصرية، وأنظمة علامات تجارية.'
      },
      badge: { en: 'Design', ar: 'تصميم' },
      keywords: [
        'graphic designer', 'graphic design', 'visual designer', 'senior designer', 'brand designer',
        'art director', 'creative director', 'designer', 'design', 'logo', 'logo design', 'branding',
        'brand identity', 'visual identity', 'brand guidelines', 'brand book', 'calligraphy', 'arabic calligraphy',
        'poster', 'flyer', 'banner', 'brochure', 'ad design', 'performance creative', 'print', 'photoshop',
        'illustrator', 'figma', 'typography', 'stationery', 'packaging', 'rebrand', 'marketing design',
        'مصمم', 'مصمم غرافيك', 'مصمم جرافيك', 'غرافيك ديزاين', 'جرافيك ديزاينر', 'تصميم', 'تصميم غرافيك',
        'شعار', 'لوغو', 'تصميم شعار', 'لوجو', 'هوية', 'هوية بصرية', 'براند', 'براندنغ', 'خط عربي',
        'بوست', 'بوستر', 'بوسترات', 'فلاير', 'بنر', 'اعلان', 'إعلان', 'إعلانات', 'مطبوعات', 'بروشور',
        'فوتوشوب', 'اليستريتور', 'اليستراتور', 'تغليف', 'فيجما', 'دليل هوية', 'مصمم اعلانات', 'ابغى تصميم', 'بدي تصميم', 'بدي لوغو'
      ]
    },
    {
      id: 'brand-cases',
      cat: 'design',
      url: 'design.html#work',
      title: { en: 'Brand Case Studies (Almira, WHY Z, Take Car)', ar: 'دراسات حالة الهوية (الميرا، WHY Z، تيك كار)' },
      desc: {
        en: 'Selected real brand identities, logo marks & social media campaign artwork.',
        ar: 'مشاريع هوية بصرية حقيقية، تصميم شعارات، وحملات تواصل اجتماعي منشورة.'
      },
      badge: { en: 'Case Studies', ar: 'دراسات حالة' },
      keywords: [
        'almira', 'why z', 'whyz', 'take car', 'taxi', 'selected work', 'case study', 'case studies',
        'branding portfolio', 'design examples', 'samples', 'agency work', 'saudi', 'social media design',
        'الميرا', 'واي زد', 'تيك كار', 'تاكسي', 'اعمال تصميم', 'نماذج اعمال', 'امثلة', 'سابقة اعمال', 'سعودي', 'شغل تصميم', 'ملف اعمال'
      ]
    },
    {
      id: 'social-media',
      cat: 'design',
      url: 'design.html#services',
      title: { en: 'Social Media Design, Strategy & Growth', ar: 'تصميم محتوى السوشال ميديا واستراتيجية النمو' },
      desc: {
        en: 'Social media posts, ad copywriting, scripts, content management & 30-day growth engines.',
        ar: 'بوستات سوشال ميديا، كتابة إعلانات وسيناريو، إدارة حسابات، وخطط نمو لمدة 30 يوماً.'
      },
      badge: { en: 'Marketing', ar: 'تسويق ومحتوى' },
      keywords: [
        'social media', 'social media designer', 'social media manager', 'content strategy', 'content creator',
        'copywriting', 'ad copy', 'scripts', 'growth', 'instagram posts', 'facebook posts', 'marketing', 'campaign',
        '30 day', 'ads', 'engagement', 'digital marketing', 'smm',
        'سوشال', 'سوشال ميديا', 'سوشيال', 'بوستات', 'منشورات', 'ادارة صفحات', 'ادارة حسابات', 'انستغرام', 'انستقرام',
        'فيسبوك', 'كتابة محتوى', 'كوبي رايتنغ', 'تسويق', 'حملة', 'اعلانات ممولة', 'زيادة متابعين', 'محتوى', 'نمو', 'سكريبت'
      ]
    },
    {
      id: 'motion-graphics',
      cat: 'design',
      url: 'design.html#motion',
      title: { en: 'Motion Graphics & Logo Animation', ar: 'الموشن جرافيك وتحريك الشعارات' },
      desc: {
        en: 'Animated logo reveals, kinetic typography, commercial reels & product UI motion (6 reels).',
        ar: 'تحريك شعارات، نصوص حركية، ريلز تجارية، واستعراض تطبيقات بالحركة (6 أعمال: SUB، Movo، MaHawa...).'
      },
      badge: { en: 'Motion', ar: 'موشن' },
      keywords: [
        'motion', 'motion designer', 'motion graphics', 'logo animation', 'kinetic typography', 'after effects',
        'premiere pro', 'video editor', 'video editing', 'reel', 'reels', 'promo video', 'animated logo', 'animation',
        'sub coffee', 'movo', 'radd', 'mahawa', 'zuhal', 'saturn', 'short form', 'tiktok video', 'instagram reel',
        'موشن', 'موشن جرافيك', 'موشن غرافيك', 'تحريك', 'تحريك شعار', 'انيميشن', 'أنيميشن', 'فيديو', 'فيديوهات',
        'ريل', 'ريلز', 'مونتاج', 'افتر افكت', 'افتر افكتس', 'بريمير', 'فيديو اعلاني', 'تعديل فيديو', 'ايديت', 'مهاوا', 'موفو', 'زحل', 'رد'
      ]
    },
    {
      id: 'ai-cinema',
      cat: 'design',
      url: 'design.html#film',
      title: { en: 'AI Cinema & Hybrid Filmmaking', ar: 'سينما الذكاء الاصطناعي والأفلام الهجينة' },
      desc: {
        en: 'Original short films, multi-angle identity matrices & Remotion compositing (Stronger Than Us, Zanzibar, The Last Reflection).',
        ar: 'أفلام قصيرة أصلية، تثبيت ملامح الشخصيات متعدد الزوايا، وإخراج سينمائي هجين بالذكاء الاصطناعي.'
      },
      badge: { en: 'AI Film', ar: 'أفلام AI' },
      keywords: [
        'ai film', 'ai video', 'ai cinema', 'filmmaker', 'director', 'cinematography', 'generative video',
        'hybrid film', 'short film', 'stronger than us', 'zanzibar', 'the last reflection', 'remotion',
        'storytelling', 'sound design', 'color grading', 'capcut', 'iphone cinematography', 'face consistency',
        'فيلم', 'افلام', 'سينما', 'اخراج', 'مخرج', 'فيلم قصير', 'ذكاء اصطناعي فيديو', 'توليد فيديو',
        'زنجبار', 'اقوى منا', 'الانعكاس الاخير', 'مونتاج سينمائي', 'تصوير فيديو', 'ريموشن', 'ثبات الملامح', 'قصة'
      ]
    },
    {
      id: 'web-ui',
      cat: 'design',
      url: 'design.html#web-design',
      title: { en: 'Web Design & Interactive UI (Luna Pharmacist)', ar: 'تصميم المواقع وواجهات الاستخدام (منصة لونا)' },
      desc: {
        en: 'High-trust responsive Arabic RTL & English frontend redesigns built with HTML, CSS & JS.',
        ar: 'إعادة تصميم وتطوير واجهات مواقع وصفحات هبوط تفاعلية متجاوبة بالعربية (RTL) والإنجليزية.'
      },
      badge: { en: 'Web & UI', ar: 'ويب وواجهات' },
      keywords: [
        'web design', 'web designer', 'ui', 'ux', 'ui/ux', 'frontend', 'front-end', 'landing page',
        'website', 'redesign', 'rtl', 'arabic website', 'responsive', 'html', 'css', 'javascript', 'luna',
        'portfolio website', 'interactive', 'conversion', 'web developer', 'site',
        'موقع', 'مواقع', 'تصميم موقع', 'تصميم مواقع', 'واجهة', 'واجهات', 'صفحة هبوط', 'لاندنغ بيج',
        'تطوير ويب', 'فرونت اند', 'متجاوب', 'تعديل موقع', 'بدي موقع', 'لونا', 'صيدلانية', 'ويب', 'يو اي'
      ]
    },
    {
      id: 'photography',
      cat: 'design',
      url: 'design.html#photography',
      title: { en: 'Commercial, Fashion & Editorial Photography', ar: 'التصوير الفوتوغرافي للأزياء والإعلانات' },
      desc: {
        en: '12 curated frames: editorial lighting, automotive fashion, streetwear, couture & beauty retouch.',
        ar: '12 عملاً مختاراً: إضاءة تحريرية، سيارات وفخامة، ستريت وير، أزياء راقية، ومعالجة صور.'
      },
      badge: { en: 'Photography', ar: 'تصوير' },
      keywords: [
        'photo', 'photography', 'photographer', 'editorial', 'fashion', 'portrait', 'retouch', 'retouching',
        'lightroom', 'color grading', 'lookbook', 'streetwear', 'automotive', 'car', 'bridal', 'couture',
        'beauty', 'commercial photography', 'product photography',
        'تصوير', 'مصور', 'صور', 'فوتوغراف', 'تعديل صور', 'ريتاتش', 'لايت روم', 'بورتريه', 'ازياء', 'فاشن',
        'موديل', 'عروس', 'فساتين', 'سيارات', 'ستريت وير', 'معالجة الوان', 'تصوير منتجات', 'ساعة ذهبية'
      ]
    },

    /* --- SOFTWARE, AI SYSTEMS & ENGINEERING --- */
    {
      id: 'software-dev',
      cat: 'tech',
      url: 'technical.html#capabilities',
      title: { en: 'Software Development (C#/.NET, Python, WebGL)', ar: 'تطوير البرمجيات (C#/.NET، Python، WebGL)' },
      desc: {
        en: 'Desktop apps, local-first web tools, browser automation, SQLite & structured engineering.',
        ar: 'تطوير تطبيقات سطح مكتب وأدوات ويب محلية، أتمتة المتصفح، قواعد بيانات SQLite، وهندسة برمجية.'
      },
      badge: { en: 'Software', ar: 'برمجيات' },
      keywords: [
        'software developer', 'software engineer', 'developer', 'programmer', 'coding', 'code', 'coder',
        'python', 'csharp', 'c#', '.net', 'dotnet', 'windows app', 'desktop app', 'webgl', 'sqlite',
        'automation', 'script', 'bot', 'scraper', 'browser automation', 'tool', 'utility', 'app', 'full stack',
        'backend', 'api', 'build app', 'make program', 'fix bug', 'github', 'open source',
        'مبرمج', 'برمجة', 'تطوير برمجيات', 'مهندس برمجيات', 'مطور', 'كود', 'برنامج', 'تطبيق', 'تطبيق ويندوز',
        'اداة', 'أداة', 'بايثون', 'سي شارب', 'دوت نت', 'أتمتة', 'اتمتة', 'بوت', 'سكربت', 'تطوير تطبيقات',
        'عمل برنامج', 'بدي برنامج', 'بدي تطبيق', 'مطور ويب', 'مطور برامج', 'تقني', 'مهندس تقني', 'برمجيات'
      ]
    },
    {
      id: 'usds',
      cat: 'tech',
      url: 'technical.html#ai-protocols',
      title: { en: 'USDS v1.0.0 — Modular AI Skills Ecosystem', ar: 'منظومة USDS v1.0.0 — المهارات المعيارية للذكاء الاصطناعي' },
      desc: {
        en: '73 approved Markdown/YAML skills, 21 templates, Mode 1–4 governance & 1,291 CI checks (MIT).',
        ar: '73 مهارة معتمدة، 21 قالباً قياسياً، حوكمة Mode 1–4، و1,291 فحص CI آلي (رخصة MIT).'
      },
      badge: { en: 'Flagship AI', ar: 'مشروع AI رئيسي' },
      keywords: [
        'usds', 'universal structured development system', 'skills', 'ai skills', 'modular skills',
        'agentic', 'agentic workflows', 'ai engineer', 'ai systems', 'ai architecture', 'ai methodology',
        'prompt engineering', 'prompt engineer', 'llm', 'claude', 'chatgpt', 'gemini', 'markdown', 'yaml',
        'templates', 'ci', 'github actions', 'governance', 'adr', 'framework', 'protocol', 'protocols',
        'career roadmap', 'app validation', 'validation', 'mit', 'open source', 'cot', 'chain of thought',
        'مهارات', 'مهارة', 'منظومة', 'ذكاء اصطناعي', 'هندسة أوامر', 'هندسة اوامر', 'برومبت', 'بروتوكول', 'بروتوكولات',
        'وكلاء', 'ايجنت', 'كلود', 'شات جي بي تي', 'جيميني', 'قوالب', 'حوكمة', 'اطار عمل', 'تخطيط مشاريع',
        'فحص فكرة', 'تقييم تطبيق', 'مسار مهني', 'مهندس ذكاء اصطناعي', 'انظمة ذكاء اصطناعي', 'تنظيم الشغل'
      ]
    },
    {
      id: 'nabra',
      cat: 'tech',
      url: 'technical.html#nabra',
      title: { en: 'Nabra — Microsoft Store Windows Utility', ar: 'نبْرة (Nabra) — تطبيق ويندوز على متجر مايكروسوفت' },
      desc: {
        en: 'Certified offline C#/.NET app fixing wrong Arabic/English keyboard layout with one shortcut.',
        ar: 'تطبيق معتمد على متجر مايكروسوفت يعمل دون إنترنت لتصحيح النص المكتوب بلغة كيبورد خاطئة.'
      },
      badge: { en: 'Shipped App', ar: 'تطبيق منشور' },
      keywords: [
        'nabra', 'microsoft store', 'windows', 'keyboard', 'layout', 'lvpfh', 'offline app', 'published app',
        'c#', '.net', 'store certified', 'desktop utility',
        'نبرة', 'نبْرة', 'متجر مايكروسوفت', 'مايكروسوفت', 'كيبورد', 'لوحة مفاتيح', 'تحويل اللغة', 'تطبيق ويندوز', 'سطح مكتب', 'منشور'
      ]
    },
    {
      id: 'phoenix',
      cat: 'security',
      url: 'technical.html#projects',
      title: { en: 'Phoenix — Local Forensic & Threat Suite', ar: 'Phoenix — منصة التحقيق الجنائي وفحص التهديدات' },
      desc: {
        en: 'Zero-cloud Punycode/phishing inspection, EXIF/ELA image forensics & VoIP risk checks (#1 SY).',
        ar: 'أداة محلية لفحص روابط التصيد ونطاقات Punycode وتحليل الصور (EXIF/ELA) وأرقام VoIP.'
      },
      badge: { en: 'Forensics', ar: 'تحقيق رقمي' },
      keywords: [
        'phoenix', 'forensics', 'digital forensics', 'threat intelligence', 'phishing', 'punycode',
        'exif', 'ela', 'image forensics', 'voip', 'suspicious link', 'fake link', 'scam check', 'horizon lab',
        'تحقيق رقمي', 'تحقيق جنائي', 'فينيكس', 'فونيكس', 'فحص رابط', 'رابط مشبوه', 'تصيد', 'احتيال', 'صورة معدلة',
        'فبركة', 'ارقام وهمية', 'كشف تزوير', 'فحص ادلة', 'ادلة رقمية', 'هورايزون'
      ]
    },
    {
      id: 'sada',
      cat: 'tech',
      url: 'technical.html#sada',
      title: { en: 'Sada — Local Wi-Fi Motion Sensing (Python & WebGL)', ar: 'صدى (Sada) — استشعار الحركة عبر Wi-Fi' },
      desc: {
        en: 'Detects room movement from Wi-Fi RSSI changes locally without extra hardware or cloud.',
        ar: 'أداة Python و WebGL ترصد الحركة عبر تغيّر إشارة الواي فاي محلياً دون عتاد إضافي أو سحابة.'
      },
      badge: { en: 'R&D Tool', ar: 'مشروع تقني' },
      keywords: [
        'sada', 'wifi', 'wi-fi', 'rssi', 'motion sensing', 'sensor', 'python', 'webgl', '3d', 'hardware-free',
        'localhost', 'signal', 'prototype',
        'صدى', 'واي فاي', 'راوتر', 'حركة', 'استشعار', 'بايثون', 'اشارة', 'ثلاثي الابعاد', 'تجربة تقنية', 'مختبر'
      ]
    },

    /* --- CYBERSECURITY, RESEARCH & ACCOUNT RECOVERY --- */
    {
      id: 'security-research',
      cat: 'security',
      url: 'technical.html#research',
      title: { en: 'Vulnerability Research (Meta & TikTok Disclosures)', ar: 'أبحاث الثغرات الأمنية (Meta و TikTok)' },
      desc: {
        en: 'Documented race condition (OffSec Highlight, Mar 2026) and open redirect PoC reports.',
        ar: 'توثيق ثغرة سباق زمني بفيسبوك (إبراز OffSec مارس 2026) وثغرة إعادة توجيه مفتوحة بتيك توك.'
      },
      badge: { en: 'Security', ar: 'أمن سيبراني' },
      keywords: [
        'cybersecurity', 'security researcher', 'bug bounty', 'vulnerability', 'pentest', 'penetration tester',
        'ethical hacker', 'hacker', 'offsec', 'race condition', 'open redirect', 'facebook bug', 'tiktok bug',
        'meta whitehat', 'poc', 'security audit', 'infosec', 'appsec', 'soc', 'blue team', 'red team',
        'امن', 'أمن', 'امن سيبراني', 'أمن سيبراني', 'اختراق', 'اختبار اختراق', 'هكر', 'هاكر', 'هكر اخلاقي',
        'ثغرة', 'ثغرات', 'اكتشاف ثغرات', 'اوف سيك', 'ميتا', 'فيسبوك', 'تيك توك', 'باغ بونتي', 'حماية', 'باحث امني', 'سكيورتي'
      ]
    },
    {
      id: 'account-recovery',
      cat: 'security',
      url: 'technical.html#assessment',
      title: { en: 'Account Recovery, Takedowns & Security Triage', ar: 'استعادة الحسابات، إزالة الانتحال والتشخيص الأمني' },
      desc: {
        en: 'Compromised/disabled accounts, impersonation removal, extortion evidence & legacy closures.',
        ar: 'معالجة الحسابات المخترقة أو المقفلة، إزالة حسابات الانتحال، أدلة الابتزاز، وإغلاق حسابات المتوفين.'
      },
      badge: { en: 'Urgent Help', ar: 'مساعدة عاجلة' },
      keywords: [
        'hacked', 'hacked account', 'stolen account', 'recover account', 'account recovery', 'unban', 'disabled',
        'suspended', 'banned', 'locked', '2fa', 'impersonation', 'fake account', 'takedown', 'extortion',
        'blackmail', 'harassment', 'memorial', 'deceased account', 'triage', 'help', 'emergency', 'urgent',
        'instagram hacked', 'facebook hacked', 'whatsapp hacked',
        'مخترق', 'حساب مخترق', 'حسابي انسرق', 'انسرق', 'تهكير', 'حساب مهكر', 'استرجاع', 'استعادة', 'استرداد',
        'حظر', 'محظور', 'مقيد', 'مغلق', 'معطل', 'تسكير', 'اغلاق', 'انتحال', 'حساب مزور', 'حساب وهمي', 'تقليد',
        'ابتزاز', 'تهديد', 'تشهير', 'متوفي', 'متوفى', 'حساب متوفى', 'تحقق بخطوتين', 'طارئ', 'مساعدة', 'مشكلة حساب',
        'فيسبوك مسكر', 'انستغرام مسكر', 'واتساب مخترق', 'تبليغ', 'ازالة حساب', 'حذف حساب'
      ]
    },

    /* --- CREDENTIALS, RECOGNITION, TESTIMONIALS, CV, COURSES, CONTACT --- */
    {
      id: 'recognition',
      cat: 'creds',
      url: 'technical.html#recognition',
      title: { en: 'Recognition & Rankings (OffSec, Horizon #1, Favikon #1)', ar: 'التكريمات والتصنيفات (OffSec، Horizon #1، Favikon #1)' },
      desc: {
        en: 'OffSec Highlight (Mar 2026), Horizon Lab #1 SY (#177 Global, 93%), Favikon #1 Cybersecurity Creator SY.',
        ar: 'إبراز OffSec، المركز #1 بسوريا و #177 عالمياً في Horizon Lab، والمصنّف #1 على Favikon.'
      },
      badge: { en: 'Awards', ar: 'إنجازات' },
      keywords: [
        'awards', 'recognition', 'ranking', 'rank', '#1', 'number 1', 'top 50', 'offsec', 'horizon',
        'favikon', 'achievement', 'credibility', 'proof', 'why hire', 'hr', 'experience', 'results',
        'انجاز', 'إنجازات', 'جوائز', 'تكريم', 'تصنيف', 'المركز الاول', 'الاول على سوريا', 'ففيكون', 'فافيكن',
        'اوف سيك', 'هورايزون', 'خبرة', 'كفاءة', 'اثبات', 'موثوقية', 'توظيف'
      ]
    },
    {
      id: 'certifications',
      cat: 'creds',
      url: 'technical.html#certifications',
      title: { en: 'Education & Verified Certifications (HPU, UoPeople, CEFR B2+)', ar: 'التعليم والشهادات الموثّقة (HPU، UoPeople، CEFR B2+)' },
      desc: {
        en: 'Law graduate (HPU), CS student (UoPeople), English CEFR B2+, Secstein MSPT/IGH, IBM & Cisco.',
        ar: 'إجازة حقوق (HPU)، علوم حاسوب (UoPeople)، إنجليزية CEFR B2+، شهادات Secstein و IBM و Cisco.'
      },
      badge: { en: 'Credentials', ar: 'شهادات' },
      keywords: [
        'education', 'degree', 'university', 'certificate', 'certificates', 'certifications', 'credentials',
        'uopeople', 'hpu', 'law', 'computer science', 'english', 'cefr', 'b2', 'b2+', 'secstein', 'mspt', 'igh',
        'ibm', 'cisco', 'networking', 'qualifications', 'hr', 'background', 'study',
        'شهادة', 'شهادات', 'تعليم', 'جامعة', 'دراسة', 'علوم حاسوب', 'حقوق', 'قانون', 'انجليزي', 'انكليزي',
        'لغة', 'مستوى اللغة', 'حواش', 'سيسكو', 'مؤهلات', 'اكاديمي', 'اعتماد', 'موثق'
      ]
    },
    {
      id: 'testimonials',
      cat: 'creds',
      url: 'technical.html#testimonials',
      title: { en: 'Client Testimonials & Verified Case Proofs', ar: 'آراء العملاء وتوثيقات الحالات الحقيقية' },
      desc: {
        en: '2 video endorsements + 10 verified takedown, recovery & platform support confirmations.',
        ar: 'فيديوهات تزكية مباشرة + 10 إثباتات موثّقة لحالات إزالة انتحال ودعم واستعادة حسابات.'
      },
      badge: { en: 'Proof', ar: 'آراء وإثباتات' },
      keywords: [
        'testimonials', 'reviews', 'feedback', 'clients', 'trust', 'proof', 'endorsements', 'recommendations',
        'references', 'real results', 'trusted', 'reliable',
        'اراء', 'آراء', 'عملاء', 'تقييم', 'تقييمات', 'ثقة', 'شهادات عملاء', 'تجارب', 'مراجعات', 'تزكية', 'اثباتات', 'هل مضمون', 'مضمون'
      ]
    },
    {
      id: 'cv-creative',
      cat: 'creds',
      url: 'assets/Khalil_Khalil_CV_Creative.pdf',
      external: true,
      title: { en: 'Creative & Graphic Design CV (PDF)', ar: 'السيرة الذاتية الإبداعية والتصميمية (PDF)' },
      desc: {
        en: 'Downloadable resume covering Graphic Design, Branding, Motion & AI Cinema.',
        ar: 'سيرة ذاتية بصيغة PDF مخصصة لأدوار التصميم الغرافيكي والهوية والموشن.'
      },
      badge: { en: 'PDF CV', ar: 'سيرة PDF' },
      keywords: [
        'cv', 'resume', 'creative cv', 'design cv', 'graphic designer cv', 'download cv', 'pdf', 'hire designer',
        'hr', 'recruiter', 'job application', 'full time', 'remote job',
        'سيرة', 'سيرة ذاتية', 'سي في', 'تحميل سي في', 'ملف pdf', 'توظيف مصمم', 'موارد بشرية', 'دوام كامل', 'عمل عن بعد'
      ]
    },
    {
      id: 'cv-tech',
      cat: 'creds',
      url: 'assets/Khalil_Khalil_CV_Technical.pdf',
      external: true,
      title: { en: 'Technical, Software & Security CV (PDF)', ar: 'السيرة الذاتية التقنية والبرمجية والأمنية (PDF)' },
      desc: {
        en: 'Downloadable resume covering Software Dev, AI Systems (USDS), Security Research & Recognition.',
        ar: 'سيرة ذاتية بصيغة PDF مخصصة لأدوار البرمجة وأنظمة الذكاء الاصطناعي والأمن السيبراني.'
      },
      badge: { en: 'PDF CV', ar: 'سيرة PDF' },
      keywords: [
        'technical cv', 'tech cv', 'software cv', 'developer resume', 'security cv', 'cv', 'resume', 'pdf',
        'hire developer', 'hr', 'recruiter', 'full time', 'remote', 'engineer resume',
        'سيرة تقنية', 'سيرة برمجية', 'سي في تقني', 'سي في مبرمج', 'سيرة ذاتية', 'توظيف مبرمج', 'وظيفة', 'شغل'
      ]
    },
    {
      id: 'courses',
      cat: 'courses',
      url: 'https://khalil-m-khalil.github.io/courses/',
      external: true,
      title: { en: 'Cybersecurity & IT Courses Academy', ar: 'أكاديمية كورسات الأمن السيبراني و IT' },
      desc: {
        en: '10 hands-on cybersecurity tracks, custom practical labs, bilingual PDF guides & 1-on-1 training.',
        ar: '10 تخصصات أمن سيبراني عملية، مختبرات مبنية خصيصاً لكل كورس، وأدلّة PDF بالعربية والإنجليزية.'
      },
      badge: { en: 'Courses', ar: 'كورسات' },
      keywords: [
        'courses', 'academy', 'training', 'learn', 'study', 'cybersecurity course', 'bootcamp', 'mentor',
        'mentorship', 'labs', 'custom labs', 'teach', 'tutor', 'workshop', 'it course', 'design course', 'price', 'tuition',
        'كورس', 'كورسات', 'دورة', 'دورات', 'تدريب', 'تعليم', 'تعلم', 'اكاديمية', 'أكاديمية', 'مختبر', 'مختبرات',
        'لابات', 'بدي اتعلم', 'اشرحلي', 'دروس', 'تخصصات', 'منهاج', 'اسعار الكورسات', 'سعر', 'استاذ', 'مدرب'
      ]
    },
    {
      id: 'about-khalil',
      cat: 'creds',
      url: 'design.html#about',
      title: { en: 'Who Is Khalil? (Bio, Languages & Approach)', ar: 'من أنا؟ (نبذة عن خليل، اللغات، وأسلوب العمل)' },
      desc: {
        en: 'Syrian designer, developer & security researcher fluent in Arabic & English, working globally.',
        ar: 'خليل محمد خليل من سوريا: يعمل عن بُعد بالعربية والإنجليزية مع عملاء وشركات في العالم العربي ودولياً.'
      },
      badge: { en: 'Bio', ar: 'نبذة' },
      keywords: [
        'who', 'about', 'bio', 'khalil', 'syria', 'homs', 'languages', 'arabic', 'english', 'remote',
        'international', 'freelance', 'availability', 'how you work', 'process',
        'من انا', 'من انت', 'مين خليل', 'نبذة', 'عني', 'خليل', 'سوريا', 'حمص', 'وين مقيم', 'بتشتغل اونلاين',
        'عن بعد', 'فريلانس', 'متاح', 'كيف بتشتغل', 'طريقة العمل', 'خطوات العمل'
      ]
    },
    {
      id: 'contact',
      cat: 'contact',
      url: '#contact',
      title: { en: 'Direct Contact (WhatsApp, Email, LinkedIn)', ar: 'التواصل المباشر (واتساب، إيميل، لينكدإن)' },
      desc: {
        en: 'Reach Khalil directly for hiring, project quotes, collaborations, or urgent account triage.',
        ar: 'تواصل مباشرة للتوظيف، عروض المشاريع، التعاون، أو استشارة أمنية عاجلة.'
      },
      badge: { en: 'Contact', ar: 'تواصل' },
      keywords: [
        'contact', 'whatsapp', 'email', 'gmail', 'phone', 'number', 'linkedin', 'github', 'instagram',
        'facebook', 'hire', 'book', 'consultation', 'quote', 'pricing', 'cost', 'reach', 'message', 'call',
        'تواصل', 'اتصال', 'رقم', 'رقمك', 'واتساب', 'واتس', 'ايميل', 'إيميل', 'بريد', 'لينكد ان', 'لينكدإن',
        'انستغرام', 'فيسبوك', 'سعر', 'اسعار', 'تكلفة', 'عرض سعر', 'استشارة', 'احجز', 'كيف اتواصل', 'مراسلة', 'توظيف', 'وظفني'
      ]
    }
  ];

  /* Quick-discovery chips shown immediately on focus (cover HR, Design, Tech & Casual) */
  var QUICK_GROUPS = [
    {
      label: { en: 'Hiring & Roles (HR)', ar: 'مسميات التوظيف (HR)' },
      chips: [
        { en: 'Graphic Designer', ar: 'مصمم غرافيك', q_en: 'Graphic Designer', q_ar: 'مصمم غرافيك' },
        { en: 'Motion Designer', ar: 'مصمم موشن', q_en: 'Motion', q_ar: 'موشن' },
        { en: 'Software Developer', ar: 'مطور برمجيات', q_en: 'Software Developer', q_ar: 'مطور برمجيات' },
        { en: 'Cybersecurity', ar: 'أمن سيبراني', q_en: 'Cybersecurity', q_ar: 'أمن سيبراني' },
        { en: 'CV / Resume', ar: 'السيرة الذاتية', q_en: 'CV', q_ar: 'سيرة ذاتية' }
      ]
    },
    {
      label: { en: 'Design & Creative', ar: 'التصميم والإبداع' },
      chips: [
        { en: 'Logo & Branding', ar: 'شعار وهوية', q_en: 'Logo', q_ar: 'شعار' },
        { en: 'Social Media', ar: 'سوشال ميديا', q_en: 'Social Media', q_ar: 'سوشال' },
        { en: 'Web UI', ar: 'تصميم موقع', q_en: 'Website', q_ar: 'تصميم موقع' },
        { en: 'AI Film', ar: 'أفلام AI', q_en: 'AI Film', q_ar: 'فيلم' },
        { en: 'Photography', ar: 'تصوير', q_en: 'Photography', q_ar: 'تصوير' }
      ]
    },
    {
      label: { en: 'Tech, Security & Quick Help', ar: 'التقنية، الأمان ومساعدة سريعة' },
      chips: [
        { en: 'USDS (73 Skills)', ar: 'منظومة USDS', q_en: 'USDS', q_ar: 'USDS' },
        { en: 'Hacked Account', ar: 'حساب مخترق', q_en: 'Hacked account', q_ar: 'حساب مخترق' },
        { en: 'Microsoft Store App', ar: 'تطبيق نبرة', q_en: 'Nabra', q_ar: 'نبرة' },
        { en: 'Courses', ar: 'كورسات', q_en: 'Courses', q_ar: 'كورسات' },
        { en: 'WhatsApp / Contact', ar: 'تواصل واتساب', q_en: 'WhatsApp', q_ar: 'واتساب' }
      ]
    }
  ];

  function getLang() {
    if (document.documentElement.lang === 'ar') return 'ar';
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'ar') return 'ar';
    } catch (e) {}
    return 'en';
  }

  /* Normalize Arabic & English for forgiving matching (handles typos, hamzas, ta marbuta) */
  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') /* strip tashkeel & tatweel */
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/[^\p{L}\p{N}\s+#]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function scoreItem(item, rawQuery) {
    var q = normalizeText(rawQuery);
    if (!q) return 0;
    var tokens = q.split(' ').filter(Boolean);
    var titleEn = normalizeText(item.title.en);
    var titleAr = normalizeText(item.title.ar);
    var descEn = normalizeText(item.desc.en);
    var descAr = normalizeText(item.desc.ar);
    var kws = item.keywords.map(normalizeText);

    var score = 0;

    if (titleEn === q || titleAr === q) score += 120;
    else if (titleEn.indexOf(q) !== -1 || titleAr.indexOf(q) !== -1) score += 75;

    for (var i = 0; i < kws.length; i++) {
      var kw = kws[i];
      if (kw === q) score += 100;
      else if (kw.indexOf(q) === 0) score += 55;
      else if (kw.indexOf(q) !== -1) score += 35;
      else if (q.length >= 3 && q.indexOf(kw) !== -1 && kw.length >= 3) score += 28;
    }

    if (descEn.indexOf(q) !== -1 || descAr.indexOf(q) !== -1) score += 20;

    if (tokens.length > 1) {
      var matchedTokens = 0;
      var haystack = titleEn + ' ' + titleAr + ' ' + descEn + ' ' + descAr + ' ' + kws.join(' ');
      tokens.forEach(function (t) {
        if (t.length >= 2 && haystack.indexOf(t) !== -1) matchedTokens++;
      });
      if (matchedTokens === tokens.length) score += 45;
      else if (matchedTokens > 0) score += matchedTokens * 12;
    }

    return score;
  }

  function escHtml(s) {
    return (s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initSearch() {
    var dock = document.getElementById('heroSearchDock');
    var input = document.getElementById('heroSearchInput');
    var clearBtn = document.getElementById('heroSearchClear');
    var panel = document.getElementById('heroSearchPanel');
    var kbdHint = document.getElementById('heroSearchKbd');
    var statusEl = document.getElementById('heroSearchStatus');
    if (!dock || !input || !panel) return;

    var activeIdx = -1;
    var renderedLinks = [];

    function syncStrings() {
      var lang = getLang();
      input.setAttribute(
        'placeholder',
        lang === 'ar'
          ? 'عن شو عم تدوّر؟ (مصمم غرافيك، شعار، مبرمج، حساب مخترق، CV...)'
          : 'What are you looking for? (Graphic Designer, Logo, Software, Hacked Account, CV...)'
      );
      input.setAttribute('aria-label', lang === 'ar' ? 'ابحث في البورتفوليو' : 'Search portfolio');
      if (clearBtn) clearBtn.setAttribute('aria-label', lang === 'ar' ? 'مسح البحث' : 'Clear search');
      if (kbdHint) kbdHint.textContent = lang === 'ar' ? '/' : '/';
      render(input.value);
    }

    function updatePanelDirection() {
      var rect = dock.getBoundingClientRect();
      var spaceBelow = window.innerHeight - rect.bottom;
      var spaceAbove = rect.top;
      var openUp = spaceBelow < 340 && spaceAbove > 320;
      dock.classList.toggle('is-open-up', openUp);
    }

    function openPanel() {
      updatePanelDirection();
      dock.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      input.setAttribute('aria-expanded', 'true');
      render(input.value);
    }

    function closePanel() {
      dock.classList.remove('is-open');
      dock.classList.remove('is-open-up');
      panel.setAttribute('aria-hidden', 'true');
      input.setAttribute('aria-expanded', 'false');
      activeIdx = -1;
    }

    function setActive(idx) {
      activeIdx = idx;
      renderedLinks.forEach(function (el, i) {
        el.classList.toggle('is-active', i === activeIdx);
      });
      if (activeIdx >= 0 && renderedLinks[activeIdx]) {
        renderedLinks[activeIdx].scrollIntoView({ block: 'nearest' });
      }
    }

    function logSearch(term, dest) {
      try {
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'portfolio_search', { search_term: term, destination: dest });
        }
      } catch (e) {}
    }

    function render(rawQuery) {
      var lang = getLang();
      var q = (rawQuery || '').trim();
      if (clearBtn) clearBtn.hidden = !q;

      activeIdx = -1;
      renderedLinks = [];

      if (!q) {
        var html = '<div class="hs-groups">';
        html += '<div class="hs-hint">' + (lang === 'ar'
          ? 'اختر كلمة سريعة أو اكتب أي تخصص أو مشكلة ببالك (بالعربية أو الإنجليزية):'
          : 'Pick a quick keyword or type any role, service, or problem (EN or AR):') + '</div>';
        QUICK_GROUPS.forEach(function (g) {
          html += '<div class="hs-group"><span class="hs-group-label">' + escHtml(g.label[lang]) + '</span><div class="hs-chips">';
          g.chips.forEach(function (c) {
            var qVal = lang === 'ar' ? c.q_ar : c.q_en;
            html += '<button type="button" class="hs-chip" data-q="' + escHtml(qVal) + '">' + escHtml(c[lang]) + '</button>';
          });
          html += '</div></div>';
        });
        html += '</div>';
        panel.innerHTML = html;
        if (statusEl) statusEl.textContent = '';

        panel.querySelectorAll('.hs-chip').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var nextQ = btn.getAttribute('data-q') || '';
            input.value = nextQ;
            input.focus();
            render(nextQ);
          });
        });
        return;
      }

      var scored = INDEX.map(function (item) {
        return { item: item, score: scoreItem(item, q) };
      }).filter(function (x) {
        return x.score > 0;
      }).sort(function (a, b) {
        return b.score - a.score;
      }).slice(0, 7);

      if (statusEl) {
        statusEl.textContent = lang === 'ar'
          ? (scored.length ? scored.length + ' نتائج مطابقة' : 'لا توجد مطابقة مباشرة')
          : (scored.length ? scored.length + ' matching results' : 'No direct match');
      }

      if (!scored.length) {
        panel.innerHTML =
          '<div class="hs-empty">' +
          '<p>' + (lang === 'ar'
            ? 'ما لقينا مطابقة مباشرة لـ «<strong>' + escHtml(q) + '</strong>» — جرّب إحدى الصفحات أو تواصل مباشرة:'
            : 'No direct match for “<strong>' + escHtml(q) + '</strong>” — jump to a main track or reach out directly:') + '</p>' +
          '<div class="hs-chips">' +
          '<a class="hs-chip hs-chip-link" href="design.html">' + (lang === 'ar' ? 'التصميم الغرافيكي، الهوية والموشن' : 'Graphic Design, Branding & Motion') + '</a>' +
          '<a class="hs-chip hs-chip-link" href="technical.html">' + (lang === 'ar' ? 'البرمجيات، AI والأمن' : 'Software, AI & Security') + '</a>' +
          '<a class="hs-chip hs-chip-link" href="#contact">' + (lang === 'ar' ? 'تواصل مباشر / واتساب' : 'Direct Contact / WhatsApp') + '</a>' +
          '</div></div>';
        return;
      }

      var out = '<div class="hs-results" role="listbox">';
      scored.forEach(function (entry) {
        var it = entry.item;
        var targetAttr = it.external ? ' target="_blank" rel="noopener"' : '';
        var arrow = it.external ? '↗' : (lang === 'ar' ? '←' : '→');
        out +=
          '<a class="hs-result hs-cat-' + it.cat + '" role="option" href="' + escHtml(it.url) + '"' + targetAttr + '>' +
            '<div class="hs-result-main">' +
              '<div class="hs-result-top">' +
                '<span class="hs-badge">' + escHtml(it.badge[lang]) + '</span>' +
                '<strong class="hs-result-title">' + escHtml(it.title[lang]) + '</strong>' +
              '</div>' +
              '<p class="hs-result-desc">' + escHtml(it.desc[lang]) + '</p>' +
            '</div>' +
            '<span class="hs-arrow" aria-hidden="true">' + arrow + '</span>' +
          '</a>';
      });
      out += '</div>';
      panel.innerHTML = out;

      renderedLinks = Array.prototype.slice.call(panel.querySelectorAll('.hs-result'));
      renderedLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          logSearch(q, link.getAttribute('href') || '');
          closePanel();
        });
      });
    }

    input.addEventListener('focus', openPanel);
    input.addEventListener('click', openPanel);
    input.addEventListener('input', function () {
      if (!dock.classList.contains('is-open')) openPanel();
      else render(input.value);
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        input.focus();
        render('');
      });
    }

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closePanel();
        input.blur();
      } else if (e.key === 'ArrowDown' && renderedLinks.length) {
        e.preventDefault();
        setActive((activeIdx + 1) % renderedLinks.length);
      } else if (e.key === 'ArrowUp' && renderedLinks.length) {
        e.preventDefault();
        setActive((activeIdx - 1 + renderedLinks.length) % renderedLinks.length);
      } else if (e.key === 'Enter' && renderedLinks.length) {
        e.preventDefault();
        var target = renderedLinks[activeIdx >= 0 ? activeIdx : 0];
        if (target) target.click();
      }
    });

    document.addEventListener('click', function (e) {
      if (!dock.contains(e.target)) closePanel();
    });

    document.addEventListener('keydown', function (e) {
      var tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        input.focus();
        openPanel();
      }
    });

    document.addEventListener('portfolio:langchange', syncStrings);
    syncStrings();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearch);
  } else {
    initSearch();
  }
})();
