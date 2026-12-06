const WHATSAPP_NUMBER = '963997780747';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Mobile Navigation */
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Precision Rose Cursor */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
if (!reduceMotion && matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
    cursorDot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });
  const follow = () => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(follow);
  };
  follow();
  document.querySelectorAll('a, button, .orbit-node, .principle-glass-row, .tl-item, [data-tilt]').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('link-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('link-hover'));
  });
}

/* Ambient Rose & Champagne Serum Particle Canvas */
(function startSerumCanvas() {
  if (reduceMotion) return;
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(r.width * devicePixelRatio));
    canvas.height = Math.max(1, Math.floor(r.height * devicePixelRatio));
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    particles = Array.from({ length: r.width < 700 ? 22 : 38 }, () => ({
      x: Math.random() * r.width,
      y: Math.random() * r.height,
      rad: 2 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      isGold: Math.random() > 0.62
    }));
  }

  function frame() {
    const r = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, r.width, r.height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > r.width) p.vx *= -1;
      if (p.y < 0 || p.y > r.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.rad, 0, Math.PI * 2);
      ctx.fillStyle = p.isGold ? 'rgba(221, 156, 60, 0.16)' : 'rgba(209, 71, 104, 0.12)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          ctx.globalAlpha = (1 - d / 120) * 0.2;
          ctx.strokeStyle = 'rgba(209, 71, 104, 0.32)';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  frame();
})();

