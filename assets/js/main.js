/* ==========================================================================
   Abdullah Akbar Portfolio — Interactive Engine
   ========================================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Bilingual Dictionary (ID / EN)
     ------------------------------------------------------------------------ */
  const translations = {
    id: {
      'nav.about': 'Tentang',
      'nav.skills': 'Keahlian',
      'nav.projects': 'Proyek',
      'nav.experience': 'Pengalaman',
      'nav.certs': 'Sertifikasi',
      'nav.contact': 'Kontak',
      'nav.hire': 'Hubungi Saya',
      'hero.badge': 'Staff IT @ Quality Assurance Institution, Universitas Pakuan',
      'hero.greeting': 'Halo, saya',
      'hero.summary': 'Developer berusia <strong>25 tahun</strong> dengan fokus utama pada ekosistem <strong>PHP, Laravel, MySQL, &amp; PostgreSQL</strong>. Berpengalaman membangun sistem web produksi, integrasi layer titik lokasi <strong>ArcGIS ke website</strong>, serta menjaga kualitas sistem informasi institusi pendidikan selama lebih dari 2 tahun.',
      'hero.ctaProjects': 'Lihat Karya Live',
      'hero.ctaContact': 'Mari Berkolaborasi',
      'about.eyebrow': '01 / PROFIL SINGKAT',
      'about.title': 'Membangun Sistem Web yang Andal, Terstruktur, dan Berdampak',
      'about.storyTag': 'Tentang Saya',
      'about.storyHeading': 'Backend Engineer dengan Latar Belakang QA Institusi & Integrasi Spasial',
      'about.storyP1': 'Saya <strong>Abdullah Akbar</strong> (25 tahun), seorang pengembang web yang mengandalkan <strong>PHP &amp; Laravel</strong> bersama basis data relasional <strong>MySQL</strong> dan <strong>PostgreSQL</strong> untuk membangun aplikasi yang stabil, rapi, dan mudah dikembangkan.',
      'about.storyP2': 'Saat ini saya bekerja di <strong>Universitas Pakuan</strong> sebagai <strong>Staff IT di Departemen Quality Assurance Institution</strong> selama lebih dari 2 tahun dan sedang menuju tahun ke-3. Peran ini melatih saya dalam ketelitian data, reliabilitas sistem informasi, dan tata kelola teknologi di lingkungan akademik.',
      'about.storyP3': 'Di luar ekosistem PHP, saya pernah mempelajari <strong>Java &amp; Spring Boot</strong>, mulai mengeksplorasi <strong>Node.js</strong>, serta berpengalaman mengolah <strong>titik point lokasi di ArcGIS</strong> lalu mengintegrasikan layernya langsung ke dalam website.',
      'metrics.exp': 'Tahun Staff IT',
      'metrics.expSub': 'Menuju tahun ke-3 di Univ. Pakuan',
      'metrics.age': 'Tahun Usia',
      'metrics.ageSub': 'Fokus bertumbuh di Backend & Web',
      'metrics.live': 'Proyek Produksi',
      'metrics.cert': 'Sertifikasi Resmi',
      'skills.eyebrow': '02 / STACK & KEAHLIAN',
      'skills.title': 'Teknologi yang Saya Gunakan & Pelajari',
      'skills.fAll': 'Semua',
      'skills.fCore': 'Core Stack',
      'skills.fDb': 'Database',
      'skills.fGis': 'GIS & Web',
      'skills.fExp': 'Eksplorasi',
      'tier.core': 'Utama · Produksi',
      'tier.gis': 'Spasial · Terintegrasi',
      'tier.learned': 'Pernah Dipelajari',
      'tier.exploring': 'Dasar · Eksplorasi',
      'tier.inst': '2+ Tahun · Aktif',
      'skills.php': 'Pengembangan logika server-side, OOP, RESTful backend, dan sistem informasi berbasis web yang stabil.',
      'skills.laravel': 'Arsitektur MVC, Eloquent ORM, autentikasi, sistem akademik, dan modul manajemen keuangan siap produksi.',
      'skills.mysql': 'Perancangan skema relasional, query optimization, manajemen transaksi, dan administrasi database aplikasi web.',
      'skills.postgres': 'Pengelolaan basis data relasional skala institusi dengan integritas data tinggi dan dukungan query kompleks.',
      'skills.arcgis': 'Pembuatan titik point lokasi pada ArcGIS serta integrasi layer peta spasial secara langsung ke antarmuka website.',
      'skills.java': 'Memahami konsep OOP ketat pada Java serta struktur dasar pengembangan layanan backend menggunakan Spring Boot.',
      'skills.node': 'Pernah mempelajari dasar ekosistem JavaScript server-side sebagai wawasan tambahan di luar stack PHP/Laravel.',
      'skills.qa': 'Pengelolaan data mutu, pemeliharaan sistem informasi, dan dukungan operasional IT di lembaga penjaminan mutu.',
      'projects.eyebrow': '03 / KARYA & PROYEK',
      'projects.title': 'Proyek Produksi & Eksplorasi GIS',
      'projects.desc': 'Aplikasi nyata yang telah berjalan di produksi serta visualisasi interaktif dari pengalaman integrasi layer ArcGIS ke website.',
      'projects.p1Type': 'Web Platform · Produksi',
      'projects.p1Desc': 'Website utama dan sistem informasi Prime Asta Academy yang menyajikan profil akademi, program pembelajaran, dan alur layanan digital secara terstruktur dan responsif.',
      'projects.p2Type': 'Sistem Keuangan · Produksi',
      'projects.p2Title': 'Sistem Keuangan Prime Asta Academy',
      'projects.p2Desc': 'Aplikasi manajemen keuangan operasional untuk pencatatan transaksi, monitoring pembayaran, pembukuan, dan rekapitulasi laporan keuangan secara akurat dan terpusat.',
      'projects.p3Type': 'Geospatial · Interactive Demo',
      'projects.p3Title': 'Pemetaan Titik Lokasi ArcGIS & Integrasi Layer Web',
      'projects.p3Desc': 'Berpengalaman membuat titik koordinat (point features) pada <strong>ArcGIS</strong>, menyusun atribut spasial, lalu meng-input dan menampilkan layer peta tersebut ke dalam halaman website interaktif. Coba aktifkan/nonaktifkan layer dan klik titik pada kanvas di samping!',
      'projects.visit': 'Kunjungi Website',
      'gis.l1': 'Layer Titik Institusi',
      'gis.l2': 'Layer Titik Survey Lapangan',
      'gis.l3': 'Polygon Area Cakupan',
      'exp.eyebrow': '04 / PERJALANAN KARIR',
      'exp.title': 'Pengalaman Profesional & Kontribusi',
      'exp.e1Period': '2+ Tahun · Menuju Tahun ke-3 (Sekarang)',
      'exp.current': 'Aktif Saat Ini',
      'exp.e1Desc': 'Bertanggung jawab atas dukungan teknis, pengelolaan dan pemeliharaan sistem informasi penjaminan mutu institusi, pengelolaan basis data operasional, serta memastikan keandalan layanan digital di lingkungan Quality Assurance Institution Universitas Pakuan.',
      'exp.e2Period': 'Proyek Produksi',
      'exp.e2Title': 'Fullstack Web Developer — Prime Asta Academy',
      'exp.e2Desc': 'Merancang, mengembangkan, dan men-deploy dua aplikasi produksi utama: portal utama Prime Asta Academy serta sistem keuangan terintegrasi dengan basis data relasional untuk operasional harian.',
      'exp.e3Period': 'Pengalaman Spasial',
      'exp.e3Title': 'Pemetaan Titik Lokasi ArcGIS & Web Layer Integration',
      'exp.e3Org': 'Proyek Pemetaan Berbasis Web',
      'exp.e3Desc': 'Mengolah dan memetakan titik point lokasi menggunakan ArcGIS, lalu melakukan konversi serta input layer spasial agar dapat ditampilkan dan diakses secara interaktif melalui website.',
      'certs.eyebrow': '05 / KREDENSIAL & SERTIFIKASI',
      'certs.title': 'Sertifikasi & Pembelajaran Berkelanjutan',
      'certs.mtaDesc': 'Sertifikasi resmi dari Microsoft yang memvalidasi fondasi teknis di bidang pengembangan perangkat lunak, basis data, dan teknologi informasi inti.',
      'certs.cpTitle': 'Sertifikasi Pengembangan Web Codepolitan',
      'certs.cpDesc': 'Beberapa sertifikat kelulusan kelas pemrograman terstruktur dari Codepolitan yang memperkuat praktik langsung di PHP, Laravel, basis data, dan pengembangan web modern.',
      'certs.verified': 'Kredensial Terverifikasi',
      'contact.eyebrow': '06 / TERHUBUNG',
      'contact.title': 'Punya Proyek Web, Laravel, atau Diskusi Teknis?',
      'contact.desc': 'Saya selalu terbuka untuk kolaborasi proyek web, diskusi arsitektur Laravel & database, maupun peluang profesional baru. Hubungi saya langsung melalui platform di bawah ini.',
      'contact.copyTitle': 'Salin Ringkasan Kontak',
      'contact.copySub': 'LinkedIn, GitHub & Instagram sekaligus',
      'footer.role': 'PHP & Laravel Developer · Staff IT Universitas Pakuan',
      'toast.copied': 'Ringkasan kontak Abdullah Akbar berhasil disalin!',
    },
    en: {
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.certs': 'Certifications',
      'nav.contact': 'Contact',
      'nav.hire': 'Get in Touch',
      'hero.badge': 'IT Staff @ Quality Assurance Institution, Universitas Pakuan',
      'hero.greeting': "Hello, I'm",
      'hero.summary': 'A <strong>25-year-old</strong> developer focused on the <strong>PHP, Laravel, MySQL, &amp; PostgreSQL</strong> ecosystem. Experienced in shipping production web systems, integrating <strong>ArcGIS location point layers into websites</strong>, and supporting institutional QA systems for over 2 years.',
      'hero.ctaProjects': 'Explore Live Work',
      'hero.ctaContact': "Let's Collaborate",
      'about.eyebrow': '01 / PROFILE',
      'about.title': 'Building Reliable, Structured, and Impactful Web Systems',
      'about.storyTag': 'About Me',
      'about.storyHeading': 'Backend Engineer with Institutional QA & Spatial Integration Experience',
      'about.storyP1': "I'm <strong>Abdullah Akbar</strong> (25), a web developer relying on <strong>PHP &amp; Laravel</strong> paired with <strong>MySQL</strong> and <strong>PostgreSQL</strong> to engineer stable, maintainable production applications.",
      'about.storyP2': 'I currently serve at <strong>Universitas Pakuan</strong> as an <strong>IT Staff in the Quality Assurance Institution Department</strong> for over 2 years (approaching my 3rd year), strengthening my discipline in data integrity and academic information systems.',
      'about.storyP3': 'Beyond PHP, I have learned <strong>Java &amp; Spring Boot</strong>, explored <strong>Node.js</strong>, and worked on creating <strong>ArcGIS location point features</strong> and integrating those map layers directly into web interfaces.',
      'metrics.exp': 'Years IT Staff',
      'metrics.expSub': 'Heading into year 3 at Univ. Pakuan',
      'metrics.age': 'Years Old',
      'metrics.ageSub': 'Growing in Backend & Web Engineering',
      'metrics.live': 'Production Apps',
      'metrics.cert': 'Certifications',
      'skills.eyebrow': '02 / TECH STACK',
      'skills.title': 'Technologies I Build With & Explore',
      'skills.fAll': 'All',
      'skills.fCore': 'Core Stack',
      'skills.fDb': 'Database',
      'skills.fGis': 'GIS & Web',
      'skills.fExp': 'Explored',
      'tier.core': 'Core · Production',
      'tier.gis': 'Spatial · Integrated',
      'tier.learned': 'Learned',
      'tier.exploring': 'Basics · Exploring',
      'tier.inst': '2+ Years · Active',
      'skills.php': 'Server-side architecture, clean OOP, RESTful backend development, and dependable web information systems.',
      'skills.laravel': 'MVC architecture, Eloquent ORM, authentication, academy portals, and production finance modules.',
      'skills.mysql': 'Relational schema design, query tuning, transaction handling, and web application database administration.',
      'skills.postgres': 'Institutional-grade relational database management with strong data integrity and rich query capabilities.',
      'skills.arcgis': 'Creating geospatial point features in ArcGIS and embedding interactive map layers straight into web platforms.',
      'skills.java': 'Hands-on learning in strongly-typed Java OOP and backend service fundamentals with Spring Boot.',
      'skills.node': 'Foundational exploration in server-side JavaScript alongside my primary PHP & Laravel expertise.',
      'skills.qa': 'Quality assurance data management, institutional system maintenance, and IT operations support.',
      'projects.eyebrow': '03 / SELECTED WORK',
      'projects.title': 'Production Projects & GIS Explorer',
      'projects.desc': 'Live production systems built for real users alongside an interactive demo inspired by my ArcGIS-to-Web layer integration work.',
      'projects.p1Type': 'Web Platform · Live',
      'projects.p1Desc': 'Main web portal and information platform for Prime Asta Academy featuring programs, academy profile, and responsive digital workflows.',
      'projects.p2Type': 'Finance System · Live',
      'projects.p2Title': 'Prime Asta Academy Finance System',
      'projects.p2Desc': 'Operational finance application for recording transactions, payment tracking, bookkeeping, and centralized financial reporting.',
      'projects.p3Type': 'Geospatial · Interactive Demo',
      'projects.p3Title': 'ArcGIS Location Point Mapping & Web Layer Integration',
      'projects.p3Desc': 'Experienced in plotting location points in <strong>ArcGIS</strong>, structuring spatial attributes, and publishing interactive map layers to the web. Toggle layers and click points on the canvas to inspect!',
      'projects.visit': 'Visit Live Site',
      'gis.l1': 'Institution Points Layer',
      'gis.l2': 'Field Survey Points Layer',
      'gis.l3': 'Coverage Polygon Zone',
      'exp.eyebrow': '04 / CAREER JOURNEY',
      'exp.title': 'Professional Experience & Impact',
      'exp.e1Period': '2+ Years · Approaching Year 3 (Present)',
      'exp.current': 'Current Role',
      'exp.e1Desc': 'Managing institutional quality assurance information systems, operational databases, technical support, and digital service reliability at the Quality Assurance Institution, Universitas Pakuan.',
      'exp.e2Period': 'Production Delivery',
      'exp.e2Title': 'Fullstack Web Developer — Prime Asta Academy',
      'exp.e2Desc': 'Designed, developed, and deployed two production web platforms: the main Prime Asta Academy portal and a dedicated financial management system powered by Laravel & relational databases.',
      'exp.e3Period': 'Geospatial Project',
      'exp.e3Title': 'ArcGIS Point Mapping & Web Layer Integration',
      'exp.e3Org': 'Web GIS Mapping Workflow',
      'exp.e3Desc': 'Plotted geospatial point locations in ArcGIS and integrated the resulting map layers directly into web pages for accessible spatial visualization.',
      'certs.eyebrow': '05 / CREDENTIALS',
      'certs.title': 'Certifications & Continuous Learning',
      'certs.mtaDesc': 'Official Microsoft certification validating core technical foundations across software development, databases, and IT fundamentals.',
      'certs.cpTitle': 'Codepolitan Web Development Certifications',
      'certs.cpDesc': 'Multiple structured programming certificates from Codepolitan reinforcing hands-on engineering in PHP, Laravel, databases, and modern web development.',
      'certs.verified': 'Verified Credential',
      'contact.eyebrow': '06 / CONNECT',
      'contact.title': 'Have a Web, Laravel, or Technical Project in Mind?',
      'contact.desc': "I'm open to web development collaborations, Laravel & database discussions, and new professional opportunities. Reach out directly on any platform below.",
      'contact.copyTitle': 'Copy Contact Summary',
      'contact.copySub': 'LinkedIn, GitHub & Instagram in one click',
      'footer.role': 'PHP & Laravel Developer · IT Staff at Universitas Pakuan',
      'toast.copied': "Abdullah Akbar's contact summary copied to clipboard!",
    },
  };

  let currentLang = localStorage.getItem('aa-lang') || 'id';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('aa-lang', lang);
    document.documentElement.lang = lang;
    const langCode = document.querySelector('#langToggle .lang-code');
    if (langCode) langCode.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = translations[lang]?.[key];
      if (value) el.innerHTML = value;
    });
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Dark / Light)
     ------------------------------------------------------------------------ */
  const savedTheme = localStorage.getItem('aa-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('aa-theme', next);
  });

  const langToggle = document.getElementById('langToggle');
  langToggle?.addEventListener('click', () => {
    applyLanguage(currentLang === 'id' ? 'en' : 'id');
  });

  applyLanguage(currentLang);

  /* ------------------------------------------------------------------------
     3. Typing / Morphing Role Title
     ------------------------------------------------------------------------ */
  const roles = [
    'PHP & Laravel Developer',
    'MySQL & PostgreSQL Engineer',
    'Staff IT · QA Institution',
    'ArcGIS → Web Layer Integrator',
  ];
  const typedEl = document.getElementById('typedRole');
  if (typedEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 55);
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 32);
      }
    };
    setTimeout(() => {
      deleting = true;
      tick();
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     4. Interactive Hero Workbench Tabs & Artisan Mini-Commands
     ------------------------------------------------------------------------ */
  const wbTabs = document.querySelectorAll('.wb-tab');
  const wbPanels = document.querySelectorAll('.wb-panel');

  wbTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      wbTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      wbPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `panel-${target}`);
      });
    });
  });

  const artisanOutputs = {
    stack: '→ Connections: mysql (primary), pgsql (institutional) · Secondary: Java/Spring Boot, Node.js (basic)',
    gis: '→ ArcGIS Layer Ready: 5 point features + 1 coverage polygon synced to web canvas (EPSG:4326)',
    certs: '→ Credentials: Microsoft Technology Associate (MTA) + Multiple Codepolitan Certificates',
  };

  const artisanDynamic = document.getElementById('artisanDynamic');
  const artisanHint = document.getElementById('artisanHint');
  document.querySelectorAll('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.dataset.cmd;
      if (artisanHint) artisanHint.textContent = `php artisan ${chip.textContent}`;
      if (artisanDynamic) artisanDynamic.textContent = artisanOutputs[key] || '';
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Skills Category Filter
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      skillCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = 'fadeSlide 0.38s cubic-bezier(0.16, 1, 0.3, 1)';
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Interactive ArcGIS Web Layer Map Demo
     ------------------------------------------------------------------------ */
  const inspId = document.getElementById('inspId');
  const inspLayer = document.getElementById('inspLayer');
  const inspName = document.getElementById('inspName');
  const inspCoords = document.getElementById('inspCoords');
  const mapPins = document.querySelectorAll('.map-pin');

  function selectPin(pin) {
    mapPins.forEach((p) => p.classList.remove('active'));
    pin.classList.add('active');
    if (inspId) inspId.textContent = pin.dataset.id;
    if (inspLayer) inspLayer.textContent = pin.dataset.layer;
    if (inspName) inspName.textContent = pin.dataset.name;
    if (inspCoords) inspCoords.textContent = pin.dataset.coords;
  }

  mapPins.forEach((pin) => {
    pin.addEventListener('click', () => selectPin(pin));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPin(pin);
      }
    });
  });

  document.querySelectorAll('.layer-toggle input').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      const layerEl = document.getElementById(`layer-${checkbox.dataset.layer}`);
      if (layerEl) {
        layerEl.classList.toggle('layer-off', !checkbox.checked);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Scroll Reveal, Counter-Up, Scroll Progress & Active Nav Spy
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target || '0', 10);
        if (prefersReducedMotion) {
          el.textContent = String(target);
        } else {
          const duration = 1100;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));

  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let activeId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (scrollTop >= top) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     8. Mobile Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeMobileDrawer() {
    mobileToggle?.classList.remove('open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
  }

  mobileToggle?.addEventListener('click', () => {
    const willOpen = !mobileDrawer.classList.contains('open');
    mobileToggle.classList.toggle('open', willOpen);
    mobileToggle.setAttribute('aria-expanded', String(willOpen));
    mobileDrawer.classList.toggle('open', willOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!willOpen));
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  /* ------------------------------------------------------------------------
     9. Spotlight Glow, 3D Tilt, Magnetic Buttons & Live GIS Coordinates
     ------------------------------------------------------------------------ */
  const coordReadout = document.getElementById('coordReadout');
  const cursorRing = document.getElementById('cursorRing');
  const cursorDot = document.getElementById('cursorDot');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorDot) {
        cursorDot.style.opacity = '1';
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      }
      if (cursorRing) {
        cursorRing.style.opacity = '1';
      }

      // Live Bogor / Universitas Pakuan offset coordinates
      if (coordReadout) {
        const lat = (-6.5971 + (mouseY / window.innerHeight - 0.5) * 0.04).toFixed(4);
        const lng = (106.8060 + (mouseX / window.innerWidth - 0.5) * 0.04).toFixed(4);
        coordReadout.textContent = `LAT ${lat}° · LNG ${lng}°`;
      }
    });

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (cursorRing) {
        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;
      }
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    document.querySelectorAll('a, button, .map-pin, .layer-toggle').forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing?.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing?.classList.remove('hovering'));
    });

    // Spotlight on cards
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    // Subtle 3D tilt
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Magnetic buttons
    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Interactive Topographic & Spatial Node Background Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('bgCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    let animId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 28000), 46);
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: i % 5 === 0 ? 3 : 1.7,
        accent: i % 5 === 0 ? 'coral' : i % 3 === 0 ? 'emerald' : 'muted',
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const lineBase = isLight ? '15, 23, 42' : '148, 163, 184';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Connections
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 145) * (isLight ? 0.12 : 0.14)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Mouse spatial link
        const md = Math.hypot(n.x - mouseX, n.y - mouseY);
        if (md < 170) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - md / 170) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Node dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        if (n.accent === 'coral') {
          ctx.fillStyle = 'rgba(255, 77, 61, 0.7)';
        } else if (n.accent === 'emerald') {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.65)';
        } else {
          ctx.fillStyle = `rgba(${lineBase}, 0.35)`;
        }
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    draw();

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !animId) {
        draw();
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Copy Contact Summary + Toast + Footer Year
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  const copyBtn = document.getElementById('copyProfileBtn');
  copyBtn?.addEventListener('click', async () => {
    const summary = [
      'Abdullah Akbar — PHP & Laravel Developer | Staff IT QA Institution Universitas Pakuan',
      'LinkedIn: https://www.linkedin.com/in/abdullah-akbar-878907171',
      'GitHub: https://github.com/abdullahakbar419',
      'Instagram: https://www.instagram.com/abdullahakbar_27/',
      'Projects: https://primeastaacademy.my.id | https://keuangan.primeastaacademy.my.id',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      showToast(translations[currentLang]['toast.copied']);
    } catch {
      showToast('LinkedIn: linkedin.com/in/abdullah-akbar-878907171');
    }
  });

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