/* Scroll Progress & Active Nav */
const scrollProgress = document.getElementById('scrollProgress');
const sections = [...document.querySelectorAll('main section[id]')];
const navItems = [...document.querySelectorAll('.nav-links a[href^="#"]')];

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  if (scrollProgress) scrollProgress.style.width = `${ratio * 100}%`;

  let current = sections[0]?.id;
  for (const s of sections) {
    if (s.getBoundingClientRect().top < window.innerHeight * 0.42) current = s.id;
  }
  navItems.forEach(item => {
    if (!item.classList.contains('nav-cta')) {
      item.classList.toggle('active', item.getAttribute('href') === `#${current}`);
    }
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Scroll Reveal & Counters */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length && 'IntersectionObserver' in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '80px 0px 80px 0px' });
  revealEls.forEach(el => obs.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

document.querySelectorAll('.counter').forEach(el => {
  const target = Number(el.dataset.target || 0);
  const suffix = el.dataset.suffix || '';
  if (reduceMotion) {
    el.textContent = `${target}${suffix}`;
    return;
  }
  const start = performance.now();
  const step = now => {
    const p = Math.min(1, (now - start) / 1000);
    el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});

/* Subtle 3D Tilt */
if (!reduceMotion && matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `translateY(-4px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/* Hero 3-Lens Stage Switcher */
const stageMainImg = document.getElementById('stageMainImg');
const stageOverlayTitle = document.getElementById('stageOverlayTitle');
const stageOverlaySub = document.getElementById('stageOverlaySub');
document.querySelectorAll('.stage-thumb').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.stage-thumb').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    if (stageMainImg && btn.dataset.img) stageMainImg.src = btn.dataset.img;
    if (stageOverlayTitle && btn.dataset.title) stageOverlayTitle.textContent = btn.dataset.title;
    if (stageOverlaySub && btn.dataset.sub) stageOverlaySub.textContent = btn.dataset.sub;
  });
});

/* Concept 2 Interactive Principles Highlight */
document.querySelectorAll('.principle-glass-row').forEach(row => {
  row.addEventListener('click', () => {
    document.querySelectorAll('.principle-glass-row').forEach(r => r.classList.remove('active'));
    row.classList.add('active');
  });
});

/* Concept 3 Interactive Myth vs Fact Deck (100% Luna Philosophy) */
const MYTH_FACT_PAIRS = [
  {
    myth: 'علاج الكولون العصبي أو الوزن يعتمد فقط على المسكنات والحلول العامة الجاهزة.',
    fact: 'لكل جسم إشاراته الخاصة؛ الفهم العميق للجذور وبروتوكول مخصص من دون أدوية هو أساس الشفاء المستدام.',
    tip: 'الإنصات المبكر لإشارات جهازكِ الهضمي يوفر عليكِ سنوات من التخبط العلاجي.'
  },
  {
    myth: 'نظام غذائي موحد أو نصائح عامة على الإنترنت تناسب جميع الأجسام والحالات.',
    fact: 'كل حالة تبدأ بتقييم مجاني شامل، ثم متابعة دورية كل عدة أيام لتعديل الخطة حسب استجابة جسمكِ.',
    tip: 'النجاح الصحي يُبنى على التخصيص والتعديل المستمر، لا القوالب الثابتة.'
  },
  {
    myth: 'اضطرابات المعدة والهضم منفصلة تماماً عن المزاج والمناعة وصفاء البشرة.',
    fact: 'صحة المعدة تتصل مباشرةً بالمناعة، المزاج والطاقة النفسية، وصحة الجلد من الداخل إلى الخارج.',
    tip: 'إصلاح صحة المعدة هو نقطة البداية لاستعادة الحيوية وصفاء البشرة.'
  }
];

let currentMF = 0;
function setMythFact(idx) {
  currentMF = (idx + MYTH_FACT_PAIRS.length) % MYTH_FACT_PAIRS.length;
  const pair = MYTH_FACT_PAIRS[currentMF];
  const mythEl = document.getElementById('mythText');
  const factEl = document.getElementById('factText');
  const tipEl = document.getElementById('mfTipText');
  if (mythEl) mythEl.textContent = pair.myth;
  if (factEl) factEl.textContent = pair.fact;
  if (tipEl) tipEl.textContent = pair.tip;
  document.querySelectorAll('.mf-dot').forEach((d, i) => d.classList.toggle('active', i === currentMF));
}
document.querySelectorAll('.mf-dot').forEach(dot => {
  dot.addEventListener('click', () => setMythFact(Number(dot.dataset.mf || 0)));
});
document.getElementById('mfPrev')?.addEventListener('click', () => setMythFact(currentMF - 1));
document.getElementById('mfNext')?.addEventListener('click', () => setMythFact(currentMF + 1));

/* Concept 4 Glowing Vertical Milestone Timeline (4 Real Steps) */
const TIMELINE_STEPS = [
  {
    badge: 'الخطوة 01 / 04',
    title: 'اختاري بروتوكولكِ المناسب',
    desc: 'تصفحي البروتوكولات واختاري المناسب لحالتكِ من بين الكولون العصبي (45 يوماً)، التنحيف (3 مراحل)، أو مقاومة الأنسولين.',
    fill: '20%'
  },
  {
    badge: 'الخطوة 02 / 04',
    title: 'قدّمي طلبكِ للتقييم المجاني',
    desc: 'املئي استمارة بسيطة عن حالتكِ وأهدافكِ ليتم عرضها على الصيدلانية لونا ومراجعتها مجاناً قبل أي التزام.',
    fill: '48%'
  },
  {
    badge: 'الخطوة 03 / 04',
    title: 'ادفعي وارفعي الإيصال عبر الهرم',
    desc: 'بعد قبول طلبكِ، حوّلي رسوم الاشتراك (50 دولار) عبر أقرب مركز هرم أو التحويل خارج سوريا وارفعي صورة الإيصال.',
    fill: '76%'
  },
  {
    badge: 'الخطوة 04 / 04',
    title: 'ابدئي جلساتكِ الصوتية ومتابعتكِ',
    desc: 'بعد تأكيد الإيصال يُفعَّل وصولكِ الكامل للجلسات الصوتية المباشرة والمتابعة الشخصية وتعديل الخطة حسب نتائجكِ.',
    fill: '100%'
  }
];

function setTimelineStep(idx) {
  const s = TIMELINE_STEPS[idx];
  if (!s) return;
  const badgeEl = document.getElementById('tlStepBadge');
  const titleEl = document.getElementById('tlActiveTitle');
  const descEl = document.getElementById('tlActiveDesc');
  const fillEl = document.getElementById('spineRailFill');
  if (badgeEl) badgeEl.textContent = s.badge;
  if (titleEl) titleEl.textContent = s.title;
  if (descEl) descEl.textContent = s.desc;
  if (fillEl) fillEl.style.height = s.fill;
  document.querySelectorAll('.tl-item').forEach((item, i) => item.classList.toggle('active', i === idx));
}
document.querySelectorAll('.tl-item').forEach(btn => {
  btn.addEventListener('click', () => setTimelineStep(Number(btn.dataset.tl || 0)));
});

/* Signature Interactive Body-Signals Map */
const SIGNALS = {
  ibs: {
    badge: 'بروتوكول علاجي · 45 يوماً',
    price: '50$',
    title: 'بروتوكول علاج الكولون العصبي',
    desc: 'بروتوكول متخصص لعلاج الكولون العصبي (IBS) بإشراف الصيدلانية لونا. مدة البروتوكول 45 يوماً. يتضمن تقييماً مجانياً شاملاً ومتابعة شخصية لتحسين صحة الجهاز الهضمي.',
    pillars: ['✓ تقييم مجاني شامل', '✓ بروتوكول من دون أدوية', '✓ جلسات صوتية مباشرة', '✓ متابعة شخصية من لونا'],
    selectVal: 'بروتوكول علاج الكولون العصبي',
    ctaText: 'اختاري بروتوكول الكولون العصبي واحجزي استشارتك',
    path: 'M250 250 Q 250 150 250 75'
  },
  slimming: {
    badge: 'بروتوكول علاجي · 3 مراحل',
    price: '50$',
    title: 'بروتوكول التنحيف',
    desc: 'يتم تصميم البرنامج بما يتناسب مع وزنك، وحالتك الصحية، والهدف الذي ترغبين في الوصول إليه. البرنامج مقسم إلى 3 مراحل يتم تحديدها حسب احتياج كل شخص، مع متابعة دورية كل عدة أيام لمراقبة النتائج وإجراء أي تعديلات لازمة لضمان أفضل تقدم.',
    pillars: ['✓ مقسم إلى 3 مراحل مخصصة', '✓ متابعة دورية كل عدة أيام', '✓ تعديلات مستمرة للنتائج', '✓ جلسات صوتية مباشرة'],
    selectVal: 'بروتوكول التنحيف',
    ctaText: 'اختاري بروتوكول التنحيف واحجزي استشارتك',
    path: 'M250 250 Q 345 250 425 250'
  },
  insulin: {
    badge: 'توازن استقلابي · متابعة دورية',
    price: '50$',
    title: 'بروتوكول مقاومة الأنسولين',
    desc: 'يتم تصميم بروتوكول بما يتناسب مع حالتك الصحية والهدف الذي ترغبين في الوصول إليه. ستكون هناك متابعة دورية كل عدة أيام لمراقبة النتائج لضمان أفضل تقدم.',
    pillars: ['✓ مصمم حسب حالتك الصحية', '✓ متابعة دورية كل عدة أيام', '✓ فهم احتياجات جسمك', '✓ إشراف مباشر من لونا'],
    selectVal: 'بروتوكول مقاومة الأنسولين',
    ctaText: 'اختاري بروتوكول مقاومة الأنسولين واحجزي استشارتك',
    path: 'M250 250 Q 250 345 250 425'
  },
  inner: {
    badge: 'كورس تدريبي · لمدة شهر',
    price: 'متاح الآن',
    title: 'كورس الصحة من الداخل',
    desc: 'كورس مخصص إلك لتفهم جسمك من المعدة والجهاز الهضمي حتى المزاج والطاقة النفسية، مع التركيز على المعدة والمناعة، المعدة وعلاقتها بالمزاج، والمعدة واتصالها بالجلد.',
    pillars: ['✓ المعدة والمناعة', '✓ المعدة وعلاقتها بالمزاج', '✓ المعدة واتصالها بالجلد', '✓ مدة الكورس: شهر'],
    selectVal: 'كورس الصحة من الداخل',
    ctaText: 'استفسري وسجّلي في كورس الصحة من الداخل',
    path: 'M250 250 Q 155 250 75 250'
  }
};

let activeSignalKey = 'ibs';
const connectorLine = document.getElementById('connectorLine');

function selectSignal(key) {
  const data = SIGNALS[key];
  if (!data) return;
  activeSignalKey = key;
  document.getElementById('signalBadge').textContent = data.badge;
  document.getElementById('signalPrice').textContent = data.price;
  document.getElementById('signalTitle').textContent = data.title;
  document.getElementById('signalDesc').textContent = data.desc;
  document.getElementById('signalPillars').innerHTML = data.pillars.map(p => `<div class="pillar-chip">${p}</div>`).join('');
  document.getElementById('signalActionBtn').querySelector('span').textContent = data.ctaText;
  if (connectorLine) connectorLine.setAttribute('d', data.path);

  document.querySelectorAll('.orbit-node').forEach(n => n.classList.toggle('active', n.dataset.signal === key));
  document.querySelectorAll('.q-pill').forEach(p => p.classList.toggle('active', p.dataset.signalBtn === key));
}

document.querySelectorAll('.orbit-node').forEach(node => {
  node.addEventListener('click', () => selectSignal(node.dataset.signal));
});
document.querySelectorAll('.q-pill').forEach(pill => {
  pill.addEventListener('click', () => selectSignal(pill.dataset.signalBtn));
});

const bookProtocol = document.getElementById('bookProtocol');
function goToBookingWith(val) {
  if (bookProtocol && val) bookProtocol.value = val;
  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('bookName')?.focus(), 450);
}

document.getElementById('signalActionBtn')?.addEventListener('click', () => {
  goToBookingWith(SIGNALS[activeSignalKey]?.selectVal);
});
document.querySelectorAll('.course-inquiry-btn').forEach(btn => {
  btn.addEventListener('click', () => goToBookingWith(btn.dataset.courseName));
});

/* About Story Chapter Tabs */
const STORY_CHAPTERS = [
  'أنا لونا — صيدلانية وصانعة محتوى مهتمة بتبسيط المعلومات الطبية والصحية بطريقة واقعية، سهلة، وقريبة من الناس. بدأت رحلتي من شغفي بفهم الجسم والصحة بشكل أعمق، ومن رغبتي بمشاركة معلومات عملية تساعد الناس بحياتهم اليومية بعيداً عن التعقيد أو التخويف أو حتى البيع. من خلال البروتوكولات والكورسات التي أقدّمها، هدفي هو تقديم محتوى مبني على العلم والخبرة بطريقة واضحة، بسيطة، وقابلة للتطبيق، سواء كنت طالب صيدلة، أو شخصاً يبحث عن أسلوب حياة صحي.',
  'قصتي مع المجال الصحي بدأت منذ عمر مبكر، ومع الوقت بدأت ألاحظ الفجوة الكبيرة بين ما نتعلمه نظرياً، وما يعيشه الناس فعلياً على أرض الواقع. رأيت الكثير من الاستخدامات الخاطئة للأدوية، والمعلومات المتناقضة، وحالات كان ينقصها التوجيه الصحيح أكثر من أي شيء آخر. ومن هنا بدأ شغفي الحقيقي: أن أقدّم محتوى يربط بين العلم والحياة اليومية بطريقة مفهومة وقريبة من الناس.',
  'أنا لونا، أمتلك فهماً عميقاً لآلية عمل الجسم وخبرة واسعة وناجحة في التعامل مع حالات القولون العصبي واضطرابات الجهاز الهضمي. أؤمن أن الجسم يتحدث معنا باستمرار، وأن لكل شخص لغة جسدية وإشارات خاصة به تستحق الفهم والإنصات. لذلك لا أعتمد على الحلول العامة، بل أقدّم بروتوكولات تطبيقية مخصصة تُبنى على فهم احتياجات جسمك وأعراضك ونمط حياتك، لمساعدتك على الوصول إلى توازن صحي مستدام وتحسين جودة حياتك.'
];

document.querySelectorAll('.story-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.story-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const idx = Number(tab.dataset.story || 0);
    const el = document.getElementById('storyText');
    if (el && STORY_CHAPTERS[idx]) el.textContent = STORY_CHAPTERS[idx];
  });
});

/* FAQ Accordion */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      const icon = i.querySelector('.faq-icon');
      if (icon) icon.textContent = '+';
    });
    if (!isOpen) {
      item.classList.add('active');
      btn.setAttribute('aria-expanded', 'true');
      const icon = item.querySelector('.faq-icon');
      if (icon) icon.textContent = '−';
    }
  });
});

/* Toast & Forms */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

document.getElementById('bookingForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('bookName')?.value.trim() || 'غير محدد';
  const phone = document.getElementById('bookPhone')?.value.trim() || 'غير محدد';
  const age = document.getElementById('bookAge')?.value.trim() || 'غير محدد';
  const protocol = bookProtocol?.value || 'استشارة طبية';
  const notes = document.getElementById('bookNotes')?.value.trim() || 'لا توجد ملاحظات إضافية';
  const msg = `مرحباً دكتورة لونا، أرغب بحجز استشارة / تقديم طلب:\n• الاسم: ${name}\n• رقم الواتساب: ${phone}\n• العمر: ${age}\n• البروتوكول: ${protocol}\n• الأعراض والأهداف: ${notes}`;
  showToast('جاري فتح واتساب لإرسال طلبك للدكتورة لونا...');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

document.getElementById('contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('msgName')?.value.trim() || 'زائر';
  const email = document.getElementById('msgEmail')?.value.trim() || 'غير محدد';
  const body = document.getElementById('msgBody')?.value.trim() || '';
  if (!body) {
    showToast('يرجى كتابة رسالتك أولاً');
    return;
  }
  const msg = `استفسار من الموقع:\n• الاسم: ${name}\n• وسيلة التواصل: ${email}\n• الرسالة: ${body}`;
  showToast('جاري تحويل الرسالة عبر واتساب...');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

/* Legal Modal */
const LEGAL_CONTENT = {
  privacy: {
    title: 'سياسة الخصوصية — آخر تحديث: فبراير 2026',
    paragraphs: [
      '<strong>جمع البيانات:</strong> نقوم بجمع المعلومات الشخصية التي تقدمينها طوعاً عند التسجيل، الشراء، أو التواصل معنا، مثل الاسم، البريد الإلكتروني، رقم الهاتف، والعنوان.',
      '<strong>استخدام البيانات:</strong> نستخدم بياناتك لمعالجة الطلبات، تحسين تجربة التصفح والخدمات، إرسال تحديثات حول طلباتك، وتقديم استشارات مخصصة.',
      '<strong>حماية البيانات:</strong> نتخذ إجراءات أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف، ونستخدم تشفير SSL.',
      '<strong>حقوق المستخدم:</strong> يحق لك الوصول إلى بياناتك الشخصية وطلب تصحيحها أو حذفها عبر التواصل معنا على louna.n.zaher@gmail.com.'
    ]
  },
  terms: {
    title: 'الشروط والأحكام — آخر تحديث: فبراير 2026',
    paragraphs: [
      '<strong>شروط الاستخدام:</strong> باستخدامك لموقع لونا، فإنك توافق على الالتزام بهذه الشروط والأحكام. يجب أن يكون عمرك 18 عاماً أو أكثر لاستخدام خدماتنا.',
      '<strong>الطلبات والدفع:</strong> يتم قبول الطلب بعد مراجعة الحالة، ثم تحويل الرسوم عبر شركة الهرم ورفع صورة الإيصال لتفعيل الوصول.',
      '<strong>حقوق الملكية الفكرية:</strong> جميع المحتويات المعروضة على الموقع، بما في ذلك النصوص والصور والشعارات والتصاميم، هي ملكية فكرية خاصة بلونا.',
      '<strong>إخلاء المسؤولية:</strong> المعلومات والنصائح المقدمة على الموقع هي لأغراض تثقيفية عامة ولا تُغني عن الاستشارة الطبية المتخصصة.'
    ]
  }
};

const legalModal = document.getElementById('legalModal');
document.querySelectorAll('.legal-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = LEGAL_CONTENT[btn.dataset.legal];
    if (!item || !legalModal) return;
    document.getElementById('legalTitle').textContent = item.title;
    document.getElementById('legalBody').innerHTML = item.paragraphs.map(p => `<p>${p}</p>`).join('');
    legalModal.classList.add('active');
    legalModal.setAttribute('aria-hidden', 'false');
  });
});

function closeLegal() {
  legalModal?.classList.remove('active');
  legalModal?.setAttribute('aria-hidden', 'true');
}
document.getElementById('legalClose')?.addEventListener('click', closeLegal);
document.getElementById('legalBackdrop')?.addEventListener('click', closeLegal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && legalModal?.classList.contains('active')) closeLegal();
});
