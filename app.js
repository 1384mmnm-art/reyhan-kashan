
    /* =========================================================================
       1. CONFIGURATION, DRIVE MEDIA & UTILITIES
       ========================================================================= */
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby4yFHQh8pkAPPbL1dXROQwGbWQDy9Xt1ib1UodL6wNmeFhs8V4v4Kl9mnj_98genUXGg/exec';
    // شناسه مبدأ کلاینت (صرفاً جهت تشخیص نسخه وب‌سایت؛ کل اعتبارسنجی، محاسبه قیمت و محدودیت نرخ درخواست باید سمت سرور انجام شود)
    const APP_CLIENT_SOURCE = 'reyhan-web-v61';
    // وقتی عکس واقعی بطری‌ها را با نام <id>.webp در هاست گذاشتید، این را true کنید
    const USE_LOCAL_PRODUCT_IMAGES = false;
    const CART_KEY = 'reyhan-kashan-cart-v5';
    const MIZAJ_KEY = 'reyhan-kashan-mizaj-v2';
    const ORDERS_KEY = 'reyhan-kashan-orders-v1';
    const THEME_KEY = 'reyhan-kashan-theme-v1';
    const GIFT_BOX_PRICE = 180000;
    const VALID_PAGES = ['home', 'store', 'mizaj', 'encyclopedia', 'cart', 'support'];

    // Real Brand Logo & Real Packaging Photo (Google Drive primary + thumbnail + embedded WebP offline fallback)
    // Network-aware image sizing & WebP (-rw) optimization for slow connections
    const NetSpeed = {
      isSlow() {
        const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        if (!c) return false;
        return !!c.saveData || ['slow-2g', '2g', '3g'].includes(c.effectiveType);
      },
      driveImg(did, normalW = 440, slowW = 300) {
        const w = this.isSlow() ? slowW : normalW;
        return `https://lh3.googleusercontent.com/d/${did}=w${w}-rw`;
      },
      driveFallback(did, w = 440) {
        return `https://lh3.googleusercontent.com/d/${did}=w${w}`;
      }
    };

    const DRIVE_LOGO_PRIMARY = NetSpeed.driveImg('1qqdiC7u_4Db3Zmon5UwabSwP2QnGGLfn', 240, 180);
    const DRIVE_LOGO_ALT     = NetSpeed.driveFallback('1qqdiC7u_4Db3Zmon5UwabSwP2QnGGLfn', 320);
    const LOGO_LOCAL_FALLBACK = 'logo.webp';
    const LOGO_EMBEDDED_URI   = (document.querySelector('link[rel="icon"]')?.getAttribute('href') || '');

    const DRIVE_PACK_PRIMARY = NetSpeed.driveImg('1vSFl35gJuu7z9b-hmjq1ExwVAxlmOikn', 560, 400);
    const DRIVE_PACK_THUMB   = 'https://drive.google.com/thumbnail?id=1vSFl35gJuu7z9b-hmjq1ExwVAxlmOikn&sz=w480';
    const PACK_LOCAL_FALLBACK = 'pack.webp';

    const Media = {
      resolvedLogo: LOGO_LOCAL_FALLBACK,
      resolvedPack: PACK_LOCAL_FALLBACK,
      logoImgHtml(alt = 'لوگوی اختصاصی ریحان کاشان') {
        // Local host first (fast in Iran); transparent Drive WebP/PNG fallback; then embedded transparent WebP logo
        return `<img class="brand-logo-cutout" src="${LOGO_LOCAL_FALLBACK}" alt="${Utils.esc(alt)}" referrerpolicy="no-referrer" loading="eager" fetchpriority="high" decoding="async" onerror="if(!this.dataset.s){this.dataset.s='1';this.src=DRIVE_LOGO_PRIMARY;Media.resolvedLogo=DRIVE_LOGO_PRIMARY;}else if(this.dataset.s==='1'){this.dataset.s='2';this.src=DRIVE_LOGO_ALT;Media.resolvedLogo=DRIVE_LOGO_ALT;}else if(this.dataset.s==='2'&&LOGO_EMBEDDED_URI){this.dataset.s='3';this.src=LOGO_EMBEDDED_URI;Media.resolvedLogo=LOGO_EMBEDDED_URI;}else{this.parentElement.innerHTML=SVG.SEAL;}" />`;
      },
      bindPackImg(imgEl) {
        if (!imgEl) return;
        imgEl.referrerPolicy = 'no-referrer';
        imgEl.onerror = function() {
          if (!this.dataset.s) { this.dataset.s = '1'; this.src = DRIVE_PACK_PRIMARY; Media.resolvedPack = DRIVE_PACK_PRIMARY; }
          else if (this.dataset.s === '1') { this.dataset.s = '2'; this.src = DRIVE_PACK_THUMB; Media.resolvedPack = DRIVE_PACK_THUMB; }
          else { this.onerror = null; this.src = SVG.bottleDataUri('بسته‌بندی ۴ عددی', 'جعبه هدیه', '#be123c'); }
        };
        imgEl.src = PACK_LOCAL_FALLBACK;
      },
      packSrc() { return this.resolvedPack || PACK_LOCAL_FALLBACK; },
      logoSrc() { return this.resolvedLogo || LOGO_LOCAL_FALLBACK; }
    };

    const WIKI = {
      damask: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bulgarian_Rosa_damascena.JPG?width=400',
      milkThistle: 'https://commons.wikimedia.org/wiki/Special:FilePath/Silybum_marianum_-_Milk_thistle.jpg?width=400',
      tribulus: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tribulus_terrestris_fruit.jpg?width=400',
      yarrow: 'https://commons.wikimedia.org/wiki/Special:FilePath/Achillea_millefolium.jpg?width=400',
      fumitory: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fumaria_officinalis.jpg?width=400',
      nettle: 'https://commons.wikimedia.org/wiki/Special:FilePath/Urtica_dioica_001.JPG?width=400',
      chicory: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cichorium_Intybus.jpg?width=400',
      mint: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mentha_x_piperita_002.JPG?width=400',
      ajwain: 'https://commons.wikimedia.org/wiki/Special:FilePath/Carom_Flowers.jpg?width=400',
      camelthorn: 'https://commons.wikimedia.org/wiki/Special:FilePath/Alhagi_pseudalhagi.jpg?width=400',
      orangeBlossom: 'https://commons.wikimedia.org/wiki/Special:FilePath/Citrus_aurantium_-_Bitter_orange_01.JPG?width=400',
      saffron: 'https://commons.wikimedia.org/wiki/Special:FilePath/Iran_saffron_threads.jpg?width=400',
      sekanjabin: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mentha_x_piperita_002.JPG?width=400',
      burdock: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arctium_lappa_(greater_burdock),_greater_burdock_with_large_leaves_and_developing_flower_heads_(SaatPilot).jpg?width=400',
      willow: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salix_alba(01).jpg?width=400',
      aloe: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aloe_Vera_(4700054020).jpg?width=400',
      driedHerbs: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dried_herbs_for_sale_(214275699).jpg?width=400',
      cumin: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cuminum_cyminum_(cumin),_cumin_plants_with_finely_divided_leaves_and_small_white_umbels_(SaatPilot).jpg?width=400',
      caraway: 'https://commons.wikimedia.org/wiki/Special:FilePath/Carum_carvi_(caraway),_plants_with_finely_divided_leaves_and_small_umbels_of_white_flowers_in_grass_(SaatPilot).jpg?width=400',
      ginger: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zingiber_officinale_(Zingiberaceae).jpg?width=400',
      pennyroyal: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mentha_pulegium_(pennyroyal),_low_branching_plant_with_whorls_of_lilac_flowers_(SaatPilot).jpg?width=400',
      ziziphora: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ziziphora_tenuior_(Lamiaceae)_(33134780696).jpg?width=400',
      thyme: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thymus_vulgaris_(common_thyme),_close-up_of_tiny_pale_pink_flowers_and_small_leaves_(SaatPilot).jpg?width=400',
      licorice: 'https://commons.wikimedia.org/wiki/Special:FilePath/Glycyrrhiza_glabra_(liquorice),_roots_(SaatPilot).jpg?width=400',
      fennel: 'https://commons.wikimedia.org/wiki/Special:FilePath/Foeniculum_vulgare_(fennel),_umbels_of_small_yellow_flowers_(SaatPilot).jpg?width=400',
      dill: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anethum_graveolens_(7490803296).jpg?width=400',
      alfalfa: 'https://commons.wikimedia.org/wiki/Special:FilePath/Medicago_sativa.jpg?width=400',
      cardamom: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cardamom_(Elettaria_cardamomum).jpg?width=400',
      pussyWillow: 'https://commons.wikimedia.org/wiki/Special:FilePath/Salix_aegyptiaca_-_Botanischer_Garten_M%C3%BCnchen-Nymphenburg_-_DSC07715.JPG?width=400',
      lavender: 'https://commons.wikimedia.org/wiki/Special:FilePath/Echter_Lavendel_(Lavandula_angustifolia)_(9480872504).jpg?width=400',
      lemonBalm: 'https://commons.wikimedia.org/wiki/Special:FilePath/Melissa_officinalis_(36847904235).jpg?width=400',
      valerian: 'https://commons.wikimedia.org/wiki/Special:FilePath/Valeriana_officinalis_(valerian),_flowering_plant_(SaatPilot).jpg?width=400',
      borage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Echium,_Iran_2020_(1).jpg?width=400',
      palmFlower: 'https://commons.wikimedia.org/wiki/Special:FilePath/Palma_de_d%C3%A1til_(Phoenix_dactylifera)_(16080841867).jpg?width=400',
      hawthorn: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hawthorn_(Crataegus_monogyna)_fruit_(8130705911).jpg?width=400',
      dogRose: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rosa_canina_.jpg?width=400',
      marshmallow: 'https://commons.wikimedia.org/wiki/Special:FilePath/Althaea_officinalis_(marsh_mallow),_tall_marsh_mallow_with_pale_pink_flowers_and_velvety_grey-green_leaves_(SaatPilot).jpg?width=400',
      eryngium: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eryngium_bourgatii_(plant).jpg?width=400',
      fenugreek: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trigonella_foenum-graecum_(fenugreek),_leafy_plants_with_trifoliate_leaves_and_small_pale_flowers_(SaatPilot).jpg?width=400',
      celery: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apium_graveolens_(Apio).jpg?width=400',
      cinnamon: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cassia_bark_(2).jpg?width=400',
      greenGrapes: 'https://commons.wikimedia.org/wiki/Special:FilePath/Green_Grapes_(Armenia).jpg?width=400',
      appleVinegar: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apple_Cider_Vinegar_(4108653248).jpg?width=400',
      redGrapes: 'https://commons.wikimedia.org/wiki/Special:FilePath/Red_grapes_(1).jpg?width=400',
      pear: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pear_(Pyrus_communis)_(19691456728).jpg?width=400',
      dates: 'https://commons.wikimedia.org/wiki/Special:FilePath/An_Assortment_of_Dates_(4257198208).jpg?width=400',
      lemon: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lemon.jpg?width=400',
      lime: 'https://commons.wikimedia.org/wiki/Special:FilePath/Citrus_aurantifolia_(Key_lime)_(YS).JPG?width=400',
      herbalTea: 'https://commons.wikimedia.org/wiki/Special:FilePath/Herbal_Tea_(Unsplash).jpg?width=400',
      liverTonic: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cichorium_Intybus.jpg?width=400',
      sugarTonic: 'https://commons.wikimedia.org/wiki/Special:FilePath/Urtica_dioica_001.JPG?width=400',
    };

    // عکس‌های گیاهان روی هاست خودمان (پوشه wiki) — منبع اصلی همچنان WIKI برای پشتیبان
    const WIKI_LOCAL = {
      damask: 'damask.webp',
      milkThistle: 'milkThistle.webp',
      tribulus: 'tribulus.webp',
      yarrow: 'yarrow.webp',
      fumitory: 'fumitory.webp',
      nettle: 'nettle.webp',
      chicory: 'chicory.webp',
      mint: 'mint.webp',
      ajwain: 'ajwain.webp',
      camelthorn: 'camelthorn.webp',
      orangeBlossom: 'orangeBlossom.webp',
      sekanjabin: 'mint.webp',
      burdock: 'burdock.webp',
      willow: 'willow.webp',
      aloe: 'aloe.webp',
      driedHerbs: 'driedHerbs.webp',
      cumin: 'cumin.webp',
      caraway: 'caraway.webp',
      ginger: 'ginger.webp',
      pennyroyal: 'pennyroyal.webp',
      ziziphora: 'ziziphora.webp',
      thyme: 'thyme.webp',
      licorice: 'licorice.webp',
      fennel: 'fennel.webp',
      dill: 'dill.webp',
      alfalfa: 'alfalfa.webp',
      cardamom: 'cardamom.webp',
      pussyWillow: 'pussyWillow.webp',
      lavender: 'lavender.webp',
      lemonBalm: 'lemonBalm.webp',
      valerian: 'valerian.webp',
      borage: 'borage.webp',
      palmFlower: 'palmFlower.webp',
      hawthorn: 'hawthorn.webp',
      dogRose: 'dogRose.webp',
      marshmallow: 'marshmallow.webp',
      eryngium: 'eryngium.webp',
      fenugreek: 'fenugreek.webp',
      celery: 'celery.webp',
      cinnamon: 'cinnamon.webp',
      greenGrapes: 'greenGrapes.webp',
      appleVinegar: 'appleVinegar.webp',
      redGrapes: 'redGrapes.webp',
      pear: 'pear.webp',
      dates: 'dates.webp',
      lemon: 'lemon.webp',
      lime: 'lime.webp',
      herbalTea: 'herbalTea.webp',
      liverTonic: 'chicory.webp',
      sugarTonic: 'nettle.webp',
      saffron: 'saffron.webp',
    };
    const WIKI_LOCAL_BY_URL = Object.fromEntries(Object.keys(WIKI_LOCAL).map(k => [WIKI[k], WIKI_LOCAL[k]]));
    const wikiLocal = (url) => WIKI_LOCAL_BY_URL[url] || url;

    const Utils = {
      faNum: (n) => Number(n || 0).toLocaleString('fa-IR'),
      esc: (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]),
      // برای رشته‌های داخل onclick="...'...'" — آپوستروف را برای JS.escape می‌کند نه HTML
      escJs: (v) => String(v ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;').replace(/</g, '\\x3C').replace(/>/g, '\\x3E').replace(/\r?\n/g, ' '),
      normDigits: (v) => String(v || '').replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)),
      normalizeFa: (v) => String(v || '')
        .toLowerCase()
        .replace(/ك/g, 'ک').replace(/ي/g, 'ی').replace(/ى/g, 'ی').replace(/ة/g, 'ه')
        .replace(/[أإآ]/g, 'ا').replace(/[\u200c\s\-_.,،؛:!؟()]/g, ''),
      normalizeIranPhone(raw) {
        let p = this.normDigits(raw).replace(/[\s()\-+]/g, '');
        if (p.startsWith('0098')) p = '0' + p.slice(4);
        else if (p.startsWith('98') && p.length === 12) p = '0' + p.slice(2);
        else if (p.startsWith('9') && p.length === 10) p = '0' + p;
        return p;
      },
      maskPhone(phone) {
        const p = this.normalizeIranPhone(phone);
        return p.length >= 8 ? `${p.slice(0, 4)}***${p.slice(-4)}` : '****';
      },
      secureCode(len = 8) {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const out = [];
        if (window.crypto && window.crypto.getRandomValues) {
          const bytes = new Uint8Array(len);
          window.crypto.getRandomValues(bytes);
          for (let i = 0; i < len; i++) out.push(chars[bytes[i] % chars.length]);
        } else {
          for (let i = 0; i < len; i++) out.push(chars[Math.floor(Math.random() * chars.length)]);
        }
        return out.join('');
      },
      toast(msg, isError = false) {
        const wrap = document.getElementById('toast-wrap');
        const el = document.createElement('div');
        el.className = 'toast' + (isError ? ' error' : '');
        el.textContent = msg;
        wrap.appendChild(el);
        setTimeout(() => el.remove(), 3100);
      },
      copy(text, msg) {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(String(text || '')).then(() => this.toast(msg || 'کپی شد')).catch(() => this._fallbackCopy(text, msg));
          } else { this._fallbackCopy(text, msg); }
        } catch (e) { this._fallbackCopy(text, msg); }
      },
      _fallbackCopy(text, msg) {
        try {
          const ta = document.createElement('textarea');
          ta.value = String(text || '');
          ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          document.execCommand('copy'); ta.remove();
          this.toast(msg || 'کپی شد');
        } catch (e) { this.toast('لطفاً متن را دستی کپی کنید.', true); }
      }
    };

    /* =========================================================================
       2. SVG GRAPHICS (FALLBACK SEAL & APOTHECARY BOTTLES)
       ========================================================================= */
    const SVG = {
      SEAL: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <circle cx="100" cy="100" r="96" fill="#fdfcf8" stroke="#be123c" stroke-width="4"/>
        <circle cx="100" cy="100" r="86" fill="none" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="100" y="114" text-anchor="middle" font-family="Vazirmatn,Tahoma" font-size="36" font-weight="900" fill="#be123c">ریحان</text>
        <circle cx="100" cy="66" r="8" fill="#e11d48"/>
      </svg>`,
      bottleDataUri(name, vol, accent = '#047857') {
        const shortName = String(name || '').slice(0, 18);
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
          <rect width="160" height="160" rx="18" fill="#ecfdf5"/>
          <rect x="64" y="16" width="32" height="14" rx="4" fill="#b45309"/>
          <path d="M66 30 H94 L106 54 V134 C106 142 100 146 92 146 H68 C60 146 54 142 54 134 V54 Z" fill="#ffffff" stroke="${accent}" stroke-width="3"/>
          <rect x="58" y="64" width="44" height="58" rx="6" fill="${accent}" opacity="0.14"/>
          <text x="80" y="90" text-anchor="middle" font-family="Tahoma,sans-serif" font-size="11" font-weight="bold" fill="#1f2937">${Utils.esc(shortName)}</text>
          <text x="80" y="110" text-anchor="middle" font-family="Tahoma,sans-serif" font-size="10" fill="${accent}">${Utils.esc(vol || '۱ لیتر')}</text>
        </svg>`;
        return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg).replace(/'/g, '%27');
      },
      apply(imgEl, type = 'herb') {
        imgEl.onerror = null;
        imgEl.src = this.bottleDataUri('ریحان کاشان', '۱ لیتر', type === 'rose' ? '#be123c' : '#047857');
      }
    };

    /* =========================================================================
       3. DYNAMIC MOTION ENGINE (SCROLL ZOOM + TACTILE TAP FX + FLY-TO-CART)
       ========================================================================= */
    const MotionFX = {
      observer: null,
      visibleEls: new Set(),
      rafPending: false,
      TAP_TYPES: ['pop', 'bounce'],
      HAPTIC_MAP: {
        pop: [14],
        bounce: [10, 22, 12],
        wiggle: [10, 16, 10, 16, 8],
        jello: [12, 18, 16],
        swing: [10, 26, 10],
        rubber: [16, 18, 10],
        'tilt-pulse': [14, 16, 14],
        soft: [8],
        cart: [15, 24, 18],
        rose: [10, 18, 12]
      },
      reduced() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; },
      tapTypeFor(key, idx = 0) {
        let h = idx;
        const s = String(key || '');
        for (let i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) >>> 0;
        return this.TAP_TYPES[h % this.TAP_TYPES.length];
      },
      haptic(type = 'soft') {
        try {
          if (navigator && typeof navigator.vibrate === 'function') {
            navigator.vibrate(this.HAPTIC_MAP[type] || [10]);
          }
        } catch (e) {}
      },
      spawnTapRipple() {},
      init() {
        window.addEventListener('scroll', () => this.schedule(), { passive: true });
        window.addEventListener('resize', () => this.schedule(), { passive: true });
        if (this.reduced()) return;
        this.observer = new IntersectionObserver((entries) => {
          entries.forEach(en => {
            if (en.isIntersecting) {
              this.visibleEls.add(en.target);
              en.target.classList.add('sz-active');
            } else {
              this.visibleEls.delete(en.target);
              en.target.classList.remove('sz-active');
            }
          });
          this.schedule();
        }, { threshold: [0, 0.15, 0.35, 0.6, 0.85, 1], rootMargin: '60px 0px' });

        this.observeAll();
        this.bindTapFX();
        this.bindDesktopTilt();
        /* RosePeeker disabled so no cartoon flower overlaps product images */
      },
      observeAll() {
        if (this.reduced()) {
          document.querySelectorAll('.p-card:not(.in-view)').forEach(el => el.classList.add('in-view'));
          return;
        }
        if (!this.observer) return;
        document.querySelectorAll('.scroll-zoom, .scroll-zoom-img').forEach(el => {
          if (!el.dataset.szBound) {
            el.dataset.szBound = '1';
            this.observer.observe(el);
          }
        });
        if (!this.cardObserver) {
          this.cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(en => {
              if (en.isIntersecting) {
                en.target.classList.add('in-view');
                this.cardObserver.unobserve(en.target);
              }
            });
          }, { threshold: 0.06, rootMargin: '60px 0px' });
        }
        document.querySelectorAll('.p-card:not(.in-view)').forEach((el, idx) => {
          el.style.transitionDelay = ((idx % 4) * 75) + 'ms';
          this.cardObserver.observe(el);
        });
        this.schedule();
      },
      updateScrollChrome() {
        const sy = window.scrollY || 0;
        const vh = window.innerHeight || 800;
        const docH = Math.max(1, document.documentElement.scrollHeight - vh);
        const pct = Math.min(100, Math.max(0, (sy / docH) * 100));
        const bar = document.getElementById('scroll-progress-bar');
        if (bar) bar.style.width = pct.toFixed(1) + '%';
        const fab = document.getElementById('fab-top');
        const anyOverlay = document.getElementById('detail-overlay')?.classList.contains('open');
        if (fab) fab.classList.toggle('visible', sy > 360 && !anyOverlay);

        // Live scroll-choreographed billowing clouds & parallax on Encyclopedia Hero
        const isEncyc = document.getElementById('page-encyclopedia')?.classList.contains('active');
        if (isEncyc && !anyOverlay && !this.reduced()) {
          const slides = document.getElementById('hero-slides');
          const cBot = document.getElementById('cloud-bank-bottom');
          const cTop = document.getElementById('cloud-layer-top');
          const rail = document.getElementById('hero-rail');
          const clampedSy = Math.min(sy, vh * 1.15);
          if (slides) slides.style.transform = `translate3d(0, ${(clampedSy * 0.30).toFixed(1)}px, 0)`;
          if (cBot) {
            const sc = 1 + 0.28 * (clampedSy / vh);
            cBot.style.transform = `translate3d(0, ${(-clampedSy * 0.32).toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
          }
          if (cTop) {
            cTop.style.opacity = Math.min(0.82, clampedSy / (0.48 * vh)).toFixed(3);
            cTop.style.transform = `scaleY(-1) translate3d(0, ${(clampedSy * 0.18).toFixed(1)}px, 0)`;
          }
          if (rail) {
            rail.style.transform = `translate3d(0, ${(clampedSy * 0.16).toFixed(1)}px, 0)`;
            rail.style.opacity = Math.max(0, 1 - clampedSy / (0.58 * vh)).toFixed(3);
          }
        }
      },
      schedule() {
        if (this.rafPending) return;
        this.rafPending = true;
        requestAnimationFrame(() => {
          this.rafPending = false;
          this.updateScrollChrome();
          if (this.reduced()) return;
          const vh = window.innerHeight || 720;
          const center = vh * 0.48;
          this.visibleEls.forEach(el => {
            if (!el.isConnected) { this.visibleEls.delete(el); return; }
            const rect = el.getBoundingClientRect();
            if (rect.height === 0) return;
            const elMid = rect.top + rect.height * 0.5;
            const dist = Math.min(1, Math.abs(elMid - center) / (vh * 0.72));
            if (el.classList.contains('scroll-zoom-img')) {
              const s = (1.075 - dist * 0.10).toFixed(3);
              el.style.setProperty('--szi-scale', s);
            } else {
              // باکس‌ها هنگام نزدیک‌شدن به مرکز صفحه به‌نرمی بزرگ و در لبه‌ها کوچک می‌شوند (موبایل و دسکتاپ)
              const s = (1.026 - dist * 0.095).toFixed(3);
              const y = (dist * 12).toFixed(1) + 'px';
              const op = (1 - dist * 0.12).toFixed(3);
              el.style.setProperty('--sz-scale', s);
              el.style.setProperty('--sz-y', y);
              el.style.setProperty('--sz-op', op);
            }
          });
        });
      },
      stagger(container) {
        if (!container || this.reduced()) return;
        Array.from(container.children).slice(0, 12).forEach((child, idx) => {
          child.classList.remove('stagger-in');
          child.style.animationDelay = (idx * 38) + 'ms';
          void child.offsetWidth;
          child.classList.add('stagger-in');
        });
      },
      flashPrice(elId) {
        const el = document.getElementById(elId);
        if (!el || this.reduced()) return;
        el.classList.remove('price-flash');
        void el.offsetWidth;
        el.classList.add('price-flash');
      },
      petalBurst(x, y, count = 7) {
        if (this.reduced()) return;
        const icons = ['🌸', '🌿', '✨', '🍃', '🌹'];
        for (let i = 0; i < count; i++) {
          const p = document.createElement('span');
          p.className = 'burst-petal';
          p.textContent = icons[i % icons.length];
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
          const dist = 34 + Math.random() * 40;
          p.style.left = x + 'px';
          p.style.top = y + 'px';
          p.style.setProperty('--bx', Math.round(Math.cos(angle) * dist) + 'px');
          p.style.setProperty('--by', Math.round(Math.sin(angle) * dist - 14) + 'px');
          p.style.setProperty('--brot', Math.round((Math.random() - 0.5) * 260) + 'deg');
          document.body.appendChild(p);
          setTimeout(() => p.remove(), 720);
        }
      },
      triggerEl(el, type = 'pop') {
        if (!el || this.reduced()) return;
        if (el.closest('#page-encyclopedia')) return;
        const safeType = this.TAP_TYPES.includes(type) ? type : 'pop';
        const allClasses = this.TAP_TYPES.map(t => 'anim-' + t);
        el.classList.remove(...allClasses);
        void el.offsetWidth;
        el.classList.add('anim-' + safeType);
        this.haptic(safeType);
        setTimeout(() => el.classList.remove('anim-' + safeType), 580);
      },
      bindTapFX() {
        document.addEventListener('click', (e) => {
          if (e.target.closest('#page-encyclopedia')) return;
          const card = e.target.closest('[data-tap]');
          if (card) {
            this.triggerEl(card, card.dataset.tap);
            return;
          }
          if (e.target.closest('.btn, .tab-btn, .chip-btn, .nav-btn, .mob-nav-btn, .mizaj-option, details.acc summary')) {
            this.haptic('soft');
          }
        }, true);
      },
      bindDesktopTilt() {
        if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
        document.querySelectorAll('.tilt-card').forEach(el => {
          if (el.classList.contains('scroll-zoom') || el.classList.contains('scroll-zoom-img')) return;
          el.addEventListener('mousemove', (e) => {
            const r = el.getBoundingClientRect();
            const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
            const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
            el.style.transform = `perspective(900px) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg) scale(1.015)`;
          });
          el.addEventListener('mouseleave', () => { el.style.transform = ''; });
        });
      },
      getCartTargetRect() {
        const desktopBtn = document.getElementById('nav-cart-btn');
        const mobPill = document.getElementById('mob-cart-pill');
        if (desktopBtn && desktopBtn.offsetParent !== null) return { el: desktopBtn, rect: desktopBtn.getBoundingClientRect() };
        if (mobPill && mobPill.offsetParent !== null) return { el: mobPill, rect: mobPill.getBoundingClientRect() };
        return null;
      },
      flyToCart(sourceEl, imgSrc) {
        const target = this.getCartTargetRect();
        if (!target) return;
        this.haptic('cart');
        const bumpTargets = [target.el, document.getElementById('mob-nav-cart-btn')].filter(Boolean);
        if (this.reduced() || !sourceEl) {
          bumpTargets.forEach(t => { t.classList.remove('cart-bump'); void t.offsetWidth; t.classList.add('cart-bump'); });
          return;
        }
        const card = sourceEl.closest('.product-card, .card, article') || sourceEl;
        const thumb = card.querySelector('.product-thumb img, img') || sourceEl;
        const fromRect = thumb.getBoundingClientRect();
        const btnRect = sourceEl.getBoundingClientRect ? sourceEl.getBoundingClientRect() : fromRect;
        this.petalBurst(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 7);

        const startX = fromRect.left + fromRect.width / 2;
        const startY = fromRect.top + fromRect.height / 2;
        const endX = target.rect.left + target.rect.width / 2;
        const endY = target.rect.top + target.rect.height / 2;

        const clone = document.createElement('div');
        clone.className = 'fly-clone';
        const size = 56;
        clone.style.width = size + 'px';
        clone.style.height = size + 'px';
        clone.style.left = (startX - size / 2) + 'px';
        clone.style.top = (startY - size / 2) + 'px';
        const src = imgSrc || (thumb.tagName === 'IMG' ? thumb.src : Media.logoSrc());
        clone.innerHTML = `<img src="${src}" alt="" /><span class="fly-clone-badge">✓</span>`;
        document.body.appendChild(clone);

        const dx = endX - startX;
        const dy = endY - startY;
        const arcPeakY = Math.min(dy * 0.4, -80);

        const anim = clone.animate([
          { transform: 'translate(0px, 0px) scale(1.14) rotate(0deg)', opacity: 1 },
          { transform: `translate(${dx * 0.45}px, ${arcPeakY}px) scale(0.75) rotate(-16deg)`, opacity: 0.96, offset: 0.45 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.18) rotate(14deg)`, opacity: 0.22 }
        ], {
          duration: 640,
          easing: 'cubic-bezier(0.22, 0.85, 0.36, 1)',
          fill: 'forwards'
        });

        anim.onfinish = () => {
          clone.remove();
          bumpTargets.forEach(t => {
            t.classList.remove('cart-bump');
            void t.offsetWidth;
            t.classList.add('cart-bump');
            setTimeout(() => t.classList.remove('cart-bump'), 620);
          });
        };
      }
    };

    /* =========================================================================
       4. COMPLETE 60-ITEM CATALOG (ALL 57 PRICED + 3 ENCYCLOPEDIA ITEMS)
       ========================================================================= */
    const CATEGORIES = [
      { id: 'مغز، آرامش و خواب', icon: '💜' },
      { id: 'معده و گوارش', icon: '🌿' },
      { id: 'کبد، صفرا و پوست', icon: '🍃' },
      { id: 'تنفس و گلو', icon: '🌬️' },
      { id: 'کلیه، قند و متابولیسم', icon: '💧' },
      { id: 'گلاب و شربت‌ها', icon: '🌹' },
      { id: 'سرکه، آبغوره و آبلیمو', icon: '🍋' },
      { id: 'دمنوش، گل خشک و بسته', icon: '🍵' }
    ];

    const CATALOG = [
      // --- گلاب و شربت‌ها ---
      { id:'golab-ala', name:'گلاب اعلا کاشان', price:450000, vol:'۱ لیتر', cat:'گلاب و شربت‌ها', isBottle:true, inStock:true, wikiImg:WIKI.damask, warm:0, moist:0, tempLabel:'معتدل / مرکب‌القوا', tags:['مغز، آرامش و خواب','قلب و نشاط','پوست و مو','تنفس و گلو'], avoidIf:['reflux_ulcer'],
        summary:'بالاترین عیار گل محمدی کاشان؛ مناسب شربت، دسر، چای و آرامش روزانه.',
        traditionalUse:'در طب سنتی برای آرامش قلب و اعصاب، خوش‌عطر کردن شربت و دسر (شله‌زرد، فرنی) و به صورت تونر ملایم پوست کاربرد دارد. مصرف: ۱ تا ۲ قاشق غذاخوری در آب خنک یا چای.',
        scientificNote:'در متون کلاسیک (مانند قانون ابن‌سینا) گل سرخ سرد و خشک یا مرکب‌القوا توصیف شده، اما گلاب تقطیری بسته به غلظت معمولاً معتدل مایل به خنک یا ملایم در نظر گرفته می‌شود. عرق تقطیری عمدتاً حاوی ترکیبات فرّار معطر است.',
        cautions:'هرگز گلاب خوراکی و غیراستریل را مستقیم داخل چشم نریزید. در بارداری، زخم گوارشی فعال و مصرف داروهای خاص با احتیاط و اعتدال مصرف شود. در دیدگاه طب سنتی، مصرف زیاد و مداوم گلاب برای برخی آقایان با کاهش میل جنسی مرتبط دانسته شده است؛ این ادعا شواهد بالینی قوی ندارد و مصرف متعادل توصیه می‌شود.' },
      { id:'golab-momtaz', name:'گلاب ممتاز کاشان', price:350000, vol:'۱ لیتر', cat:'گلاب و شربت‌ها', isBottle:true, inStock:true, wikiImg:WIKI.damask, warm:0, moist:0, tempLabel:'معتدل / مرکب‌القوا', tags:['مغز، آرامش و خواب','قلب و نشاط','پوست و مو'], avoidIf:['reflux_ulcer'],
        summary:'عطر ناب و متعادل؛ پرطرفدار برای مصرف روزانه، شربت و شیرینی‌پزی.',
        traditionalUse:'مناسب تهیه شربت‌های سنتی (همراه بیدمشک و آب‌لیمو)، چای تازه‌دم و دمنوش‌ها. مصرف: ۱ تا ۲ قاشق در یک لیوان آب.',
        scientificNote:'فرآورده تقطیری گلبرگ گل محمدی کاشان؛ ترکیبات اثرگذار آن اسانس‌های فرّار معطر هستند و جایگزین درمان پزشکی نیست.',
        cautions:'در مصرف موضعی ابتدا تست حساسیت انجام دهید. در بارداری و زخم معده فعال در حد متعارف و با مشورت پزشک مصرف شود.' },
      { id:'golab-mamooli', name:'گلاب کاشان', price:250000, vol:'۱ لیتر', cat:'گلاب و شربت‌ها', isBottle:true, inStock:true, wikiImg:WIKI.damask, warm:0, moist:0, tempLabel:'معتدل', tags:['مغز، آرامش و خواب','قلب و نشاط','پوست و مو'], avoidIf:[],
        summary:'گلاب خالص و اقتصادی کاشان مناسب آشپزی و مصرف روزمره.',
        traditionalUse:'برای خوش‌عطر کردن نوشیدنی‌ها، شربت‌های خانگی و دسرهای ایرانی.',
        scientificNote:'تقطیر بخار گلبرگ گل محمدی با عیار اقتصادی و رایحه ملایم.',
        cautions:'در جای خنک و دور از نور خورشید نگهداری شود؛ در بارداری مصرف درمانی بی‌رویه توصیه نمی‌شود.' },
      { id:'sharbat-golab', name:'شربت گلاب زعفران', price:350000, vol:'۱ لیتر', cat:'گلاب و شربت‌ها', isBottle:true, inStock:true, wikiImg:WIKI.saffron, warm:1, moist:0, tempLabel:'گرم و معتدل', tags:['قلب و نشاط','مغز، آرامش و خواب'], avoidIf:['pregnancy','diabetes_meds','bp_low'],
        summary:'شربت مجلسی با عطر گلاب کاشان و زعفران؛ نشاط‌آور و مناسب پذیرایی.',
        traditionalUse:'در طب سنتی به عنوان مفرح قلب و اعصاب و رفع خستگی عصرانه شناخته می‌شود. مصرف: نصف استکان در یک لیوان آب خنک.',
        scientificNote:'زعفران در برخی مطالعات برای بهبود خلق‌وخو بررسی شده، اما این محصول یک شربت شیرین خوراکی است و قند خون را افزایش می‌دهد.',
        cautions:'در بارداری به دلیل وجود زعفران اکیداً ممنوع است. برای بیماران دیابتی (به دلیل قند شربت) بدون اجازه پزشک توصیه نمی‌شود. در اختلال دوقطبی و فشار خون پایین احتیاط شود.' },
      { id:'sharbat-sekanjabin', name:'شربت سکنجبین (سرکه انگبین)', price:300000, vol:'۱ لیتر', cat:'گلاب و شربت‌ها', isBottle:true, inStock:true, wikiImg:WIKI.sekanjabin, warm:0, moist:0, tempLabel:'معتدل', tags:['کبد و صفرا','معده و گوارش'], avoidIf:['pregnancy','diabetes_meds','reflux_ulcer'],
        summary:'ترکیب اصیل سرکه طبیعی، عسل/شیرین‌کننده و عرق نعناع؛ گوارا و خنک.',
        traditionalUse:'نوشیدنی سنتی ایرانی برای رفع عطش، همراه کاهو و خیار، و کمک به تعدیل گرمی. ترکیب محبوب با عرق کاسنی و شاتره. مصرف: ۲ تا ۳ قاشق در یک لیوان آب.',
        scientificNote:'سکنجبین سنتی از ترکیب سرکه طبیعی، عسل یا شکر و عرق نعناع ساخته می‌شود. به دلیل وجود شیرین‌کننده دارای کالری و قند است و جایگزین درمان کبد چرب نیست.',
        cautions:'در زخم معده، رفلاکس حاد، دیابت و سه‌ماهه اول بارداری مصرف نشود. پس از نوشیدن برای محافظت از مینای دندان دهان را با آب بشویید.' },

      // --- خنک‌کننده و کبد ---
      { id:'kasni', name:'عرق کاسنی', price:190000, vol:'۱ لیتر', cat:'کبد، صفرا و پوست', isBottle:true, inStock:true, wikiImg:WIKI.chicory, warm:-1, moist:1, tempLabel:'سرد و تر', tags:['کبد و صفرا','کلیه و مجاری ادراری','پوست و مو','معده و گوارش','قلب و نشاط','قند خون و متابولیسم','لاغری و کنترل وزن'], avoidIf:['pregnancy','breastfeeding','gallstones','diabetes_meds'],
        summary:'نوشیدنی خنک سنتی؛ محبوب در ترکیب با شاتره برای فصل گرم.',
        traditionalUse:'در طب سنتی برای کاهش حرارت بدن و کبد و شفافیت پوست (به‌ویژه همراه عرق شاتره) مصرف می‌شود. مصرف: نصف استکان رقیق‌شده با آب همراه یا بعد از غذا.',
        scientificNote:'فیبر اینولین و ترکیبات غیرفرّار ریشه کاسنی در فرآیند تقطیر وارد عرق نمی‌شوند؛ بنابراین عرق کاسنی یک نوشیدنی خنک‌کننده ملایم است و شواهد بالینی ریشه یا پودر به عرق قابل تعمیم نیست.',
        cautions:'در سنگ کیسه صفرا، حساسیت به خانواده کاسنیان، بارداری و شیردهی بدون اجازه پزشک مصرف نشود. افراد بسیار سردمزاج در مصرف زیاده‌روی نکنند.' },
      { id:'shatereh', name:'عرق شاتره (شاه‌تره)', price:180000, vol:'۱ لیتر', cat:'کبد، صفرا و پوست', isBottle:true, inStock:true, wikiImg:WIKI.fumitory, warm:-1, moist:-1, tempLabel:'سرد و خشک', tags:['کبد و صفرا','کلیه و مجاری ادراری','پوست و مو'], avoidIf:['pregnancy','breastfeeding','kidney','bp_low'],
        summary:'عرق خنک سنتی؛ بسیار پرکاربرد در ترکیب با عرق کاسنی.',
        traditionalUse:'در طب سنتی برای خنک کردن کبد و کاهش جوش‌های ناشی از گرمی (خوراکی یا تونر موضعی) استفاده می‌شود. ترکیب کلاسیک: شاتره + کاسنی. مصرف: نصف استکان قبل غذا.',
        scientificNote:'بخش عمده آلکالوئیدها و اسید فوماریک غیرفرّارند؛ عرق تقطیری اثر بسیار ملایم‌تری نسبت به عصاره گیاه دارد و جایگزین درمان پزشکی پوست یا کبد نیست.',
        cautions:'مصرف خوراکی در بارداری، شیردهی و نارسایی شدید کلیه ممنوع است. در فشار خون پایین و سردمزاجی با احتیاط و مصلح (عسل) میل شود.' },
      { id:'kharmaryam', name:'عرق خارمریم', price:180000, vol:'۱ لیتر', cat:'کبد، صفرا و پوست', isBottle:true, inStock:true, wikiImg:WIKI.milkThistle, warm:1, moist:-1, tempLabel:'گیاه گرم و خشک (عرق ملایم)', tags:['کبد و صفرا','پوست و مو'], avoidIf:['pregnancy','breastfeeding','hormone_sensitive'],
        summary:'عرق تقطیری گیاه خارمریم؛ مناسب مصرف ملایم روزمره در کنار سبک زندگی سالم.',
        traditionalUse:'در طب سنتی برای همراهی با رژیم پاکسازی کبد و گوارش مصرف می‌شود. مصرف: نصف استکان رقیق‌شده با آب قبل از غذا.',
        scientificNote:'نکته علمی صادقانه: ماده فعال سیلیمارین فرّار نیست و عملاً در تقطیر بخار وارد عرق نمی‌شود. بنابراین عرق خارمریم نوشیدنی گیاهی ملایم است و شواهد مکمل سیلیمارین برای کبد چرب به عرق آن قابل تعمیم نیست.',
        cautions:'در حساسیت به خانواده کاسنیان، بارداری، شیردهی و بیماری‌های حساس به هورمون با مشورت پزشک مصرف شود.' },
      { id:'babaadam', name:'عرق باباآدم', price:180000, vol:'۱ لیتر', cat:'کبد، صفرا و پوست', isBottle:true, inStock:true, wikiImg:WIKI.burdock, warm:-1, moist:-1, tempLabel:'سرد و خشک', tags:['پوست و مو','کبد و صفرا'], avoidIf:['pregnancy','breastfeeding','diabetes_meds','blood_thinners','bp_low'],
        summary:'عرق تقطیری ریشه باباآدم؛ سنتی برای فصل گرم و مراقبت پوست.',
        traditionalUse:'در طب سنتی برای کاهش حرارت و کمک به شفافیت پوست مصرف می‌شود. مصرف: نصف استکان رقیق‌شده ۱ ساعت بعد از غذا (ناشتا مصرف نشود).',
        scientificNote:'فیبر اینولین و پلی‌فنول‌های سنگین ریشه باباآدم غیرفرّارند و وارد عرق تقطیری نمی‌شوند؛ اثرات گزارش‌شده برای ریشه/دمنوش به عرق منتقل نمی‌شود.',
        cautions:'برای زنان باردار، شیرده و افراد زیر ۱۸ سال ممنوع است. در حساسیت به کاسنیان و همراه داروهای دیابت، فشار خون و ضدانعقاد با پزشک مشورت شود.' },
      { id:'majoon-kabed', name:'معجون کبد', price:210000, vol:'۱ لیتر', cat:'کبد، صفرا و پوست', isBottle:true, inStock:true, wikiImg:WIKI.liverTonic, warm:0, moist:0, tempLabel:'معتدل مایل به خنک', tags:['کبد و صفرا'], avoidIf:['pregnancy','breastfeeding','gallstones','kidney'],
        summary:'ترکیب سنتی عرقیات خنک (کاسنی، شاتره و...) برای همراهی با رژیم غذایی سالم.',
        traditionalUse:'نوشیدنی ترکیبی سنتی برای تعدیل حرارت کبد. مصرف: نصف استکان رقیق‌شده قبل از ناهار و شام.',
        scientificNote:'ترکیب عرقیات تقطیری است؛ می‌تواند بخشی از نوشیدنی‌های سالم روزانه باشد اما جایگزین اصلاح تغذیه، ورزش یا درمان پزشکی کبد چرب نیست.',
        cautions:'در بارداری، شیردهی، سنگ کیسه صفرا و بیماری‌های حاد کبدی یا کلیوی بدون اجازه پزشک مصرف نشود.' },
      { id:'bid', name:'عرق بید', price:180000, vol:'۱ لیتر', cat:'کبد، صفرا و پوست', isBottle:true, inStock:true, wikiImg:WIKI.willow, warm:-1, moist:1, tempLabel:'سرد و تر', tags:['کبد و صفرا','کلیه و مجاری ادراری','مفاصل و عضلات','پوست و مو'], avoidIf:['pregnancy','breastfeeding','blood_thinners','reflux_ulcer'],
        summary:'عرق خنک‌کننده سنتی برگرفته از برگ و شاخه درخت بید.',
        traditionalUse:'در طب سنتی به عنوان نوشیدنی خنک در هوای گرم و برای کاهش تنش‌های گرمایی مصرف می‌شود. مصرف: نصف استکان با آب.',
        scientificNote:'سالیسین پوست بید ترکیب غیرفرّار است و در عرق تقطیری به میزان دارویی وجود ندارد؛ اثر عرق صرفاً خنک‌کننده و ملایم است.',
        cautions:'افراد حساس به آسپرین، زخم معده فعال، مصرف‌کنندگان وارفارین، زنان باردار و شیرده از مصرف خودسرانه پرهیز کنند.' },
      { id:'aloevera', name:'عرق آلوئه‌ورا', price:210000, vol:'۱ لیتر', cat:'کبد، صفرا و پوست', isBottle:true, inStock:true, wikiImg:WIKI.aloe, warm:0, moist:1, tempLabel:'معتدل / مرطوب', tags:['پوست و مو','معده و گوارش'], avoidIf:['pregnancy','breastfeeding','kidney','diabetes_meds'],
        summary:'عرق تقطیری سبک برگ آلوئه‌ورا؛ مناسب مصرف خوراکی ملایم یا اسپری پوست.',
        traditionalUse:'در طب سنتی برای لطافت پوست و ملایمت گوارش مصرف می‌شود. مصرف: نصف استکان رقیق‌شده یا تونر موضعی با تست حساسیت.',
        scientificNote:'پلی‌ساکاریدهای آبرسان ژل تازه آلوئه‌ورا غیرفرّارند؛ عرق آلوئه‌ورا نسخه تقطیری بسیار سبک‌تری است و فاقد اثر ملین قوی لاتکس برگ است.',
        cautions:'در بارداری، شیردهی، کودکان زیر ۱۲ سال، نارسایی کلیه و مصرف داروهای دیابت توصیه نمی‌شود.' },

      // --- گوارشی و ضدنفخ ---
      { id:'nana', name:'عرق نعناع', price:190000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.mint, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['معده و گوارش','تنفس و گلو','قلب و نشاط','مفاصل و عضلات','لاغری و کنترل وزن'], avoidIf:['reflux_ulcer','pregnancy','bp_high'],
        summary:'پرکاربردترین عرق بعد از غذا؛ خوش‌عطرکننده دوغ، شربت و کمک به رفع نفخ.',
        traditionalUse:'برای رفع نفخ و سنگینی بعد از غذا، در دوغ خانگی، ماست و خیار و شربت. مصرف: ۱ تا ۲ قاشق غذاخوری در نصف لیوان آب بعد غذا.',
        scientificNote:'منتول ترکیب فرّار نعناع است و در تقطیر بخار تا حدی وارد عرق می‌شود؛ منتول اثر شل‌کننده ملایم عضلات صاف گوارشی دارد.',
        cautions:'در رفلاکس معده (ترش کردن) و زخم معده می‌تواند علائم را تشدید کند. در بارداری و فشار خون بالا با احتیاط و در آقایان در حد اعتدال مصرف شود.' },
      { id:'nanafelfeli', name:'عرق نعناع فلفلی', price:220000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.mint, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['معده و گوارش','مغز، آرامش و خواب','قلب و نشاط','تنفس و گلو'], avoidIf:['reflux_ulcer','pregnancy','breastfeeding'],
        summary:'رایحه خنک و پرمنتول‌تر از نعناع معمولی؛ محبوب بعد از غذاهای سنگین.',
        traditionalUse:'برای رفع نفخ و دل‌پیچه پس از غذا. مصرف: ۱ تا ۲ قاشق غذاخوری در نصف لیوان آب.',
        scientificNote:'منتول فرّار نعناع فلفلی در مطالعات گوارشی بررسی شده، اما کپسول‌های انتریک‌کوتد با عرق خوراکی از نظر دوز متفاوت‌اند.',
        cautions:'در رفلاکس معده، فتق هیاتال، بارداری، شیردهی و کودکان خردسال مصرف نشود.' },
      { id:'zeniyan', name:'عرق زنیان (نانخواه)', price:190000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.ajwain, warm:2, moist:-2, tempLabel:'بسیار گرم و خشک', tags:['معده و گوارش','افزایش اشتها و وزن','سلامت بانوان'], avoidIf:['pregnancy','breastfeeding','reflux_ulcer','blood_thinners','bp_high','thyroid'],
        summary:'عرق معطر و گرم حاوی رایحه تیمول؛ سنتی برای نفخ و هضم غذاهای سرد.',
        traditionalUse:'در طب سنتی برای نفخ، دل‌پیچه و هضم غذاهای سنگین بسیار پرکاربرد است. ترکیب با عسل رایج است. مصرف: ۱ تا ۲ قاشق غذاخوری در آب ولرم بعد غذا.',
        scientificNote:'نکته علمی صادقانه: کارآزمایی ۷۰ نفره درد قاعدگی از کپسول ۵۰۰ میلی‌گرمی دانه زنیان (۳ بار در روز، بدون کورسازی) استفاده کرده بود نه عرق زنیان؛ عرق زنیان حاوی مقادیر ملایم‌تر تیمول فرّار است.',
        cautions:'در بارداری (خطر انقباض رحمی)، زخم معده/روده فعال و بیماری حاد کبدی ممنوع است. در شیردهی، بیماری قلبی، فشار خون، تیروئید و مصرف ضدانعقاد فقط با نظر پزشک.' },
      { id:'chehelgiyah', name:'عرق چهل‌گیاه', price:210000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.driedHerbs, warm:1, moist:-1, tempLabel:'معتدل مایل به گرم', tags:['معده و گوارش','افزایش اشتها و وزن'], avoidIf:['pregnancy','breastfeeding','reflux_ulcer','blood_thinners'],
        summary:'«عرق بعد از مهمانی»؛ ترکیب سنتی چند گیاه گوارشی و معطر.',
        traditionalUse:'سبک سنتی ترکیبی از گیاهان گوارشی (نعناع، زیره، بادرنجبویه، آویشن و...) برای سبکی معده پس از غذاهای سنگین. مصرف: نصف استکان بعد غذا.',
        scientificNote:'به دلیل ترکیبی بودن و تفاوت فرمول کارگاه‌ها، شواهد بالینی اختصاصی برای کل ترکیب وجود ندارد؛ نه چربی‌سوز است و نه چاق‌کننده.',
        cautions:'در بارداری، شیردهی، کودکان زیر ۲ سال و رفلاکس حاد معده (به دلیل وجود نعناع) مصرف نشود. همراه داروهای ضدانعقاد با پزشک مشورت شود.' },
      { id:'zirehsabz', name:'عرق زیره سبز', price:190000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.cumin, warm:2, moist:-2, tempLabel:'گرم و خشک', tags:['معده و گوارش','لاغری و کنترل وزن','افزایش اشتها و وزن'], avoidIf:['pregnancy','breastfeeding','diabetes_meds','blood_thinners','bp_low'],
        summary:'عرق معطر سنتی برای نفخ و همراهی با رژیم غذایی.',
        traditionalUse:'در طب سنتی برای رفع نفخ و هضم غذاهای سنگین کاربرد دارد. مصرف: نصف استکان رقیق‌شده بعد یا قبل غذا.',
        scientificNote:'مطالعات متابولیک عمدتاً روی پودر یا عصاره زیره سبز انجام شده‌اند؛ عرق زیره حاوی اسانس فرّار کومین‌آلدئید با اثر ملایم‌تر است.',
        cautions:'در بارداری، روزهای خونریزی شدید قاعدگی و ۲ هفته قبل از جراحی مصرف نشود. در دیابت، افت فشار و مصرف زیاد در آقایان و مادران شیرده احتیاط شود.' },
      { id:'zirehsiyah', name:'عرق زیره سیاه', price:220000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.caraway, warm:2, moist:-2, tempLabel:'گرم و خشک', tags:['معده و گوارش','لاغری و کنترل وزن'], avoidIf:['pregnancy','breastfeeding','diabetes_meds'],
        summary:'معطر و سنتی برای کاهش نفخ و سبکی معده.',
        traditionalUse:'در طب سنتی برای رفع نفخ و همراهی با رژیم مدیریت وزن کاربرد دارد. مصرف: نصف استکان رقیق‌شده قبل یا بعد غذا.',
        scientificNote:'حاوی اسانس فرّار کاروون است؛ جایگزین رژیم غذایی و فعالیت بدنی نیست.',
        cautions:'در بارداری، شیردهی و هم‌زمان با داروهای دیابت بدون مشورت پزشک مصرف نشود.' },
      { id:'zanjabil', name:'عرق زنجبیل', price:210000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.ginger, warm:2, moist:-2, tempLabel:'بسیار گرم و خشک', tags:['معده و گوارش','تنفس و گلو','مفاصل و عضلات','قلب و نشاط','قند خون و متابولیسم','لاغری و کنترل وزن','افزایش اشتها و وزن','سلامت بانوان'], avoidIf:['pregnancy','breastfeeding','gallstones','reflux_ulcer','blood_thinners','diabetes_meds'],
        summary:'نوشیدنی گرمابخش برای فصول سرد و رفع سردی معده.',
        traditionalUse:'در طب سنتی برای گرم کردن معده و همراهی با عسل و آب‌لیمو در فصل سرد کاربرد دارد. مصرف: ۱ تا ۲ قاشق غذاخوری در آب ولرم.',
        scientificNote:'جینجرول‌های اصلی زنجبیل کم‌فرّارند؛ عرق تقطیری عمدتاً اسانس‌های معطر فرّار را دارد و ملایم‌تر از ریشه تازه یا کپسول زنجبیل است.',
        cautions:'در سنگ کیسه صفرا، زخم معده، رفلاکس حاد، مصرف ضدانعقادها (وارفارین/آسپرین)، ۲ هفته قبل از جراحی و در بارداری/شیردهی بدون تجویز پزشک ممنوع است.' },
      { id:'pooneh', name:'عرق پونه', price:190000, vol:'۱ لیتر', cat:'تنفس و گلو', isBottle:true, inStock:true, wikiImg:WIKI.pennyroyal, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['تنفس و گلو','معده و گوارش'], avoidIf:['pregnancy','breastfeeding','kidney','bp_high'],
        summary:'عرق معطر کوهستانی برای گوارش و فصل سرد (مصرف دوره‌ای).',
        traditionalUse:'در طب سنتی برای نفخ و تسکین گلودرد در فصل سرد همراه عسل کاربرد دارد. مصرف: نصف استکان کوچک رقیق‌شده (حداکثر ۲ هفته و سپس استراحت).',
        scientificNote:'پونه حاوی ترکیب فرّار پولگون است که در عرق رقیق‌تر از اسانس خالص است اما همچنان رعایت دوز و مصرف دوره‌ای ضروری است.',
        cautions:'در بارداری (خطر سقط)، شیردهی، کودکان زیر ۲ سال، سابقه تشنج و بیماری‌های کبدی/کلیوی اکیداً ممنوع است.' },
      { id:'kakooti', name:'عرق کاکوتی', price:220000, vol:'۱ لیتر', cat:'تنفس و گلو', isBottle:true, inStock:true, wikiImg:WIKI.ziziphora, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['تنفس و گلو','معده و گوارش'], avoidIf:['pregnancy','breastfeeding','bp_high','kidney'],
        summary:'عرق کوهستانی خوش‌عطر؛ مصلح سنتی دوغ و ماست و همراه گوارش.',
        traditionalUse:'در طب سنتی برای رفع نفخ و خوش‌عطر کردن دوغ و ماست کاربرد دارد. مصرف: نصف استکان رقیق‌شده بعد غذا (دوره‌ای).',
        scientificNote:'از خانواده نعناعیان با ترکیبات فرّار معطر مشابه آویشن و پونه؛ مصرف طولانی‌مدت بی‌وقفه توصیه نمی‌شود.',
        cautions:'در بارداری اکیداً ممنوع است. در شیردهی، فشار خون بالا و حساسیت به نعناعیان احتیاط شود.' },
      { id:'avishan', name:'عرق آویشن', price:220000, vol:'۱ لیتر', cat:'تنفس و گلو', isBottle:true, inStock:true, wikiImg:WIKI.thyme, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['تنفس و گلو','معده و گوارش','مفاصل و عضلات'], avoidIf:['pregnancy','breastfeeding','thyroid','reflux_ulcer','bp_low'],
        summary:'عرق معطر سنتی برای فصل سرد، سرفه ملایم و هضم غذا.',
        traditionalUse:'در طب سنتی همراه عسل و آب ولرم برای گلودرد و بعد از غذا برای نفخ کاربرد دارد. مصرف: نصف استکان رقیق‌شده.',
        scientificNote:'عرق آویشن ملایم‌تر از اسانس خالص آویشن است و جایگزین آنتی‌بیوتیک در عفونت‌های جدی نیست.',
        cautions:'در بارداری ممنوع است. در شیردهی، کودکان زیر ۴ سال، مشکلات تیروئید و زخم معده بدون نظر پزشک مصرف نشود.' },
      { id:'shirinbayan', name:'عرق شیرین‌بیان', price:180000, vol:'۱ لیتر', cat:'تنفس و گلو', isBottle:true, inStock:true, wikiImg:WIKI.licorice, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['تنفس و گلو','معده و گوارش'], avoidIf:['pregnancy','breastfeeding','bp_high','kidney','hormone_sensitive','blood_thinners'],
        summary:'عرق تقطیری ریشه شیرین‌بیان؛ سنتی برای آرامش معده.',
        traditionalUse:'در طب سنتی پس از غذا برای تسکین ملایم معده کاربرد دارد. مصرف: نصف استکان رقیق‌شده بعد غذا (حداکثر ۲ هفته).',
        scientificNote:'گلیسیریزین و فلاونوئیدهای اصلی ریشه شیرین‌بیان غیرفرّارند و در تقطیر مقدار بسیار ناچیزی منتقل می‌شوند، اما به دلیل احتیاط ایمنی هشدار فشار خون همچنان لحاظ می‌شود.',
        cautions:'در فشار خون بالا، بیماری قلبی و کلیوی، بارداری، شیردهی، بیماری‌های حساس به هورمون و همراه داروهای فشار/مدر/ضدانعقاد ممنوع است.' },
      { id:'raziyaneh', name:'عرق رازیانه', price:180000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.fennel, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['معده و گوارش','سلامت بانوان','لاغری و کنترل وزن','افزایش اشتها و وزن'], avoidIf:['pregnancy','hormone_sensitive','blood_thinners'],
        summary:'عرق معطر و شیرین؛ محبوب در طب سنتی برای بانوان و رفع نفخ.',
        traditionalUse:'در طب سنتی برای نفخ و همراهی با سلامت بانوان مصرف می‌شود. مصرف: نصف استکان رقیق‌شده بعد از غذا.',
        scientificNote:'پژوهش‌های بالینی عمدتاً روی دانه و عصاره غلیظ رازیانه بوده و عرق آن غلظت ملایم‌تری از آنتول فرّار دارد.',
        cautions:'در بارداری و بیماری‌های حساس به هورمون (سرطان سینه/رحم، فیبروم، اندومتریوز) ممنوع است. مصرف مداوم برای آقایان توصیه نمی‌شود.' },
      { id:'boomadaran', name:'عرق بومادران', price:180000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.yarrow, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['معده و گوارش','کبد و صفرا','مفاصل و عضلات','سلامت بانوان'], avoidIf:['pregnancy','breastfeeding','blood_thinners','diabetes_meds','bp_low'],
        summary:'عرق سنتی هزاربرگ؛ کاربرد رایج در گوارش و دوره بانوان.',
        traditionalUse:'در طب سنتی برای نفخ، آرامش معده و تسکین دردهای دوره‌ای بانوان استفاده می‌شود. مصرف: نصف تا یک استکان رقیق‌شده.',
        scientificNote:'بسیاری از فلاونوئیدها و تانن‌های بومادران غیرفرّارند؛ عرق آن عمدتاً حاوی ترکیبات معطر فرّار با اثر ملایم‌تر است.',
        cautions:'در بارداری (خطر سقط) و شیردهی ممنوع است. در حساسیت به کاسنیان و همراه داروهای ضدانعقاد، فشار و قند با پزشک مشورت شود.' },
      { id:'shevid', name:'عرق شوید', price:190000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.dill, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['معده و گوارش','قند خون و متابولیسم'], avoidIf:['pregnancy','breastfeeding','kidney'],
        summary:'عرق معطر شوید؛ سنتی برای رفع نفخ پس از غذاهای چرب.',
        traditionalUse:'در طب سنتی بعد از غذا برای نفخ و سبکی معده مصرف می‌شود. مصرف: نصف استکان رقیق‌شده ۳۰ دقیقه بعد غذا.',
        scientificNote:'مطالعات چربی خون روی عصاره و قرص شوید انجام شده و عرق تقطیری اثر بسیار ملایم‌تری دارد.',
        cautions:'در بارداری، شیردهی بدون نظر پزشک و نارسایی حاد کلیه ممنوع است. مصرف زیاد و مداوم در آقایان توصیه نمی‌شود.' },
      { id:'yonjeh', name:'عرق یونجه', price:180000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.alfalfa, warm:1, moist:1, tempLabel:'گرم و تر', tags:['افزایش اشتها و وزن','معده و گوارش'], avoidIf:['pregnancy','breastfeeding','autoimmune','blood_thinners'],
        summary:'عرق سنتی گیاه یونجه؛ مصرف دوره‌ای برای همراهی با تغذیه.',
        traditionalUse:'در طب سنتی به عنوان نوشیدنی اشتهاآور و مقوی (همراه شیره یا عسل) در دوره‌های ۱۴ روزه مصرف می‌شود.',
        scientificNote:'ویتامین‌ها و املاح معدنی (آهن، کلسیم، ویتامین K) در تقطیر بخار وارد عرق نمی‌شوند؛ بنابراین خواص تغذیه‌ای خود گیاه تازه/پودر به عرق قابل تعمیم نیست.',
        cautions:'در بیماری‌های خودایمنی (به‌ویژه لوپوس)، بارداری، شیردهی و مصرف داروهای ضدانعقاد ممنوع است.' },
      { id:'hel', name:'عرق هل', price:390000, vol:'۱ لیتر', cat:'معده و گوارش', isBottle:true, inStock:true, wikiImg:WIKI.cardamom, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['معده و گوارش','قلب و نشاط','افزایش اشتها و وزن'], avoidIf:['pregnancy','breastfeeding','gallstones','reflux_ulcer'],
        summary:'فوق‌العاده معطر؛ عالی برای چای، دسر و نشاط بعد از غذا.',
        traditionalUse:'مقوی معده و خوشبوکننده چای، شربت و شیرینی‌های اصیل. مصرف: ۱ قاشق غذاخوری در چای یا آب ولرم.',
        scientificNote:'اسانس‌های فرّار سینئول و ترپینیل استات در تقطیر منتقل شده و رایحه و اثر ضدنفخ ملایم ایجاد می‌کنند.',
        cautions:'در سنگ کیسه صفرا، زخم معده فعال و مصرف دوزهای زیاد در بارداری و شیردهی احتیاط شود.' },

      // --- آرام‌بخش و اعصاب ---
      { id:'bidmeshk', name:'عرق بیدمشک', price:220000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.pussyWillow, warm:-1, moist:1, tempLabel:'سرد و تر', tags:['مغز، آرامش و خواب','قلب و نشاط'], avoidIf:['pregnancy','breastfeeding','blood_thinners','bp_low'],
        summary:'عطر دل‌نشین بهاری؛ نوشیدنی خنک، نشاط‌آور و عالی برای شربت سنتی.',
        traditionalUse:'در طب سنتی برای آرامش اعصاب، رفع خستگی و تهیه شربت همراه گلاب و بهارنارنج محبوب است. مصرف: ۲ تا ۳ قاشق در آب خنک.',
        scientificNote:'حاوی ترکیبات معطر فرّار ملایم و فاقد شکر افزوده است؛ جایگزین داروهای قلبی یا فشار خون نیست.',
        cautions:'افراد حساس به آسپرین، زنان باردار و شیرده و مصرف‌کنندگان رقیق‌کننده‌های خون با احتیاط مصرف کنند.' },
      { id:'baharnarenj', name:'عرق بهارنارنج', price:210000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.orangeBlossom, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['مغز، آرامش و خواب','قلب و نشاط','پوست و مو','سلامت بانوان'], avoidIf:['pregnancy','breastfeeding','bp_high','sedatives'],
        summary:'عرق شکوفه نارنج؛ عطر بی‌نظیر برای شربت، چای و آرامش عصرانه.',
        traditionalUse:'در طب سنتی به عنوان مفرح و آرام‌بخش عصرانه و قبل از خواب کاربرد دارد. ترکیب عالی با گلاب و بیدمشک. مصرف: ۲ تا ۳ قاشق در آب ولرم یا چای.',
        scientificNote:'ترکیبات فرّار لینالول و لیمونن در رایحه‌درمانی و مطالعات کوچک آرامش بررسی شده‌اند.',
        cautions:'در بارداری، شیردهی، فشار خون کنترل‌نشده و هم‌زمان با داروهای ضدافسردگی و آرام‌بخش با مشورت پزشک مصرف شود.' },
      { id:'ostokhodoos', name:'عرق اسطوخودوس', price:190000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.lavender, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['مغز، آرامش و خواب'], avoidIf:['pregnancy','breastfeeding','sedatives','bp_low'],
        summary:'عرق معطر و سنتی برای آرامش شبانه و رفع خستگی روزانه.',
        traditionalUse:'در طب سنتی پیش از خواب (نصف استکان با آب ولرم و عسل) برای آرامش ذهن مصرف می‌شود.',
        scientificNote:'نکته شفاف: نمونه‌های بازار ایران از گونه‌های مختلف اسطوخودوس تولید می‌شوند؛ همچنین بیشتر پژوهش‌های قوی علمی روی اسانس و رایحه‌درمانی بوده نه عرق خوراکی.',
        cautions:'هم‌زمان با داروهای خواب‌آور و آرام‌بخش (تشدید خواب‌آلودگی)، ۲ هفته قبل جراحی، در بارداری، شیردهی و کودکان خردسال مصرف نشود.' },
      { id:'badrangbooyeh', name:'عرق بادرنجبویه', price:190000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.lemonBalm, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['مغز، آرامش و خواب','قلب و نشاط','معده و گوارش','سلامت بانوان'], avoidIf:['pregnancy','breastfeeding','thyroid','sedatives'],
        summary:'با رایحه ملایم لیمو؛ آرامش‌بخش تدریجی ذهن و معده عصبی.',
        traditionalUse:'در طب سنتی برای آرامش عصرانه و قبل خواب (همراه گل‌گاوزبان یا عسل) کاربرد دارد. مصرف: نصف استکان در آب ولرم.',
        scientificNote:'اسانس‌های فرّار بادرنجبویه رایحه آرام‌بخش دارند؛ مطالعات بالینی بیشتر روی عصاره استاندارد برگ بوده است.',
        cautions:'در کم‌کاری تیروئید (تداخل با داروهای تیروئید)، بارداری، شیردهی و مصرف داروهای آرام‌بخش بدون اجازه پزشک مصرف نشود.' },
      { id:'sonbol', name:'عرق سنبل‌الطیب', price:190000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.valerian, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['مغز، آرامش و خواب'], avoidIf:['pregnancy','breastfeeding','sedatives','bp_low'],
        summary:'عرق سنتی ریشه سنبل‌الطیب؛ محبوب برای آرامش پیش از خواب.',
        traditionalUse:'در طب سنتی ۱ ساعت پیش از خواب (نصف استکان با آب ولرم) مصرف می‌شود.',
        scientificNote:'اسیدهای والرنیک در ریشه و عصاره استاندارد بررسی شده‌اند؛ عرق تقطیری اثر بسیار ملایم‌تری دارد.',
        cautions:'در بارداری، شیردهی، پیش از رانندگی و هم‌زمان با داروهای آرام‌بخش و فشار خون مصرف نشود.' },
      { id:'golgavzaban', name:'عرق گل‌گاوزبان', price:210000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.borage, warm:1, moist:1, tempLabel:'گرم و تر', tags:['مغز، آرامش و خواب','قلب و نشاط'], avoidIf:['pregnancy','breastfeeding','bp_high'],
        summary:'نوشیدنی سنتی و محبوب ایرانی برای رفع خستگی و تنش روزانه.',
        traditionalUse:'در طب سنتی همراه چند قطره آب‌لیمو برای نشاط و آرامش عصرانه مصرف می‌شود. مصرف: نصف استکان.',
        scientificNote:'پژوهش‌های اضطراب خفیف روی عصاره گل‌گاوزبان ایرانی انجام شده؛ مصرف مداوم و طولانی‌مدت بدون وقفه توصیه نمی‌شود.',
        cautions:'در بارداری، شیردهی و فشار خون بالا ممنوع است.' },
      { id:'tarooneh', name:'عرق طارونه', price:180000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.palmFlower, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['مغز، آرامش و خواب','قلب و نشاط'], avoidIf:['pregnancy','breastfeeding'],
        summary:'عرق غلاف شکوفه نخل؛ خوش‌عطر و آرام‌بخش سنتی.',
        traditionalUse:'در طب سنتی پیش از خواب یا بعد از غذا برای آرامش مصرف می‌شود. مصرف: نصف استکان.',
        scientificNote:'برخلاف برخی مطالب اینترنتی، عرق تقطیری فاقد فیبر است و پژوهش بالینی گسترده‌ای برای آن ثبت نشده است.',
        cautions:'در بارداری و شیردهی با مشورت پزشک مصرف شود.' },
      { id:'kiyalak', name:'عرق کیالک', price:180000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.hawthorn, warm:-1, moist:-1, tempLabel:'سرد و خشک', tags:['قلب و نشاط','مغز، آرامش و خواب'], avoidIf:['pregnancy','breastfeeding','bp_low'],
        summary:'برگرفته از زالزالک وحشی؛ نوشیدنی سنتی با طبع خنک.',
        traditionalUse:'در طب سنتی پس از غذا برای ایجاد آرامش و تعدیل گرمی مصرف می‌شود. مصرف: نصف استکان.',
        scientificNote:'مطالعات قلبی-عروقی روی عصاره استاندارد زالزالک بوده و عرق تقطیری جایگزین داروی قلب یا فشار خون نیست.',
        cautions:'در صورت مصرف داروهای قلبی و فشار خون و در دوران بارداری/شیردهی با پزشک مشورت شود.' },
      { id:'nastaran', name:'عرق نسترن', price:190000, vol:'۱ لیتر', cat:'مغز، آرامش و خواب', isBottle:true, inStock:true, wikiImg:WIKI.dogRose, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['قلب و نشاط','کلیه و مجاری ادراری','مغز، آرامش و خواب'], avoidIf:['pregnancy','blood_thinners'],
        summary:'عرق خوش‌عطر میوه نسترن؛ مناسب شربت و نوشیدنی روزانه.',
        traditionalUse:'در طب سنتی همراه آب خنک یا شربت برای نشاط و آرامش مصرف می‌شود.',
        scientificNote:'ویتامین C میوه نسترن غیرفرّار است و در فرآیند تقطیر وارد عرق نمی‌شود.',
        cautions:'در بارداری و مصرف داروهای رقیق‌کننده خون با احتیاط مصرف شود.' },
      { id:'golkhatmi', name:'عرق گل ختمی', price:180000, vol:'۱ لیتر', cat:'تنفس و گلو', isBottle:true, inStock:true, wikiImg:WIKI.marshmallow, warm:0, moist:1, tempLabel:'سرد و تر / ملایم', tags:['تنفس و گلو','معده و گوارش','پوست و مو'], avoidIf:['pregnancy','diabetes_meds'],
        summary:'نوشیدنی ملایم سنتی؛ محبوب در فصل سرد برای نرمی گلو.',
        traditionalUse:'در طب سنتی به صورت ولرم همراه کمی عسل در فصل سرد مصرف می‌شود.',
        scientificNote:'موسیلاژهای پوشاننده گلو عمدتاً در دم‌کرده گل ختمی هستند و در عرق تقطیری مقدار ناچیزی دارند.',
        cautions:'با فاصله ۲ ساعته از سایر داروها و در بارداری با مشورت پزشک مصرف شود.' },

      // --- کلیه، قند و متابولیسم ---
      { id:'kharkhasak', name:'عرق خارخاسک', price:180000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.tribulus, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['کلیه و مجاری ادراری'], avoidIf:['pregnancy','breastfeeding','hormone_sensitive','bp_low','diabetes_meds','kidney'],
        summary:'عرق سنتی خارخاسک؛ مصرف دوره‌ای در طب سنتی برای مجاری ادراری.',
        traditionalUse:'در طب سنتی به صورت دوره‌ای (۶ تا ۸ هفته مصرف و ۲ تا ۴ هفته استراحت) به عنوان نوشیدنی ادرارآور مصرف می‌شود.',
        scientificNote:'ساپونین‌ها و فلاونوئیدهای خارخاسک غیرفرّارند و عملاً در تقطیر بخار منتقل نمی‌شوند؛ بنابراین شواهد مکمل‌های ورزشی به عرق آن قابل تعمیم نیست.',
        cautions:'در بارداری، شیردهی، بزرگی پروستات، سرطان‌های وابسته به هورمون و همراه داروهای فشار، دیابت یا لیتیوم ممنوع است.' },
      { id:'kharshotor', name:'عرق خارشتر', price:190000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.camelthorn, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['کلیه و مجاری ادراری','کبد و صفرا','لاغری و کنترل وزن'], avoidIf:['pregnancy','breastfeeding','gallstones','kidney','diabetes_meds','bp_low'],
        summary:'عرق سنتی خارشتر؛ محبوب همراه عسل در طب سنتی برای کلیه.',
        traditionalUse:'در طب سنتی نصف لیوان عرق با نصف لیوان آب قبل غذا (همراه عسل) مصرف می‌شود.',
        scientificNote:'ترکیبات فنولی و فلاونوئیدی گیاه غیرفرّارند؛ عرق خارشتر صرفاً مکمل سنتی ملایم در کنار نوشیدن آب کافی است و جایگزین درمان سنگ کلیه نیست.',
        cautions:'در بارداری، شیردهی، سنگ کیسه صفرا، التهاب مثانه، خون در ادرار و تب‌های عفونی حاد ممنوع است.' },
      { id:'gazneh', name:'عرق گزنه', price:180000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.nettle, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['قند خون و متابولیسم','کلیه و مجاری ادراری'], avoidIf:['pregnancy','breastfeeding','blood_thinners','diabetes_meds','bp_low'],
        summary:'عرق سنتی برگ گزنه؛ پرکاربرد در ترکیب با بوقناق یا کاسنی.',
        traditionalUse:'در طب سنتی روزی ۲ استکان کوچک رقیق‌شده قبل غذا (اغلب همراه بوقناق یا کاسنی) مصرف می‌شود.',
        scientificNote:'نکته علمی صادقانه: متاآنالیزهای قند خون روی عصاره و مکمل برگ گزنه بوده‌اند نه عرق تقطیری. همچنین ویتامین K محلول در چربی است و در عرق انتظار نمی‌رود، اما به دلیل احتیاط ایمنی با وارفارین و داروهای دیابت مشورت پزشک توصیه می‌شود.',
        cautions:'در بارداری ممنوع است. مصرف‌کنندگان داروهای دیابت، فشار خون و وارفارین پیش از مصرف با پزشک مشورت کنند.' },
      { id:'booghnagh', name:'عرق بوقناق', price:190000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.eryngium, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['قند خون و متابولیسم','کبد و صفرا'], avoidIf:['pregnancy','breastfeeding','diabetes_meds'],
        summary:'عرق سنتی بوقناق؛ رایج در ترکیب با عرق گزنه.',
        traditionalUse:'در طب سنتی نصف استکان رقیق‌شده قبل از غذا مصرف می‌شود.',
        scientificNote:'شواهد موجود عمدتاً پیش‌بالینی و روی عصاره گیاه است؛ عرق بوقناق جایگزین داروهای دیابت نیست.',
        cautions:'در بارداری، شیردهی، حساسیت به چتریان و هم‌زمان با داروهای دیابت بدون نظر پزشک مصرف نشود.' },
      { id:'majoon-ghand', name:'معجون قند خون', price:210000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.sugarTonic, warm:1, moist:-1, tempLabel:'معتدل مایل به گرم', tags:['قند خون و متابولیسم'], avoidIf:['pregnancy','breastfeeding','diabetes_meds','blood_thinners'],
        summary:'ترکیب سنتی عرقیات گزنه، بوقناق، شنبلیله و دارچین.',
        traditionalUse:'در طب سنتی نصف استکان رقیق‌شده قبل غذا مصرف می‌شود.',
        scientificNote:'ترکیب عرقیات تقطیری است و جایگزین قرص دیابت، انسولین یا رژیم غذایی نیست.',
        cautions:'در بارداری و شیردهی ممنوع است. بیماران دیابتی فقط با نظر پزشک و پایش منظم قند خون مصرف کنند.' },
      { id:'shanbalileh', name:'عرق شنبلیله', price:180000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.fenugreek, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['قند خون و متابولیسم','افزایش اشتها و وزن','سلامت بانوان'], avoidIf:['pregnancy','breastfeeding','diabetes_meds','thyroid','hormone_sensitive'],
        summary:'عرق سنتی شنبلیله؛ طبع گرم و خشک برای افراد سردمزاج.',
        traditionalUse:'در طب سنتی نصف استکان رقیق‌شده ۳۰ دقیقه بعد غذا (همراه کمی عسل برای تعدیل تلخی) مصرف می‌شود.',
        scientificNote:'فیبر گالاکتومانان دانه شنبلیله که در مطالعات قند خون مؤثر بوده غیرفرّار است و وارد عرق نمی‌شود؛ عرق شنبلیله اثر بسیار ملایم‌تری دارد.',
        cautions:'در بارداری اکیداً ممنوع است. در شیردهی، کودکان زیر ۵ سال، کم‌کاری تیروئید، سرطان‌های هورمونی و مصرف داروهای دیابت با پزشک مشورت شود.' },
      { id:'karafs', name:'عرق کرفس', price:180000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.celery, warm:1, moist:-1, tempLabel:'گرم و خشک', tags:['مفاصل و عضلات','لاغری و کنترل وزن','کلیه و مجاری ادراری'], avoidIf:['pregnancy','breastfeeding','kidney','bp_low'],
        summary:'عرق معطر کرفس؛ سنتی برای همراهی با رژیم و تحرک.',
        traditionalUse:'در طب سنتی بعد از غذا یا صبح‌ها رقیق‌شده مصرف می‌شود.',
        scientificNote:'اثرات تغذیه‌ای کرفس تازه به عرق تقطیری آن منتقل نمی‌شود؛ مصرف بی‌رویه توصیه نمی‌شود.',
        cautions:'در بارداری، شیردهی، سنگ کلیه اگزالاتی، نارسایی کلیه و خونریزی شدید قاعدگی مصرف نشود.' },
      { id:'darchin', name:'عرق دارچین', price:220000, vol:'۱ لیتر', cat:'کلیه، قند و متابولیسم', isBottle:true, inStock:true, wikiImg:WIKI.cinnamon, warm:2, moist:-2, tempLabel:'گرم و خشک', tags:['قند خون و متابولیسم','لاغری و کنترل وزن','قلب و نشاط'], avoidIf:['pregnancy','breastfeeding','blood_thinners','diabetes_meds','reflux_ulcer'],
        summary:'معطر و گرمابخش؛ لطیف‌تر از پودر دارچین برای چای و بعد از غذا.',
        traditionalUse:'در طب سنتی نصف استکان رقیق‌شده یا ۲ قاشق در چای بعد غذا مصرف می‌شود.',
        scientificNote:'اسانس فرّار سینام‌آلدئید رایحه دلپذیر ایجاد می‌کند؛ مطالعات قند خون عمدتاً روی مکمل و پودر دارچین بوده است.',
        cautions:'در بارداری ممنوع است. در شیردهی، زخم معده، مصرف داروهای دیابت و رقیق‌کننده خون (وارفارین/آسپرین) با نظر پزشک مصرف شود.' },

      // --- چاشنی، سرکه و آبلیمو ---
      { id:'abghooreh', name:'آبغوره طبیعی', price:200000, vol:'۱ لیتر', cat:'سرکه، آبغوره و آبلیمو', isBottle:true, inStock:true, wikiImg:WIKI.greenGrapes, warm:-2, moist:-2, tempLabel:'سرد و خشک', tags:['کبد و صفرا','لاغری و کنترل وزن'], avoidIf:['reflux_ulcer','pregnancy','bp_low'],
        summary:'چاشنی طبیعی و ترش انگور نارس برای سالاد و غذاهای ایرانی.',
        traditionalUse:'۱ تا ۲ قاشق غذاخوری روی سالاد یا داخل غذاهای پخته. (برای کنترل فشار خون، مصرف بدون نمک اهمیت دارد).',
        scientificNote:'عصاره مستقیم میوه است (نه تقطیری) و حاوی اسیدهای آلی طبیعی و پلی‌فنول‌های انگور نارس است.',
        cautions:'در زخم معده، رفلاکس حاد، افت فشار خون و مصرف زیاد در بارداری پرهیز شود.' },
      { id:'serkeh-sib', name:'سرکه سیب طبیعی', price:240000, vol:'۱ لیتر', cat:'سرکه، آبغوره و آبلیمو', isBottle:true, inStock:true, wikiImg:WIKI.appleVinegar, warm:-1, moist:-1, tempLabel:'سرد و خشک', tags:['لاغری و کنترل وزن','قند خون و متابولیسم','معده و گوارش'], avoidIf:['reflux_ulcer','pregnancy','breastfeeding','kidney','diabetes_meds'],
        summary:'سرکه تخمیری طبیعی سیب؛ مناسب سس سالاد و سرکنگبین.',
        traditionalUse:'۱ قاشق غذاخوری روی سالاد یا کاملاً رقیق‌شده در یک لیوان آب (ترجیحاً با نی و شستشوی دهان).',
        scientificNote:'اسید استیک سرکه سیب در مطالعات کوچک با کاهش ملایم جهش قند بعد از غذاهای پرکربوهیدرات همراه بوده است.',
        cautions:'هرگز خالص ننوشید! در زخم معده، رفلاکس، بارداری، شیردهی، بیماری کلیوی و مصرف انسولین یا داروهای مدر با پزشک مشورت شود.' },
      { id:'serkeh-angoor', name:'سرکه انگور طبیعی', price:260000, vol:'۱ لیتر', cat:'سرکه، آبغوره و آبلیمو', isBottle:true, inStock:true, wikiImg:WIKI.redGrapes, warm:-1, moist:-1, tempLabel:'سرد و خشک', tags:['معده و گوارش'], avoidIf:['reflux_ulcer','pregnancy','diabetes_meds'],
        summary:'سرکه اصیل انگور مناسب سکنجبین خانگی، سالاد و چاشنی.',
        traditionalUse:'چاشنی سالاد و تهیه سکنجبین سنتی (همراه عسل برای تعدیل سردی).',
        scientificNote:'فرآورده تخمیری طبیعی حاوی اسید استیک و پلی‌فنول‌های انگور.',
        cautions:'در زخم معده، رفلاکس، درد مفاصل ناشی از سردی و مصرف زیاد در بارداری پرهیز شود.' },
      { id:'serkeh-golabi', name:'سرکه گلابی طبیعی', price:280000, vol:'۱ لیتر', cat:'سرکه، آبغوره و آبلیمو', isBottle:true, inStock:true, wikiImg:WIKI.pear, warm:-1, moist:-1, tempLabel:'سرد و خشک (لطیف)', tags:['معده و گوارش','کبد و صفرا'], avoidIf:['reflux_ulcer','kidney','pregnancy'],
        summary:'طعم ملایم‌تر و لطیف‌تر نسبت به سرکه‌های تند؛ مناسب سالاد.',
        traditionalUse:'۱ قاشق روی سالاد یا رقیق‌شده با آب و عسل.',
        scientificNote:'سرکه تخمیری طبیعی گلابی؛ به صورت رقیق مصرف و دهان با آب شسته شود.',
        cautions:'در زخم معده، رفلاکس، نارسایی کلیه و مصرف درمانی در بارداری توصیه نمی‌شود.' },
      { id:'serkeh-khorma', name:'سرکه خرما طبیعی', price:300000, vol:'۱ لیتر', cat:'سرکه، آبغوره و آبلیمو', isBottle:true, inStock:true, wikiImg:WIKI.dates, warm:0, moist:-1, tempLabel:'معتدل', tags:['افزایش اشتها و وزن','معده و گوارش'], avoidIf:['reflux_ulcer','pregnancy'],
        summary:'طعم غنی و سنتی با اسیدیته ملایم‌تر برای سالاد و غذا.',
        traditionalUse:'چاشنی سالاد و غذاهای روزانه.',
        scientificNote:'فرآورده تخمیری طبیعی خرما؛ به صورت رقیق مصرف شود.',
        cautions:'در زخم معده فعال و رفلاکس حاد با احتیاط مصرف شود.' },
      { id:'ablimoo-1', name:'آبلیمو درجه ۱', price:500000, vol:'۱ لیتر', cat:'سرکه، آبغوره و آبلیمو', isBottle:true, inStock:true, wikiImg:WIKI.lemon, warm:-1, moist:-1, tempLabel:'سرد و خشک', tags:['کبد و صفرا','لاغری و کنترل وزن','پوست و مو'], avoidIf:['reflux_ulcer','gallstones','blood_thinners'],
        summary:'عصاره طبیعی و خالص لیموترش درجه یک؛ سرشار از ویتامین C.',
        traditionalUse:'چاشنی سالاد، غذا، شربت و همراه حبوبات برای جذب بهتر آهن.',
        scientificNote:'عصاره مستقیم میوه است و حاوی ویتامین C و اسید سیتریک طبیعی است. برای حفظ مینای دندان رقیق مصرف شود.',
        cautions:'در زخم معده، رفلاکس حاد، سنگ کیسه صفرا و کودکان زیر ۴ سال احتیاط شود. در بارداری در حد چاشنی غذا بلامانع است.' },
      { id:'ablimoo-2', name:'آبلیمو درجه ۲', price:300000, vol:'۱ لیتر', cat:'سرکه، آبغوره و آبلیمو', isBottle:true, inStock:true, wikiImg:WIKI.lime, warm:-1, moist:-1, tempLabel:'سرد و خشک', tags:['کبد و صفرا','لاغری و کنترل وزن'], avoidIf:['reflux_ulcer','gallstones'],
        summary:'آبلیمو طبیعی اقتصادی مناسب مصرف روزمره در آشپزی و سالاد.',
        traditionalUse:'چاشنی روزمره سالاد و غذاها.',
        scientificNote:'عصاره طبیعی لیمو با اسید سیتریک؛ دور از نور مستقیم نگهداری شود.',
        cautions:'در زخم معده و رفلاکس حاد با احتیاط مصرف شود.' },

      // --- دمنوش و گل خشک (isBottle: false — do NOT count toward 4-bottle gift box) ---
      { id:'chay-miveh', name:'چای میوه', price:300000, vol:'بسته دمنوش', cat:'دمنوش، گل خشک و بسته', isBottle:false, inStock:true, wikiImg:WIKI.herbalTea, warm:0, moist:0, tempLabel:'معتدل', tags:['قلب و نشاط','مغز، آرامش و خواب'], avoidIf:[],
        summary:'دمنوش خوش‌رنگ میوه‌های خشک طبیعی، بدون کافئین و مناسب تمام ساعات روز.',
        traditionalUse:'۱ قاشق در قوری آب جوش، ۱۰ دقیقه دم بکشد.',
        scientificNote:'نوشیدنی طبیعی بدون کافئین؛ در جای خشک و خنک نگهداری شود.',
        cautions:'در صورت حساسیت به میوه‌های خاص یا در بارداری در حد متعادل مصرف شود.' },
      { id:'ghoncheh-30', name:'غنچه گل خشک محمدی', price:240000, vol:'۳۰ گرم', cat:'دمنوش، گل خشک و بسته', isBottle:false, inStock:true, wikiImg:WIKI.damask, warm:0, moist:0, tempLabel:'معتدل', tags:['مغز، آرامش و خواب','قلب و نشاط','پوست و مو','تنفس و گلو'], avoidIf:[],
        summary:'غنچه‌های دست‌چین کاشان مناسب دمنوش، چای و تزیین دسر.',
        traditionalUse:'۳ تا ۵ غنچه در چای یا دمنوش آرامش‌بخش.',
        scientificNote:'گلبرگ کامل خشک‌شده گل محمدی؛ دور از رطوبت نگهداری شود.',
        cautions:'در بارداری مصرف در حد متعارف چای بلامانع است.' },
      { id:'gol-khoshk-20', name:'گل خشک محمدی', price:180000, vol:'۲۰ گرم', cat:'دمنوش، گل خشک و بسته', isBottle:false, inStock:true, wikiImg:WIKI.damask, warm:0, moist:0, tempLabel:'معتدل', tags:['مغز، آرامش و خواب','تنفس و گلو'], avoidIf:[],
        summary:'گلبرگ خشک‌شده کاشان برای چای، ماست و خیار و آشپزی.',
        traditionalUse:'به دلخواه در چای، دمنوش و ماست و خیار.',
        scientificNote:'گلبرگ خشک طبیعی بدون اسانس مصنوعی.',
        cautions:'در ظرف دربسته و دور از رطوبت نگهداری شود.' },

      // --- بسته اقتصادی (isBottle: false because it's already a 4-bottle pack) ---
      { id:'pack-ekhtesadi', name:'بسته ۴ تایی اقتصادی سفره و آرامش', price:900000, vol:'۴ بطری ۱ لیتری', cat:'دمنوش، گل خشک و بسته', isBottle:false, bottleUnits:4, inStock:true, warm:0, moist:0, tempLabel:'ترکیب متعادل', tags:['مغز، آرامش و خواب','معده و گوارش','قلب و نشاط'], avoidIf:['reflux_ulcer'],
        summary:'۱ گلاب ممتاز (۳۵۰ ت) + ۱ عرق بیدمشک (۲۲۰ ت) + ۱ عرق نعناع (۱۹۰ ت) + ۱ آبلیمو درجه ۲ (۳۰۰ ت) — جمع تکی ۱,۰۶۰,۰۰۰ تومان.',
        traditionalUse:'۴ بطری پرمصرف سفره ایرانی: گلاب و بیدمشک برای شربت و آرامش، نعناع برای بعد از غذا و آبلیمو برای سالاد و چاشنی.',
        scientificNote:'شامل ۴ بطری ۱ لیتری با عیار مشخص (گلاب ممتاز و آبلیمو درجه ۲) با ۱۶۰,۰۰۰ تومان صرفه‌جویی نسبت به خرید تکی.',
        cautions:'در رفلاکس شدید معده در مصرف نعناع و آبلیمو احتیاط شود؛ در بارداری هر بطری طبق راهنمای اختصاصی مصرف گردد.' }
    ];

    // All product categories & tags are strictly unified from the brand owner's classification
    const PRODUCT_DETAILS = {"golab-ala": {"shortProps": "آرام‌بخش، مفرح، طراوت پوست و خوش‌عطرکننده نوشیدنی‌ها", "howToUse": "۱ تا ۲ قاشق غذاخوری در یک لیوان آب خنک، چای یا دمنوش؛ مصرف موضعی به‌صورت تونر ملایم روی پوست تمیز.", "servingWays": "در چای تازه‌دم، شربت‌های سنتی (همراه بیدمشک یا تخم شربتی)، شله‌زرد، فرنی، شیرینی‌پزی و اسپری طراوت پوست.", "scientificEvidence": "برخی مطالعات بالینی کوچک روی رایحه‌درمانی و فرآورده‌های گل محمدی (Rosa damascena) نشانه‌هایی از کاهش خفیف اضطراب و بهبود کیفیت خواب گزارش کرده‌اند؛ البته بخش عمده پژوهش‌ها روی اسانس و رایحه بوده است نه نوشیدن مستقیم گلاب."}, "golab-momtaz": {"shortProps": "آرام‌بخش ملایم، معطرکننده چای و شربت، مناسب مصرف روزانه", "howToUse": "۱ تا ۲ قاشق غذاخوری در یک لیوان آب خنک، شربت یا فنجان چای.", "servingWays": "شربت خنک تابستانه، چای و دمنوش، دسرهای ایرانی و اسپری ملایم پوست.", "scientificEvidence": "پژوهش‌های انجام‌شده درباره گل محمدی عمدتاً اثر آرام‌بخش رایحه و ترکیبات فرّار معطر آن را بررسی کرده‌اند."}, "golab-mamooli": {"shortProps": "خوش‌عطرکننده طبیعی، مناسب آشپزی و شربت‌های خانگی", "howToUse": "۲ تا ۳ قاشق غذاخوری در شربت یا مطابق دستور پخت در شیرینی و دسر.", "servingWays": "شربت خانگی، دسرها، کیک و شیرینی‌پزی و خوش‌عطر کردن چای.", "scientificEvidence": ""}, "sharbat-golab": {"shortProps": "نشاط‌آور، مفرح، خوش‌طعم و مناسب پذیرایی", "howToUse": "نصف استکان شربت رقیق‌شده در یک لیوان آب خنک (به دلخواه با یخ و تخم شربتی).", "servingWays": "شربت خنک مجلسی و عصرگاهی، همراه با تخم شربتی، خاکشیر یا یخ.", "scientificEvidence": "مطالعات بالینی متعدد روی زعفران (Crocus sativus) اثر مثبت آن را در بهبود خلق‌وخو و کاهش علائم خفیف استرس نشان داده‌اند؛ با این حال این محصول به‌عنوان شربت خوراکی حاوی قند است."}, "sharbat-sekanjabin": {"shortProps": "رفع عطش، تعدیل گرمی، گوارا و همراه سنتی کاهو", "howToUse": "۲ تا ۳ قاشق غذاخوری در یک لیوان آب خنک، ترجیحاً عصرها یا همراه کاهو.", "servingWays": "شربت خنک با خیار رنده‌شده و نعناع تازه، کنار کاهو، یا ترکیب‌شده با عرق کاسنی و شاتره.", "scientificEvidence": ""}, "kasni": {"shortProps": "خنک‌کننده، همراه کبد، تعدیل گرمی و شفافیت پوست", "howToUse": "نصف استکان رقیق‌شده با نصف استکان آب، روزی ۱ تا ۲ نوبت همراه یا پس از غذا.", "servingWays": "شربت خنک (ترکیب کلاسیک با عرق شاتره و کمی سکنجبین)، یا نوشیدنی خنک فصل گرم.", "scientificEvidence": "پژوهش‌های علمی درباره گیاه کاسنی (Cichorium intybus) عمدتاً روی فیبر اینولین ریشه آن برای بهبود میکروبیوم روده و قند خون بوده است؛ در عرق تقطیری، اینولین منتقل نمی‌شود."}, "shatereh": {"shortProps": "خنک‌کننده سنتی، همراه کبد و کاهش جوش‌های ناشی از گرمی", "howToUse": "نصف استکان رقیق‌شده با آب پیش از غذا (برای سردمزاج‌ها همراه کمی عسل).", "servingWays": "ترکیب خنک با عرق کاسنی، شربت سکنجبین یا استفاده موضعی ملایم به‌صورت تونر پوست.", "scientificEvidence": ""}, "kharmaryam": {"shortProps": "همراه سنتی کبد و گوارش در کنار رژیم غذایی سالم", "howToUse": "نصف استکان رقیق‌شده با آب، پیش از وعده غذایی.", "servingWays": "نوشیدنی ملایم با آب خنک یا ترکیب‌شده در کنار عرق کاسنی و شاتره.", "scientificEvidence": "پژوهش‌های بالینی خارمریم (Silybum marianum) روی عصاره استاندارد سیلیمارین انجام شده‌اند؛ سیلیمارین غیرفرّار است و در تقطیر بخار وارد عرق نمی‌شود."}, "babaadam": {"shortProps": "خنک‌کننده سنتی، مراقبت پوست و تعدیل حرارت", "howToUse": "نصف استکان رقیق‌شده با آب، یک ساعت پس از غذا (ناشتا مصرف نشود).", "servingWays": "نوشیدنی خنک فصل گرم، یا ترکیب‌شده با عرق کاسنی و شاتره.", "scientificEvidence": ""}, "majoon-kabed": {"shortProps": "ترکیب خنک سنتی عرقیات همراه کبد و تعدیل گرمی", "howToUse": "نصف استکان رقیق‌شده با آب، پیش از ناهار و شام.", "servingWays": "نوشیدنی خنک قبل از وعده‌های اصلی، یا رقیق‌شده با کمی سکنجبین.", "scientificEvidence": ""}, "bid": {"shortProps": "خنک‌کننده، رفع گرمازدگی و آرامش‌بخش ملایم", "howToUse": "نصف استکان رقیق‌شده با آب خنک در ساعات گرم روز.", "servingWays": "شربت خنک تابستانه، یا ترکیب‌شده با بیدمشک و آب‌لیمو.", "scientificEvidence": "پوست درخت بید (Salix alba) به‌دلیل داشتن سالیسین در مطالعات ضدالتهاب بررسی شده است، اما سالیسین غیرفرّار است و در عرق تقطیری به میزان دارویی وجود ندارد."}, "aloevera": {"shortProps": "ملایم برای پوست و گوارش، طراوت‌بخش سبک", "howToUse": "نصف استکان رقیق‌شده با آب یا به‌صورت اسپری موضعی روی پوست (با تست حساسیت اولیه).", "servingWays": "اسپری آبرسان ملایم پوست، یا ترکیب‌شده در نوشیدنی خنک با آب‌لیمو.", "scientificEvidence": "پژوهش‌های پوستی و گوارشی عمدتاً روی ژل تازه آلوئه‌ورا (Aloe vera) انجام شده‌اند که حاوی پلی‌ساکاریدهای غیرفرّار است."}, "nana": {"shortProps": "ضدنفخ، کمک به هضم غذا، خوش‌عطرکننده دوغ و شربت", "howToUse": "۱ تا ۲ قاشق غذاخوری در نصف لیوان آب ولرم یا خنک پس از غذا.", "servingWays": "به‌صورت شربت خنک، همراه دوغ خانگی، ماست و خیار، چای و نوشیدنی بعد از غذا.", "scientificEvidence": "منتول موجود در نعناع (Mentha) که ترکیبی فرّار است، در مطالعات گوارشی اثر شل‌کننده ملایم بر عضلات صاف دستگاه گوارش و کاهش نفخ نشان داده است."}, "nanafelfeli": {"shortProps": "ضدنفخ قوی‌تر، خنکی رایحه منتول، سبکی بعد از غذا", "howToUse": "۱ تا ۲ قاشق غذاخوری در نصف لیوان آب پس از وعده‌های سنگین.", "servingWays": "نوشیدنی بعد از غذا، شربت خنک با لیمو یا همراه چای سبز و دمنوش.", "scientificEvidence": "مطالعات بالینی متعدد اثر روغن نعناع فلفلی (Mentha piperita) را در کاهش علائم سندرم روده تحریک‌پذیر (IBS) و اسپاسم گوارشی نشان داده‌اند؛ غلظت عرق تقطیری ملایم‌تر از کپسول‌های استاندارد است."}, "zeniyan": {"shortProps": "ضدنفخ قوی، گرم‌کننده معده و کمک به هضم غذاهای سرد", "howToUse": "۱ تا ۲ قاشق غذاخوری در نصف لیوان آب ولرم پس از غذا (به دلخواه با کمی عسل).", "servingWays": "نوشیدنی ولرم بعد از غذاهای نفاخ، همراه عسل یا ترکیب‌شده با عرق نعناع.", "scientificEvidence": "تیمول فرّار موجود در زنیان (Trachyspermum ammi) دارای ویژگی‌های ضدمیکروبی و ضداسپاسم است؛ یک کارآزمایی کوچک روی کپسول ۵۰۰ میلی‌گرمی دانه زنیان کاهش درد قاعدگی را گزارش کرده است (نه روی عرق)."}, "chehelgiyah": {"shortProps": "ضدنفخ ترکیبی، سبکی معده پس از مهمانی و غذاهای سنگین", "howToUse": "نصف استکان رقیق‌شده با آب ولرم پس از غذا.", "servingWays": "نوشیدنی ولرم بعد از غذاهای سنگین و مهمانی‌ها.", "scientificEvidence": ""}, "zirehsabz": {"shortProps": "ضدنفخ، گرم‌کننده معده و همراه رژیم غذایی", "howToUse": "نصف استکان رقیق‌شده با آب، قبل یا پس از غذا.", "servingWays": "نوشیدنی ولرم بعد از غذا، یا همراه آب ولرم و چند قطره آب‌لیمو.", "scientificEvidence": "برخی کارآزمایی‌های کوچک روی پودر و عصاره زیره سبز (Cuminum cyminum) بهبود نسبی شاخص‌های چربی خون و وزن را نشان داده‌اند؛ این پژوهش‌ها روی پودر گیاه بوده نه عرق تقطیری."}, "zirehsiyah": {"shortProps": "ضدنفخ، معطر و کمک به سبکی معده", "howToUse": "نصف استکان رقیق‌شده با آب، قبل یا بعد از وعده غذایی.", "servingWays": "نوشیدنی ولرم پس از غذاهای سنگین و سرد.", "scientificEvidence": "اسانس کاروون موجود در زیره سیاه (Carum carvi) در ترکیب با منتول در مطالعات گوارشی برای کاهش سوءهاضمه عملکردی بررسی شده است."}, "zanjabil": {"shortProps": "گرمابخش فصل سرد، رفع سردی معده و نشاط‌آور", "howToUse": "۱ تا ۲ قاشق غذاخوری در آب ولرم همراه کمی عسل و آب‌لیمو.", "servingWays": "دمنوش و نوشیدنی گرم زمستانه با عسل و لیمو، یا داخل چای تازه‌دم.", "scientificEvidence": "زنجبیل (Zingiber officinale) در کارآزمایی‌های بالینی برای کاهش تهوع و بهبود هضم اثربخشی نشان داده است؛ البته ترکیبات اصلی جینجرول کم‌فرّارند و در ریشه تازه غلیظ‌تر از عرق هستند."}, "pooneh": {"shortProps": "معطر کوهستانی، ضدنفخ و همراه فصل سرد (مصرف دوره‌ای)", "howToUse": "نصف استکان کوچک رقیق‌شده با آب ولرم و عسل (مصرف دوره‌ای، حداکثر ۲ هفته).", "servingWays": "نوشیدنی گرم با عسل در فصل سرد، یا در دوغ و ماست.", "scientificEvidence": ""}, "kakooti": {"shortProps": "ضدنفخ، خوش‌عطرکننده دوغ و ماست، گرمابخش ملایم", "howToUse": "نصف استکان رقیق‌شده با آب پس از غذا (به‌صورت دوره‌ای).", "servingWays": "در دوغ خانگی، ماست و خیار، چای و نوشیدنی ولرم پس از غذا.", "scientificEvidence": ""}, "avishan": {"shortProps": "گرمابخش فصل سرد، تسکین سرفه ملایم و ضدنفخ", "howToUse": "نصف استکان رقیق‌شده با آب ولرم و عسل پس از غذا یا در فصل سرد.", "servingWays": "نوشیدنی گرم زمستانه با عسل و لیمو، دمنوش یا پس از غذاهای سرد.", "scientificEvidence": "آویشن (Thymus vulgaris) حاوی تیمول فرّار است و در مطالعات بالینی (معمولاً به‌صورت شربت عصاره) برای کاهش سرفه حاد برونشیت بررسی شده است."}, "shirinbayan": {"shortProps": "آرامش ملایم معده در طب سنتی (مصرف دوره‌ای)", "howToUse": "نصف استکان رقیق‌شده با آب پس از غذا (حداکثر ۲ هفته).", "servingWays": "نوشیدنی ولرم بعد از غذا.", "scientificEvidence": "پژوهش‌های زخم معده روی عصاره دگلیسیریزه (DGL) ریشه شیرین‌بیان انجام شده‌اند؛ گلیسیریزین و فلاونوئیدهای اصلی غیرفرّارند و به مقدار بسیار ناچیز در عرق وارد می‌شوند."}, "raziyaneh": {"shortProps": "معطر و شیرین، ضدنفخ و همراه سلامت بانوان", "howToUse": "نصف استکان رقیق‌شده با آب، روزی یک نوبت پس از غذا.", "servingWays": "نوشیدنی ولرم همراه کمی عسل، یا در دمنوش عصرگاهی.", "scientificEvidence": "برخی مطالعات بالینی روی دانه و عصاره رازیانه (Foeniculum vulgare) کاهش درد قاعدگی و علائم یائسگی را گزارش کرده‌اند؛ عرق آن حاوی مقادیر ملایم‌تر آنتول فرّار است."}, "boomadaran": {"shortProps": "ضدنفخ، آرامش معده و کاربرد سنتی در دوره بانوان", "howToUse": "نصف استکان رقیق‌شده با آب پس از غذا.", "servingWays": "نوشیدنی ولرم همراه کمی عسل (به‌دلیل طعم تلخ گیاهی).", "scientificEvidence": ""}, "shevid": {"shortProps": "ضدنفخ، سبکی پس از غذاهای چرب", "howToUse": "نصف استکان رقیق‌شده با آب، ۳۰ دقیقه پس از غذا.", "servingWays": "نوشیدنی پس از غذاهای چرب یا در دوغ و ماست.", "scientificEvidence": "برخی مطالعات کوچک روی قرص و عصاره شوید (Anethum graveolens) برای شاخص‌های چربی خون انجام شده که به عرق تقطیری قابل تعمیم نیست."}, "yonjeh": {"shortProps": "نوشیدنی سنتی دوره‌ای همراه تغذیه و اشتها", "howToUse": "نصف استکان رقیق‌شده با آب یا شیره انگور/عسل در دوره‌های ۱۴ روزه.", "servingWays": "شربت سنتی همراه عسل یا شیره انگور.", "scientificEvidence": ""}, "hel": {"shortProps": "فوق‌العاده معطر، نشاط‌آور و مقوی معده", "howToUse": "۱ قاشق غذاخوری در چای، شربت یا نصف لیوان آب ولرم.", "servingWays": "در چای تازه‌دم، قهوه سنتی، شربت، شیرینی و دسرهای ایرانی.", "scientificEvidence": "اسانس‌های فرّار هل (Elettaria cardamomum) در مطالعات کوچک به‌عنوان ترکیب معطر ضدنفخ و کمک‌کننده به گوارش بررسی شده‌اند."}, "bidmeshk": {"shortProps": "خوش‌عطر بهاری، خنک، نشاط‌آور و آرامش‌بخش", "howToUse": "۲ تا ۳ قاشق غذاخوری در یک لیوان آب خنک یا شربت.", "servingWays": "شربت خنک عصرگاهی (ترکیب بی‌نظیر با گلاب، بهارنارنج و تخم شربتی) یا کنار چای.", "scientificEvidence": ""}, "baharnarenj": {"shortProps": "آرام‌بخش عصرانه، خوش‌عطر و مفرح اعصاب", "howToUse": "۲ تا ۳ قاشق غذاخوری در یک لیوان آب ولرم، شربت یا چای (به‌ویژه عصر و شب).", "servingWays": "شربت خنک همراه گلاب و بیدمشک، دمنوش عصرگاهی یا در چای و مربا.", "scientificEvidence": "مطالعات بالینی کوچک روی رایحه و عصاره شکوفه نارنج (Citrus aurantium) کاهش خفیف اضطراب و بهبود آرامش پیش از خواب را گزارش کرده‌اند."}, "ostokhodoos": {"shortProps": "آرامش شبانه، رفع خستگی و بهبود کیفیت استراحت", "howToUse": "نصف استکان در نصف لیوان آب ولرم و کمی عسل، یک ساعت پیش از خواب.", "servingWays": "نوشیدنی گرم شبانه، یا ترکیب‌شده با بادرنجبویه و بهارنارنج.", "scientificEvidence": "پژوهش‌های معتبر بالینی روی اسانس استاندارد و رایحه‌درمانی اسطوخودوس (Lavandula angustifolia) اثر مثبت در کاهش اضطراب خفیف و بهبود خواب نشان داده‌اند؛ اثر عرق خوراکی ملایم‌تر است."}, "badrangbooyeh": {"shortProps": "آرامش ذهن و معده عصبی با رایحه ملایم لیمو", "howToUse": "نصف استکان در آب ولرم، عصرها یا پیش از خواب.", "servingWays": "نوشیدنی گرم عصرگاهی، دمنوش ترکیبی با گل‌گاوزبان یا همراه کمی عسل.", "scientificEvidence": "مطالعات بالینی روی عصاره برگ بادرنجبویه (Melissa officinalis) کاهش استرس خفیف و بهبود آرامش را نشان داده‌اند."}, "sonbol": {"shortProps": "آرام‌بخش سنتی پیش از خواب", "howToUse": "نصف استکان رقیق‌شده با آب ولرم، یک ساعت پیش از خواب.", "servingWays": "نوشیدنی گرم شبانه همراه کمی عسل یا بادرنجبویه.", "scientificEvidence": "برخی مطالعات بالینی روی عصاره استاندارد ریشه سنبل‌الطیب (Valeriana officinalis) بهبود ذهنی کیفیت خواب را گزارش کرده‌اند؛ عرق تقطیری ملایم‌تر است."}, "golgavzaban": {"shortProps": "آرامش‌بخش و نشاط‌آور سنتی ایرانی برای رفع تنش روزانه", "howToUse": "نصف استکان رقیق‌شده با آب ولرم و چند قطره آب‌لیمو، عصرها.", "servingWays": "نوشیدنی گرم عصرگاهی همراه لیموترش و عسل، یا در ترکیب با بادرنجبویه.", "scientificEvidence": "چند کارآزمایی کوچک در ایران روی عصاره گل‌گاوزبان ایرانی (Echium amoenum) کاهش علائم خفیف اضطراب را بررسی کرده‌اند."}, "tarooneh": {"shortProps": "خوش‌عطر و آرام‌بخش سنتی (غلاف شکوفه نخل)", "howToUse": "نصف استکان رقیق‌شده با آب ولرم، عصر یا پیش از خواب.", "servingWays": "نوشیدنی ملایم شبانه یا پس از غذا.", "scientificEvidence": ""}, "kiyalak": {"shortProps": "نوشیدنی سنتی خنک برای آرامش و تعدیل گرمی", "howToUse": "نصف استکان رقیق‌شده با آب پس از غذا.", "servingWays": "نوشیدنی خنک بعد از غذا.", "scientificEvidence": "عصاره استاندارد زالزالک (Crataegus) در مطالعات قلبی-عروقی بررسی شده است، اما عرق تقطیری جایگزین دارو یا مکمل استاندارد نیست."}, "nastaran": {"shortProps": "خوش‌عطر، نشاط‌آور و نوشیدنی ملایم روزانه", "howToUse": "نصف استکان رقیق‌شده در آب خنک یا شربت.", "servingWays": "شربت خنک عصرگاهی یا ترکیب‌شده با گلاب و بیدمشک.", "scientificEvidence": ""}, "golkhatmi": {"shortProps": "نوشیدنی ملایم سنتی برای نرمی گلو در فصل سرد", "howToUse": "نصف استکان رقیق‌شده با آب ولرم و کمی عسل.", "servingWays": "نوشیدنی گرم فصل سرد همراه عسل.", "scientificEvidence": ""}, "kharkhasak": {"shortProps": "ادرارآور سنتی و همراه مجاری ادراری (مصرف دوره‌ای)", "howToUse": "نصف استکان رقیق‌شده با آب پیش از غذا (دوره‌ای: ۶ هفته مصرف، ۳ هفته استراحت).", "servingWays": "نوشیدنی همراه آب فراوان یا ترکیب‌شده با عرق خارشتر.", "scientificEvidence": ""}, "kharshotor": {"shortProps": "نوشیدنی سنتی همراه کلیه و مجاری ادراری", "howToUse": "نصف استکان عرق با نصف لیوان آب و کمی عسل، پیش از غذا.", "servingWays": "شربت ملایم با عسل همراه با مصرف آب کافی در طول روز.", "scientificEvidence": ""}, "gazneh": {"shortProps": "همراه سنتی متابولیسم قند و مجاری ادراری", "howToUse": "نصف استکان کوچک رقیق‌شده با آب، پیش از وعده غذایی.", "servingWays": "نوشیدنی ساده با آب، یا ترکیب‌شده با عرق کاسنی و بوقناق.", "scientificEvidence": "متاآنالیزهایی روی عصاره و مکمل برگ گزنه (Urtica dioica) کاهش ملایم قند خون ناشتا را گزارش کرده‌اند؛ این شواهد مربوط به عصاره بوده و نه عرق تقطیری."}, "booghnagh": {"shortProps": "نوشیدنی سنتی همراه رژیم کنترل قند", "howToUse": "نصف استکان رقیق‌شده با آب پیش از غذا.", "servingWays": "نوشیدنی ساده با آب یا ترکیب‌شده با عرق گزنه.", "scientificEvidence": ""}, "majoon-ghand": {"shortProps": "ترکیب سنتی عرقیات گزنه، بوقناق، شنبلیله و دارچین", "howToUse": "نصف استکان رقیق‌شده با آب پیش از غذا.", "servingWays": "نوشیدنی روزانه همراه رژیم غذایی سالم و پایش منظم قند.", "scientificEvidence": ""}, "shanbalileh": {"shortProps": "گرمابخش سنتی و همراه تغذیه سردمزاج‌ها", "howToUse": "نصف استکان رقیق‌شده با آب و کمی عسل، ۳۰ دقیقه پس از غذا.", "servingWays": "نوشیدنی ولرم همراه کمی عسل برای تعدیل طعم تلخ.", "scientificEvidence": "پژوهش‌های قند خون درباره شنبلیله (Trigonella foenum-graecum) عمدتاً مربوط به فیبر گالاکتومانان دانه آن هستند که غیرفرّار بوده و وارد عرق تقطیری نمی‌شود."}, "karafs": {"shortProps": "معطر، ادرارآور ملایم و همراه رژیم و تحرک", "howToUse": "نصف استکان رقیق‌شده با آب، صبح‌ها یا پس از غذا.", "servingWays": "نوشیدنی خنک همراه چند قطره آب‌لیمو.", "scientificEvidence": ""}, "darchin": {"shortProps": "گرمابخش، معطر و لطیف‌تر از پودر دارچین", "howToUse": "۲ قاشق غذاخوری در چای یا نصف استکان رقیق‌شده در آب ولرم پس از غذا.", "servingWays": "در چای و دمنوش زمستانه، شیرینی‌پزی یا نوشیدنی گرم همراه عسل.", "scientificEvidence": "پژوهش‌های متابولیک دارچین (Cinnamomum) بیشتر روی پودر و عصاره استاندارد آن انجام شده و عرق آن حاوی اسانس فرّار سینام‌آلدئید با اثر ملایم‌تر است."}, "abghooreh": {"shortProps": "چاشنی طبیعی و ترش انگور نارس، مناسب سالاد و غذا", "howToUse": "۱ تا ۲ قاشق غذاخوری روی سالاد یا داخل خورش‌ها و غذاهای ایرانی.", "servingWays": "سس سالاد شیرازی، داخل آش و خورش‌ها، یا چاشنی غذاهای روزانه.", "scientificEvidence": "به‌عنوان عصاره مستقیم انگور نارس، حاوی اسیدهای آلی طبیعی و پلی‌فنول‌هاست؛ در مطالعات تغذیه‌ای، مصرف چاشنی‌های ترش بدون نمک جایگزین سالم‌تری برای سس‌های صنعتی است."}, "serkeh-sib": {"shortProps": "سرکه تخمیری طبیعی سیب، مناسب سالاد و سکنجبین", "howToUse": "۱ قاشق غذاخوری روی سالاد، یا کاملاً رقیق‌شده در یک لیوان آب (ترجیحاً با نی و شستشوی دهان).", "servingWays": "سس سالاد با روغن زیتون، تهیه سکنجبین خانگی یا ترشی‌های سالم.", "scientificEvidence": "مطالعات بالینی کوچک نشان داده‌اند اسید استیک سرکه سیب (در مصرف رقیق همراه غذا) می‌تواند جهش قند خون پس از وعده‌های پرکربوهیدرات را به‌طور ملایم کاهش دهد."}, "serkeh-angoor": {"shortProps": "سرکه اصیل انگور مناسب سکنجبین، سالاد و آشپزی", "howToUse": "۱ تا ۲ قاشق غذاخوری روی سالاد یا در تهیه شربت سکنجبین.", "servingWays": "سس سالاد، تهیه سکنجبین خانگی با عسل و نعناع، و چاشنی غذا.", "scientificEvidence": ""}, "serkeh-golabi": {"shortProps": "سرکه طبیعی با طعم لطیف و اسیدیته ملایم‌تر", "howToUse": "۱ قاشق غذاخوری روی سالاد یا رقیق‌شده در آب و عسل.", "servingWays": "سس سالادهای فصل، یا نوشیدنی رقیق‌شده با آب خنک و عسل.", "scientificEvidence": ""}, "serkeh-khorma": {"shortProps": "چاشنی سنتی با طعم غنی و اسیدیته متعادل", "howToUse": "۱ تا ۲ قاشق غذاخوری روی سالاد و غذا.", "servingWays": "سس سالاد، مزه‌دار کردن غذاها و ترشی‌های خانگی.", "scientificEvidence": ""}, "ablimoo-1": {"shortProps": "عصاره خالص لیموترش درجه یک، سرشار از ویتامین C", "howToUse": "۱ تا ۲ قاشق غذاخوری روی سالاد، غذا یا رقیق‌شده در شربت خنک.", "servingWays": "شربت آب‌لیمو و عسل، سس سالاد، همراه غذاهای حاوی حبوبات و دمنوش فصل سرد.", "scientificEvidence": "عصاره مستقیم لیموترش منبع طبیعی ویتامین C و اسید سیتریک است؛ ویتامین C به افزایش جذب آهن غیرهِم (گیاهی) در وعده‌های غذایی کمک می‌کند."}, "ablimoo-2": {"shortProps": "آبلیمو طبیعی اقتصادی مناسب مصرف روزمره آشپزی", "howToUse": "به میزان دلخواه در سالاد، خورش، آش و شربت.", "servingWays": "چاشنی روزمره غذاها، سالاد و شربت‌های خانگی.", "scientificEvidence": "حاوی اسید سیتریک طبیعی و ویتامین C مناسب برای چاشنی روزانه."}, "chay-miveh": {"shortProps": "دمنوش طبیعی میوه‌های خشک، بدون کافئین و خوش‌رنگ", "howToUse": "۱ قاشق غذاخوری در قوری آب جوش؛ ۱۰ تا ۱۵ دقیقه دم بکشد.", "servingWays": "به‌صورت دمنوش گرم عصرگاهی یا به‌صورت آیس‌تی خنک در تابستان.", "scientificEvidence": ""}, "ghoncheh-30": {"shortProps": "غنچه‌های دست‌چین گل محمدی کاشان، معطر و آرام‌بخش", "howToUse": "۳ تا ۵ غنچه در فنجان چای یا قوری دمنوش، ۵ تا ۱۰ دقیقه دم بکشد.", "servingWays": "دمنوش آرامش‌بخش، همراه چای سیاه/سبز و تزیین شله‌زرد و دسرها.", "scientificEvidence": "گلبرگ کامل گل محمدی حاوی پلی‌فنول‌ها و اسانس‌های معطر طبیعی است."}, "gol-khoshk-20": {"shortProps": "گلبرگ خشک طبیعی کاشان برای چای، دمنوش و آشپزی", "howToUse": "یک قاشق چای‌خوری در قوری چای، دمنوش یا روی ماست و خیار.", "servingWays": "چای و دمنوش، ماست و خیار، ادویه خانگی و تزیین دسر.", "scientificEvidence": ""}, "pack-ekhtesadi": {"shortProps": "۴ بطری پرمصرف سفره (گلاب ممتاز، بیدمشک، نعناع، آبلیمو درجه ۲) با ۱۶۰,۰۰۰ تومان صرفه‌جویی", "howToUse": "هر بطری طبق راهنمای اختصاصی خود (شربت عصرگاهی، بعد از غذا و چاشنی سالاد).", "servingWays": "شربت گلاب و بیدمشک، نوشیدنی نعناع بعد غذا و چاشنی آبلیمو روی سالاد و غذا.", "scientificEvidence": ""}};
    const ProductSpec = {
      get(p) {
        const d = PRODUCT_DETAILS[p.id] || {};
        const processType = p.cat === 'سرکه، آبغوره و آبلیمو'
          ? (p.id.startsWith('serkeh-') ? 'تخمیر طبیعی میوه' : 'عصاره طبیعی میوه')
          : ((p.cat === 'دمنوش، گل خشک و بسته' && p.id !== 'pack-ekhtesadi') ? 'گلبرگ و میوه خشک طبیعی' : (p.id === 'pack-ekhtesadi' ? 'بسته ترکیبی تقطیر سنتی و عصاره طبیعی' : 'تقطیر سنتی با بخار آب (کاشان)'));
        const storage = (p.cat === 'دمنوش، گل خشک و بسته' && p.id !== 'pack-ekhtesadi')
          ? 'در ظرف دربسته، جای خشک، خنک و دور از رطوبت نگهداری شود.'
          : 'دور از نور مستقیم و گرما؛ پس از باز شدن درب در جای خنک (ترجیحاً یخچال) نگهداری شود.';
        return {
          vol: p.vol,
          cat: p.cat,
          tempLabel: p.tempLabel,
          shortProps: d.shortProps || p.summary,
          processType,
          storage,
          propertiesUse: p.traditionalUse,
          howToUse: d.howToUse || p.traditionalUse,
          servingWays: d.servingWays || 'به‌صورت نوشیدنی رقیق‌شده با آب خنک یا ولرم.',
          cautions: p.cautions,
          scientificEvidence: (d.scientificEvidence || '').trim()
        };
      },
      passportBlocksHtml(p, compact = false) {
        const s = this.get(p);
        const op = compact ? '' : 'open';
        const evHtml = s.scientificEvidence
          ? `<details class="acc" ${op}>
              <summary><span>🔬 شواهد علمی</span><span class="acc-chev">⌄</span></summary>
              <div class="acc-body">${Utils.esc(s.scientificEvidence)}</div>
            </details>`
          : '';
        if (compact) {
          // نمای فشرده دانشنامه: مشخصات کلیدی + آکاردئون‌های ادغام‌شده
          const useBody = `${s.howToUse}\nموارد استفاده: ${s.servingWays}\nنگهداری: ${s.storage}`;
          return `
            <div class="spec-grid">
              <div class="spec-item"><strong>مزاج</strong>${Utils.esc(s.tempLabel)}</div>
              <div class="spec-item"><strong>نوع فرآورده</strong>${Utils.esc(s.processType)}</div>
              <div class="spec-item" style="grid-column: 1 / -1;"><strong>خواص</strong>${Utils.esc(s.shortProps)}</div>
            </div>
            <details class="acc">
              <summary><span>🌿 خواص و کاربرد</span><span class="acc-chev">⌄</span></summary>
              <div class="acc-body">${Utils.esc(s.propertiesUse)}</div>
            </details>
            <details class="acc">
              <summary><span>🥄 نحوه استفاده و نگهداری</span><span class="acc-chev">⌄</span></summary>
              <div class="acc-body" style="white-space:pre-line;">${Utils.esc(useBody)}</div>
            </details>
            <details class="acc" style="border-color:var(--border-rose); background:var(--bg-rose);">
              <summary style="color:var(--rose-700);"><span>⚠️ ملاحظات مصرف</span><span class="acc-chev">⌄</span></summary>
              <div class="acc-body" style="color:var(--rose-700);">${Utils.esc(s.cautions)}</div>
            </details>
            ${evHtml}
          `;
        }
        return `
          <div class="spec-grid">
            <div class="spec-item"><strong>حجم / وزن</strong>${Utils.esc(s.vol)}</div>
            <div class="spec-item"><strong>دسته‌بندی</strong>${Utils.esc(s.cat)}</div>
            <div class="spec-item"><strong>مزاج</strong>${Utils.esc(s.tempLabel)}</div>
            <div class="spec-item"><strong>نوع فرآورده</strong>${Utils.esc(s.processType)}</div>
            <div class="spec-item" style="grid-column: 1 / -1;"><strong>خواص</strong>${Utils.esc(s.shortProps)}</div>
            <div class="spec-item" style="grid-column: 1 / -1;"><strong>شرایط نگهداری</strong>${Utils.esc(s.storage)}</div>
          </div>
          <details class="acc" ${op}>
            <summary><span>🌿 خواص و کاربرد</span><span class="acc-chev">⌄</span></summary>
            <div class="acc-body">${Utils.esc(s.propertiesUse)}</div>
          </details>
          <details class="acc" ${op}>
            <summary><span>🥄 نحوه استفاده</span><span class="acc-chev">⌄</span></summary>
            <div class="acc-body">${Utils.esc(s.howToUse)}</div>
          </details>
          <details class="acc" ${op}>
            <summary><span>🍹 موارد استفاده</span><span class="acc-chev">⌄</span></summary>
            <div class="acc-body">${Utils.esc(s.servingWays)}</div>
          </details>
          <details class="acc" ${op} style="border-color:var(--border-rose); background:var(--bg-rose);">
            <summary style="color:var(--rose-700);"><span>⚠️ ملاحظات مصرف</span><span class="acc-chev">⌄</span></summary>
            <div class="acc-body" style="color:var(--rose-700);">${Utils.esc(s.cautions)}</div>
          </details>
          ${evHtml}
        `;
      }
    };


    /* =========================================================================
       5. SMART PERSIAN SEARCH SYNONYMS, SEASONS, MIZAJ PROFILES & MASLD CONTENT
       ========================================================================= */
    const HEALTH_GOALS = [
      { id: 'مغز، آرامش و خواب', label: 'مغز، آرامش و خواب', icon: '💜', sub: 'بهارنارنج، بادرنجبویه، اسطوخودوس و سنبل‌الطیب' },
      { id: 'معده و گوارش', label: 'معده و گوارش', icon: '🌿', sub: 'نعناع، زیره، رازیانه، زنجبیل و هل' },
      { id: 'کبد و صفرا', label: 'کبد و صفرا', icon: '🍃', sub: 'کاسنی، شاه‌تره، خارشتر، بید و بومادران' },
      { id: 'کلیه و مجاری ادراری', label: 'کلیه و مجاری ادراری', icon: '💧', sub: 'خارشتر، کاسنی، خارخاسک، بید و شاه‌تره' },
      { id: 'قلب و نشاط', label: 'قلب، نشاط و شادابی', icon: '❤️', sub: 'بیدمشک، بهارنارنج، کیالک، گلاب و هل' },
      { id: 'تنفس و گلو', label: 'تنفس و گلو', icon: '🌬️', sub: 'آویشن، پونه، نعناع، ختمی و شیرین‌بیان' },
      { id: 'پوست و مو', label: 'پوست، مو و زیبایی', icon: '✨', sub: 'گلاب، شاه‌تره، کاسنی، بهارنارنج و بید' },
      { id: 'لاغری و کنترل وزن', label: 'لاغری و کنترل وزن', icon: '🔥', sub: 'زنجبیل، دارچین، زیره، کرفس و سرکه سیب' },
      { id: 'قند خون و متابولیسم', label: 'قند خون و متابولیسم', icon: '🩸', sub: 'شنبلیله، دارچین، گزنه، بوقناق و کاسنی' },
      { id: 'سلامت بانوان', label: 'سلامت بانوان', icon: '🌺', sub: 'رازیانه، بومادران، زنجبیل و بادرنجبویه' },
      { id: 'افزایش اشتها و وزن', label: 'افزایش اشتها و وزن', icon: '💪', sub: 'شنبلیله، هل، رازیانه، زنجبیل و یونجه' },
      { id: 'مفاصل و عضلات', label: 'مفاصل و عضلات', icon: '🦴', sub: 'بید، زنجبیل، آویشن، نعناع و کرفس' }
    ];

    const EXTRA_PRODUCT_TAGS = {};

    const GOLAB_VARIANT_IDS = ['golab-ala', 'golab-momtaz', 'golab-mamooli'];
    const GOLAB_HIDDEN_CARDS = new Set(['golab-momtaz', 'golab-mamooli']);
    const GOLAB_VARIANTS_META = [
      { id: 'golab-ala', grade: 'درجه اعلا', tag: 'بالاترین عیار گل محمدی' },
      { id: 'golab-momtaz', grade: 'درجه ممتاز', tag: 'پرطرفدار برای مصرف روزانه' },
      { id: 'golab-mamooli', grade: 'معمولی (کاشان)', tag: 'خالص و اقتصادی برای آشپزی' }
    ];

    function matchesTempFilter(p, t) {
      if (!t || t === 'all') return true;
      const isColdLabel = /سرد/.test(p.tempLabel || '');
      if (t === 'safra') return p.warm > 0 && p.moist < 0;
      if (t === 'dam') return p.warm > 0 && p.moist >= 0;
      if (t === 'balgham') return (p.warm < 0 && p.moist > 0) || (p.warm === 0 && p.moist > 0 && isColdLabel);
      if (t === 'soda') return p.warm < 0 && p.moist <= 0;
      if (t === 'mild') return p.warm === 0 && !isColdLabel;
      if (t === 'warm') return p.warm > 0;
      if (t === 'cold') return p.warm < 0 || isColdLabel;
      return true;
    }

    function getSimilarProducts(p, count = 5) {
      if (!p) return [];
      const pTags = new Set(p.tags || []);
      return CATALOG
        .map((item, idx) => {
          if (item.id === p.id) return null;
          let score = 0;
          const sharedTags = (item.tags || []).filter(t => pTags.has(t));
          score += sharedTags.length * 4;
          if (item.cat === p.cat) score += 3.2;
          if (item.warm === p.warm) score += 1;
          if (item.inStock) score += 0.4;
          return { item, idx, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score || a.idx - b.idx)
        .slice(0, count);
    }

    const SEARCH_SYNONYMS = {
      'بیخوابی': ['خواب','آرامش','اسطوخودوس','بادرنجبویه','سنبل','بهارنارنج'],
      'خواب': ['آرامش','اسطوخودوس','بادرنجبویه','سنبل','بهارنارنج'],
      'استرس': ['آرامش','اضطراب','اعصاب','بادرنجبویه','گلگاوزبان','بهارنارنج','اسطوخودوس'],
      'اضطراب': ['آرامش','استرس','اعصاب','بادرنجبویه','گلگاوزبان'],
      'معده': ['گوارش','نفخ','نعناع','زنیان','چهلگیاه','شیرینبیان','زیره'],
      'نفخ': ['گوارش','معده','نعناع','زنیان','زیره','چهلگیاه','آویشن','کاکوتی'],
      'کبدچرب': ['کبد','کاسنی','شاتره','خارمریم','معجونکبد','سکنجبین'],
      'کبد': ['کاسنی','شاتره','خارمریم','معجونکبد','سکنجبین'],
      'دیابت': ['قند','گزنه','بوقناق','شنبلیله','دارچین','معجونقند'],
      'قند': ['قندوچربی','گزنه','بوقناق','شنبلیله','دارچین'],
      'جوش': ['پوست','کاسنی','شاتره','باباآدم','آلوئهورا','گلاب'],
      'پوست': ['جوش','گلاب','شاتره','کاسنی','باباآدم','آلوئهورا'],
      'سنگکلیه': ['کلیه','خارشتر','خارخاسک','کرفس','گزنه'],
      'کلیه': ['خارشتر','خارخاسک','کرفس','گزنه','ادرار'],
      'قاعدگی': ['بانوان','رازیانه','بومادران','زنیان'],
      'پریود': ['بانوان','رازیانه','بومادران','زنیان'],
      'سرماخوردگی': ['ایمنی','آویشن','پونه','کاکوتی','گلختمی','زنجبیل','نسترن','آبلیمو'],
      'ایمنی': ['سرماخوردگی','آویشن','پونه','کاکوتی','زنجبیل','نسترن','گلختمی'],
      'کاهشوزن': ['لاغری','زیره','زنجبیل','دارچین','کرفس','سرکهسیب','شوید','زنیان','کاسنی'],
      'لاغری': ['کاهشوزن','زیره','زنجبیل','دارچین','کرفس','سرکهسیب','شوید','زنیان'],
      'چربیسوزی': ['کاهشوزن','زیره','زنجبیل','دارچین','کرفس','سرکهسیب'],
      'افزایشوزن': ['چاقی','اشتها','یونجه','رازیانه','شنبلیله','بیدمشک','شربت'],
      'چاقی': ['افزایشوزن','اشتها','یونجه','رازیانه','شنبلیله'],
      'اشتها': ['افزایشوزن','یونجه','رازیانه','شنبلیله','چهلگیاه'],
      'قلب': ['نشاط','بیدمشک','بهارنارنج','گلاب','گلگاوزبان','کیالک','نسترن','هل'],
      'نشاط': ['قلب','بیدمشک','بهارنارنج','گلاب','شربتگلاب','هل'],
      'چاشنی': ['سفره','سرکه','آبلیمو','آبغوره','مفرداتگرم']
    };

    CATALOG.forEach(p => {
      const extra = EXTRA_PRODUCT_TAGS[p.id];
      if (extra) extra.forEach(t => { if (!p.tags.includes(t)) p.tags.push(t); });
    });

    const COMBO_TABS = [
      { id: 'all', label: '✨ همه بسته‌ها' },
      { id: 'wellness', label: '🎁 پیشنهادهای هدیه سلامت' },
      { id: 'seasonal', label: '🌸 دسته‌بندی فصلی (بهار تا زمستان)' },
      { id: 'timing', label: '☀️ دسته‌بندی روزانه (صبح تا شب)' }
    ];

    const CURATED_PACKS = [
      // --- پیشنهادهای هدیه سلامت (مستقیم از سند ریحان) ---
      { id:'cp-calm', group:'wellness', title:'بسته آرامش و آرامش شبانه', badge:'💜 آرامش و خواب', desc:'بهارنارنج + بادرنجبویه + اسطوخودوس + بیدمشک — آرامش عمومی، کاهش تنش روزمره و پیش از خواب', price:810000, ids:['baharnarenj','badrangbooyeh','ostokhodoos','bidmeshk'], infoId:'baharnarenj', useRealPack:false },
      { id:'cp-digest', group:'wellness', title:'بسته گوارش پس از غذا', badge:'🌿 معده و گوارش', desc:'زیره سبز + نعناع + رازیانه + زنجبیل — کمک سنتی به هضم غذا و کاهش احساس سنگینی و نفخ', price:770000, ids:['zirehsabz','nana','raziyaneh','zanjabil'], infoId:'nana', useRealPack:false },
      { id:'cp-liver', group:'wellness', title:'بسته سلامت کبد و صفرا', badge:'🍃 کبد و صفرا', desc:'کاسنی + شاه‌تره + خارشتر + بید — ترکیب سنتی خنک‌کننده در کنار سبک زندگی سالم', price:730000, ids:['kasni','shatereh','kharshotor','bid'], infoId:'kasni', useRealPack:false },
      { id:'cp-kidney', group:'wellness', title:'بسته سلامت کلیه و مجاری ادراری', badge:'💧 کلیه و ادراری', desc:'خارشتر + کاسنی + شاه‌تره + خارخاسک — عرقیات سنتی همراه نوشیدن آب کافی', price:730000, ids:['kharshotor','kasni','shatereh','kharkhasak'], infoId:'kharshotor', useRealPack:false },
      { id:'cp-metabolism', group:'wellness', title:'بسته سلامت متابولیسم', badge:'🩸 قند و متابولیسم', desc:'شنبلیله + دارچین + زنجبیل + بادرنجبویه — ترکیب سنتی گوارش و سوخت‌وساز (جایگزین دارو نیست)', price:830000, ids:['shanbalileh','darchin','zanjabil','badrangbooyeh'], infoId:'shanbalileh', useRealPack:false },
      { id:'cp-fitness', group:'wellness', title:'بسته تناسب اندام', badge:'🔥 لاغری و وزن', desc:'زیره سبز + زنجبیل + نعناع + رازیانه — نوشیدنی‌های معطر بدون شکر کنار رژیم و تحرک', price:770000, ids:['zirehsabz','zanjabil','nana','raziyaneh'], infoId:'zirehsabz', useRealPack:false },
      { id:'cp-freshness', group:'wellness', title:'بسته سلامت عمومی و نشاط', badge:'❤️ قلب و نشاط', desc:'بیدمشک + زنجبیل + هل + بهارنارنج — عرقیات خوش‌عطر برای نشاط و رفع خستگی روزمره', price:900000, ids:['bidmeshk','zanjabil','hel','baharnarenj'], infoId:'bidmeshk', useRealPack:false },
      { id:'cp-cold-throat', group:'wellness', title:'بسته فصل سرما و مراقبت گلو', badge:'🌬️ تنفس و گلو', desc:'آویشن + زنجبیل + دارچین + گل ختمی — نوشیدنی سنتی فصل سرد و تسکین خشکی گلو', price:830000, ids:['avishan','zanjabil','darchin','golkhatmi'], infoId:'avishan', useRealPack:false },
      { id:'cp-women', group:'wellness', title:'بسته بانوان', badge:'🌺 سلامت بانوان', desc:'رازیانه + زنجبیل + بادرنجبویه + بهارنارنج — همراه سنتی آرامش و کاهش تنش (با رعایت هشدارها)', price:780000, ids:['raziyaneh','zanjabil','badrangbooyeh','baharnarenj'], infoId:'raziyaneh', useRealPack:false },
      // --- دسته‌بندی فصلی ---
      { id:'cp-spring', group:'seasonal', title:'پیشنهاد فصل بهار (طراوت)', badge:'🌸 بهار', desc:'کاسنی + شاه‌تره + بهارنارنج + بیدمشک — طراوت و تنوع نوشیدنی‌های بهاری', price:800000, ids:['kasni','shatereh','baharnarenj','bidmeshk'], infoId:'bidmeshk', useRealPack:false },
      { id:'cp-summer', group:'seasonal', title:'پیشنهاد فصل تابستان (خنکی)', badge:'☀️ تابستان', desc:'گلاب ممتاز + بیدمشک + کاسنی + سکنجبین — نوشیدنی‌های خنک روزهای گرم تابستان', price:1060000, ids:['golab-momtaz','bidmeshk','kasni','sharbat-sekanjabin'], infoId:'sharbat-sekanjabin', useRealPack:false },
      { id:'cp-autumn', group:'seasonal', title:'پیشنهاد فصل پاییز', badge:'🍂 پاییز', desc:'زنجبیل + دارچین + آویشن + گل ختمی — نوشیدنی‌های گرم و ملایم برای روزهای خنک پاییز', price:830000, ids:['zanjabil','darchin','avishan','golkhatmi'], infoId:'golkhatmi', useRealPack:false },
      { id:'cp-winter', group:'seasonal', title:'پیشنهاد فصل زمستان', badge:'❄️ زمستان', desc:'زنجبیل + دارچین + هل + آویشن — عرقیات معطر و گرم سنتی فصل سرد', price:910000, ids:['zanjabil','darchin','hel','avishan'], infoId:'zanjabil', useRealPack:false },
      // --- دسته‌بندی روزانه ---
      { id:'cp-morning', group:'timing', title:'پیشنهاد صبحگاهی', badge:'🌅 صبحگاهی', desc:'زنجبیل + هل + دارچین + بیدمشک — نوشیدنی معطر و ایجاد حس طراوت در شروع روز', price:910000, ids:['zanjabil','hel','darchin','bidmeshk'], infoId:'hel', useRealPack:false },
      { id:'cp-noon', group:'timing', title:'پیشنهاد ظهرانه (پس از غذا)', badge:'☀️ ظهرانه', desc:'نعناع + زیره سبز + رازیانه + زنیان — همراه سنتی وعده ناهار برای کمک به هضم و کاهش نفخ', price:750000, ids:['nana','zirehsabz','raziyaneh','zeniyan'], infoId:'nana', useRealPack:false },
      { id:'cp-evening', group:'timing', title:'پیشنهاد عصرانه', badge:'🌇 عصرانه', desc:'بادرنجبویه + بهارنارنج + گلاب ممتاز + بیدمشک — نوشیدنی معطر و آرامش‌بخش عصرگاهی', price:970000, ids:['badrangbooyeh','baharnarenj','golab-momtaz','bidmeshk'], infoId:'golab-momtaz', useRealPack:false },
      { id:'cp-night', group:'timing', title:'پیشنهاد شبانه', badge:'🌙 شبانه', desc:'بهارنارنج + بادرنجبویه + اسطوخودوس + سنبل‌الطیب — همراه سنتی آرامش پیش از خواب', price:800000, ids:['baharnarenj','badrangbooyeh','ostokhodoos','sonbol'], infoId:'sonbol', useRealPack:false },
      { id:'cp-eco', group:'timing', title:'بسته اقتصادی روزانه و سفره', badge:'🎁 ۱۶۰,۰۰۰ ت صرفه‌جویی', desc:'۱ گلاب ممتاز + ۱ بیدمشک + ۱ نعناع + ۱ آبلیمو درجه ۲ — پرمصرف‌ترین‌های روزانه سفره', price:900000, origPrice:1060000, ids:['pack-ekhtesadi'], infoId:'pack-ekhtesadi', useRealPack:true }
    ];

    const VERIFIED_PLANTS = [
      { id:'p-damask', name:'گل محمدی', latin:'Rosa × damascena', img:WIKI.damask, temp:'معتدل / مرکب‌القوا', note:'منبع گلاب کاشان، غنچه و گل خشک محمدی.', related:['golab-ala','golab-momtaz','ghoncheh-30','gol-khoshk-20'] },
      { id:'p-chicory', name:'گیاه کاسنی', latin:'Cichorium intybus', img:WIKI.chicory, temp:'سرد و تر', note:'منبع عرق کاسنی؛ محبوب در ترکیب با شاتره.', related:['kasni','majoon-kabed'] },
      { id:'p-fumitory', name:'گیاه شاتره', latin:'Fumaria officinalis', img:WIKI.fumitory, temp:'سرد و خشک', note:'منبع عرق شاتره؛ نوشیدنی خنک فصل گرم.', related:['shatereh','kasni'] },
      { id:'p-milkthistle', name:'خارمریم', latin:'Silybum marianum', img:WIKI.milkThistle, temp:'گرم و خشک (عرق ملایم)', note:'منبع عرق خارمریم (سیلیمارین غیرفرّار است).', related:['kharmaryam'] },
      { id:'p-mint', name:'نعناع', latin:'Mentha × piperita', img:WIKI.mint, temp:'گرم و خشک', note:'منبع عرق نعناع و نعناع فلفلی حاوی رایحه منتول.', related:['nana','nanafelfeli'] },
      { id:'p-ajwain', name:'زنیان', latin:'Trachyspermum ammi', img:WIKI.ajwain, temp:'بسیار گرم و خشک', note:'منبع عرق زنیان حاوی رایحه تیمول.', related:['zeniyan'] },
      { id:'p-yarrow', name:'بومادران (هزاربرگ)', latin:'Achillea millefolium', img:WIKI.yarrow, temp:'گرم و خشک', note:'منبع عرق بومادران (در بارداری ممنوع).', related:['boomadaran'] },
      { id:'p-nettle', name:'گزنه', latin:'Urtica dioica', img:WIKI.nettle, temp:'گرم و خشک', note:'منبع عرق گزنه؛ رایج در ترکیب با بوقناق.', related:['gazneh','majoon-ghand'] },
      { id:'p-tribulus', name:'خارخاسک', latin:'Tribulus terrestris', img:WIKI.tribulus, temp:'گرم و خشک', note:'منبع عرق خارخاسک (مصرف دوره‌ای).', related:['kharkhasak'] },
      { id:'p-camelthorn', name:'خارشتر', latin:'Alhagi pseudalhagi', img:WIKI.camelthorn, temp:'گرم و خشک', note:'منبع عرق خارشتر؛ سنتی همراه عسل.', related:['kharshotor'] },
      { id:'p-orange', name:'شکوفه نارنج', latin:'Citrus aurantium', img:WIKI.orangeBlossom, temp:'گرم و خشک', note:'منبع عرق بهارنارنج خالص و خوش‌عطر.', related:['baharnarenj'] },
      { id:'p-pussywillow', name:'بیدمشک', latin:'Salix aegyptiaca', img:WIKI.pussyWillow, temp:'سرد و تر', note:'منبع عرق بیدمشک؛ خوش‌عطر و آرام‌بخش سنتی بهاری.', related:['bidmeshk'] },
      { id:'p-willow', name:'بید سفید', latin:'Salix alba', img:WIKI.willow, temp:'سرد و تر', note:'منبع عرق بید خنک‌کننده فصل گرم.', related:['bid'] },
      { id:'p-aloe', name:'آلوئه‌ورا', latin:'Aloe vera', img:WIKI.aloe, temp:'معتدل / مرطوب', note:'منبع عرق آلوئه‌ورا مناسب مصرف سبک و اسپری پوست.', related:['aloevera'] },
      { id:'p-lavender', name:'اسطوخودوس', latin:'Lavandula angustifolia', img:WIKI.lavender, temp:'گرم و خشک', note:'منبع عرق اسطوخودوس برای آرامش شبانه.', related:['ostokhodoos'] },
      { id:'p-lemonbalm', name:'بادرنجبویه', latin:'Melissa officinalis', img:WIKI.lemonBalm, temp:'گرم و خشک', note:'منبع عرق بادرنجبویه با رایحه ملایم لیمو.', related:['badrangbooyeh'] },
      { id:'p-borage', name:'گل‌گاوزبان ایرانی', latin:'Echium amoenum', img:WIKI.borage, temp:'گرم و تر', note:'منبع عرق گل‌گاوزبان سنتی ایرانی.', related:['golgavzaban'] },
      { id:'p-ginger', name:'زنجبیل', latin:'Zingiber officinale', img:WIKI.ginger, temp:'بسیار گرم و خشک', note:'منبع عرق زنجبیل گرمابخش فصل سرد.', related:['zanjabil'] },
      { id:'p-cinnamon', name:'دارچین', latin:'Cinnamomum verum', img:WIKI.cinnamon, temp:'گرم و خشک', note:'منبع عرق دارچین معطر و گرمابخش.', related:['darchin'] },
      { id:'p-cardamom', name:'هل سبز', latin:'Elettaria cardamomum', img:WIKI.cardamom, temp:'گرم و خشک', note:'منبع عرق هل بسیار معطر مناسب چای و دسر.', related:['hel'] },
      { id:'p-fennel', name:'رازیانه', latin:'Foeniculum vulgare', img:WIKI.fennel, temp:'گرم و خشک', note:'منبع عرق رازیانه؛ محبوب برای بانوان و گوارش.', related:['raziyaneh'] },
      { id:'p-thyme', name:'آویشن', latin:'Thymus vulgaris', img:WIKI.thyme, temp:'گرم و خشک', note:'منبع عرق آویشن معطر برای فصل سرد و نفخ.', related:['avishan'] },
      { id:'p-burdock', name:'باباآدم', latin:'Arctium lappa', img:WIKI.burdock, temp:'سرد و خشک', note:'منبع عرق باباآدم خنک‌کننده سنتی.', related:['babaadam'] },
      { id:'p-saffron', name:'گل زعفران', latin:'Crocus sativus', img:WIKI.saffron, temp:'گرم و خشک', note:'ماده معطر شربت مجلسی گلاب زعفران.', related:['sharbat-golab'] }
    ];

    // Comprehensive 4-Mizaj Profiles from مزاج شناسی.docx
    const MIZAJ_PROFILES = {
      safra: {
        title: 'صفراوی (گرم و خشک)',
        element: '🔥 نماد آتش در طب سنتی',
        physical: 'تمایل به احساس گرمی، تشنگی بیشتر، خشکی دهان یا پوست، خواب سبک‌تر و تحمل کمتر هوای گرم.',
        behavior: 'سرعت تصمیم‌گیری بالا، قدرت شروع پروژه، نتیجه‌محور، رقابت‌جو و صریح در ارتباط.',
        strengths: 'شروع‌کنندگی قوی، مدیریت بحران، پیگیری هدف و جسارت در ایده‌پردازی.',
        challenges: 'عجله در تصمیم‌گیری، بی‌حوصلگی در کارهای تکراری و نادیده گرفتن استراحت.',
        lifestyle: 'تغذیه متعادل با سبزیجات تازه، خیار، کاهو، غلات کامل و پرهیز از افراط در ادویه تند؛ خواب منظم، شنا و پیاده‌روی.',
        recommendedIds: ['kasni','shatereh','bid','golkhatmi','sharbat-sekanjabin','ablimoo-1']
      },
      dam: {
        title: 'دموی (گرم و تر)',
        element: '🌬️ نماد هوا در طب سنتی',
        physical: 'احساس گرمی و انرژی بدنی بالا، تعریق بیشتر، اندام متناسب یا پرتر و خواب نسبتاً خوب.',
        behavior: 'اجتماعی، معاشرتی، خونگرم، علاقه‌مند به کار گروهی و باانرژی در جمع.',
        strengths: 'شبکه‌سازی، انگیزه‌بخشی، کار تیمی، سخنرانی و ارتباط‌گیری مؤثر.',
        challenges: 'پراکندگی توجه، پذیرش مسئولیت بیش از ظرفیت و تصمیم‌گیری هیجانی.',
        lifestyle: 'کنترل حجم وعده‌ها، مصرف سبزیجات و میوه کامل، کاهش قند و نمک؛ پیاده‌روی تند، شنا و ورزش گروهی.',
        recommendedIds: ['kasni','shatereh','bidmeshk','abghooreh','serkeh-sib','baharnarenj']
      },
      balgham: {
        title: 'بلغمی (سرد و تر)',
        element: '💧 نماد آب در طب سنتی',
        physical: 'تمایل به احساس سردی، خواب عمیق‌تر و طولانی‌تر، تمایل به کم‌تحرکی یا افزایش وزن.',
        behavior: 'آرام، صبور، سازگار، با ثبات رفتاری و مناسب برای اجرای پیوسته برنامه‌ها.',
        strengths: 'صبوری، همکاری گروهی، وفاداری به برنامه و پیگیری مستمر کارها.',
        challenges: 'تعلل در شروع کار، دشواری در تغییر عادت و کاهش انگیزه در محیط پرتنش.',
        lifestyle: 'پروتئین کافی، کاهش شیرینی و غذاهای فوق‌فرآوری‌شده، تنظیم ساعت بیداری با نور روز و پیاده‌روی/تمرین مقاومتی منظم.',
        recommendedIds: ['zanjabil','darchin','avishan','zirehsabz','zeniyan','nana','kakooti','hel']
      },
      soda: {
        title: 'سوداوی (سرد و خشک)',
        element: '🌍 نماد خاک در طب سنتی',
        physical: 'حساسیت به سرما، تمایل به خشکی پوست یا یبوست و خواب سبک یا منقطع.',
        behavior: 'تفکر عمیق و تحلیلی، توجه بالا به جزئیات، منظم، محتاط و مسئولیت‌پذیر.',
        strengths: 'تحلیل مسائل پیچیده، کنترل کیفیت، مستندسازی، پژوهش و یادگیری عمیق.',
        challenges: 'کمال‌گرایی، تعلل در تصمیم‌گیری، نگرانی درباره آینده و سخت‌گیری به خود.',
        lifestyle: 'غذاهای تازه و متنوع، روغن زیتون، مغزها در حد متعادل، کاهش کافئین عصرگاهی، نور روز، یوگا و پیاده‌روی.',
        recommendedIds: ['golgavzaban','badrangbooyeh','baharnarenj','ostokhodoos','golab-ala','bidmeshk','nastaran']
      },
      motadel: {
        title: 'معتدل (متعادل)',
        element: '⚖️ تعادل نسبی کیفیت‌ها',
        physical: 'تعادل نسبی در گرمی/سردی و تری/خشکی بدون غلبه شدید یک کیفیت.',
        behavior: 'انعطاف‌پذیری در شرایط مختلف و تعادل بین سرعت عمل و دقت.',
        strengths: 'سازگاری با محیط‌های کاری متنوع و حفظ ثبات انرژی.',
        challenges: 'حفظ تعادل هنگام تغییر فصل یا فشار کاری بالا.',
        lifestyle: 'انتخاب نوشیدنی‌ها متناسب با فصل سال، خواب منظم، فعالیت بدنی ۱۵۰ دقیقه در هفته و تغذیه متنوع.',
        recommendedIds: ['golab-momtaz','bidmeshk','baharnarenj','chehelgiyah','chay-miveh','sharbat-sekanjabin']
      }
    };

    const FAQS = [
      { q:'تفاوت عرق تقطیری با دمنوش یا کپسول گیاهی چیست؟', a:'در تقطیر با بخار آب، عمدتاً اسانس‌های فرّار معطر وارد عرق می‌شوند و ترکیبات سنگین غیرفرّار (مثل فیبر اینولین، سیلیمارین یا ویتامین‌های محلول در چربی) منتقل نمی‌شوند. به همین دلیل عرقیات نوشیدنی‌های سنتی ملایم هستند و جایگزین دارو یا مکمل استاندارد نیستند.' },
      { q:'چرا جعبه کادویی ۴ عددی با گل خشک فعال نمی‌شود؟', a:'این جعبه اختصاصی ۴ بطری ۱ لیتری طراحی شده است و فقط با انتخاب حداقل ۴ بطری ۱ لیتری (به ازای هر ۴ بطری یک جعبه) فعال می‌شود.' },
      { q:'فرایند ثبت سفارش، بارگذاری رسید و پیگیری چگونه است؟', a:'پس از انتخاب محصولات، در صفحه سبد خرید مبلغ را کارت‌به‌کارت کرده و تصویر یا PDF رسید را بارگذاری می‌کنید. کد پیگیری آنی (RYH-...) صادر می‌شود و در همین مرورگر ذخیره می‌گردد تا هر زمان از بخش «پیگیری سفارش» وضعیت آن را ببینید.' },
      { q:'چرا نام برند «کاشان» است ولی تحویل در تهران انجام می‌شود؟', a:'گلاب و تمام عرقیات به‌صورت مستقیم در کارگاه‌های سنتی کاشان تقطیر و بسته‌بندی می‌شوند و برای تحویل سریع‌تر و کاهش هزینه ارسال، انبار پخش و تحویل حضوری در تهران (شهرک غرب / سعادت‌آباد) مستقر است.' },
      { q:'آیا عرقیات گیاهی الکل دارند؟ (توضیح شفاف درباره فرایند تقطیر)', a:'عرقیات ما با تقطیر بخار آبِ گیاه تازه تولید می‌شوند؛ در این فرایند نه تخمیر الکلی رخ می‌دهد و نه اتانول (الکل خوراکی) افزوده می‌شود. نکته دقیق: در برخی روش‌های سنتیِ دیگر، گیاه را پیش از تقطیر می‌خیسانند؛ آن روش (که روش ما نیست) می‌تواند ردیاب ناچیزی از الکل‌های طبیعی از جمله متانول ایجاد کند. پاسخ قطعی و مستند برای هر محصول، گزارش آزمایشگاه معتبر است؛ برای دریافت آن با پشتیبانی هماهنگ کنید. توصیه عمومی: خرید از تولیدکننده معتبر، نگهداری در جای خنک و دور از نور، و خودداری از مصرف بطری‌های مانده، بادکرده یا تغییر بو داده.' },
      { q:'شرایط تحویل سفارش و هزینه ارسال چیست؟', a:'تحویل حضوری در تهران (شهرک غرب / سعادت‌آباد) انجام می‌شود و ارسال پستی به تمامی نقاط تهران با هزینه ارسال بر عهده مشتری فراهم است.' }
    ];

    /* =========================================================================
       6. DYNAMIC SEO SCHEMA INJECTION (PRODUCT + FAQPAGE)
       ========================================================================= */
    function injectDynamicSchemas() {
      // شمارنده‌ها از خود CATALOG محاسبه می‌شوند (نه عدد ثابت در متن)
      const inStockCount = CATALOG.filter(p => p.inStock).length;
      const totalCount = CATALOG.length;
      const isl = document.getElementById('instock-count-label');
      if (isl) isl.textContent = Utils.faNum(inStockCount);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', `عرقیات اصیل کاشان با شناسنامه و شفافیت؛ ${Utils.faNum(inStockCount)} محصول موجود از ${Utils.faNum(totalCount)} قلم، راهنمای علمی کبد چرب و مصرف ایمن، آزمون مزاج‌شناسی و پیگیری آنلاین سفارش.`);
      const productGraph = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'محصولات گلاب و عرقیات ریحان کاشان',
        'numberOfItems': CATALOG.filter(p => p.inStock).length,
        'itemListElement': CATALOG.filter(p => p.inStock).map((p, idx) => ({
          '@type': 'ListItem',
          'position': idx + 1,
          'item': {
            '@type': 'Product',
            'name': p.name,
            'description': p.summary,
            'image': p.wikiImg || DRIVE_PACK_PRIMARY,
            'brand': { '@type': 'Brand', 'name': 'ریحان کاشان' },
            'offers': {
              '@type': 'Offer',
              'price': String(p.price * 10),
              'priceCurrency': 'IRR',
              'availability': 'https://schema.org/InStock'
            }
          }
        }))
      };
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': FAQS.map(f => ({
          '@type': 'Question',
          'name': f.q,
          'acceptedAnswer': { '@type': 'Answer', 'text': f.a }
        }))
      };
      [productGraph, faqSchema].forEach(obj => {
        const s = document.createElement('script');
        s.type = 'application/ld+json';
        s.textContent = JSON.stringify(obj);
        document.head.appendChild(s);
      });
    }

    /* =========================================================================
       7. DARK MODE THEME CONTROLLER
       ========================================================================= */
    const ThemeUI = {
      init() {
        const saved = localStorage.getItem(THEME_KEY) || 'light';
        this.apply(saved);
      },
      apply(mode) {
        document.documentElement.setAttribute('data-theme', mode);
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) btn.textContent = mode === 'dark' ? '☀️' : '🌙';
        if (typeof TarrowRamp !== 'undefined' && TarrowRamp.initialized) TarrowRamp.applyLookTheme(TarrowRamp.shownIdx);
      },
      toggle() {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const next = cur === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        this.apply(next);
        Utils.toast(next === 'dark' ? 'حالت شب فعال شد' : 'حالت روز فعال شد');
      }
    };

    /* =========================================================================
       7.5 GLOBAL EDITORIAL MOOD CONTROLLER (6 BOTANICAL MOODS ACROSS ALL PAGES)
       ========================================================================= */
    const MOOD_KEY = 'reyhan-kashan-mood-v1';
    const SITE_MOODS = [
      { id: 'rose',       label: 'رز کاشان',      color: '#BE123C', leaf1: '#059669', leaf2: '#e11d48', lookIdx: 0 },
      { id: 'sage',       label: 'کاسنی و کبد',   color: '#047857', leaf1: '#047857', leaf2: '#10b981', lookIdx: 1 },
      { id: 'lavender',   label: 'آرامش یاسی',    color: '#6D28D9', leaf1: '#7c3aed', leaf2: '#db2777', lookIdx: 2 },
      { id: 'mint',       label: 'نعناع و گوارش', color: '#0F766E', leaf1: '#0d9488', leaf2: '#10b981', lookIdx: 3 },
      { id: 'linen',      label: 'کتان و کلیه',   color: '#8C621B', leaf1: '#b45309', leaf2: '#059669', lookIdx: 4 },
      { id: 'terracotta', label: 'سفال و دارچین', color: '#874839', leaf1: '#874839', leaf2: '#b45309', lookIdx: 5 }
    ];

    const SiteMood = {
      current: 'rose',
      manualLocked: false,
      init() {
        try {
          const saved = JSON.parse(localStorage.getItem(MOOD_KEY) || 'null');
          if (saved && saved.id && SITE_MOODS.some(m => m.id === saved.id)) {
            this.current = saved.id;
            this.manualLocked = !!saved.locked;
          }
        } catch (e) {}
        this.apply(this.current, false);
      },
      apply(id, persist = false) {
        if (!SITE_MOODS.some(m => m.id === id)) id = 'rose';
        this.current = id;
        document.documentElement.setAttribute('data-mood', id);
        const m = SITE_MOODS.find(x => x.id === id);

        // هماهنگ‌سازی رنگ گلبرگ‌ها و برگ‌های شناور پس‌زمینه با تم فعال
        if (m) {
          document.querySelectorAll('.ambient-leaf path').forEach((pathEl, idx) => {
            pathEl.setAttribute('fill', idx % 2 === 0 ? m.leaf1 : m.leaf2);
          });
        }
        if (persist) {
          try { localStorage.setItem(MOOD_KEY, JSON.stringify({ id: this.current, locked: this.manualLocked })); } catch (e) {}
        }
      },
      moodForCategory(cat) {
        const map = {
          'مغز، آرامش و خواب': 'lavender',
          'معده و گوارش': 'mint',
          'کبد، صفرا و پوست': 'sage',
          'تنفس و گلو': 'terracotta',
          'کلیه، قند و متابولیسم': 'mint',
          'گلاب و شربت‌ها': 'rose',
          'سرکه، آبغوره و آبلیمو': 'linen',
          'دمنوش، گل خشک و بسته': 'rose'
        };
        return map[cat] || 'sage';
      },
      moodForGoal(goal) {
        const map = {
          'مغز، آرامش و خواب': 'lavender',
          'معده و گوارش': 'mint',
          'کبد و صفرا': 'sage',
          'کلیه و مجاری ادراری': 'mint',
          'قلب و نشاط': 'rose',
          'تنفس و گلو': 'terracotta',
          'پوست و مو': 'rose',
          'مفاصل و عضلات': 'terracotta',
          'سلامت بانوان': 'rose',
          'قند خون و متابولیسم': 'sage',
          'لاغری و کنترل وزن': 'terracotta',
          'افزایش اشتها و وزن': 'linen'
        };
        return map[goal] || 'sage';
      },
      moodForMizaj(profileKey) {
        const map = { safra: 'sage', dam: 'rose', balgham: 'terracotta', soda: 'lavender', motadel: 'mint' };
        return map[profileKey] || 'linen';
      },
      applyForPage(page) {
        if (this.manualLocked) return;
        if (page === 'home') {
          const lk = (typeof TarrowRamp !== 'undefined' && TRW_LOOKS[TarrowRamp.shownIdx]) ? TRW_LOOKS[TarrowRamp.shownIdx] : TRW_LOOKS[0];
          this.apply(lk.moodKey || 'rose', false);
        } else if (page === 'store') {
          if (StoreUI.needs && StoreUI.needs.length) this.apply(this.moodForGoal(StoreUI.needs[StoreUI.needs.length - 1]), false);
          else this.apply(StoreUI.category !== 'همه' ? this.moodForCategory(StoreUI.category) : 'sage', false);
        } else if (page === 'mizaj') {
          const pk = MizajApp.state.lastResult && !MizajApp.state.lastResult.insufficientData ? MizajApp.state.lastResult.profileKey : '';
          this.apply(this.moodForMizaj(pk), false);
        } else if (page === 'encyclopedia') {
          if (EncycUI.subTab === 'brochures' && EncycUI.need && EncycUI.need !== 'همه') {
            this.apply(this.moodForGoal(EncycUI.need), false);
          } else {
            const tabMap = { brochures: 'mint' };
            this.apply(tabMap[EncycUI.subTab] || 'mint', false);
          }
        } else if (page === 'cart') {
          this.apply('rose', false);
        } else if (page === 'support') {
          this.apply('linen', false);
        }
      }
    };



    /* =========================================================================
       7.8 LIKES / BOOKMARKS, CINEMATIC PHOTO CARD & SHARED-ELEMENT DETAIL VIEW
       ========================================================================= */
    const LIKES_KEY = 'reyhan-kashan-likes-v1';
    const CLOUD_URL = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=1200&q=68';

    const Likes = {
      set: new Set(),
      load() {
        try { this.set = new Set(JSON.parse(localStorage.getItem(LIKES_KEY) || '[]')); } catch (e) {}
        this.syncBadge();
      },
      syncBadge() {
        const b = document.getElementById('nav-likes-badge');
        if (!b) return;
        const c = this.set.size;
        b.textContent = Utils.faNum(c);
        b.classList.toggle('hidden', c === 0);
      },
      toggle(id, btn, e) {
        if (e) e.stopPropagation();
        const p = CATALOG.find(x => x.id === id);
        if (this.set.has(id)) this.set.delete(id); else this.set.add(id);
        try { localStorage.setItem(LIKES_KEY, JSON.stringify([...this.set])); } catch (err) {}
        const liked = this.set.has(id);
        this.syncBadge();
        document.querySelectorAll(`[data-like-id="${id}"]`).forEach(el => {
          el.classList.toggle('liked', liked);
          const path = el.querySelector('path');
          if (path) path.setAttribute('fill', liked ? 'currentColor' : 'none');
        });
        if (liked && btn) {
          const r = btn.getBoundingClientRect();
          MotionFX.haptic('pop');
          MotionFX.petalBurst(r.left + r.width / 2, r.top + r.height / 2, 5);
        }
        if (p) Utils.toast(liked ? `❤️ «${p.name}» به نشان‌شده‌ها اضافه شد` : `«${p.name}» از نشان‌شده‌ها حذف شد`);
        if (StoreUI.likedOnly) StoreUI.render();
        if (EncycUI.likedOnly) EncycUI.renderBrochures();
        if (typeof AeroDetailCtrl !== 'undefined' && DetailView.isOpen()) AeroDetailCtrl.syncCartAndLikes();
        if (Modal.activeId === 'likes-modal') Modal.openLikes();
      }
    };

    function renderPhotoCardAction(p, qty) {
      if (qty > 0) {
        return `
          <div class="p-qty-stepper" onclick="event.stopPropagation();">
            <button type="button" class="p-qty-btn" aria-label="افزایش تعداد ${Utils.esc(p.name)}" onclick="event.stopPropagation(); Cart.changeQty('${p.id}', 1, this);">+</button>
            <span class="p-qty-num">${Utils.faNum(qty)}</span>
            <button type="button" class="p-qty-btn ${qty === 1 ? 'is-del' : ''}" aria-label="${qty === 1 ? 'حذف' : 'کاهش تعداد'} ${Utils.esc(p.name)}" onclick="event.stopPropagation(); Cart.changeQty('${p.id}', -1, this);">${qty === 1 ? '×' : '−'}</button>
          </div>
        `;
      }
      return `<button type="button" class="p-quick-add" onclick="event.stopPropagation(); Cart.changeQty('${p.id}', 1, this);">+ سبد</button>`;
    }

    function renderPhotoCard(p, idx = 0) {
      const isGolabGroup = p.id === 'golab-ala';
      const liked = isGolabGroup ? GOLAB_VARIANT_IDS.some(id => Likes.set.has(id)) : Likes.set.has(p.id);
      const qty = isGolabGroup
        ? GOLAB_VARIANT_IDS.reduce((s, id) => s + (Cart.data.items[id] || 0), 0)
        : (Cart.data.items[p.id] || 0);
      const displayTitle = isGolabGroup ? 'گلاب کاشان (گل محمدی)' : p.name;
      const remote = p.wikiImg || Media.packSrc();
      const local = wikiLocal(remote);
      const fallback = SVG.bottleDataUri(displayTitle, p.vol);
      const tapFx = MotionFX.tapTypeFor(p.id, idx);
      const priceHtml = isGolabGroup
        ? `از ۲۵۰٬۰۰۰ <span>ت • ۳ مدل (اعلا/ممتاز/معمولی)</span>`
        : (p.inStock ? `${Utils.faNum(p.price)} <span>ت / ${Utils.esc(p.vol)} • موجود</span>` : `<span>معرفی دانشنامه‌ای</span>`);
      const actionHtml = isGolabGroup
        ? `<button type="button" class="p-quick-add ${qty > 0 ? 'in-cart' : ''}" onclick="event.stopPropagation(); DetailView.open('golab-ala', this.closest('.p-card'))">${qty > 0 ? `✓ ${Utils.faNum(qty)} عدد • انتخاب مدل` : 'انتخاب از ۳ مدل 🌹'}</button>`
        : (p.inStock ? renderPhotoCardAction(p, qty) : `<span style="font-size:11px; color:rgba(255,255,255,.82);">ناموجود</span>`);

      return `
        <article class="p-card scroll-zoom ${qty > 0 ? 'selected' : ''} ${!p.inStock ? 'out-of-stock' : ''}" data-card-id="${p.id}" data-tap="${tapFx}" onclick="DetailView.open('${p.id}', this)">
          <img class="p-card-img scroll-zoom-img" src="${local}" alt="${Utils.esc(displayTitle)}" loading="lazy" decoding="async"
               onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${remote}';}else{this.onerror=null;this.src='${fallback}';}" />
          <div class="p-card-grad"></div>
          <div class="p-price-pill">${priceHtml}</div>
          <button type="button" class="p-heart-btn ${liked ? 'liked' : ''}" data-like-id="${p.id}" aria-label="پسندیدن ${Utils.esc(displayTitle)}" onclick="Likes.toggle('${p.id}', this, event)">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="${liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <div class="p-card-info">
            <div class="p-card-title">${Utils.esc(displayTitle)}</div>
            <div class="p-card-area">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
              <span>${isGolabGroup ? '۳ درجه عیار • ' : ''}${Utils.esc(p.tempLabel)}</span>
            </div>
            <div class="p-card-meta" data-quick-wrap="${p.id}">${actionHtml}</div>
          </div>
        </article>
      `;
    }

    const TRW_DRIVE_LABELS = {
      'golab-ala': '1yq7qcDLF5ffKE6vX_2Y4ppjuhIOISgtK',
      'golab-momtaz': '1m1EdFFVnfSPciDz-KMFv8ppeP5611k3G',
      'golab-mamooli': '1xCVTfb7RFfAithQxpNM0JnMjAL1b5mJV',
      'sharbat-golab': '122WUbXLRrfkSY9MV4HPtmKeBUdQD3pWo',
      'sharbat-sekanjabin': '1YJX6QsWqJPq2UN-T9-Ta0DbDbtKEWsby',
      'kasni': '1PH5h8zb-BuWJSeOQNSRS_dnAtbzLpANV',
      'shatereh': '1AV2YpqbkPufDfJ-JUU_nk8AMW7DUWVb2',
      'kharmaryam': '13syv8wwoGGJlgQGYh-Y3ljiwvaVr-kkL',
      'majoon-kabed': '1wxF7-8tGnHPv6h5F445scWVVfg6Fd5_J',
      'bidmeshk': '1g3yNwaoyOEJpDmD5qHax0ZXy8ZQOz8lP',
      'baharnarenj': '1VO0Xu-CRUcigsc7oTiiMVxj2MKh7hykX',
      'nastaran': '19L084t9joRIYDMXKPYVX-WEpTZmK7zRa',
      'ostokhodoos': '1hvTGka5gftUcXChZFHk-cRnas4B_1dVw',
      'badrangbooyeh': '1F2JSa3bEmEvDztaa5QR37Xi1k3RGSm7f',
      'golgavzaban': '1QdUDQtwZJx41yifl02bsiR3_B0mupuiK',
      'sonbol': '1mBcKA-Dr5mLv8Q7JjM9IEDPbZLML9-Yb',
      'nanafelfeli': '1_eZoljPhriG2XWcj0rLfpau9UA3MavGi',
      'chehelgiyah': '1lICO0FBtISEsqXh1DtRPrxmBz8aRh4IV',
      'zeniyan': '1SVXiyHU02S8wvX9J8JaMaclM3Nh6CLpv',
      'zirehsabz': '1HCFDKdmRy0qUxyMZ8PdloDMvrieZaOn4',
      'hel': '1_TYnC2jn0uufvI7bM00y4Le_cB4XNrux',
      'avishan': '1rgnn-zAX9q2SZtj8nJTgbUW_pw7yxLHW',
      'zanjabil': '1Hckf4OcEuD0oqLOl_S_YLssL_u90UqDa',
      'darchin': '10D-bYu_mZj5P9wftfJlVEcSuUQseUXJQ',
      'pooneh': '1X54rcDMqXuLaZxU2xwrZvmUCVcglLied',
      'kakooti': '1v1d9XTy4OLONJx_BbqfCRVr4ewYw7VLY',
      'serkeh-sib': '1VasK7z4n4igOynHC4gbMUMJv3IM7f9em',
      'serkeh-angoor': '1BPuHemUFx1l8NjEunB-ZHQ6VQiDJ1eBo',
      'abghooreh': '1kI4A1uKr-USzYBnnZP4rDtdvFolwVkR3',
      'serkeh-khorma': '1ib7N91eBAIWHzM-GiRZHt9TCYaQf5PLR',
      'raziyaneh': '1AmdyUI79q3I-BlLHtOEEV8ajoCl6vGEB',
      'kharshotor': '1dD2Z0LjDHY9YGZHMGwL5r67TKt9fm1Mg',
      'booghnagh': '1Q_uqbjNKw5dDlMNL2x5ugtHPRJ8cZRmy',
      'majoon-ghand': '186G2e_TOfVBB0Kvc2aXjQQkZFpMTVMZG',
      'gazneh': '1o7PoRVZQBE4OZr3FMGSdjsqXxgtPJOUe',
      'aloevera': '1WELWa4ry8h2TkZLxcAtakbxyjvx5D8JN',
      'babaadam': '1AWSlKKVb2qavh-S6Q8Xw5TQ7tmbBDJri',
      'bid': '1LaBV_uEvSQkWMgnni0Fu_ubtF8d_rpzV',
      'shevid': '1aDuHZLkCDot5ATXar269kS9SBPB8y_YG',
      'shirinbayan': '1a4cOxGN1dE5QLf5J3t-5yTBLg3-s8wKj',
      'boomadaran': '1wXHdTrZJJXmvPx8snenoelGBbPAhsI5q',
      'golkhatmi': '1PVdw9snr1_JobWPgMz9e2SofuFzj_rPk',
      'tarooneh': '1QFYMlIifVb61Tv6Z0GDehB4utpvW7Zq9',
      'kiyalak': '1IAmEkJSjSN6JI4BzH6js6KvbTxdvlFsn',
      'shanbalileh': '169yyeaEJLH8n0heLkej0_0gKbF4Ea8_Y',
      'yonjeh': '1oqMsvFTC9V9eESKCNa78Q5SZuLKLmNKm',
      'nana': '13lr-EXsJK42S8GWZ18KYAwjsv9jnxxJ7',
      'zirehsiyah': '1LruHzUeWnZVlTUFPfesrCF-v8QYpchJc',
      'kharkhasak': '13eF-AuzoG_M9iDzYGeiO0o_8X06JpXsB',
      'karafs': '1M7_qlwGL7cGpuSVdhMn9Ta3_2C7F5YlS',
      'serkeh-golabi': '1skxeThLy01ir4BzuHd82kJYtJNriSLGK',
      'ablimoo-1': '1fjVGaH5CFjyBwg1-PYkW4jI9Kyx4wqnY',
      'ablimoo-2': '1RtW4XJSGJo5yYvlC8hFWeFJ-pphDBBqD',
      'chay-miveh': '1-peBrw23W4263fxh4b4HzzmdPJKYdgn-',
      'ghoncheh-30': '1W9m02fI2i8hPlll8WiSAEt1LHOxI_3Eb',
      'gol-khoshk-20': '16Upy6nrenLhh1pWb8sV1v8pfho9_McFX'
    };

    const LabelProcessor = {
      cache: new Map(),
      pending: new Map(),
      hslToHex(h, s, l) {
        h = ((h % 360) + 360) % 360;
        s = Math.max(0, Math.min(1, s));
        l = Math.max(0, Math.min(1, l));
        const c = (1 - Math.abs(2 * l - 1)) * s;
        const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
        const m = l - c / 2;
        let r = 0, g = 0, b = 0;
        if (h < 60)      { r = c; g = x; b = 0; }
        else if (h < 120){ r = x; g = c; b = 0; }
        else if (h < 180){ r = 0; g = c; b = x; }
        else if (h < 240){ r = 0; g = x; b = c; }
        else if (h < 300){ r = x; g = 0; b = c; }
        else             { r = c; g = 0; b = x; }
        const toH = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
        return `#${toH(r)}${toH(g)}${toH(b)}`;
      },
      rgbToHsl(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const l = (max + min) / 2;
        if (max === min) return [0, 0, l];
        const d = max - min;
        const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        let h = 0;
        if (max === r) h = ((g - b) / d + (g < b ? 6 : 0));
        else if (max === g) h = ((b - r) / d + 2);
        else h = ((r - g) / d + 4);
        return [h * 60, s, l];
      },
      buildThemeFromHS(h, s) {
        const sat = Math.max(0.28, Math.min(0.68, s));
        const ink = this.hslToHex(h, Math.min(0.54, sat * 0.88), 0.15);
        return {
          bgA:    this.hslToHex(h, Math.min(0.56, Math.max(0.28, sat * 0.78)), 0.64),
          bgB:    this.hslToHex(h, Math.min(0.46, Math.max(0.22, sat * 0.60)), 0.89),
          bgDeep: this.hslToHex(h, Math.min(0.60, Math.max(0.32, sat * 0.82)), 0.43),
          glow:   this.hslToHex(h, Math.min(0.42, sat * 0.52), 0.96),
          ink,
          sub:    this.hslToHex(h, Math.min(0.42, sat * 0.68), 0.31),
          esp:    this.hslToHex(h, Math.min(0.56, Math.max(0.28, sat * 0.88)), 0.17),
          gold:   this.hslToHex((h + 16) % 360, 0.78, 0.76),
          burnt:  this.hslToHex(h, Math.min(0.66, Math.max(0.38, sat * 0.96)), 0.38),
          tip:    this.hslToHex(h, Math.min(0.64, Math.max(0.36, sat * 0.92)), 0.56),
          pale:   this.hslToHex(h, 0.44, 0.95),
          sh:     this.hslToHex(h, 0.54, 0.16),
          disc:   this.hslToHex(h, 0.30, 0.95),
          keyInk: ink,
          hexS:   this.hslToHex(h, Math.min(0.54, sat * 0.88), 0.20)
        };
      },
      loadCorsImage(url) {
        return new Promise((resolve, reject) => {
          const im = new Image();
          im.crossOrigin = 'anonymous';
          im.referrerPolicy = 'no-referrer';
          let settled = false;
          const timer = setTimeout(() => { if (!settled) { settled = true; reject(new Error('timeout')); } }, 5000);
          im.onload = () => { if (!settled) { settled = true; clearTimeout(timer); resolve(im); } };
          im.onerror = () => { if (!settled) { settled = true; clearTimeout(timer); reject(new Error('load failed')); } };
          im.src = url;
        });
      },
      processCanvas(im) {
        const maxH = 780;
        const scale = Math.min(1, maxH / Math.max(1, im.naturalHeight || im.height));
        const W = Math.max(1, Math.round((im.naturalWidth || im.width) * scale));
        const H = Math.max(1, Math.round((im.naturalHeight || im.height) * scale));
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(im, 0, 0, W, H);

        const imgData = ctx.getImageData(0, 0, W, H);
        const d = imgData.data;

        // 1. Inspect 4 corners to see if label has an opaque rectangular white/light background
        const cornerPts = [
          [2, 2], [W - 3, 2], [2, H - 3], [W - 3, H - 3],
          [5, 5], [W - 6, 5], [5, H - 6], [W - 6, H - 6]
        ];
        let maxCornerAlpha = 0, bgR = 0, bgG = 0, bgB = 0, bgCnt = 0;
        for (const [cx, cy] of cornerPts) {
          if (cx < 0 || cy < 0 || cx >= W || cy >= H) continue;
          const o = (cy * W + cx) * 4;
          if (d[o + 3] > maxCornerAlpha) maxCornerAlpha = d[o + 3];
          if (d[o + 3] >= 45) {
            bgR += d[o]; bgG += d[o + 1]; bgB += d[o + 2]; bgCnt++;
          }
        }

        if (maxCornerAlpha >= 45 && bgCnt > 0) {
          bgR /= bgCnt; bgG /= bgCnt; bgB /= bgCnt;
          const bgLum = (bgR + bgG + bgB) / 3;
          const bgSat = Math.max(bgR, bgG, bgB) - Math.min(bgR, bgG, bgB);
          // Connected-component edge flood-fill ONLY on light studio backgrounds (never touches interior white!)
          if (bgLum > 200 && bgSat < 50) {
            const total = W * H;
            const visited = new Uint8Array(total);
            const queue = new Int32Array(total);
            let head = 0, tail = 0;

            const isBg = (idx) => {
              const o = idx * 4;
              const a = d[o + 3];
              if (a < 35) return true;
              const r = d[o], g = d[o + 1], b = d[o + 2];
              const dr = r - bgR, dg = g - bgG, db = b - bgB;
              if (dr * dr + dg * dg + db * db < 2304) return true; // dist < 48
              const lum = (r + g + b) / 3;
              const sat = Math.max(r, g, b) - Math.min(r, g, b);
              return lum > 224 && sat < 34;
            };

            const pushIf = (x, y) => {
              const idx = y * W + x;
              if (!visited[idx] && isBg(idx)) {
                visited[idx] = 1;
                queue[tail++] = idx;
              }
            };
            for (let x = 0; x < W; x++) { pushIf(x, 0); pushIf(x, H - 1); }
            for (let y = 1; y < H - 1; y++) { pushIf(0, y); pushIf(W - 1, y); }

            while (head < tail) {
              const idx = queue[head++];
              d[idx * 4 + 3] = 0;
              const x = idx % W;
              const y = (idx - x) / W;
              if (x > 0)     pushIf(x - 1, y);
              if (x < W - 1) pushIf(x + 1, y);
              if (y > 0)     pushIf(x, y - 1);
              if (y < H - 1) pushIf(x, y + 1);
            }

            // 1-pixel anti-aliased fringe defringe pass to eliminate white border halo
            for (let y = 1; y < H - 1; y++) {
              const row = y * W;
              for (let x = 1; x < W - 1; x++) {
                const idx = row + x;
                if (visited[idx]) continue;
                if (visited[idx - 1] || visited[idx + 1] || visited[idx - W] || visited[idx + W]) {
                  const o = idx * 4;
                  const r = d[o], g = d[o + 1], b = d[o + 2];
                  const lum = (r + g + b) / 3;
                  const sat = Math.max(r, g, b) - Math.min(r, g, b);
                  if (lum > 188 && sat < 44) {
                    const soft = Math.max(0, Math.min(255, Math.round((245 - lum) * 3.6)));
                    if (soft < d[o + 3]) d[o + 3] = soft;
                  }
                }
              }
            }
            ctx.putImageData(imgData, 0, 0);
          }
        }

        // 2. Find tight foreground bounding box & extract exact dominant border hue
        let minX = W, minY = H, maxX = 0, maxY = 0;
        for (let y = 0; y < H; y += 2) {
          const row = y * W;
          for (let x = 0; x < W; x += 2) {
            if (d[(row + x) * 4 + 3] > 28) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
        if (maxX <= minX || maxY <= minY) { minX = 0; minY = 0; maxX = W - 1; maxY = H - 1; }

        const bw = Math.max(1, maxX - minX);
        const bh = Math.max(1, maxY - minY);
        const bins = new Float64Array(36);
        const rSum = new Float64Array(36);
        const gSum = new Float64Array(36);
        const bSum = new Float64Array(36);

        for (let y = minY; y <= maxY; y += 3) {
          const row = y * W;
          const ny = (y - minY) / bh;
          for (let x = minX; x <= maxX; x += 3) {
            const o = (row + x) * 4;
            if (d[o + 3] < 210) continue;
            const r = d[o], g = d[o + 1], b = d[o + 2];
            const [h, s, l] = this.rgbToHsl(r, g, b);
            // Ignore cream/white paper (l > 0.63) & dark ink (l < 0.13) & neutral grays (s < 0.22)
            if (s < 0.22 || l > 0.63 || l < 0.13) continue;
            const nx = (x - minX) / bw;
            const edgeDist = Math.min(nx, 1 - nx, ny, 1 - ny);
            const wt = (edgeDist < 0.14 ? 3.5 : 1.0) * Math.pow(s, 1.5);
            const bi = Math.floor(h / 10) % 36;
            bins[bi] += wt;
            rSum[bi] += r * wt;
            gSum[bi] += g * wt;
            bSum[bi] += b * wt;
          }
        }

        let bestBin = 0, bestScore = -1;
        for (let i = 0; i < 36; i++) {
          const sc = bins[(i + 35) % 36] * 0.3 + bins[i] + bins[(i + 1) % 36] * 0.3;
          if (sc > bestScore) { bestScore = sc; bestBin = i; }
        }

        let theme = null;
        if (bins[bestBin] > 0) {
          const avgR = rSum[bestBin] / bins[bestBin];
          const avgG = gSum[bestBin] / bins[bestBin];
          const avgB = bSum[bestBin] / bins[bestBin];
          const [h, s] = this.rgbToHsl(avgR, avgG, avgB);
          theme = this.buildThemeFromHS(h, s);
        }

        // 3. Tight-crop to transparent die-cut PNG with 4px breathing pad
        const pad = 4;
        const sx = Math.max(0, minX - pad);
        const sy = Math.max(0, minY - pad);
        const sw = Math.min(W - sx, (maxX - minX) + pad * 2 + 2);
        const sh = Math.min(H - sy, (maxY - minY) + pad * 2 + 2);
        const out = document.createElement('canvas');
        out.width = sw;
        out.height = sh;
        out.getContext('2d').drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
        return { src: out.toDataURL('image/png'), theme, isLabel: true, cutoutDone: true };
      },
      process(p) {
        if (!p) return Promise.resolve(null);
        const did = TRW_DRIVE_LABELS[p.id];
        if (!did) return Promise.resolve(null);
        if (this.cache.has(p.id)) return Promise.resolve(this.cache.get(p.id));
        if (this.pending.has(p.id)) return this.pending.get(p.id);

        const localUrl = `labels/${p.id}.webp`;
        const urls = [
          localUrl,
          `https://lh3.googleusercontent.com/d/${did}=w560`,
          `https://lh3.googleusercontent.com/d/${did}=s900`
        ];
        const prom = (async () => {
          for (const u of urls) {
            try {
              const im = await this.loadCorsImage(u);
              const res = this.processCanvas(im);
              this.cache.set(p.id, res);
              this.syncActiveTheme(p.id, res.theme);
              return res;
            } catch (e) { /* try next */ }
          }
          // Fallback to local WebP directly if canvas processing fails
          const fb = { src: localUrl, theme: null, isLabel: true, cutoutDone: false };
          this.cache.set(p.id, fb);
          return fb;
        })().finally(() => this.pending.delete(p.id));

        this.pending.set(p.id, prom);
        return prom;
      },
      syncActiveTheme(prodId, theme) {
        if (!theme) return;
        if (typeof AeroHomeCtrl !== 'undefined' && AeroHomeCtrl.current()?.id === prodId) {
          applyAeroTheme(AeroHomeCtrl.stageEl, theme, false);
        }
        if (typeof AeroDetailCtrl !== 'undefined'
            && document.getElementById('detail-overlay')?.classList.contains('open')
            && AeroDetailCtrl.current()?.id === prodId) {
          applyAeroTheme(AeroDetailCtrl.stageEl, theme, false);
        }
      },
      preloadIds(ids) {
        const list = (ids || []).map(id => CATALOG.find(x => x.id === id)).filter(p => p && TRW_DRIVE_LABELS[p.id] && !this.cache.has(p.id));
        let idx = 0;
        const worker = async () => {
          while (idx < list.length) {
            const p = list[idx++];
            await this.process(p);
          }
        };
        worker(); if (!NetSpeed.isSlow()) worker();
      }
    };

    const LabelMedia = {
      hasLabel(id) { return !!TRW_DRIVE_LABELS[id]; },
      primary(p) {
        if (!p) return Media.packSrc();
        const cached = LabelProcessor.cache.get(p.id);
        if (cached && cached.src) return cached.src;
        const did = TRW_DRIVE_LABELS[p.id];
        if (did) return `labels/${p.id}.webp`;
        return wikiLocal(p.wikiImg || Media.packSrc());
      },
      bind(imgEl, p, cardEl = null) {
        if (!imgEl || !p) return;
        const did = TRW_DRIVE_LABELS[p.id];
        const remoteWiki = p.wikiImg || Media.packSrc();
        const localWiki = wikiLocal(remoteWiki);
        const svgFb = SVG.bottleDataUri(p.name, p.vol);
        imgEl.referrerPolicy = 'no-referrer';
        imgEl.alt = p.name;
        imgEl.dataset.step = '';
        imgEl.dataset.pid = p.id;
        imgEl.classList.remove('is-fallback-cutout');

        const setMode = (isLbl) => {
          imgEl.classList.toggle('is-label-img', isLbl);
          if (cardEl) {
            cardEl.classList.toggle('is-label-mode', isLbl);
            cardEl.classList.toggle('is-photo-mode', !isLbl);
          }
        };

        if (did) {
          setMode(true);
          const cached = LabelProcessor.cache.get(p.id);
          if (cached && cached.src) {
            imgEl.classList.remove('is-label-loading');
            imgEl.classList.toggle('is-fallback-cutout', !cached.cutoutDone);
            imgEl.onerror = null;
            imgEl.src = cached.src;
            return;
          }
          // Subtle transition while die-cut PNG prepares, with safety reveal so image never stays invisible
          imgEl.classList.add('is-label-loading');
          const safetyReveal = setTimeout(() => imgEl.classList.remove('is-label-loading'), 2400);
          LabelProcessor.process(p).then((res) => {
            clearTimeout(safetyReveal);
            if (imgEl.dataset.pid !== p.id) return;
            if (res && res.src) {
              imgEl.classList.toggle('is-fallback-cutout', !res.cutoutDone);
              imgEl.onerror = function() {
                if (!this.dataset.step) {
                  this.dataset.step = '1';
                  this.src = `https://drive.google.com/thumbnail?id=${did}&sz=w440`;
                } else if (this.dataset.step === '1') {
                  this.dataset.step = '2';
                  this.classList.remove('is-fallback-cutout');
                  setMode(false);
                  this.src = localWiki;
                } else if (this.dataset.step === '2') {
                  this.dataset.step = '3';
                  this.src = remoteWiki;
                } else {
                  this.onerror = null;
                  this.src = svgFb;
                }
              };
              imgEl.onload = () => imgEl.classList.remove('is-label-loading');
              imgEl.src = res.src;
              if (imgEl.complete) imgEl.classList.remove('is-label-loading');
            } else {
              imgEl.classList.remove('is-label-loading');
              setMode(false);
              imgEl.src = localWiki;
            }
          });
        } else {
          imgEl.classList.remove('is-label-loading');
          setMode(false);
          imgEl.onerror = function() {
            if (!this.dataset.step) {
              this.dataset.step = '1';
              this.src = remoteWiki;
            } else {
              this.onerror = null;
              this.src = svgFb;
            }
          };
          imgEl.src = localWiki;
        }
      }
    };

    const AD_THEMES = {
      glacier:   { bgA:'#89A8C2', bgB:'#E1ECF5', bgDeep:'#5C7E9E', glow:'#F1F8FD', ink:'#14293D', sub:'#32526E', esp:'#14293D', gold:'#99C8F0', burnt:'#4C6E8F', tip:'#6BA8DE', pale:'#ECF4FB', sh:'#14293D', disc:'#E9F1F8', keyInk:'#14293D', hexS:'#14293D' },
      aqua:      { bgA:'#5FB4B8', bgB:'#D8F2F3', bgDeep:'#2F848A', glow:'#EEFCFC', ink:'#0E3236', sub:'#265C61', esp:'#0E3236', gold:'#72EBE5', burnt:'#196B70', tip:'#35C4C0', pale:'#E6F9FA', sh:'#0E3236', disc:'#E5F6F7', keyInk:'#0E3236', hexS:'#0E3236' },
      emerald:   { bgA:'#4E9F78', bgB:'#D8F2E4', bgDeep:'#266F4D', glow:'#ECFAF2', ink:'#0E2F1F', sub:'#295942', esp:'#0E2F1F', gold:'#8AE6B3', burnt:'#1F6E48', tip:'#3BC47F', pale:'#E8F8EF', sh:'#0E2F1F', disc:'#E6F5EC', keyInk:'#0E2F1F', hexS:'#0E2F1F' },
      voltDark:  { bgA:'#222B26', bgB:'#3D4B43', bgDeep:'#121815', glow:'#52645A', ink:'#F1F5EE', sub:'#B4C4BA', esp:'#161E19', gold:'#C8F04A', burnt:'#C8F04A', tip:'#C8F04A', pale:'#E2F5A2', sh:'#000000', disc:'#EBF0E8', keyInk:'#161E19', hexS:'#C8F04A' },
      saffron:   { bgA:'#DF9E52', bgB:'#F9E4C4', bgDeep:'#B57126', glow:'#FFF4E0', ink:'#3A210B', sub:'#6E431C', esp:'#3A210B', gold:'#F7C96E', burnt:'#B84E14', tip:'#F2A23C', pale:'#FDF0DB', sh:'#5C320E', disc:'#F8EFE3', keyInk:'#3A210B', hexS:'#3A210B' },
      ember:     { bgA:'#D68258', bgB:'#F8DCD0', bgDeep:'#A8522A', glow:'#FFF0E8', ink:'#36180B', sub:'#68341E', esp:'#3B1A0D', gold:'#F7BA82', burnt:'#A63E18', tip:'#E67A45', pale:'#FCECE4', sh:'#59200A', disc:'#F6ECE7', keyInk:'#36180B', hexS:'#3B1A0D' },
      coral:     { bgA:'#CF7363', bgB:'#F7DBD5', bgDeep:'#A14435', glow:'#FFF0EC', ink:'#3F1510', sub:'#702E24', esp:'#3F1510', gold:'#F7B2A3', burnt:'#9E3324', tip:'#DF6E5C', pale:'#FCECE8', sh:'#5E1B12', disc:'#F7ECE9', keyInk:'#3F1510', hexS:'#3F1510' },
      rose:      { bgA:'#DE8CA6', bgB:'#F9DCE5', bgDeep:'#BA5E7C', glow:'#FFF0F5', ink:'#471527', sub:'#78334C', esp:'#471527', gold:'#F7A8C0', burnt:'#C94D72', tip:'#E67396', pale:'#FDEAF0', sh:'#6B1F3A', disc:'#FBEFF3', keyInk:'#471527', hexS:'#471527' },
      burgundy:  { bgA:'#AE4F68', bgB:'#ECBAC7', bgDeep:'#852B43', glow:'#F9E0E7', ink:'#380C18', sub:'#611F31', esp:'#380C18', gold:'#F3C0C8', burnt:'#6E1B31', tip:'#DA687F', pale:'#F6DCE3', sh:'#470B1C', disc:'#F6E8EC', keyInk:'#380C18', hexS:'#380C18' },
      lavender:  { bgA:'#9D8AD8', bgB:'#E6DDF7', bgDeep:'#755EC0', glow:'#F5F0FF', ink:'#261A4D', sub:'#4A3A78', esp:'#261A4D', gold:'#CAB8F5', burnt:'#6447B8', tip:'#9378E0', pale:'#F0EBFC', sh:'#261A4D', disc:'#F0EBF9', keyInk:'#261A4D', hexS:'#261A4D' },
      navyDark:  { bgA:'#4F6EA8', bgB:'#DCE6F8', bgDeep:'#2B4478', glow:'#F0F5FF', ink:'#132242', sub:'#314978', esp:'#132242', gold:'#B8D2FF', burnt:'#2C4B8A', tip:'#5E84CC', pale:'#EDF3FF', sh:'#132242', disc:'#EBF0FA', keyInk:'#132242', hexS:'#132242' },
      olive:     { bgA:'#9FA467', bgB:'#ECEED2', bgDeep:'#747A3C', glow:'#F8F9EB', ink:'#272A0E', sub:'#4C5222', esp:'#272A0E', gold:'#DCE098', burnt:'#586122', tip:'#8E9844', pale:'#F5F6E4', sh:'#2F330F', disc:'#F1F2E4', keyInk:'#272A0E', hexS:'#272A0E' },
      panda:     { bgA:'#A9A9A9', bgB:'#EFEFEF', bgDeep:'#858585', glow:'#FFFFFF', ink:'#151515', sub:'#444444', esp:'#151515', gold:'#E6E6E6', burnt:'#151515', tip:'#5A5A5A', pale:'#F4F4F4', sh:'#111111', disc:'#F2F2F2', keyInk:'#151515', hexS:'#151515' }
    };

    const AD_THEME_KEYS = Object.keys(AD_THEMES);
    function getAeroThemeForProduct(p, idx = 0) {
      if (!p) return AD_THEMES.emerald;
      // 1. Always prefer the EXACT color palette extracted directly from this product's real label!
      const live = LabelProcessor.cache.get(p.id);
      if (live && live.theme) return live.theme;

      // 2. Content-accurate botanical & temperament palette for every product
      const byId = {
        'golab-ala': 'rose', 'golab-momtaz': 'rose', 'golab-mamooli': 'burgundy',
        'sharbat-golab': 'saffron', 'sharbat-sekanjabin': 'emerald',
        'kasni': 'glacier', 'shatereh': 'emerald', 'kharmaryam': 'lavender',
        'babaadam': 'olive', 'majoon-kabed': 'emerald', 'bid': 'aqua', 'aloevera': 'emerald',
        'nana': 'emerald', 'nanafelfeli': 'aqua', 'zeniyan': 'ember', 'chehelgiyah': 'olive',
        'zirehsabz': 'olive', 'zirehsiyah': 'olive', 'zanjabil': 'saffron', 'pooneh': 'emerald',
        'kakooti': 'olive', 'avishan': 'olive', 'shirinbayan': 'ember', 'raziyaneh': 'saffron',
        'boomadaran': 'olive', 'shevid': 'emerald', 'yonjeh': 'emerald', 'hel': 'emerald',
        'bidmeshk': 'aqua', 'baharnarenj': 'saffron', 'ostokhodoos': 'lavender', 'badrangbooyeh': 'emerald',
        'sonbol': 'lavender', 'golgavzaban': 'lavender', 'tarooneh': 'saffron', 'kiyalak': 'coral',
        'nastaran': 'rose', 'golkhatmi': 'lavender',
        'kharkhasak': 'aqua', 'kharshotor': 'olive', 'gazneh': 'emerald', 'booghnagh': 'aqua',
        'majoon-ghand': 'emerald', 'shanbalileh': 'olive', 'karafs': 'emerald', 'darchin': 'ember',
        'abghooreh': 'olive', 'serkeh-sib': 'coral', 'serkeh-angoor': 'burgundy', 'serkeh-golabi': 'saffron',
        'serkeh-khorma': 'ember', 'ablimoo-1': 'saffron', 'ablimoo-2': 'olive',
        'chay-miveh': 'burgundy', 'ghoncheh-30': 'rose', 'gol-khoshk-20': 'rose',
        'pack-ekhtesadi': 'rose'
      };
      if (byId[p.id]) return AD_THEMES[byId[p.id]];
      const byCat = {
        'مغز، آرامش و خواب': 'lavender',
        'معده و گوارش': 'emerald',
        'کبد، صفرا و پوست': 'emerald',
        'تنفس و گلو': 'saffron',
        'کلیه، قند و متابولیسم': 'aqua',
        'گلاب و شربت‌ها': 'rose',
        'سرکه، آبغوره و آبلیمو': 'saffron',
        'دمنوش، گل خشک و بسته': 'rose'
      };
      return AD_THEMES[byCat[p.cat] || AD_THEME_KEYS[idx % AD_THEME_KEYS.length]];
    }

    function applyAeroTheme(stageEl, theme, instant = false) {
      if (!stageEl || !theme) return;
      if (instant) stageEl.classList.add('notr');
      Object.entries(theme).forEach(([k, v]) => stageEl.style.setProperty('--ad-' + k, v));
      if (stageEl.id === 'ad-home-stage' && theme.bgB) {
        document.documentElement.style.setProperty('--home-nav-bg', `color-mix(in srgb, ${theme.bgB} 88%, rgba(255,255,255,0.65))`);
      }
      if (instant) {
        void stageEl.offsetWidth;
        stageEl.classList.remove('notr');
      }
    }

    function animateMaskText(el, nextText) {
      if (!el) return;
      if (MotionFX.reduced()) { el.textContent = nextText; return; }
      el.animate([
        { transform: 'translateY(0%)', opacity: 1 },
        { transform: 'translateY(-100%)', opacity: 0 }
      ], { duration: 220, easing: 'ease-in', fill: 'forwards' }).onfinish = () => {
        el.textContent = nextText;
        el.animate([
          { transform: 'translateY(100%)', opacity: 0 },
          { transform: 'translateY(0%)', opacity: 1 }
        ], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
      };
    }

    function buildGiantWords(container, text, animateIn = true) {
      if (!container) return;
      const words = String(text || '').trim().split(/\s+/);
      const html = words.map(w => `<span class="w"><span class="ch">${Utils.esc(w)}</span></span>`).join('<span style="display:inline-block;width:.28em;"></span>');
      const runIn = () => {
        container.innerHTML = html;
        if (!animateIn || MotionFX.reduced()) return;
        container.querySelectorAll('.ch').forEach((ch, idx) => {
          ch.animate([
            { transform: 'translateY(108%)', opacity: 0 },
            { transform: 'translateY(0%)', opacity: 1 }
          ], { duration: 760, delay: idx * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
        });
      };
      const old = container.querySelectorAll('.ch');
      if (old.length && animateIn && !MotionFX.reduced()) {
        let done = 0;
        old.forEach((ch, idx) => {
          ch.animate([
            { transform: 'translateY(0%)', opacity: 1 },
            { transform: 'translateY(108%)', opacity: 0 }
          ], { duration: 260, delay: idx * 24, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }).onfinish = () => {
            if (++done === old.length) runIn();
          };
        });
      } else {
        runIn();
      }
    }

    function launchBezierFlyer(fromEl, toEl, imgSrc, onLand) {
      if (!fromEl || !toEl || MotionFX.reduced()) { if (onLand) onLand(); return; }
      const fr = fromEl.getBoundingClientRect();
      const tr = toEl.getBoundingClientRect();
      const flyer = document.createElement('div');
      const isLabelFly = fromEl.classList.contains('is-label-mode');
      flyer.className = 'ad-flyer' + (isLabelFly ? ' is-label-flyer' : '');
      flyer.style.left = fr.left + 'px';
      flyer.style.top = fr.top + 'px';
      flyer.style.width = fr.width + 'px';
      flyer.style.height = fr.height + 'px';
      flyer.innerHTML = `<img src="${imgSrc}" alt="" />`;
      document.body.appendChild(flyer);

      const sx = fr.left, sy = fr.top;
      const ex = tr.left + tr.width / 2 - fr.width / 2;
      const ey = tr.top + tr.height / 2 - fr.height / 2;
      const cx = (sx + ex) / 2 + (ex - sx) * 0.1;
      const cy = Math.min(sy, ey) - 140;

      const frames = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const u = 1 - t;
        const x = u * u * sx + 2 * u * t * cx + t * t * ex;
        const y = u * u * sy + 2 * u * t * cy + t * t * ey;
        const sc = 1 - 0.88 * t;
        const rot = -18 * t;
        const op = t > 0.9 ? Math.max(0, (1 - t) / 0.1) : 1;
        frames.push({ transform: `translate3d(${(x - sx).toFixed(1)}px, ${(y - sy).toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`, opacity: op });
      }
      flyer.animate(frames, { duration: 860, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' }).onfinish = () => {
        flyer.remove();
        toEl.animate([
          { transform: 'scale(1,1)' },
          { transform: 'scale(1.28,0.8)' },
          { transform: 'scale(0.9,1.1)' },
          { transform: 'scale(1,1)' }
        ], { duration: 480, easing: 'ease-out' });
        if (onLand) onLand();
      };
    }

    function createAeroController(cfg) {
      return {
        items: [],
        idx: 0,
        busy: false,
        queued: null,
        autoTimer: null,
        mx: 0, my: 0, tx: 0, ty: 0,
        rafId: null,
        stageEl: null,
        init(items, startIdx = 0) {
          this.items = items;
          this.idx = Math.max(0, Math.min(items.length - 1, startIdx));
          this.stageEl = document.getElementById(cfg.stageId);
          this.buildTrack();
          this.renderCurrent(true);
          this.bindParallaxAndFloat();
          this.bindSwipe();
          if (cfg.autoplay) this.startAuto();
        },
        p(name) { return document.getElementById(cfg.prefix + '-' + name); },
        current() { return this.items[this.idx]; },
        imgFor(p) { return LabelMedia.primary(p); },
        buildTrack() {
          const track = this.p('track');
          const pill = this.p('pill');
          if (!track || !pill) return;
          track.querySelectorAll('.ad-thumb').forEach(el => el.remove());
          const newDots = new Set(['shatereh', 'serkeh-sib', 'golab-ala', 'bidmeshk', 'sharbat-golab', 'kasni']);
          this.items.forEach((p, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ad-thumb' + (i === this.idx ? ' active' : '');
            btn.setAttribute('aria-label', p.name);
            btn.onclick = () => { this.stopAuto(); this.go(i); };
            if (newDots.has(p.id)) {
              const dot = document.createElement('span');
              dot.className = 'ad-new-dot';
              btn.appendChild(dot);
            }
            const disc = document.createElement('div');
            disc.className = 'ad-thumb-disc';
            const img = document.createElement('img');
            img.loading = 'lazy';
            LabelMedia.bind(img, p);
            disc.appendChild(img);
            btn.appendChild(disc);
            track.appendChild(btn);
          });
          requestAnimationFrame(() => this.positionRail());
        },
        positionRail() {
          const rail = this.p('rail');
          const track = this.p('track');
          const pill = this.p('pill');
          if (!rail || !track || !pill) return;
          const thumbs = track.querySelectorAll('.ad-thumb');
          const active = thumbs[this.idx];
          if (!active) return;
          thumbs.forEach((t, i) => t.classList.toggle('active', i === this.idx));
          const thumbW = active.offsetWidth || (window.innerWidth <= 820 ? 52 : 68);
          const gap = 16;
          const center = this.idx * (thumbW + gap) + thumbW / 2;
          const pillW = pill.offsetWidth || thumbW;
          pill.style.transform = `translateX(${(center - pillW / 2).toFixed(1)}px)`;
          const view = rail.clientWidth || Math.min(640, window.innerWidth - 110);
          const totalW = this.items.length * thumbW + Math.max(0, this.items.length - 1) * gap;
          const maxShift = Math.max(0, totalW - view);
          const shift = Math.max(0, Math.min(maxShift, center - view / 2));
          track.style.transform = `translateX(${-shift.toFixed(1)}px)`;
        },
        renderCurrent(instant = false) {
          const p = this.current();
          if (!p) return;
          const spec = ProductSpec.get(p);
          const theme = getAeroThemeForProduct(p, this.idx);
          applyAeroTheme(this.stageEl, theme, instant);

          const numStr = Utils.faNum(this.idx + 1).padStart(2, '۰');
          const priceStr = p.inStock ? `${Utils.faNum(p.price)} ت` : 'دانشنامه‌ای';

          const av = this.p('avatar');
          if (av) LabelMedia.bind(av, p);
          const pt = this.p('price-top');
          if (pt) pt.textContent = priceStr;
          const pp = this.p('price-pill');
          if (pp) pp.textContent = p.inStock ? `${Utils.faNum(p.price)} تومان` : 'معرفی دانشنامه‌ای';

          const len = this.items.length;
          const prevP = len > 1 ? this.items[(this.idx - 1 + len) % len] : null;
          const nextP = len > 1 ? this.items[(this.idx + 1) % len] : null;
          const prevEl = this.p('peek-prev');
          const nextEl = this.p('peek-next');
          if (prevEl) {
            if (prevP) { prevEl.classList.remove('hidden'); LabelMedia.bind(this.p('peek-prev-img'), prevP); }
            else prevEl.classList.add('hidden');
          }
          if (nextEl) {
            if (nextP) { nextEl.classList.remove('hidden'); LabelMedia.bind(this.p('peek-next-img'), nextP); }
            else nextEl.classList.add('hidden');
          }

          const simList = this.p('similar-list');
          if (simList) {
            const sims = getSimilarProducts(p, 5);
            simList.innerHTML = '';
            sims.forEach(({ item, idx }) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'ad-sim-item';
              btn.onclick = () => { this.go(idx); if (typeof DetailView !== 'undefined') DetailView.currentId = item.id; };
              const img = document.createElement('img');
              LabelMedia.bind(img, item);
              const sp = document.createElement('span');
              sp.textContent = item.name;
              btn.appendChild(img);
              btn.appendChild(sp);
              simList.appendChild(btn);
            });
          }

          if (instant) {
            if (this.p('num')) this.p('num').textContent = numStr;
            if (this.p('name')) this.p('name').textContent = p.name;
            if (this.p('sub')) this.p('sub').textContent = `${p.cat} · ${p.tempLabel}`;
          } else {
            animateMaskText(this.p('num'), numStr);
            animateMaskText(this.p('name'), p.name);
            animateMaskText(this.p('sub'), `${p.cat} · ${p.tempLabel}`);
          }

          if (this.p('f1')) this.p('f1').textContent = p.tempLabel;
          if (this.p('f2')) this.p('f2').textContent = spec.processType.slice(0, 22);
          if (this.p('f3')) this.p('f3').textContent = p.vol;
          if (this.p('vol-tag')) this.p('vol-tag').textContent = cfg.prefix === 'adh' ? `${p.vol} • مشاهده جزئیات` : p.vol;
          if (this.p('desc')) this.p('desc').textContent = p.summary;

          const varBox = this.p('variant-picker');
          if (varBox) {
            if (GOLAB_VARIANT_IDS.includes(p.id)) {
              varBox.classList.remove('hidden');
              varBox.innerHTML = `
                <div class="ad-var-head">🌹 انتخاب مدل گلاب گل محمدی (۳ درجه عیار):</div>
                <div class="ad-var-grid">
                  ${GOLAB_VARIANTS_META.map(v => {
                    const vp = CATALOG.find(x => x.id === v.id);
                    const vIdx = CATALOG.findIndex(x => x.id === v.id);
                    const vQty = Cart.data.items[v.id] || 0;
                    const isAct = p.id === v.id;
                    return `<button type="button" class="ad-var-btn ${isAct ? 'active' : ''}" onclick="AeroDetailCtrl.go(${vIdx}); DetailView.currentId='${v.id}';">
                      <strong>${v.grade}</strong>
                      <span>${Utils.faNum(vp ? vp.price : 0)} تومان</span>
                      <small>${vQty > 0 ? `✓ ${Utils.faNum(vQty)} در سبد` : v.tag}</small>
                    </button>`;
                  }).join('')}
                </div>
              `;
            } else {
              varBox.classList.add('hidden');
              varBox.innerHTML = '';
            }
          }

          const tagsRow = this.p('tags-row');
          const tagRes = this.p('tag-results');
          this._activeTagKey = '';
          if (tagRes) { tagRes.classList.add('hidden'); tagRes.innerHTML = ''; }
          if (tagsRow) {
            const isColdLbl = /سرد/.test(p.tempLabel || '');
            const tempKey = (p.warm > 0 && p.moist < 0) ? 'safra'
              : (p.warm > 0 && p.moist >= 0) ? 'dam'
              : ((p.warm < 0 && p.moist > 0) || (p.warm === 0 && p.moist > 0 && isColdLbl)) ? 'balgham'
              : (p.warm < 0 && p.moist <= 0) ? 'soda' : 'mild';
            const tempCount = CATALOG.filter(x => !GOLAB_HIDDEN_CARDS.has(x.id) && matchesTempFilter(x, tempKey)).length;
            const chips = [
              `<button type="button" class="ad-tag-chip is-clickable" data-tag-key="temp:${tempKey}" onclick="DetailView.selectTag('temp', '${tempKey}', '${Utils.escJs(p.tempLabel)}')"><span>⚖️ ${Utils.esc(p.tempLabel)}</span><span class="ad-tag-cnt">${Utils.faNum(tempCount)}</span></button>`,
              ...(p.tags || []).map(t => {
                const cnt = CATALOG.filter(x => (x.tags || []).includes(t)).length;
                return `<button type="button" class="ad-tag-chip is-clickable" data-tag-key="goal:${Utils.esc(t)}" onclick="DetailView.selectTag('goal', '${Utils.escJs(t)}', '${Utils.escJs(t)}')"><span>🌿 ${Utils.esc(t)}</span><span class="ad-tag-cnt">${Utils.faNum(cnt)}</span></button>`;
              })
            ];
            tagsRow.innerHTML = chips.join('');
          }
          const usageVal = this.p('usage-val');
          if (usageVal) usageVal.textContent = spec.howToUse;

          // Populate single-layer scientific passport accordions directly inside #detail-overlay
          const passAcc = this.p('passport-accordions');
          if (passAcc) {
            const evAcc = spec.scientificEvidence
              ? `<details class="acc ad-pass-acc">
                  <summary><span>🔬 شواهد و دیدگاه علمی</span><span class="acc-chev">▾</span></summary>
                  <div class="acc-body">${Utils.esc(spec.scientificEvidence)}</div>
                </details>` : '';
            passAcc.innerHTML = `
              <details class="acc ad-pass-acc">
                <summary><span>🌿 خواص سنتی و روش‌های سرو</span><span class="acc-chev">▾</span></summary>
                <div class="acc-body stack-sm">
                  <div>${Utils.esc(spec.propertiesUse)}</div>
                  <div><strong>🍵 روش‌های سرو:</strong> ${Utils.esc(spec.servingWays)}</div>
                  <div><strong>❄️ شرایط نگهداری:</strong> ${Utils.esc(spec.storage)}</div>
                </div>
              </details>
              ${evAcc}
              <details class="acc ad-pass-acc is-caution">
                <summary><span>⚠️ هشدارهای بارداری، تداخل دارویی و منع مصرف</span><span class="acc-chev">▾</span></summary>
                <div class="acc-body">${Utils.esc(spec.cautions)}</div>
              </details>
            `;
          }
          const encBtn = this.p('inline-enc-btn');
          if (encBtn) encBtn.onclick = () => EncycUI.openProductInEncyclopedia(p.id);
          const pdfBtn = this.p('inline-pdf-btn');
          if (pdfBtn) pdfBtn.onclick = () => PrintService.printProductPassport(p.id);
          const copyBtn = this.p('inline-copy-btn');
          if (copyBtn) {
            const directUrl = `${window.location.origin + window.location.pathname}#/store/${p.id}`;
            copyBtn.onclick = () => Utils.copy(directUrl, 'لینک مستقیم محصول کپی شد');
          }
          const mbPrice = this.p('mb-price');
          if (mbPrice) mbPrice.textContent = `${Utils.faNum(p.price)} تومان`;
          const mbVol = this.p('mb-vol');
          if (mbVol) mbVol.textContent = p.vol;

          const mainImg = this.p('main-img');
          const visualCard = this.p('visual-card');
          if (mainImg) LabelMedia.bind(mainImg, p, visualCard);

          buildGiantWords(this.p('giant'), p.name, !instant);
          this.positionRail();
          this.syncCartAndLikes();
        },
        go(nextIdx, forcedDir = 0) {
          const len = this.items.length;
          if (!len) return;
          nextIdx = ((nextIdx % len) + len) % len;
          if (nextIdx === this.idx) return;
          if (this.busy) { this.queued = { idx: nextIdx, dir: forcedDir }; return; }
          const dir = forcedDir || (nextIdx > this.idx ? 1 : -1);
          this.idx = nextIdx;
          const card = this.p('visual-card');
          const shadow = this.p('shadow');
          if (MotionFX.reduced() || !card) {
            this.renderCurrent(true);
            return;
          }
          this.busy = true;
          if (shadow) shadow.animate([{ opacity: 1 }, { opacity: 0.35 }, { opacity: 1 }], { duration: 1000 });
          card.animate([
            { transform: 'translateX(0%) rotate(0deg)', opacity: 1 },
            { transform: `translateX(${-dir * 34}%) rotate(${-dir * 7}deg)`, opacity: 0 }
          ], { duration: 340, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }).onfinish = () => {
            this.renderCurrent(false);
            card.animate([
              { transform: `translateX(${dir * 34}%) rotate(${dir * 7}deg)`, opacity: 0 },
              { transform: 'translateX(0%) rotate(0deg)', opacity: 1 }
            ], { duration: 760, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }).onfinish = () => {
              this.busy = false;
              if (this.queued !== null && this.queued.idx !== this.idx) {
                const q = this.queued;
                this.queued = null;
                this.go(q.idx, q.dir);
              }
            };
          };
        },
        step(delta) {
          this.stopAuto();
          const len = this.items.length;
          if (!len) return;
          const n = ((this.idx + delta) % len + len) % len;
          this.go(n, delta > 0 ? 1 : -1);
        },
        syncCartAndLikes() {
          const p = this.current();
          if (!p) return;
          const varBox = this.p('variant-picker');
          if (varBox && !varBox.classList.contains('hidden') && GOLAB_VARIANT_IDS.includes(p.id)) {
            varBox.querySelectorAll('.ad-var-btn').forEach((btn, i) => {
              const meta = GOLAB_VARIANTS_META[i];
              if (!meta) return;
              const vQty = Cart.data.items[meta.id] || 0;
              const sm = btn.querySelector('small');
              if (sm) sm.textContent = vQty > 0 ? `✓ ${Utils.faNum(vQty)} در سبد` : meta.tag;
            });
          }
          const t = Cart.totals();
          const bottles = Math.min(4, t.bottleCount);
          const pct = Math.max(16, Math.round((bottles / 4) * 100));
          const fill = this.p('pbar-fill');
          const txt = this.p('pbar-text');
          const lbl = this.p('ship-label');
          if (fill) fill.style.width = (t.bottleCount >= 4 ? 100 : pct) + '%';
          if (txt) txt.innerHTML = `${Utils.faNum(t.bottleCount)} / <em>۴ بطری</em>`;
          if (lbl) lbl.textContent = t.bottleCount >= 4 ? 'هدیه سلامت فعال شد ✓' : 'تا جعبه هدیه سلامت';

          const liked = Likes.set.has(p.id);
          const lBtn = this.p('like-btn');
          if (lBtn) {
            lBtn.classList.toggle('liked', liked);
            const path = lBtn.querySelector('path');
            if (path) path.setAttribute('fill', liked ? 'currentColor' : 'none');
            const lLbl = this.p('like-label');
            if (lLbl) lLbl.textContent = liked ? 'نشان‌شده' : 'علاقه‌مندی';
          }

          const bagCount = t.itemsCount;
          const badge = this.p('bag-badge');
          if (badge) {
            badge.textContent = Utils.faNum(bagCount);
            badge.classList.toggle('show', bagCount > 0);
          }
          const curQty = Cart.data.items[p.id] || 0;
          const stepper = this.p('qty-stepper');
          const qtyNum = this.p('qty-num');
          if (stepper) stepper.classList.toggle('hidden', !p.inStock || curQty === 0);
          if (qtyNum) qtyNum.textContent = Utils.faNum(curQty);

          const bagBtn = this.p('bag-btn');
          const bagLbl = this.p('bag-label');
          if (bagBtn) {
            bagBtn.disabled = !p.inStock;
            bagBtn.classList.toggle('hidden', p.inStock && curQty > 0);
          }
          if (bagLbl) bagLbl.textContent = p.inStock ? `افزودن به سبد · ${Utils.faNum(p.price)} ت` : 'ناموجود موقت';
          const mbStep = this.p('mb-stepper');
          const mbQty = this.p('mb-qty');
          const mbAdd = this.p('mb-add-btn');
          if (mbStep) mbStep.classList.toggle('hidden', !p.inStock || curQty === 0);
          if (mbQty) mbQty.textContent = Utils.faNum(curQty);
          if (mbAdd) {
            mbAdd.disabled = !p.inStock;
            mbAdd.classList.toggle('hidden', p.inStock && curQty > 0);
          }
        },
        toggleLike() {
          this.stopAuto();
          const p = this.current();
          if (p) Likes.toggle(p.id, this.p('like-btn'));
          this.syncCartAndLikes();
        },
        changeQty(delta) {
          this.stopAuto();
          const p = this.current();
          if (!p || !p.inStock) return;
          Cart.changeQty(p.id, delta);
          this.syncCartAndLikes();
        },
        addToBag() {
          this.stopAuto();
          const p = this.current();
          if (!p || !p.inStock) return;
          const visual = this.p('visual-card');
          const key = this.p('bag-key');
          const mainImg = this.p('main-img');
          const flySrc = (mainImg && (mainImg.currentSrc || mainImg.src)) || this.imgFor(p);
          launchBezierFlyer(visual, key, flySrc, () => {
            Cart.changeQty(p.id, 1);
            this.syncCartAndLikes();
          });
        },
        openCurrentDetail() {
          this.stopAuto();
          const p = this.current();
          if (p) DetailView.open(p.id);
        },
        startAuto() {
          if (MotionFX.reduced()) return;
          clearInterval(this.autoTimer);
          this.autoTimer = setInterval(() => {
            if (!document.hidden
                && document.getElementById('page-home')?.classList.contains('active')
                && !document.getElementById('detail-overlay')?.classList.contains('open')) {
              const next = (this.idx + 1) % this.items.length;
              this.go(next, 1);
            }
          }, 4600);
        },
        stopAuto() { clearInterval(this.autoTimer); },
        bindSwipe() {
          if (!this.stageEl || this.stageEl.dataset.swipeBound) return;
          this.stageEl.dataset.swipeBound = '1';
          let sx = 0, sy = 0, ignoreSwipe = false;
          this.stageEl.addEventListener('touchstart', (e) => {
            ignoreSwipe = !!e.target.closest('.ad-similar-list, #add-tag-results, #add-inline-passport, #add-mobile-buybar');
            sx = e.touches[0].clientX; sy = e.touches[0].clientY;
          }, { passive: true });
          this.stageEl.addEventListener('touchend', (e) => {
            if (ignoreSwipe) return;
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            if (Math.abs(dx) > 46 && Math.abs(dx) > 1.25 * Math.abs(dy)) {
              this.step(dx < 0 ? 1 : -1);
            }
          }, { passive: true });
        },
        bindParallaxAndFloat() {
          if (!this.stageEl || this.stageEl.dataset.floatBound || MotionFX.reduced()) return;
          this.stageEl.dataset.floatBound = '1';
          const fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
          if (fine) {
            this.stageEl.addEventListener('pointermove', (e) => {
              const r = this.stageEl.getBoundingClientRect();
              this.tx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
              this.ty = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
            }, { passive: true });
            this.stageEl.addEventListener('pointerleave', () => { this.tx = 0; this.ty = 0; });
          }
          const t0 = performance.now();
          const tick = (now) => {
            if (document.getElementById('detail-overlay')?.classList.contains('open') && !document.hidden) {
              this.mx += (this.tx - this.mx) * 0.07;
              this.my += (this.ty - this.my) * 0.07;
              const bob = Math.sin(((now - t0) / 4200) * Math.PI * 2);
              const fl = this.p('visual-float');
              const sh = this.p('shadow');
              if (fl) fl.style.transform = `translate3d(${(this.mx * 10).toFixed(1)}px, ${(bob * -7).toFixed(1)}px, 0) rotateY(${(this.mx * 9).toFixed(2)}deg) rotateX(${(-this.my * 5).toFixed(2)}deg)`;
              if (sh) sh.style.transform = `translateX(-50%) scale(${(1 + bob * 0.05).toFixed(3)}, 1)`;
            }
            this.rafId = requestAnimationFrame(tick);
          };
          this.rafId = requestAnimationFrame(tick);
        }
      };
    }

    

    const AeroDetailCtrl = createAeroController({ stageId: 'ad-detail-stage', prefix: 'add', autoplay: false });

    const DetailView = {
      currentId: null,
      returnPage: 'home',
      returnSubTab: null,
      returnScrollY: 0,
      _pushedHistory: false,
      _ignorePopstate: false,
      _wheelBound: false,
      _lastWheelStep: 0,
      isOpen() {
        return !!document.getElementById('detail-overlay')?.classList.contains('open');
      },
      open(productId) {
        const idx = CATALOG.findIndex(x => x.id === productId);
        if (idx < 0) return;
        const overlay = document.getElementById('detail-overlay');
        const wasOpen = overlay.classList.contains('open');
        if (!wasOpen) {
          const activeSec = document.querySelector('.page-section.active');
          this.returnPage = activeSec ? activeSec.id.replace('page-', '') : 'home';
          this.returnSubTab = this.returnPage === 'encyclopedia' ? EncycUI.subTab : (this.returnPage === 'mizaj' ? MizajApp.subTab : null);
          this.returnScrollY = window.scrollY || document.documentElement.scrollTop || 0;
          try {
            history.pushState({ reyhanDetail: productId, returnPage: this.returnPage }, '');
            this._pushedHistory = true;
          } catch (e) { this._pushedHistory = false; }
        }
        this.currentId = productId;
        const backLbl = document.getElementById('add-back-label');
        if (backLbl) {
          backLbl.textContent = this.returnPage === 'encyclopedia' ? 'بازگشت به دانشنامه'
            : (this.returnPage === 'store' ? 'بازگشت به فروشگاه'
            : (this.returnPage === 'mizaj' ? 'بازگشت به مزاج' : 'بازگشت'));
        }
        overlay.classList.add('open');
        overlay.scrollTop = 0;
        document.body.style.overflow = 'hidden';
        AeroDetailCtrl.init(CATALOG, idx);
        const _n = CATALOG.length;
        LabelProcessor.preloadIds([
          CATALOG[(idx - 1 + _n) % _n]?.id,
          CATALOG[(idx + 1) % _n]?.id,
          CATALOG[(idx + 2) % _n]?.id
        ]);
        this.bindWheel();
        MotionFX.updateScrollChrome();
        if (typeof syncActiveAnimations === 'function') syncActiveAnimations();
      },
      openFullPassport() {
        const box = document.getElementById('add-inline-passport');
        if (box) {
          box.querySelectorAll('details.acc').forEach(d => { d.open = true; });
          box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
      closeTagResults() {
        AeroDetailCtrl._activeTagKey = '';
        const box = document.getElementById('add-tag-results');
        if (box) { box.classList.add('hidden'); box.innerHTML = ''; }
        document.querySelectorAll('#add-tags-row .ad-tag-chip').forEach(b => b.classList.remove('active'));
      },
      selectTag(kind, val, label) {
        const key = `${kind}:${val}`;
        const box = document.getElementById('add-tag-results');
        if (!box) return;
        if (AeroDetailCtrl._activeTagKey === key) {
          this.closeTagResults();
          return;
        }
        AeroDetailCtrl._activeTagKey = key;
        document.querySelectorAll('#add-tags-row .ad-tag-chip').forEach(b => {
          b.classList.toggle('active', b.dataset.tagKey === key);
        });

        const cur = AeroDetailCtrl.current();
        const matches = CATALOG.map((item, idx) => ({ item, idx })).filter(({ item }) => {
          if (GOLAB_HIDDEN_CARDS.has(item.id)) return false;
          if (kind === 'temp') return matchesTempFilter(item, val);
          return (item.tags || []).includes(val);
        });

        const storeJumpCall = kind === 'temp'
          ? `DetailView.close(false, true); StoreUI.jumpTemp('${Utils.escJs(val)}');`
          : `DetailView.close(false, true); StoreUI.jumpNeed('${Utils.escJs(val)}');`;

        box.innerHTML = `
          <div class="ad-tag-res-head">
            <strong>${kind === 'temp' ? '⚖️' : '🌿'} محصولات «${Utils.esc(label)}» (${Utils.faNum(matches.length)})</strong>
            <div class="flex-row" style="gap:6px;">
              <button type="button" class="ad-tag-store-btn" onclick="${storeJumpCall}">مشاهده همه در فروشگاه ←</button>
              <button type="button" class="ad-tag-close-x" aria-label="بستن" onclick="DetailView.closeTagResults()">✕</button>
            </div>
          </div>
          <div class="ad-tag-res-list" id="add-tag-res-list"></div>
        `;
        const listEl = box.querySelector('#add-tag-res-list');
        matches.forEach(({ item, idx }) => {
          const isCur = cur && cur.id === item.id;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ad-tag-prod-pill' + (isCur ? ' is-current' : '');
          btn.onclick = () => {
            if (!isCur) {
              AeroDetailCtrl.go(idx);
              DetailView.currentId = item.id;
            }
          };
          const img = document.createElement('img');
          LabelMedia.bind(img, item);
          const meta = document.createElement('span');
          meta.className = 'ad-tag-prod-meta';
          meta.innerHTML = `<b>${Utils.esc(item.name)}</b><small>${Utils.faNum(item.price)} ت</small>`;
          btn.appendChild(img);
          btn.appendChild(meta);
          listEl.appendChild(btn);
        });
        box.classList.remove('hidden');
      },
      bindWheel() {
        if (this._wheelBound) return;
        this._wheelBound = true;
        const stage = document.getElementById('ad-detail-stage');
        const overlay = document.getElementById('detail-overlay');
        if (!stage || !overlay) return;
        stage.addEventListener('wheel', (e) => {
          if (window.innerWidth <= 820) return;
          const needsVScroll = overlay.scrollHeight > overlay.clientHeight + 8;
          // در تبلت افقی یا لپ‌تاپ‌هایی که صفحه نیاز به اسکرول عمودی دارد، اسکرول عمودی آزاد بماند
          if (needsVScroll && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) return;
          const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
          if (Math.abs(d) < 10) return;
          e.preventDefault();
          const now = performance.now();
          if (now - this._lastWheelStep < 680) return;
          this._lastWheelStep = now;
          this.step(d > 0 ? 1 : -1);
        }, { passive: false });
      },
      step(delta) {
        AeroDetailCtrl.step(delta);
        const cur = AeroDetailCtrl.current();
        if (cur) this.currentId = cur.id;
      },
      toggleLike() { AeroDetailCtrl.toggleLike(); },
      addToBag() { AeroDetailCtrl.addToBag(); },
      changeQty(delta) {
        const p = AeroDetailCtrl.current();
        if (!p || !p.inStock) return;
        Cart.changeQty(p.id, delta);
        AeroDetailCtrl.syncCartAndLikes();
      },
      syncFromCart() {
        if (this.isOpen()) AeroDetailCtrl.syncCartAndLikes();
      },
      goBack() {
        this.close(false, false, true);
      },
      close(fromPopState = false, skipRestore = false, fromUserBtn = false) {
        const overlay = document.getElementById('detail-overlay');
        if (!overlay || !overlay.classList.contains('open')) return;
        overlay.classList.remove('open');
        if (!Modal.activeId) document.body.style.overflow = '';

        if (!skipRestore && this.returnPage && VALID_PAGES.includes(this.returnPage)) {
          document.querySelectorAll('.page-section').forEach(s => s.classList.toggle('active', s.id === `page-${this.returnPage}`));
          document.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === this.returnPage));
          if (this.returnPage === 'encyclopedia' && this.returnSubTab && EncycUI.subTab !== this.returnSubTab) {
            EncycUI.setTab(this.returnSubTab);
          }
          const savedY = this.returnScrollY || 0;
          requestAnimationFrame(() => window.scrollTo({ top: savedY, behavior: 'auto' }));
        }

        if (!fromPopState && fromUserBtn && this._pushedHistory) {
          this._pushedHistory = false;
          this._ignorePopstate = true;
          try { history.back(); } catch (e) { this._ignorePopstate = false; }
        } else {
          this._pushedHistory = false;
        }

        if (typeof TarrowRamp !== 'undefined' && TarrowRamp.initialized) {
          TarrowRamp.panelFocus = false;
          TarrowRamp.focusedSlot = -1;
        }
        MotionFX.updateScrollChrome();
        if (typeof syncActiveAnimations === 'function') syncActiveAnimations();
      }
    };




    /* =========================================================================
       8. CART STORE (LOCALSTORAGE + STRICT BOTTLE-ONLY GIFT BOX + FLY-TO-CART)
       ========================================================================= */
    const Cart = {
      data: { items: {}, giftEnabled: false, giftQty: 1 },
      load() {
        try {
          const raw = JSON.parse(localStorage.getItem(CART_KEY) || 'null');
          if (!raw) return;
          const valid = new Set(CATALOG.filter(p => p.inStock).map(p => p.id));
          this.data.items = Object.fromEntries(
            Object.entries(raw.items || {}).filter(([id, q]) => valid.has(id) && Number(q) > 0).map(([id, q]) => [id, Math.min(99, parseInt(q, 10))])
          );
          this.data.giftEnabled = !!raw.giftEnabled;
          this.data.giftQty = Math.max(1, parseInt(raw.giftQty || 1, 10));
        } catch (e) {}
        this.normalizeGiftState();
      },
      save() { try { localStorage.setItem(CART_KEY, JSON.stringify(this.data)); } catch (e) {} },
      totals() {
        let itemsCount = 0, bottleCount = 0, nonBottleCount = 0, subtotal = 0;
        for (const [id, qty] of Object.entries(this.data.items)) {
          const p = CATALOG.find(x => x.id === id);
          if (p && p.inStock && qty > 0) {
            itemsCount += qty;
            subtotal += p.price * qty;
            if (p.isBottle) bottleCount += qty;
            else if (p.bottleUnits) bottleCount += qty * p.bottleUnits;
            else nonBottleCount += qty;
          }
        }
        const maxBoxes = Math.floor(bottleCount / 4);
        const giftQty = Math.min(this.data.giftQty, Math.max(1, maxBoxes));
        const activeGiftQty = (this.data.giftEnabled && maxBoxes > 0) ? giftQty : 0;
        const giftTotal = GIFT_BOX_PRICE * activeGiftQty;
        const approxKg = (bottleCount * 1.15) + (nonBottleCount * 0.25) + (activeGiftQty * 0.6);
        return { itemsCount, bottleCount, nonBottleCount, maxBoxes, subtotal, giftTotal, grandTotal: subtotal + giftTotal, approxKg };
      },
      // تنظیم وضعیت جعبه هدیه فقط اینجا انجام می‌شود (totals یک getter خالص است)
      normalizeGiftState() {
        const t = this.totals();
        if (t.itemsCount === 0 || t.maxBoxes === 0) {
          this.data.giftEnabled = false;
          this.data.giftQty = 1;
        } else if (this.data.giftQty > t.maxBoxes) {
          this.data.giftQty = t.maxBoxes;
        }
      },
      setItem(id, checked, triggerEl = null) {
        const p = CATALOG.find(x => x.id === id);
        if (!p || !p.inStock) return;
        if (checked) {
          this.data.items[id] = this.data.items[id] || 1;
          MotionFX.flyToCart(triggerEl, USE_LOCAL_PRODUCT_IMAGES ? `${p.id}.webp` : wikiLocal(p.wikiImg || SVG.bottleDataUri(p.name, p.vol)));
          Utils.toast(`«${p.name}» به سبد اضافه شد`);
        } else {
          delete this.data.items[id];
        }
        this.commit();
      },
      changeQty(id, delta, triggerEl = null) {
        const p = CATALOG.find(x => x.id === id);
        const next = (this.data.items[id] || 0) + delta;
        if (next <= 0) delete this.data.items[id];
        else {
          this.data.items[id] = Math.min(99, next);
          if (delta > 0 && p) MotionFX.flyToCart(triggerEl, USE_LOCAL_PRODUCT_IMAGES ? `${p.id}.webp` : wikiLocal(p.wikiImg || SVG.bottleDataUri(p.name, p.vol)));
        }
        this.commit();
      },
      addPack(packId, triggerEl = null) {
        const pack = CURATED_PACKS.find(x => x.id === packId);
        if (!pack) return;
        let added = 0;
        pack.ids.forEach(id => {
          const p = CATALOG.find(x => x.id === id && x.inStock);
          if (p) {
            this.data.items[id] = Math.min(99, (this.data.items[id] || 0) + 1);
            added++;
          }
        });
        if (added > 0) {
          MotionFX.flyToCart(triggerEl, Media.packSrc());
          Utils.toast(`«${pack.title}» به سبد اضافه شد`);
          this.commit();
        }
      },
      addMultiple(ids, label, triggerEl = null) {
        let added = 0;
        ids.forEach(id => {
          const p = CATALOG.find(x => x.id === id && x.inStock);
          if (p) {
            this.data.items[id] = Math.min(99, (this.data.items[id] || 0) + 1);
            added++;
          }
        });
        if (added > 0) {
          MotionFX.flyToCart(triggerEl, Media.logoSrc());
          Utils.toast(`${Utils.faNum(added)} محصول پیشنهادی (${label}) به سبد اضافه شد`);
          this.commit();
        }
      },
      toggleGiftBox(checked) {
        const t = this.totals();
        if (checked && (t.itemsCount === 0 || t.maxBoxes < 1)) {
          Utils.toast(`جعبه کادویی فقط با انتخاب حداقل ۴ بطری ۱ لیتری فعال می‌شود (فعلاً ${Utils.faNum(t.bottleCount)} از ۴)`, true);
          this.data.giftEnabled = false;
          this.commit();
          return;
        }
        this.data.giftEnabled = checked;
        if (checked && this.data.giftQty < 1) this.data.giftQty = 1;
        this.commit();
      },
      changeGiftQty(delta) {
        const t = this.totals();
        if (t.maxBoxes < 1) return;
        this.data.giftQty = Math.min(t.maxBoxes, Math.max(1, this.data.giftQty + delta));
        this.commit();
      },
      clear(silent = false) {
        if (!silent) {
          const t = this.totals();
          if (t.itemsCount === 0) { Utils.toast('سبد خرید همین حالا خالی است.'); return; }
          if (!window.confirm('آیا مطمئن هستید که می‌خواهید تمام اقلام سبد خرید را پاک کنید؟')) return;
        }
        this.data = { items: {}, giftEnabled: false, giftQty: 1 };
        if (!silent) Utils.toast('سبد خرید پاک شد');
        this.commit();
      },
      inlineStepperHtml(p, addLabel = '+ افزودن', fullWidth = false) {
        const qty = this.data.items[p.id] || 0;
        if (qty > 0) {
          return `
            <div class="qty-control qty-compact ${fullWidth ? 'qty-full' : ''}" onclick="event.stopPropagation();">
              <button type="button" class="qty-btn qty-plus" aria-label="افزایش تعداد ${Utils.esc(p.name)}" onclick="event.stopPropagation(); Cart.changeQty('${p.id}', 1, this);">+</button>
              <span class="qty-val">${Utils.faNum(qty)}</span>
              <button type="button" class="qty-btn qty-minus" aria-label="${qty === 1 ? 'حذف' : 'کاهش تعداد'} ${Utils.esc(p.name)}" onclick="event.stopPropagation(); Cart.changeQty('${p.id}', -1, this);">${qty === 1 ? '×' : '−'}</button>
            </div>
          `;
        }
        return `<button type="button" class="btn btn-primary btn-sm" ${fullWidth ? 'style="width:100%;"' : ''} onclick="event.stopPropagation(); Cart.changeQty('${p.id}', 1, this);">${Utils.esc(addLabel)}</button>`;
      },
      syncInlineSteppers() {
        document.querySelectorAll('[data-inline-qty]').forEach(slot => {
          const pid = slot.dataset.inlineQty;
          const p = CATALOG.find(x => x.id === pid);
          if (!p || !p.inStock) return;
          const label = slot.dataset.inlineLabel || '+ افزودن';
          const fullWidth = slot.dataset.inlineFull === '1';
          slot.innerHTML = this.inlineStepperHtml(p, label, fullWidth);
        });
      },
      commit() {
        if (typeof Checkout !== 'undefined') Checkout.idempotencyKey = '';
        this.normalizeGiftState();
        const t = this.totals();
        this.save();
        AppUI.syncCart(t);
      }
    };

    /* =========================================================================
       9. STORE UI (ADVANCED SYNONYM SEARCH, FILTERS, FLY-TO-CART CHECKBOXES)
       ========================================================================= */
    const StoreUI = {
      searchRaw: '', search: '', category: 'همه', needs: [], temp: 'all', sort: 'default', inStockOnly: false, likedOnly: false, safetyFlags: [], limit: 12,
      onSearch(v) {
        this.searchRaw = v;
        this.search = Utils.normalizeFa(v);
        this.limit = 12;
        document.getElementById('search-clear-btn').classList.toggle('hidden', !v);
        this.render();
      },
      quickSearch(word) {
        const inp = document.getElementById('store-search');
        inp.value = word;
        this.onSearch(word);
        inp.focus();
      },
      clearSearch() {
        const inp = document.getElementById('store-search');
        inp.value = '';
        this.onSearch('');
      },
      setCategory(c) { this.category = c; this.limit = 12; this.renderFilters(); this.render(); if (typeof SiteMood !== 'undefined' && !SiteMood.manualLocked) SiteMood.apply(c === 'همه' ? 'sage' : SiteMood.moodForCategory(c), false); },
      setTemp(t) {
        this.temp = t;
        this.limit = 12;
        const sel = document.getElementById('filter-temp');
        if (sel) sel.value = t;
        document.querySelectorAll('#store-temp-chips .chip-btn[data-stemp]').forEach(b => b.classList.toggle('active', b.dataset.stemp === t));
        this.render();
      },
      setSort(s) { this.sort = s; this.render(); },
      setInStockOnly(b) { this.inStockOnly = b; this.limit = 12; this.render(); },
      toggleLikedOnly() {
        this.likedOnly = !this.likedOnly;
        document.getElementById('store-liked-chip')?.classList.toggle('active', this.likedOnly);
        this.limit = 12;
        this.render();
      },
      toggleNeed(n) {
        const i = this.needs.indexOf(n);
        if (i >= 0) this.needs.splice(i, 1); else this.needs.push(n);
        this.limit = 12; this.renderFilters(); this.render();
        if (typeof SiteMood !== 'undefined' && !SiteMood.manualLocked) SiteMood.applyForPage('store');
      },
      toggleFiltersPanel() {
        document.getElementById('filters-panel').classList.toggle('hidden');
      },
      clearSafetyFlags() {
        this.safetyFlags = [];
        this.limit = 12;
        this.render();
      },
      scrollToProducts() {
        setTimeout(() => {
          const target = document.getElementById('store-count-label') || document.getElementById('store-grid');
          if (target) {
            const top = target.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
          }
        }, 120);
      },
      jumpCategory(c) {
        this._rendered = true;
        this.category = c; this.needs = []; this.temp = 'all'; this.safetyFlags = []; this.likedOnly = false; this.search = ''; this.searchRaw = ''; this.limit = 24;
        document.getElementById('store-liked-chip')?.classList.remove('active');
        document.getElementById('store-search').value = '';
        document.getElementById('search-clear-btn').classList.add('hidden');
        { const _ft=document.getElementById('filter-temp'); if(_ft) _ft.value='all'; }
        this.renderFilters(); this.render(); Router.go('store'); this.scrollToProducts();
      },
      jumpTemp(t, safetyList = []) {
        this._rendered = true;
        this.category = 'همه'; this.needs = []; this.temp = t; this.safetyFlags = Array.isArray(safetyList) ? [...safetyList] : [];
        this.likedOnly = false; this.search = ''; this.searchRaw = ''; this.limit = 24;
        document.getElementById('store-liked-chip')?.classList.remove('active');
        document.getElementById('store-search').value = '';
        document.getElementById('search-clear-btn').classList.add('hidden');
        { const _ft=document.getElementById('filter-temp'); if(_ft) _ft.value=t; }
        this.renderFilters(); this.render(); Router.go('store'); this.scrollToProducts();
      },
      reset() {
        this.search = ''; this.searchRaw = ''; this.category = 'همه'; this.needs = []; this.temp = 'all'; this.sort = 'default'; this.inStockOnly = false; this.likedOnly = false; this.safetyFlags = []; this.limit = 12;
        document.getElementById('store-liked-chip')?.classList.remove('active');
        document.getElementById('store-search').value = '';
        document.getElementById('search-clear-btn').classList.add('hidden');
        { const _ft=document.getElementById('filter-temp'); if(_ft) _ft.value='all'; }
        document.getElementById('filter-sort').value = 'default';
        const fis = document.getElementById('filter-instock'); if (fis) fis.checked = false;
        this.renderFilters(); this.render();
      },
      loadMore() { this.limit += 12; this.render(); },
      activeFilterCount() {
        let c = 0;
        if (this.category !== 'همه') c++;
        if (this.temp !== 'all') c++;
        if (this.sort !== 'default') c++;
        if (this.inStockOnly) c++;
        if (this.likedOnly) c++;
        c += this.needs.length;
        c += this.safetyFlags.length;
        return c;
      },
      matchesSearch(p, normQ) {
        if (!normQ) return true;
        const hay = Utils.normalizeFa(`${p.name} ${p.cat} ${p.tempLabel} ${p.summary} ${p.traditionalUse} ${p.scientificNote} ${p.cautions} ${p.tags.join(' ')}`);
        if (hay.includes(normQ)) return true;
        const tokens = String(this.searchRaw || '').trim().split(/\s+/).map(t => Utils.normalizeFa(t)).filter(Boolean);
        return tokens.every(tok => {
          if (hay.includes(tok)) return true;
          const syns = SEARCH_SYNONYMS[tok] || [];
          return syns.some(s => hay.includes(Utils.normalizeFa(s)));
        });
      },
      jumpGoal(g) { this.jumpNeed(g); },
      jumpNeed(n) {
        this._rendered = true;
        this.category = 'همه'; this.needs = [n]; this.temp = 'all'; this.safetyFlags = []; this.likedOnly = false; this.search = ''; this.searchRaw = ''; this.limit = 24;
        document.getElementById('store-liked-chip')?.classList.remove('active');
        document.getElementById('store-search').value = '';
        document.getElementById('search-clear-btn').classList.add('hidden');
        { const _ft=document.getElementById('filter-temp'); if(_ft) _ft.value='all'; }
        this.renderFilters(); this.render(); Router.go('store'); this.scrollToProducts();
      },
      renderFilters() {
        const catTabsEl = document.getElementById('store-cat-tabs');
        if (catTabsEl) catTabsEl.innerHTML = '';

        const primaryGoals = HEALTH_GOALS.slice(0, 8);
        const secondaryGoals = HEALTH_GOALS.slice(8);

        const qg = document.getElementById('store-quick-goals');
        if (qg) {
          qg.innerHTML = primaryGoals.map(g => `
            <button type="button" class="chip-btn ${this.needs.includes(g.id) ? 'active' : ''}" onclick="StoreUI.toggleNeed('${Utils.escJs(g.id)}')">${g.icon} ${g.label || g.id}</button>
          `).join('');
        }

        const nc = document.getElementById('store-need-chips');
        if (nc) {
          nc.innerHTML = secondaryGoals.map(g => `
            <button type="button" class="chip-btn ${this.needs.includes(g.id) ? 'active' : ''}" onclick="StoreUI.toggleNeed('${Utils.escJs(g.id)}')">${g.icon} ${g.label || g.id}</button>
          `).join('') + `
            <button type="button" class="chip-btn ${this.likedOnly ? 'active' : ''}" id="store-liked-chip" onclick="StoreUI.toggleLikedOnly()">❤️ فقط نشان‌شده‌ها</button>
          `;
        }
        document.querySelectorAll('#store-temp-chips .chip-btn[data-stemp]').forEach(b => b.classList.toggle('active', b.dataset.stemp === this.temp));
      },
      productImgHtml(p) {
        const remote = p.wikiImg || (p.id === 'pack-ekhtesadi' ? Media.packSrc() : SVG.bottleDataUri(p.name, p.vol, p.warm < 0 ? '#047857' : (p.warm > 0 ? '#b45309' : '#be123c')));
        const svgFallback = SVG.bottleDataUri(p.name, p.vol);
        if (USE_LOCAL_PRODUCT_IMAGES) {
          return `<img src="${p.id}.webp" alt="${Utils.esc(p.name)}" width="66" height="66" loading="lazy" decoding="async" onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${wikiLocal(remote)}';}else if(this.dataset.s==='1'){this.dataset.s='2';this.src='${remote}';}else{this.onerror=null;this.src='${svgFallback}';}" />`;
        }
        const local = wikiLocal(remote);
        const errChain = local !== remote
          ? `if(!this.dataset.s){this.dataset.s='1';this.src='${remote}';}else{this.onerror=null;this.src='${svgFallback}';}`
          : `this.onerror=null;this.src='${svgFallback}';`;
        return `<img src="${local}" alt="${Utils.esc(p.name)}" width="66" height="66" loading="lazy" decoding="async" onerror="${errChain}" />`;
      },
      syncCardStates() {
        document.querySelectorAll('.p-card[data-card-id]').forEach(card => {
          const pid = card.dataset.cardId;
          const p = CATALOG.find(x => x.id === pid);
          const isGolabGroup = pid === 'golab-ala';
          const qty = isGolabGroup
            ? GOLAB_VARIANT_IDS.reduce((s, id) => s + (Cart.data.items[id] || 0), 0)
            : (Cart.data.items[pid] || 0);
          card.classList.toggle('selected', qty > 0);
          const wrap = card.querySelector('[data-quick-wrap]');
          if (wrap && p && p.inStock) {
            wrap.innerHTML = isGolabGroup
              ? `<button type="button" class="p-quick-add ${qty > 0 ? 'in-cart' : ''}" onclick="event.stopPropagation(); DetailView.open('golab-ala', this.closest('.p-card'))">${qty > 0 ? `✓ ${Utils.faNum(qty)} عدد • انتخاب مدل` : 'انتخاب از ۳ مدل 🌹'}</button>`
              : renderPhotoCardAction(p, qty);
          }
        });
      },
      render() {
        let list = CATALOG.filter(p => {
          if (GOLAB_HIDDEN_CARDS.has(p.id)) return false;
          if (this.inStockOnly && !p.inStock) return false;
          if (this.likedOnly) {
            const isLiked = p.id === 'golab-ala' ? GOLAB_VARIANT_IDS.some(id => Likes.set.has(id)) : Likes.set.has(p.id);
            if (!isLiked) return false;
          }
          if (this.category !== 'همه' && p.cat !== this.category) return false;
          if (!matchesTempFilter(p, this.temp)) return false;
          if (this.needs.length > 0 && !this.needs.some(n => p.tags.includes(n))) return false;
          if (this.safetyFlags.length > 0 && this.safetyFlags.some(f => p.avoidIf.includes(f))) return false;
          if (this.search) {
            if (p.id === 'golab-ala') {
              const anyGolabMatch = GOLAB_VARIANT_IDS.some(id => {
                const gp = CATALOG.find(x => x.id === id);
                return gp && this.matchesSearch(gp, this.search);
              });
              if (!anyGolabMatch) return false;
            } else if (!this.matchesSearch(p, this.search)) return false;
          }
          return true;
        });
        if (this.sort === 'price-asc') list = [...list].sort((a, b) => (a.price || 9e9) - (b.price || 9e9));
        if (this.sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

        const sBanner = document.getElementById('store-safety-banner');
        const sText = document.getElementById('store-safety-text');
        if (this.safetyFlags.length > 0) {
          const labels = this.safetyFlags.map(id => (SAFETY_FLAGS.find(f => f.id === id) || {}).label || id).join('، ');
          sText.textContent = `🛡️ فیلتر ایمنی آزمون مزاج فعال است — محصولات ناسازگار با (${labels}) مخفی شده‌اند.`;
          sBanner.classList.remove('hidden');
        } else {
          sBanner.classList.add('hidden');
        }

        const fc = this.activeFilterCount();
        const badge = document.getElementById('active-filter-badge');
        badge.textContent = Utils.faNum(fc);
        badge.classList.toggle('hidden', fc === 0);
        document.getElementById('store-reset-btn').classList.toggle('hidden', fc === 0 && !this.search);

        const visible = list.slice(0, this.limit);
        document.getElementById('store-count-label').textContent = `نمایش ${Utils.faNum(visible.length)} از ${Utils.faNum(list.length)} محصول`;
        document.getElementById('store-empty').classList.toggle('hidden', list.length > 0);
        const loadMoreBtn = document.getElementById('store-load-more');
        const hasMore = visible.length < list.length;
        loadMoreBtn.classList.toggle('hidden', !hasMore);
        if (hasMore) {
          const rem = Math.min(12, list.length - visible.length);
          loadMoreBtn.textContent = `نمایش ${Utils.faNum(rem)} محصول بعدی`;
        }

        document.getElementById('store-grid').innerHTML = visible.map((p, idx) => renderPhotoCard(p, idx)).join('');
        MotionFX.observeAll();
      }
    };

    /* =========================================================================
       10. MIZAJ SELF-ASSESSMENT (ENRICHED WITH 4-MIZAJ PROFILES + DIRECT RECOMMENDATIONS)
       ========================================================================= */
    const MIZAJ_QUESTIONS = [
      { id:1, axis:'hot', quick:true, text:'سرعت معمول راه رفتن و انجام کارهای روزمره شما چطور است؟', opts:['خیلی آهسته','آهسته','متوسط','تند','خیلی تند'] },
      { id:2, axis:'hot', quick:false, text:'میزان نشاط، پرانرژی بودن و سرزندگی معمول شما در سال‌های اخیر؟', opts:['خیلی کم','کم','متوسط','زیاد','خیلی زیاد'] },
      { id:3, axis:'hot', quick:true, text:'دمای معمول کف دست و پاهای شما در مقایسه با هم‌سن‌وسال‌هایتان؟', opts:['اغلب خیلی سرد','معمولاً سرد','متعادل','معمولاً گرم','اغلب خیلی گرم'] },
      { id:4, axis:'hot', quick:false, text:'میزان تمایل شما به معاشرت، جمع‌های شلوغ و روابط اجتماعی؟', opts:['خیلی کم','کم','متوسط','زیاد','خیلی زیاد'] },
      { id:5, axis:'hot', quick:false, text:'میزان پرحرفی و سرعت صحبت کردن شما معمولاً چقدر است؟', opts:['خیلی کم‌حرف و آرام','کم‌حرف','متوسط','پرحرف و تند','خیلی پرحرف و سریع'] },
      { id:6, axis:'hot', quick:false, text:'بلندی و رسایی صدای شما در حالت عادی؟', opts:['خیلی آرام','آرام','متوسط','بلند','خیلی بلند و رسا'] },
      { id:7, axis:'hot', quick:false, text:'سرعت تصمیم‌گیری و قاطعیت شما در کارها؟', opts:['خیلی محتاط و کند','محتاط','متوسط','سریع و قاطع','خیلی سریع و قاطع'] },
      { id:8, axis:'hot', quick:true, text:'تحمل شما در برابر هوای گرم تابستان چطور است؟', opts:['گرما را خیلی خوب تحمل می‌کنم','خوب تحمل می‌کنم','متوسط','کم تحمل می‌کنم','از گرما خیلی اذیت می‌شوم'] },
      { id:9, axis:'hot', quick:true, text:'تحمل شما در برابر هوای سرد زمستان چطور است؟', opts:['از سرما خیلی اذیت می‌شوم','زود سردم می‌شود','متوسط','خوب تحمل می‌کنم','سرما را خیلی خوب تحمل می‌کنم'] },
      { id:10, axis:'hot', quick:true, text:'واکنش بدنتان به غذاهای گرم (مثل ادویه تند، خرما، گردو) چیست؟', opts:['خیلی حالم را خوب می‌کند','مناسب است','فرقی ندارد','کمی اذیت می‌شوم','باعث گرگرفتگی یا جوش می‌شود'] },
      { id:11, axis:'hot', quick:true, text:'واکنش بدنتان به غذاهای سرد (مثل ماست، خیار، دوغ) چیست؟', opts:['باعث سستی یا دل‌درد می‌شود','کمی اذیت می‌شوم','فرقی ندارد','خوشایند است','خیلی حالم را خوب می‌کند'] },
      { id:12, axis:'hot', quick:false, text:'میزان جسارت و پیش‌قدم شدن در کارهای جدید؟', opts:['خیلی کم','کم','متوسط','زیاد','خیلی زیاد'] },
      { id:13, axis:'hot', quick:false, text:'پهنای کف دست و قفسه سینه شما نسبت به هم‌جنس‌های هم‌سنتان؟', opts:['خیلی باریک','باریک','متوسط','پهن','خیلی پهن'] },
      { id:14, axis:'hot', quick:false, text:'سرعت واکنش هیجانی یا عصبانیت شما در شرایط پرتنش؟', opts:['خیلی دیر و آرام','دیر','متوسط','زود','خیلی زود'] },
      { id:15, axis:'hot', quick:false, text:'سطح انرژی بدنی شما در طول روز بدون نوشیدنی کافئین‌دار؟', opts:['خیلی پایین','پایین','متوسط','بالا','خیلی بالا'] },
      { id:16, axis:'dry', quick:true, text:'میزان نیاز به خواب و عمق خواب معمول شما؟', opts:['خواب خیلی زیاد و سنگین','خواب زیاد','متوسط','خواب کم و سبک','خواب خیلی کم و سبک'] },
      { id:17, axis:'dry', quick:true, text:'وضعیت معمول جثه و بافت بدنی شما در سال‌های اخیر؟', opts:['خیلی چاق و نرم','چاق','متوسط','لاغر','خیلی لاغر و کشیده'] },
      { id:18, axis:'dry', quick:true, text:'وضعیت رطوبت و لطافت پوست دست و صورت شما؟', opts:['خیلی نرم و مرطوب','نرم','متوسط','کمی خشک','خیلی خشک'] },
      { id:19, axis:'dry', quick:true, text:'استعداد افزایش وزن شما با خوردن غذاهای معمولی؟', opts:['خیلی زود چاق می‌شوم','زود چاق می‌شوم','متوسط','دیر چاق می‌شوم','تقریباً هرگز چاق نمی‌شوم'] },
      { id:20, axis:'dry', quick:false, text:'وضعیت ضخامت و پرپشتی موهای سر شما در مقایسه با هم‌سنان؟', opts:['خیلی نازک و کم‌پشت','نازک','متوسط','ضخیم','خیلی ضخیم و پرپشت'] }
    ];

    const SAFETY_FLAGS = [
      { id:'pregnancy', label:'بارداری' },
      { id:'breastfeeding', label:'شیردهی' },
      { id:'blood_thinners', label:'رقیق‌کننده خون' },
      { id:'diabetes_meds', label:'دیابت / داروی قند' },
      { id:'bp_high', label:'فشار خون بالا' },
      { id:'bp_low', label:'فشار خون پایین' },
      { id:'sedatives', label:'داروی خواب‌آور / آرام‌بخش' },
      { id:'reflux_ulcer', label:'رفلاکس / زخم معده' },
      { id:'kidney', label:'مشکل کلیه' },
      { id:'gallstones', label:'سنگ صفرا' },
      { id:'thyroid', label:'مشکل تیروئید' },
      { id:'hormone_sensitive', label:'بیماری هورمونی' },
      { id:'autoimmune', label:'بیماری خودایمنی' }
    ];

    const MIZAJ_GUIDE_EXTRAS = {
      safra: {
        herbs: ['kasni', 'bidmeshk', 'golab-ala', 'golkhatmi', 'nastaran', 'shatereh'],
        condiments: ['abghooreh', 'ablimoo-1'],
        condimentNote: 'با توجه به وضعیت معده و دندان مصرف شوند.',
        tips: ['خواب کافی', 'دریافت آب متناسب با نیاز', 'کاهش غذاهای بسیار تند در صورت تحریک علائم', 'مدیریت استرس', 'پرهیز از مصرف افراطی محرک‌ها']
      },
      soda: {
        herbs: ['badrangbooyeh', 'baharnarenj', 'golab-ala', 'bidmeshk', 'hel', 'ostokhodoos'],
        condiments: [],
        condimentNote: '',
        tips: ['برنامه منظم خواب', 'فعالیت بدنی', 'تغذیه متنوع', 'ارتباط اجتماعی', 'مدیریت نگرانی و نشخوار فکری']
      },
      balgham: {
        herbs: ['zanjabil', 'darchin', 'avishan', 'nana', 'zirehsabz', 'zeniyan', 'hel', 'kakooti'],
        condiments: [],
        condimentNote: '',
        tips: ['تحرک روزانه', 'تنظیم ساعات خواب', 'کنترل مصرف قند', 'تغذیه متعادل', 'بررسی علت خستگی یا خواب‌آلودگی مداوم']
      },
      dam: {
        herbs: ['kasni', 'bidmeshk', 'golab-ala', 'nastaran', 'shatereh', 'golkhatmi'],
        condiments: [],
        condimentNote: '',
        tips: ['فعالیت بدنی منظم', 'کنترل حجم وعده‌های غذایی', 'محدودکردن نوشیدنی‌های شیرین', 'مدیریت استرس', 'خواب منظم']
      }
    };

    const MizajApp = {
      subTab: 'quiz',
      _guideRendered: false,
      state: { step: 'intro', mode: 20, idx: 0, answers: {}, screening: [], prevResult: null, lastResult: null, safety: [] },
      setSubTab(t) {
        this.subTab = (t === 'guide') ? 'guide' : 'quiz';
        document.querySelectorAll('#mizaj-sub-tabs .tab-btn').forEach(b => {
          const isAct = b.dataset.sub === this.subTab;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });
        const quizWrap = document.getElementById('mizaj-tab-quiz');
        const guideWrap = document.getElementById('mizaj-tab-guide');
        if (quizWrap) quizWrap.classList.toggle('hidden', this.subTab !== 'quiz');
        if (guideWrap) {
          guideWrap.classList.toggle('hidden', this.subTab !== 'guide');
          if (this.subTab === 'guide' && !this._guideRendered) this.renderGuide();
        }
        MotionFX.observeAll();
        if (this.subTab === 'guide' && guideWrap) MotionFX.stagger(guideWrap);
      },
      renderGuide() {
        const el = document.getElementById('mizaj-tab-guide');
        if (!el) return;
        this._guideRendered = true;
        el.innerHTML = `
          <div class="card card-saffron stack-sm" style="font-size:13.5px;">
            <div class="flex-between">
              <strong>🧭 راهنمای آموزشی مزاج‌شناسی (چهار مزاج)</strong>
              <button type="button" class="btn btn-rose btn-sm" onclick="MizajApp.setSubTab('quiz')">شروع آزمون مزاج ←</button>
            </div>
            <p class="product-summary">این دسته‌بندی بر اساس چارچوب سنتی مزاج‌شناسی است و معیار علمی تشخیص بیماری یا تعیین دارو محسوب نمی‌شود.</p>
          </div>
          <div class="grid grid-2">
            ${['safra', 'soda', 'balgham', 'dam'].map((k, idx) => {
              const m = MIZAJ_PROFILES[k];
              const ex = MIZAJ_GUIDE_EXTRAS[k];
              const tapFx = MotionFX.tapTypeFor('mg-' + k, idx);
              const herbChips = (ex.herbs || []).map(id => {
                const p = CATALOG.find(x => x.id === id);
                return p ? `<button type="button" class="chip-btn" onclick="Modal.openProduct('${p.id}')">${Utils.esc(p.name)}</button>` : '';
              }).join('');
              const condChips = (ex.condiments || []).map(id => {
                const p = CATALOG.find(x => x.id === id);
                return p ? `<button type="button" class="chip-btn" onclick="Modal.openProduct('${p.id}')">${Utils.esc(p.name)}</button>` : '';
              }).join('');
              return `
                <article class="card stack-sm scroll-zoom" data-tap="${tapFx}">
                  <div class="flex-between">
                    <h2 style="font-size:17px; font-weight:900;">مزاج ${m.title}</h2>
                    <span class="pill pill-saffron">${m.element}</span>
                  </div>
                  <p class="product-summary"><strong>توصیف جسمانی:</strong> ${m.physical}</p>
                  <p class="product-summary"><strong>ویژگی رفتاری:</strong> ${m.behavior}</p>
                  <div class="stack-sm" style="padding-top:6px; border-top:1px solid var(--border-soft);">
                    <strong style="font-size:13px; color:var(--green-800);">🌿 عرقیات مطرح در تعدیل سنتی:</strong>
                    <div class="flex-row" style="gap:6px;">${herbChips}</div>
                  </div>
                  ${condChips ? `
                    <div class="stack-sm">
                      <strong style="font-size:13px; color:var(--saffron-700);">🍋 چاشنی‌ها:</strong>
                      <div class="flex-row" style="gap:6px;">${condChips}</div>
                      <span style="font-size:12px; color:var(--text-light);">${Utils.esc(ex.condimentNote)}</span>
                    </div>
                  ` : ''}
                  <div class="stack-sm" style="padding-top:6px; border-top:1px solid var(--border-soft);">
                    <strong style="font-size:13px;">🌱 توصیه سبک زندگی:</strong>
                    <ul style="font-size:13px; color:var(--text-muted); margin:0;">
                      ${ex.tips.map(t => `<li>${Utils.esc(t)}</li>`).join('')}
                    </ul>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
          <div class="card stack-sm scroll-zoom" data-tap="pop">
            <h3 style="font-size:16px; font-weight:900;">جدول مقایسه‌ای آموزشی چهار مزاج</h3>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>شاخص</th><th>صفراوی</th><th>سوداوی</th><th>بلغمی</th><th>دموی</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>کیفیت سنتی</strong></td><td>گرم و خشک</td><td>سرد و خشک</td><td>سرد و تر</td><td>گرم و تر</td></tr>
                  <tr><td><strong>سبک تصمیم‌گیری</strong></td><td>سریع و قاطع</td><td>عمیق و تحلیلی</td><td>آرام و محتاط</td><td>اجتماعی و فعال</td></tr>
                  <tr><td><strong>شیوه کار</strong></td><td>نتیجه‌محور</td><td>جزئی‌نگر</td><td>مستمر و صبور</td><td>تعاملی و گروهی</td></tr>
                  <tr><td><strong>چالش احتمالی</strong></td><td>عجله</td><td>کمال‌گرایی</td><td>تعلل</td><td>پراکندگی توجه</td></tr>
                  <tr><td><strong>عرقیات مطرح سنتی</strong></td><td>کاسنی، بیدمشک، گلاب، گل ختمی، نسترن، شاتره</td><td>بادرنجبویه، بهارنارنج، گلاب، بیدمشک، هل، اسطوخودوس</td><td>زنجبیل، دارچین، آویشن، نعناع، زیره سبز، زنیان، هل، کاکوتی</td><td>کاسنی، بیدمشک، گلاب، نسترن، شاتره، گل ختمی</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        `;
        MotionFX.observeAll();
      },
      load() {
        try {
          const saved = JSON.parse(localStorage.getItem(MIZAJ_KEY) || 'null');
          if (saved) Object.assign(this.state, saved);
          // مهاجرت نسخه‌های قبلی: کلید سنی قدیمی به زیر ۱۸ سال یکدست شد
          this.state.screening = (this.state.screening || []).map(k => k === 'under20' ? 'under18' : k);
          if (this.state.mode !== 20 && this.state.mode !== 10) this.state.mode = 10;
        } catch (e) {}
      },
      save() { try { localStorage.setItem(MIZAJ_KEY, JSON.stringify(this.state)); } catch (e) {} },
      // نسخه کامل ۲۰ سؤالی (۱۵ گرمی + ۵ خشکی)؛ نسخه سریع ۱۰ سؤالی (۶ گرمی + ۴ خشکی)
      getActiveQuestions() { return this.state.mode === 20 ? MIZAJ_QUESTIONS : MIZAJ_QUESTIONS.filter(q => q.quick); },
      // پرچم‌های ایمنی معادل «بیماری مزمن / داروی مداوم» برای حذف واقعی محصولات حساس
      effectiveSafety() {
        const chronicFlags = ['blood_thinners','diabetes_meds','bp_high','bp_low','sedatives','kidney','gallstones','thyroid','hormone_sensitive','autoimmune'];
        const flags = [...(this.state.safety || [])];
        if ((this.state.screening || []).includes('chronic')) {
          chronicFlags.forEach(f => { if (!flags.includes(f)) flags.push(f); });
        }
        return flags;
      },
      toggleScreen(key, checked) {
        if (checked && !this.state.screening.includes(key)) this.state.screening.push(key);
        if (!checked) this.state.screening = this.state.screening.filter(x => x !== key);
        if (key === 'preg_period') {
          if (checked) {
            ['pregnancy', 'breastfeeding'].forEach(f => { if (!this.state.safety.includes(f)) this.state.safety.push(f); });
          } else {
            this.state.safety = this.state.safety.filter(f => f !== 'pregnancy' && f !== 'breastfeeding');
          }
        }
        this.save(); this.render();
      },
      start(mode) {
        this.state.mode = mode; this.state.step = 'quiz'; this.state.idx = 0; this.state.answers = {};
        this.save(); this.render();
      },
      resume() { this.state.step = 'quiz'; this.render(); },
      answer(qId, val) {
        this.state.answers[qId] = val;
        const qs = this.getActiveQuestions();
        if (this.state.idx < qs.length - 1) { this.state.idx++; this.save(); this.render(); }
        else this.finish();
      },
      prev() { if (this.state.idx > 0) { this.state.idx--; this.save(); this.render(); } },
      scoreSMQ() {
        const qs = this.getActiveQuestions();
        const hotQs = qs.filter(q => q.axis === 'hot');
        const dryQs = qs.filter(q => q.axis === 'dry');
        const hotVals = hotQs.map(q => this.state.answers[q.id]).filter(v => v >= 1 && v <= 5);
        const dryVals = dryQs.map(q => this.state.answers[q.id]).filter(v => v >= 1 && v <= 5);
        const answeredCount = hotVals.length + dryVals.length;
        const insufficientData = answeredCount < Math.ceil(qs.length * 0.5) || hotVals.length === 0 || dryVals.length === 0;
        const hotAvg = hotVals.length ? hotVals.reduce((s, a) => s + a, 0) / hotVals.length : 3;
        const dryAvg = dryVals.length ? dryVals.reduce((s, a) => s + a, 0) / dryVals.length : 3;
        const hot = Math.round(hotAvg * 15);
        const dry = Math.round(dryAvg * 5);
        // آستانه‌های متقارن حول نقطه میانی: گرمی ۴۵ (بازه ۱۵ تا ۷۵)، خشکی ۱۵ (بازه ۵ تا ۲۵)
        // پاسخ «متوسط» به همه سؤال‌ها (نمره ۴۵ و ۱۵) حالا دقیقاً «معتدل» می‌شود
        const warmth = hot >= 49 ? 'گرم' : (hot <= 41 ? 'سرد' : 'معتدل');
        const moisture = dry >= 17 ? 'خشک' : (dry <= 13 ? 'تر' : 'معتدل');
        let profileKey = 'motadel';
        if (!insufficientData) {
          if (warmth === 'گرم' && moisture === 'خشک') profileKey = 'safra';
          else if (warmth === 'گرم' && moisture === 'تر') profileKey = 'dam';
          else if (warmth === 'سرد' && moisture === 'تر') profileKey = 'balgham';
          else if (warmth === 'سرد' && moisture === 'خشک') profileKey = 'soda';
          else if (warmth === 'گرم') profileKey = dry >= 16 ? 'safra' : 'dam';
          else if (warmth === 'سرد') profileKey = dry >= 16 ? 'soda' : 'balgham';
        }
        return {
          hot, dry, warmth: insufficientData ? 'نامشخص' : warmth, moisture: insufficientData ? 'نامشخص' : moisture,
          profileKey, insufficientData, answeredCount, totalQuestions: qs.length,
          hotBorderline: !insufficientData && hot >= 42 && hot <= 48,
          dryBorderline: !insufficientData && dry >= 14 && dry <= 16,
          date: new Date().toLocaleDateString('fa-IR'),
          mode: this.state.mode
        };
      },
      finish() {
        if (this.state.lastResult) this.state.prevResult = this.state.lastResult;
        this.state.lastResult = this.scoreSMQ();
        this.state.step = 'result';
        this.save(); this.render();
        if (typeof SiteMood !== 'undefined' && !SiteMood.manualLocked) SiteMood.apply(SiteMood.moodForMizaj(this.state.lastResult.profileKey), false);
        if (!this.state.lastResult.insufficientData) {
          MotionFX.petalBurst(window.innerWidth / 2, Math.min(260, window.innerHeight * 0.35), 10);
        }
      },
      toggleSafety(flag, checked) {
        if (checked && !this.state.safety.includes(flag)) this.state.safety.push(flag);
        if (!checked) this.state.safety = this.state.safety.filter(x => x !== flag);
        this.save(); this.render();
      },
      restart() { this.state.step = 'intro'; this.state.idx = 0; this.state.answers = {}; this.save(); this.render(); },
      getTailoredSuggestions(res) {
        if (!res || res.insufficientData) return [];
        // محدودیت سنی یکدست «زیر ۱۸ سال» (اسطوخودوس محدودیت سنی ندارد و حذف شد)
        const under18Blocked = new Set(['babaadam','aloevera','pooneh','avishan','shanbalileh']);
        const isUnder18 = this.state.screening.includes('under18');
        const safetyFlags = this.effectiveSafety();
        const allowed = (p) => {
          if (!p || !p.inStock) return false;
          if (isUnder18 && under18Blocked.has(p.id)) return false;
          if (safetyFlags.some(f => p.avoidIf.includes(f))) return false;
          return true;
        };
        const profile = MIZAJ_PROFILES[res.profileKey] || MIZAJ_PROFILES.motadel;
        const primary = profile.recommendedIds
          .map(id => CATALOG.find(p => p.id === id))
          .filter(p => allowed(p) && !GOLAB_HIDDEN_CARDS.has(p.id));
        const extra = CATALOG.filter(p => {
          if (!allowed(p) || GOLAB_HIDDEN_CARDS.has(p.id) || p.id === 'pack-ekhtesadi' || primary.some(x => x.id === p.id)) return false;
          if (res.warmth === 'گرم') return p.warm <= 0;
          if (res.warmth === 'سرد') return p.warm >= 0;
          return Math.abs(p.warm) <= 1;
        });
        const combined = [...primary, ...extra];
        return this.showAllRecs ? combined : combined.slice(0, 6);
      },
      showAllRecs: false,
      showAllMatches() {
        this.showAllRecs = true;
        this.render();
        setTimeout(() => {
          const box = document.getElementById('mizaj-recs-section');
          if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      },
      render() {
        const stage = document.getElementById('mizaj-stage');
        if (this.state.step === 'intro') {
          const hasScreen = this.state.screening.length > 0;
          const canResume = Object.keys(this.state.answers || {}).length > 0;
          stage.innerHTML = `
            <div class="card stack-md">
              <div class="stack-sm">
                <h2 style="font-size:17px; font-weight:900;">مرحله ۱: غربال ایمنی پیش از آزمون</h2>
                <p class="product-summary">در صورت داشتن هر یک از موارد زیر، بهتر است ارزیابی توسط متخصص انجام شود:</p>
                <div class="grid grid-2">
                  ${[
                    ['under18','سن زیر ۱۸ سال'],
                    ['preg_period','بارداری، شیردهی یا روزهای قاعدگی'],
                    ['chronic','بیماری مزمن یا مصرف داروی مداوم'],
                    ['smoking','مصرف سیگار']
                  ].map(([k, lbl]) => `
                    <label class="check-wrap card" style="padding:10px 14px;">
                      <input type="checkbox" class="check-input" ${this.state.screening.includes(k) ? 'checked' : ''} onchange="MizajApp.toggleScreen('${k}', this.checked)" />
                      <span style="font-weight:700;">${lbl}</span>
                    </label>
                  `).join('')}
                </div>
                ${hasScreen ? `
                  <div class="card card-rose" style="font-size:13.5px; color:var(--rose-700); font-weight:700;">
                    ⚠️ نتیجه آزمون خوداظهاری برای شما ممکن است قطعی نباشد؛ توصیه می‌شود با پزشک مشورت کنید (همچنان می‌توانید برای آشنایی آموزشی ادامه دهید).
                  </div>
                ` : ''}
              </div>

              <div class="card card-mint stack-sm">
                <strong>راهنمای پاسخ‌دهی:</strong>
                <p style="font-size:13.5px;">خود را با <strong>هم‌سن و هم‌جنس خود</strong> مقایسه کنید و حالت پایدار سال‌های اخیرتان را انتخاب کنید، نه فقط حال امروز.</p>
                <p style="font-size:12.5px; color:var(--text-light);">اقتباس از پرسشنامه ۲۰ سؤالی مزاج‌شناسی سلمان‌نژاد و مقیاس خوداظهاری مزاج مجاهدی و همکاران (۲۰۱۴)؛ آستانه‌ها و نسخه کوتاه این سایت اختصاصی است. نسخه سریع ۱۰ سؤالی صرفاً غربال اولیه است و به‌طور مستقل اعتبارسنجی نشده؛ برای برآورد دقیق‌تر نسخه کامل را انجام دهید.</p>
              </div>

              <div class="flex-row">
                <button type="button" class="btn btn-primary" onclick="MizajApp.start(20)">شروع نسخه کامل (۲۰ سؤال)</button>
                <button type="button" class="btn btn-rose" onclick="MizajApp.start(10)">نسخه سریع (۱۰ سؤال)</button>
                ${canResume ? `<button type="button" class="btn btn-saffron" onclick="MizajApp.resume()">ادامه آزمون ناتمام</button>` : ''}
                ${this.state.lastResult ? `<button type="button" class="btn btn-soft" onclick="MizajApp.state.step='result';MizajApp.render();">مشاهده آخرین نتیجه من</button>` : ''}
              </div>
            </div>
          `;
          return;
        }

        if (this.state.step === 'quiz') {
          const qs = this.getActiveQuestions();
          const q = qs[this.state.idx];
          const pct = Math.round(((this.state.idx + 1) / qs.length) * 100);
          const curVal = this.state.answers[q.id];
          stage.innerHTML = `
            <div class="card stack-md">
              <div class="flex-between">
                <span class="pill pill-green">سؤال ${Utils.faNum(this.state.idx + 1)} از ${Utils.faNum(qs.length)}</span>
                <span class="pill pill-gray">${q.axis === 'hot' ? 'محور گرمی / سردی' : 'محور تری / خشکی'}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <h2 style="font-size:17px; font-weight:900; line-height:1.6;">${q.text}</h2>
              <div class="stack-sm">
                ${q.opts.map((opt, i) => `
                  <button type="button" class="mizaj-option ${curVal === i + 1 ? 'selected' : ''}" onclick="MizajApp.answer(${q.id}, ${i + 1})">
                    <span>${opt}</span>
                    <span class="pill pill-gray">${Utils.faNum(i + 1)}</span>
                  </button>
                `).join('')}
              </div>
              <div class="flex-between" style="padding-top:8px;">
                <button type="button" class="btn btn-soft btn-sm" ${this.state.idx === 0 ? 'disabled' : ''} onclick="MizajApp.prev()">سؤال قبلی</button>
                <button type="button" class="btn btn-outline btn-sm" onclick="MizajApp.answer(${q.id}, null)">نمی‌دونم / رد کردن</button>
              </div>
            </div>
          `;
          return;
        }

        // Enriched Result Screen with Mizaj Profile + Tailored Products
        const res = this.state.lastResult;
        const prof = MIZAJ_PROFILES[res.profileKey || 'motadel'] || MIZAJ_PROFILES.motadel;
        const hotPct = Math.max(4, Math.min(96, Math.round(((res.hot - 15) / 60) * 100)));
        const dryPct = Math.max(4, Math.min(96, Math.round(((res.dry - 5) / 20) * 100)));
        const suggestions = this.getTailoredSuggestions(res);
        const top3Ids = suggestions.slice(0, 3).map(p => p.id);
        const filterTarget = res.warmth === 'گرم' ? 'cold' : (res.warmth === 'سرد' ? 'warm' : 'mild');

        stage.innerHTML = `
          <div class="stack-md">
            <div class="card stack-md">
              <div class="flex-between">
                <div>
                  <div class="flex-row">
                    <span class="pill pill-rose">برآورد آموزشی؛ تشخیص پزشکی نیست</span>
                    <span class="pill pill-saffron">${prof.element}</span>
                  </div>
                  <h2 style="font-size:23px; font-weight:900; margin-top:8px;">${res.insufficientData ? 'داده کافی برای برآورد ثبت نشد' : 'برآورد مزاج شما: ' + prof.title}</h2>
                </div>
                <button type="button" class="btn btn-soft btn-sm" onclick="MizajApp.restart()">تست مجدد</button>
              </div>

              ${res.insufficientData ? `
                <div class="card card-rose" style="font-size:13.5px; color:var(--rose-700); font-weight:700;">
                  ⚠️ شما فقط به ${Utils.faNum(res.answeredCount || 0)} سؤال از ${Utils.faNum(res.totalQuestions || res.mode)} سؤال پاسخ دادید. برای دریافت برآورد قابل‌اعتمادتر، حداقل به نیمی از سؤالات (در هر دو محور گرمی/سردی و تری/خشکی) پاسخ دهید.
                </div>
              ` : ''}

              ${(res.hotBorderline || res.dryBorderline) ? `
                <div class="card card-saffron" style="font-size:13.5px;">
                  <strong>نکته مرزی:</strong> امتیاز شما نزدیک به مرز معتدل قرار دارد؛ بنابراین ویژگی‌های ترکیبی دارید.
                </div>
              ` : ''}

              <div class="grid grid-2">
                <div class="card" style="padding:14px;">
                  <div class="flex-between"><strong>محور سردی ↔ گرمی</strong><span>نمره: ${Utils.faNum(res.hot)} از ۷۵ (${res.warmth})</span></div>
                  <div class="axis-bar" dir="ltr"><div class="axis-marker" style="left:${hotPct}%"></div></div>
                  <div class="flex-between" dir="ltr" style="font-size:12px; color:var(--text-light);"><span>سرد (≤۴۱)</span><span>معتدل (۴۲-۴۸)</span><span>گرم (≥۴۹)</span></div>
                </div>
                <div class="card" style="padding:14px;">
                  <div class="flex-between"><strong>محور تری ↔ خشکی</strong><span>نمره: ${Utils.faNum(res.dry)} از ۲۵ (${res.moisture})</span></div>
                  <div class="axis-bar moist-bar" dir="ltr"><div class="axis-marker" style="left:${dryPct}%"></div></div>
                  <div class="flex-between" dir="ltr" style="font-size:12px; color:var(--text-light);"><span>تر (≤۱۳)</span><span>معتدل (۱۴-۱۶)</span><span>خشک (≥۱۷)</span></div>
                </div>
              </div>

              <!-- Rich Insights from مزاج شناسی.docx -->
              ${res.insufficientData ? '' : `<div class="grid grid-2">
                <div class="card card-mint stack-sm" style="padding:14px;">
                  <strong style="color:var(--green-800);">🧬 ویژگی‌ها و نقاط قوت (تیپ‌شناسی سنتی)</strong>
                  <p class="product-summary"><strong>جسمانی:</strong> ${prof.physical}</p>
                  <p class="product-summary"><strong>رفتاری:</strong> ${prof.behavior}</p>
                  <p class="product-summary"><strong>نقاط قوت:</strong> ${prof.strengths}</p>
                </div>
                <div class="card card-saffron stack-sm" style="padding:14px;">
                  <strong style="color:var(--saffron-700);">🌱 سبک زندگی و تغذیه</strong>
                  <p class="product-summary"><strong>سبک زندگی و تغذیه:</strong> ${prof.lifestyle}</p>
                  <p class="product-summary"><strong>چالش‌ها:</strong> ${prof.challenges}</p>
                  <p class="product-summary" style="font-size:12px; color:var(--text-light);">اقتباس از پرسشنامه ۲۰ سؤالی سلمان‌نژاد و مقیاس خوداظهاری مجاهدی و همکاران (۲۰۱۴)؛ آستانه‌ها و نسخه کوتاه این سایت اختصاصی است${res.mode === 10 ? ' — نسخه سریع ۱۰ سؤالی اعتبارسنجی مستقل نشده است' : ''}.</p>
                </div>
              </div>`}

              <div class="flex-row">
                <button type="button" class="btn btn-primary btn-sm" onclick="MizajApp.showAllMatches()">مشاهده همه محصولات متناسب (همین پایین ↓)</button>
                <button type="button" class="btn btn-rose btn-sm" onclick="PrintService.printMizajResult()">📄 چاپ / ذخیره PDF نتیجه</button>
                <a href="https://ble.ir/reihan_kashan_313" target="_blank" rel="noopener" class="btn btn-outline btn-sm">مشاوره رایگان در بله</a>
                <button type="button" class="btn btn-soft btn-sm" onclick="Utils.copy('برآورد خوداظهاری مزاج من در ریحان کاشان: ${prof.title} (گرمی ${res.hot}، خشکی ${res.dry}) - صرفاً آموزشی', 'خلاصه نتیجه کپی شد')">کپی خلاصه نتیجه</button>
              </div>
            </div>

            <!-- Interactive Safety Filter -->
            <div class="card stack-sm">
              <h3 style="font-size:16px; font-weight:900;">🛡️ فیلتر ایمنی پیش از انتخاب محصول</h3>
              <p class="product-summary">اگر هر یک از شرایط زیر را دارید تیک بزنید تا محصولات نامناسب به‌صورت خودکار از پیشنهادهای زیر حذف شوند:</p>
              <div class="flex-row">
                ${SAFETY_FLAGS.map(f => `
                  <label class="chip-btn ${this.state.safety.includes(f.id) ? 'active' : ''}" style="display:inline-flex; align-items:center; gap:6px; cursor:pointer;">
                    <input type="checkbox" ${this.state.safety.includes(f.id) ? 'checked' : ''} onchange="MizajApp.toggleSafety('${f.id}', this.checked)" style="accent-color:#fff;" />
                    <span>${f.label}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <!-- Dedicated Tailored Product Recommendations (Gated by insufficientData & synced with screening) -->
            ${res.insufficientData ? `
              <div class="card card-saffron stack-sm" style="text-align:center; padding:24px;">
                <h3 style="font-size:17px; font-weight:900;">پیشنهاد محصول به دلیل ناکافی بودن پاسخ‌ها نمایش داده نشد</h3>
                <p class="product-summary">برای دریافت پیشنهادهای دقیق و ایمن متناسب با مزاج، آزمون را کامل‌تر انجام دهید یا مستقیم وارد فروشگاه شوید.</p>
                <div class="flex-row" style="justify-content:center;">
                  <button type="button" class="btn btn-rose btn-sm" onclick="MizajApp.restart()">انجام مجدد آزمون</button>
                  <button type="button" class="btn btn-primary btn-sm" onclick="Router.go('store')">ورود به فروشگاه</button>
                </div>
              </div>
            ` : `
              <div id="mizaj-recs-section" class="card card-mint stack-md">
                ${(this.state.screening.includes('chronic') || this.state.screening.includes('under18')) ? `
                  <div class="card card-rose" style="font-size:13px; color:var(--rose-700); font-weight:700; padding:12px;">
                    ⚠️ به دلیل انتخاب گزینه «${this.state.screening.includes('chronic') ? 'بیماری مزمن / داروی مداوم' : ''}${this.state.screening.includes('chronic') && this.state.screening.includes('under18') ? ' و ' : ''}${this.state.screening.includes('under18') ? 'سن زیر ۱۸ سال' : ''}» در غربال ابتدایی، محصولات دارای هشدار تداخل دارویی یا محدودیت سنی از فهرست زیر حذف شده‌اند؛ برای دقت بیشتر شرایط خاص خود (مثل رفلاکس معده) را نیز از کادر بالا تیک بزنید و پیش از مصرف منظم با پزشک مشورت کنید.
                  </div>
                ` : ''}
                <div class="flex-between">
                  <div>
                    <span class="pill pill-green">🎯 اختصاصی برای ${prof.title}</span>
                    <h3 style="font-size:18px; font-weight:900; margin-top:6px;">محصولات پیشنهادی متناسب با مزاج شما</h3>
                    <p class="product-summary">پیشنهاد صرفاً آموزشی بر اساس طبع سنتی (فیلترشده با شرایط ایمنی شما)؛ جایگزین نظر پزشک نیست.</p>
                  </div>
                  ${top3Ids.length ? `<button type="button" class="btn btn-rose btn-sheen btn-sm" onclick="Cart.addMultiple([${top3Ids.map(x => `'${x}'`).join(',')}], '${Utils.escJs(prof.title)}', this); MizajApp.render();">+ افزودن ۳ پیشنهاد برتر به سبد</button>` : ''}
                </div>
                <div class="grid grid-3">
                  ${suggestions.length ? suggestions.map((p, idx) => {
                    const inCart = (Cart.data.items[p.id] || 0) > 0;
                    const tapFx = MotionFX.tapTypeFor(p.id, idx);
                    return `
                      <div class="product-card scroll-zoom ${inCart ? 'selected' : ''}" data-tap="${tapFx}" style="padding:14px;">
                        <div class="product-top">
                          <div class="product-thumb" onclick="Modal.openProduct('${p.id}')">${StoreUI.productImgHtml(p)}</div>
                          <div style="flex:1;">
                            <button type="button" class="product-name" onclick="Modal.openProduct('${p.id}')">${Utils.esc(p.name)}</button>
                            <div class="flex-row" style="margin-top:4px; gap:4px;">
                              <span class="pill pill-gray" style="font-size:11px;">${p.vol}</span>
                              <span class="pill pill-saffron" style="font-size:11px;">${p.tempLabel}</span>
                            </div>
                          </div>
                        </div>
                        <p class="product-summary">${Utils.esc(p.summary)}</p>
                        <div class="product-footer">
                          <strong style="color:var(--green-800);">${Utils.faNum(p.price)} ت</strong>
                          <div class="flex-row" style="gap:6px;">
                            <button type="button" class="btn btn-soft btn-sm" onclick="Modal.openProduct('${p.id}')">شناسنامه</button>
                            <div data-inline-qty="${p.id}" data-inline-label="+ افزودن">${Cart.inlineStepperHtml(p, '+ افزودن')}</div>
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('') : '<p class="product-summary">با توجه به شرایط ایمنی انتخاب‌شده، پیش از خرید حتماً با پزشک یا پشتیبانی مشورت کنید.</p>'}
                </div>
              </div>
            `}
          </div>
        `;
        MotionFX.observeAll();
      }
    };

    const MizajHero = {
      activeDrop: null,
      mobOpen: false,
      openDrop(id) {
        this.activeDrop = id;
        document.querySelectorAll('[data-mz-drop-menu]').forEach(el => el.classList.toggle('open', el.dataset.mzDropMenu === id));
        document.querySelectorAll('[data-mz-drop-btn]').forEach(el => el.classList.toggle('open', el.dataset.mzDropBtn === id));
      },
      closeDrops() {
        this.activeDrop = null;
        document.querySelectorAll('[data-mz-drop-menu]').forEach(el => el.classList.remove('open'));
        document.querySelectorAll('[data-mz-drop-btn]').forEach(el => el.classList.remove('open'));
      },
      toggleDrop(id) {
        if (this.activeDrop === id) this.closeDrops();
        else this.openDrop(id);
      },
      toggleMobileMenu(forceState) {
        this.mobOpen = typeof forceState === 'boolean' ? forceState : !this.mobOpen;
        const btn = document.getElementById('mz-mob-toggle');
        const menu = document.getElementById('mz-mob-menu');
        if (btn) {
          btn.classList.toggle('open', this.mobOpen);
          btn.setAttribute('aria-expanded', this.mobOpen ? 'true' : 'false');
        }
        if (menu) {
          menu.classList.toggle('open', this.mobOpen);
          menu.setAttribute('aria-hidden', this.mobOpen ? 'false' : 'true');
        }
      },
      scrollToStage(tab = 'quiz') {
        this.closeDrops();
        this.toggleMobileMenu(false);
        MizajApp.setSubTab(tab);
        const targetId = tab === 'guide' ? 'mizaj-tab-guide' : 'mizaj-stage';
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      },
      launchQuiz(mode) {
        this.closeDrops();
        this.toggleMobileMenu(false);
        MizajApp.setSubTab('quiz');
        MizajApp.start(mode);
        setTimeout(() => {
          const el = document.getElementById('mizaj-stage');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      },
      openGuide() {
        this.scrollToStage('guide');
      },
      syncVideo(isMizajActive) {
        const vid = document.getElementById('mizaj-hero-video');
        if (!vid) return;
        const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const slowNet = !!(conn && (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g'));
        if (isMizajActive && !MotionFX.reduced() && !slowNet) {
          if (!vid.getAttribute('src') && vid.dataset.src) {
            vid.src = vid.dataset.src;
            vid.load();
          }
          vid.muted = true;
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          try { vid.pause(); } catch (e) {}
        }
      }
    };


    const RUNWAY_SETS = [
      {
        slug: 'golab-suite',
        name: 'پذیرایی، طراوت و آرامش',
        sub: 'سه قلم اصیل برای شربت، چای و پذیرایی مجلسی',
        img: WIKI.damask,
        localImg: WIKI_LOCAL.damask,
        ids: ['golab-ala', 'bidmeshk', 'sharbat-golab'],
        pins: [{ x: 48, y: 26 }, { x: 34, y: 54 }, { x: 64, y: 74 }]
      },
      {
        slug: 'liver-cool',
        name: 'کبد، صفرا و پوست',
        sub: 'ترکیب خنک سنتی همراه با سبک زندگی سالم',
        img: WIKI.chicory,
        localImg: WIKI_LOCAL.chicory,
        ids: ['kasni', 'shatereh', 'kharmaryam'],
        pins: [{ x: 52, y: 24 }, { x: 32, y: 56 }, { x: 66, y: 76 }]
      },
      {
        slug: 'evening-calm',
        name: 'آرامش عصرانه و خواب',
        sub: 'آرامش عصرانه، کاهش تنش و کیفیت خواب شبانه',
        img: WIKI.lavender,
        localImg: WIKI_LOCAL.lavender,
        ids: ['baharnarenj', 'ostokhodoos', 'badrangbooyeh'],
        pins: [{ x: 50, y: 25 }, { x: 36, y: 55 }, { x: 62, y: 75 }]
      },
      {
        slug: 'digest-after',
        name: 'گوارش و سبکی بعد غذا',
        sub: 'همراه وعده‌های سنگین و رفع نفخ سنتی',
        img: WIKI.mint,
        localImg: WIKI_LOCAL.mint,
        ids: ['nana', 'chehelgiyah', 'zeniyan'],
        pins: [{ x: 46, y: 26 }, { x: 64, y: 54 }, { x: 38, y: 76 }]
      },
      {
        slug: 'kidney-balance',
        name: 'سلامت کلیه و مجاری ادراری',
        sub: 'عرقیات سنتی همراه نوشیدن آب کافی',
        img: WIKI.camelthorn,
        localImg: WIKI_LOCAL.camelthorn,
        ids: ['kharshotor', 'kharkhasak', 'gazneh'],
        pins: [{ x: 50, y: 24 }, { x: 34, y: 56 }, { x: 62, y: 74 }]
      },
      {
        slug: 'winter-warmth',
        name: 'گرمی‌بخش فصل سرد',
        sub: 'نوشیدنی‌های گرم و معطر برای فصل سرد و مراقبت گلو',
        img: WIKI.cinnamon,
        localImg: WIKI_LOCAL.cinnamon,
        ids: ['zanjabil', 'darchin', 'avishan'],
        pins: [{ x: 48, y: 26 }, { x: 64, y: 54 }, { x: 36, y: 75 }]
      }
    ];

    class RunwaySection extends HTMLElement {
      connectedCallback() {
        if (this._mounted) return;
        this._mounted = true;
        this.n = RUNWAY_SETS.length;
        this.N = 12; // 6 originals + 6 clones
        this.index = 0;
        this.target = 0;
        this.cur = MotionFX.reduced() ? 0 : -1.15;
        this.vel = 0;
        this.still = false;
        this.playing = false;
        this.engaged = false;
        this.panelHover = false;
        this.zoomed = false;
        this.dragging = false;
        this.visible = true;
        this.isPhone = window.innerWidth <= 860;
        this.rafId = null;
        this.autoTimer = null;
        this.lastTime = 0;
        this.W = 800;
        this.H = 540;
        this.unit = 240;

        this.buildMarkup();
        this.cacheNodes();
        this.bindEvents();
        this.measure();
        this.setIndex(0, true);
        this.kick();

        if (!MotionFX.reduced() && this.dataset.autoplay === 'true') {
          this.play(true);
        }
      }

      disconnectedCallback() {
        cancelAnimationFrame(this.rafId);
        clearTimeout(this.autoTimer);
        if (this._ro) this._ro.disconnect();
        if (this._io) this._io.disconnect();
        window.removeEventListener('resize', this._onResize);
      }

      buildMarkup() {
        const sets = RUNWAY_SETS.map((set, i) => {
          const products = set.ids.map(id => CATALOG.find(p => p.id === id)).filter(Boolean);
          const sum = products.reduce((a, p) => a + p.price, 0);
          return { ...set, idx: i, products, sum };
        });
        this.sets = sets;

        const bodyHtml = (s, i, isClone = false) => `
          <div class="rw__model" data-rw-model data-index="${i}" ${isClone ? 'data-rw-clone' : ''} aria-hidden="true">
            <span class="rw__shadow"></span>
            <div class="rw__figure">
              <div class="rw__art">
                <img src="${s.localImg}" alt="${Utils.esc(s.name)}" loading="${isClone ? 'lazy' : 'eager'}" decoding="async" draggable="false"
                     onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${s.img}';}else{SVG.apply(this,'herb');}" />
                <div class="rw__art-grad"></div>
                <div class="rw__art-cap">
                  <div class="rw__art-name">${Utils.esc(s.name)}</div>
                </div>
                <button type="button" class="rw__hit" data-rw-go="${i}" aria-label="مجموعه ${Utils.faNum(s.idx + 1)}: ${Utils.esc(s.name)}" tabindex="-1"></button>
              </div>
            </div>
          </div>`;

        const actorsHtml =
          sets.map((s, i) => bodyHtml(s, i, false)).join('') +
          sets.map((s, i) => bodyHtml(s, i + this.n, true)).join('');

        const heroesHtml = sets.map((s, i) => `
          <div class="rw__hero ${i === 0 ? 'is-on' : ''}" data-rw-hero data-index="${i}">
            <span class="rw__shadow"></span>
            <div class="rw__figure">
              <div class="rw__art">
                <img src="${s.localImg}" alt="${Utils.esc(s.name)}" loading="eager" decoding="async" draggable="false"
                     onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${s.img}';}else{SVG.apply(this,'herb');}" />
                <div class="rw__art-grad"></div>
                <div class="rw__art-cap">
                  <div class="rw__art-name">${Utils.esc(s.name)}</div>
                </div>
                <button type="button" class="rw__zoom" data-rw-zoom aria-label="مشاهده مجموعه: ${Utils.esc(s.name)}" tabindex="${i === 0 ? '0' : '-1'}"></button>
                <div class="rw__pins">
                  ${s.products.map((p, pi) => {
                    const pt = s.pins[pi] || { x: 50, y: 25 + pi * 25 };
                    return `<button type="button" class="rw__pin ${pt.x > 55 ? 'tip-left' : ''}" data-rw-pin="${pi + 1}" data-tip="${Utils.esc(p.name)}" style="left:${pt.x}%; top:${pt.y}%;" aria-label="${Utils.faNum(pi + 1)}: ${Utils.esc(p.name)}"><span class="rw__pin-dot">${Utils.faNum(pi + 1)}</span></button>`;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>`).join('');

        const ticksHtml = sets.map((s, i) => `
          <button type="button" class="rw__tick" data-rw-tick="${i}" aria-current="${i === 0 ? 'true' : 'false'}" aria-label="مجموعه ${Utils.faNum(i + 1)}: ${Utils.esc(s.name)}">
            <span class="rw__tick-bar"></span>
            <span class="rw__tick-label">۰${Utils.faNum(i + 1)}<span class="rw__tick-name">&nbsp;&nbsp;${Utils.esc(s.name)}</span></span>
          </button>`).join('');

        const panelsHtml = sets.map((s, i) => `
          <div class="rw__look-panel ${i === 0 ? 'is-in' : ''}" data-rw-panel="${i}" ${i === 0 ? '' : 'hidden'}>
            <div class="rw__mhead">
              <span class="rw__mhead-title">${Utils.esc(s.name)}</span>
              <span class="rw__label">۳ محصول</span>
            </div>
            <ul class="rw__items" role="list">
              ${s.products.map((p, pi) => {
                const remote = p.wikiImg || Media.packSrc();
                const local = wikiLocal(remote);
                const fb = SVG.bottleDataUri(p.name, p.vol);
                const inCart = (Cart.data.items[p.id] || 0) > 0;
                return `
                  <li class="rw__item ${inCart ? 'is-added' : ''}" data-rw-card="${pi + 1}" data-pid="${p.id}" style="--i:${pi + 1};">
                    <div class="rw__media" onclick="DetailView.open('${p.id}', this)">
                      <img src="${local}" alt="${Utils.esc(p.name)}" loading="lazy"
                           onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${remote}';}else{this.onerror=null;this.src='${fb}';}" />
                      <span class="rw__num">${Utils.faNum(pi + 1)}</span>
                    </div>
                    <div class="rw__info">
                      <span class="rw__type">${Utils.esc(p.cat)} • ${Utils.esc(p.tempLabel)}</span>
                      <button type="button" class="rw__name" onclick="DetailView.open('${p.id}', this.closest('.rw__item').querySelector('.rw__media'))">${Utils.esc(p.name)}</button>
                      <span class="rw__price">${Utils.faNum(p.price)} تومان</span>
                    </div>
                    <button type="button" class="rw__add" data-rw-add="${p.id}" aria-label="افزودن ${Utils.esc(p.name)} به سبد خرید">
                      <svg class="rw__ico-plus" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v16M4 12h16"/></svg>
                      <svg class="rw__ico-check" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
                    </button>
                    <div class="rw__qty-ctrl">
                      <button type="button" class="rw__qbtn" data-rw-dec="${p.id}" aria-label="کاهش تعداد ${Utils.esc(p.name)}">−</button>
                      <span class="rw__qval" data-rw-qval>${Utils.faNum(Cart.data.items[p.id] || 0)}</span>
                      <button type="button" class="rw__qbtn" data-rw-inc="${p.id}" aria-label="افزایش تعداد ${Utils.esc(p.name)}">+</button>
                    </div>
                  </li>`;
              }).join('')}
            </ul>
            <div class="rw__bundle">
              <div class="rw__bundle-row">
                <div>
                  <span class="rw__bundle-title">تکمیل این مجموعه</span>
                  <span class="rw__bundle-note">افزودن یکجای هر ۳ محصول به سبد</span>
                </div>
                <div class="rw__bundle-price"><strong>${Utils.faNum(s.sum)} تومان</strong></div>
              </div>
              <button type="button" class="rw__cta" data-rw-all="${i}">
                <span data-rw-cta-text>افزودن کل مجموعه به سبد</span>
                <svg width="20" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M25 7H1M7 1L1 7l6 6"/></svg>
              </button>
            </div>
          </div>`).join('');

        this.innerHTML = `
          <div class="rw__sticky">
            <div class="rw__grid">
              <div class="rw__left">
                <div class="rw__head">
                  <div class="rw__intro">
                    <h2 class="rw__title">مجموعه‌های برگزیده ریحان</h2>
                  </div>
                </div>
                <div class="rw__stage" data-rw-stage tabindex="0" role="region" aria-roledescription="carousel" aria-label="چرخ‌وفلک مجموعه‌های ریحان کاشان">
                  <div class="rw__actors" data-rw-actors>${actorsHtml}</div>
                  <div class="rw__heroes" data-rw-heroes>${heroesHtml}</div>
                  <span class="rw__sweep" aria-hidden="true"></span>
                  <span class="rw__cursor" data-rw-cursor aria-hidden="true">
                    <span class="rw__cursor-in">
                      <span class="rw__cursor-label rw__cursor-drag">بکشید</span>
                      <span class="rw__cursor-label rw__cursor-view">مشاهده</span>
                    </span>
                  </span>
                  <span class="rw__walk" aria-hidden="true"><span class="rw__walk-line"></span></span>
                </div>
                <div class="rw__controls">
                  <button type="button" class="rw__icon" data-rw-prev aria-label="مجموعه قبلی">
                    <svg width="24" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M25 7H1M7 1L1 7l6 6"/></svg>
                  </button>
                  <div class="rw__ticks">${ticksHtml}</div>
                  <button type="button" class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="پخش خودکار">
                    <svg class="rw__ico-play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>
                    <svg class="rw__ico-pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z"/></svg>
                  </button>
                  <button type="button" class="rw__icon" data-rw-next aria-label="مجموعه بعدی">
                    <svg width="24" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
                  </button>
                </div>

                <!-- View Set Popup Lightbox -->
                <div class="rw__lb" data-rw-lb role="region" aria-label="مشاهده مجموعه" aria-hidden="true">
                  <div class="rw__lb-top">
                    <div>
                      <span class="rw__lb-kicker" data-rw-lb-kicker></span>
                      <span class="rw__lb-name" data-rw-lb-name></span>
                    </div>
                    <button type="button" class="rw__lb-close" data-rw-zoom-close aria-label="بستن">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5L5 19"/></svg>
                    </button>
                  </div>
                  <div class="rw__lb-stage" data-rw-lb-stage></div>
                  <p class="rw__lb-hint">روی هر شماره بزنید تا محصول مربوطه در پنل کناری برجسته شود</p>
                </div>
              </div>

              <aside class="rw__panel">
                <div class="rw__panel-inner">
                  <div class="rw__panel-head">
                    <h3 class="rw__panel-title">در این مجموعه</h3>
                    <span class="rw__label" data-rw-pieces>۳ محصول</span>
                  </div>
                  ${panelsHtml}
                </div>
              </aside>
            </div>
          </div>`;
      }

      cacheNodes() {
        this.stage = this.querySelector('[data-rw-stage]');
        this.bodies = Array.from(this.querySelectorAll('[data-rw-model]')).map((el, i) => ({ el, i, w: 260, blurStr: '' }));
        this.heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
        this.ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
        this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
        this.autoBtn = this.querySelector('[data-rw-auto]');
        this.cursorEl = this.querySelector('[data-rw-cursor]');
        this.lb = this.querySelector('[data-rw-lb]');
        this.lbStage = this.querySelector('[data-rw-lb-stage]');
        this.lbKicker = this.querySelector('[data-rw-lb-kicker]');
        this.lbName = this.querySelector('[data-rw-lb-name]');
        this.panelEl = this.querySelector('.rw__panel');
      }

      bindEvents() {
        this._onResize = () => { clearTimeout(this._rt); this._rt = setTimeout(() => this.measure(), 110); };
        window.addEventListener('resize', this._onResize);
        if (window.ResizeObserver) {
          this._ro = new ResizeObserver(() => this.measure());
          this._ro.observe(this.stage);
        }
        if (window.IntersectionObserver) {
          this._io = new IntersectionObserver((ents) => {
            this.visible = ents[0]?.isIntersecting ?? true;
            if (this.visible) { this.measure(); this.kick(); }
          }, { threshold: 0 });
          this._io.observe(this);
        }

        // Custom glass cursor on fine-pointer desktop
        if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches && this.cursorEl) {
          this.classList.add('rw--cursor');
          let cx = -120, cy = -120, tx = -120, ty = -120, crun = false;
          const stepC = () => {
            const lerp = MotionFX.reduced() ? 1 : 0.18;
            cx += (tx - cx) * lerp;
            cy += (ty - cy) * lerp;
            this.cursorEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
            if (Math.hypot(tx - cx, ty - cy) > 0.25) requestAnimationFrame(stepC);
            else crun = false;
          };
          this.stage.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse') return;
            const r = this.stage.getBoundingClientRect();
            tx = e.clientX - r.left; ty = e.clientY - r.top;
            if (!this.cursorEl.classList.contains('is-on')) {
              cx = tx; cy = ty;
              this.cursorEl.classList.add('is-on');
            }
            const overZoom = !!e.target.closest('[data-rw-zoom]');
            const overLink = !!e.target.closest('[data-rw-go], [data-rw-pin]');
            this.cursorEl.classList.toggle('is-view', overZoom && !this.dragging);
            this.cursorEl.classList.toggle('is-link', overLink && !overZoom && !this.dragging);
            if (!crun) { crun = true; requestAnimationFrame(stepC); }
          }, { passive: true });
          this.stage.addEventListener('pointerleave', () => {
            this.cursorEl.classList.remove('is-on', 'is-view', 'is-link');
          });
        }

        // Pointer drag / swipe on stage
        let pid = null, sx = 0, sy = 0, st = 0, moved = false, suppressClick = false;
        this.stage.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          if (this.zoomed) return;
          pid = e.pointerId; sx = e.clientX; sy = e.clientY; st = this.target; moved = false;
        });
        this.stage.addEventListener('pointermove', (e) => {
          if (pid === null || e.pointerId !== pid) return;
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (!moved) {
            if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { pid = null; return; }
            if (Math.abs(dx) > 8 && Math.abs(dx) > 1.15 * Math.abs(dy)) {
              moved = true; this.dragging = true; this.classList.add('is-dragging');
              this.setStill(false);
              try { this.stage.setPointerCapture(pid); } catch (err) {}
            }
          }
          if (moved) {
            this.target = st - dx / this.unit;
            this.kick();
          }
        });
        const endDrag = (e) => {
          if (pid === null || (e && e.pointerId !== pid)) return;
          const dx = e ? (e.clientX - sx) : 0;
          pid = null;
          if (moved) {
            this.dragging = false;
            this.classList.remove('is-dragging');
            suppressClick = true;
            setTimeout(() => { suppressClick = false; }, 70);
            const from = Math.round(st);
            if (this.isPhone) {
              if (Math.abs(dx) > 28) this.moveTo(from + (dx > 0 ? -1 : 1));
              else this.moveTo(from);
            } else {
              const dest = Math.max(from - 2, Math.min(from + 2, Math.round(this.target)));
              this.moveTo(dest);
            }
          }
        };
        this.stage.addEventListener('pointerup', endDrag);
        this.stage.addEventListener('pointercancel', endDrag);

        // Horizontal trackpad wheel
        let wAcc = 0, wLock = false;
        this.stage.addEventListener('wheel', (e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
            e.preventDefault();
            if (wLock) return;
            wAcc += e.deltaX;
            if (Math.abs(wAcc) > 45) {
              if (wAcc > 0) this.next(); else this.prev();
              wAcc = 0; wLock = true;
              setTimeout(() => { wLock = false; }, 480);
            }
          }
        }, { passive: false });

        // Keyboard
        this.stage.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); this.prev(); }
        });
        this.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && this.zoomed) this.closeZoom();
        });

        // Panel hover pauses autoplay
        this.panelEl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') this.panelHover = true; });
        this.panelEl.addEventListener('pointerleave', () => { this.panelHover = false; });

        // Hover hot-linking between panel rows and popup pins
        this.panelEl.addEventListener('pointerover', (e) => {
          if (e.pointerType !== 'mouse') return;
          const card = e.target.closest('[data-rw-card]');
          if (card) this.hot(Number(card.dataset.rwCard), false);
        });
        this.panelEl.addEventListener('pointerout', (e) => {
          const card = e.target.closest('[data-rw-card]');
          if (card && !card.contains(e.relatedTarget)) this.hot(0, false);
        });

        // Delegated Click Router
        this.addEventListener('click', (e) => {
          if (suppressClick) { e.preventDefault(); e.stopPropagation(); return; }
          if (e.target.closest('[data-rw-zoom-close]')) { this.closeZoom(); return; }
          if (this.zoomed && (e.target === this.lb || e.target === this.lbStage)) { this.closeZoom(); return; }
          if (e.target.closest('[data-rw-zoom]')) { this.openZoom(); return; }
          if (e.target.closest('[data-rw-next]')) { this.next(); return; }
          if (e.target.closest('[data-rw-prev]')) { this.prev(); return; }
          const tick = e.target.closest('[data-rw-tick]');
          if (tick) { this.go(Number(tick.dataset.rwTick)); return; }
          if (e.target.closest('[data-rw-auto]')) {
            if (!this.playing) this.engaged = false;
            this.play(!this.playing);
            return;
          }
          const pin = e.target.closest('[data-rw-pin]');
          if (pin) {
            this.engage();
            this.hot(Number(pin.dataset.rwPin), true);
            return;
          }
          const goBtn = e.target.closest('[data-rw-go]');
          if (goBtn) {
            const bodyIdx = Number(goBtn.dataset.rwGo);
            const k = this.ringRank(bodyIdx);
            if (Math.abs(k) < 0.25) this.openZoom();
            else this.moveTo(Math.round(this.target) + Math.round(k));
            return;
          }
          const incBtn = e.target.closest('[data-rw-inc]');
          if (incBtn) { this.engage(); Cart.changeQty(incBtn.dataset.rwInc, 1, incBtn); return; }
          const decBtn = e.target.closest('[data-rw-dec]');
          if (decBtn) { this.engage(); Cart.changeQty(decBtn.dataset.rwDec, -1); return; }
          const addBtn = e.target.closest('[data-rw-add]');
          if (addBtn) {
            this.engage();
            const card = addBtn.closest('[data-rw-card]');
            const pid = addBtn.dataset.rwAdd || card?.dataset.pid;
            if (pid) {
              Cart.changeQty(pid, 1, addBtn);
              this.syncFromCart();
            }
            return;
          }
          const allBtn = e.target.closest('[data-rw-all]');
          if (allBtn) {
            this.engage();
            const setIdx = Number(allBtn.dataset.rwAll);
            const s = this.sets[setIdx];
            if (s) {
              Cart.addMultiple(s.ids, s.name);
              this.syncFromCart();
            }
          }
        });
      }

      engage() {
        this.engaged = true;
        this.play(false);
      }

      syncPanelComplete(setIdx) {
        const panel = this.panels[setIdx];
        if (!panel) return;
        const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
        const allAdded = cards.length > 0 && cards.every(c => (Cart.data.items[c.dataset.pid] || 0) > 0);
        panel.classList.toggle('is-complete', allAdded);
        const ctaText = panel.querySelector('[data-rw-cta-text]');
        if (ctaText) ctaText.textContent = allAdded ? 'کل مجموعه در سبد خرید شماست ✓' : 'افزودن کل مجموعه به سبد';
      }

      syncFromCart() {
        this.panels.forEach((panel, idx) => {
          panel.querySelectorAll('[data-rw-card]').forEach(c => {
            const q = Cart.data.items[c.dataset.pid] || 0;
            c.classList.toggle('is-added', q > 0);
            const qv = c.querySelector('[data-rw-qval]');
            if (qv) qv.textContent = Utils.faNum(q);
          });
          this.syncPanelComplete(idx);
        });
      }

      measure() {
        this.isPhone = window.innerWidth <= 860;
        const hdr = document.querySelector('.site-header')?.offsetHeight || 72;
        if (!this.isPhone) {
          this.style.setProperty('--rw-frame-h', Math.min(640, Math.max(500, window.innerHeight - hdr - 32)) + 'px');
        }
        const rect = this.stage.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        this.W = rect.width;
        this.H = rect.height;
        const fs = this.isPhone ? 1 : 1.08;
        this.style.setProperty('--rw-fs', String(fs));
        const mh = this.isPhone
          ? Math.max(200, Math.round(this.H - 48))
          : Math.max(230, Math.round((this.H - 54) / fs));
        this.stage.style.setProperty('--rw-model-h', mh + 'px');
        this.stage.style.setProperty('--rw-hx', this.isPhone ? '50%' : '50%');
        this.stage.style.setProperty('--rw-hy', this.isPhone ? '22px' : '28px');
        this.unit = Math.max(this.isPhone ? 110 : 140, this.W * 0.28);
        this.bodies.forEach(b => { b.w = b.el.offsetWidth || mh * 0.62; });
        this.renderAll();
      }

      wrapMod(x, m) { return ((x % m) + m) % m; }

      ringRank(bodyIdx) {
        let d = this.wrapMod(bodyIdx - this.cur, this.N);
        if (d > this.N / 2) d -= this.N;
        return d;
      }

      setStill(v) {
        if (this.still === v) return;
        this.still = v;
        this.classList.toggle('rw--still', v);
      }

      setIndex(i, silent = false) {
        const idx = this.wrapMod(i, this.n);
        const changed = idx !== this.index || silent;
        this.index = idx;
        if (this.zoomed && !silent) this.closeZoom();
        this.style.setProperty('--rw-progress', ((idx + 1) / this.n).toFixed(3));
        this.heroes.forEach((h, j) => {
          h.classList.toggle('is-on', j === idx);
          const z = h.querySelector('[data-rw-zoom]');
          if (z) z.tabIndex = j === idx ? 0 : -1;
        });
        this.ticks.forEach((t, j) => {
          t.setAttribute('aria-current', j === idx ? 'true' : 'false');
          t.classList.toggle('is-past', j < idx);
        });
        this.panels.forEach((p, j) => {
          p.hidden = j !== idx;
          p.classList.remove('is-in');
        });
        const actPanel = this.panels[idx];
        if (actPanel) {
          void actPanel.offsetWidth;
          actPanel.classList.add('is-in');
          this.syncPanelComplete(idx);
        }
        if (!silent && changed && !MotionFX.reduced()) {
          this.stage.classList.remove('is-sweep');
          void this.stage.offsetWidth;
          this.stage.classList.add('is-sweep');
        }
        this.hot(0, false);
        if (this.playing) this.restartAutoBar();
        this.kick();
      }

      moveTo(T) {
        this.target = T;
        this.setStill(false);
        this.setIndex(Math.round(T));
      }
      next() { this.moveTo(Math.round(this.target) + 1); }
      prev() { this.moveTo(Math.round(this.target) - 1); }
      go(i) {
        let d = this.wrapMod(i - this.index, this.n);
        if (d > this.n / 2) d -= this.n;
        this.moveTo(Math.round(this.target) + d);
      }

      play(on) {
        this.playing = !!on;
        this.classList.toggle('is-playing', this.playing);
        this.autoBtn?.setAttribute('aria-pressed', this.playing ? 'true' : 'false');
        clearTimeout(this.autoTimer);
        this.ticks.forEach(t => t.classList.remove('is-run'));
        if (this.playing) this.restartAutoBar();
      }

      restartAutoBar() {
        clearTimeout(this.autoTimer);
        this.ticks.forEach(t => t.classList.remove('is-run'));
        const curTick = this.ticks[this.index];
        if (curTick) { void curTick.offsetWidth; curTick.classList.add('is-run'); }
        const speed = Number(this.dataset.speed || 5000);
        this.autoTimer = setTimeout(() => {
          if (this.playing && this.visible && !this.dragging && !document.hidden && !this.panelHover && !this.zoomed && !this.engaged) {
            this.next();
          } else if (this.playing) {
            this.restartAutoBar();
          }
        }, speed);
      }

      hot(num, scroll = false) {
        this.querySelectorAll('.is-hot').forEach(el => el.classList.remove('is-hot'));
        if (!num) return;
        const pinScope = this.zoomed ? this.lbStage : this.heroes[this.index];
        pinScope?.querySelector(`[data-rw-pin="${num}"]`)?.classList.add('is-hot');
        const panel = this.panels[this.index];
        const card = panel?.querySelector(`[data-rw-card="${num}"]`);
        if (card) {
          card.classList.add('is-hot');
          if (scroll) card.scrollIntoView({ behavior: MotionFX.reduced() ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
        }
      }

      openZoom() {
        if (this.zoomed) return;
        this.engage();
        this.zoomed = true;
        this.hot(0, false);
        const hero = this.heroes[this.index];
        const s = this.sets[this.index];
        const fig = hero.querySelector('.rw__figure');
        const a = fig.getBoundingClientRect();

        this.lbKicker.textContent = `مجموعه ۰${Utils.faNum(this.index + 1)}`;
        this.lbName.textContent = s.name;
        this.lbStage.innerHTML = '';

        const wrap = document.createElement('div');
        wrap.className = 'rw__lb-model';
        const cloneFig = fig.cloneNode(true);
        cloneFig.querySelector('[data-rw-zoom]')?.remove();
        wrap.appendChild(cloneFig);
        this.lbStage.appendChild(wrap);

        const stRect = this.lbStage.getBoundingClientRect();
        const h = Math.max(180, Math.min(stRect.height, stRect.width / 0.62));
        wrap.style.setProperty('--rw-model-h', Math.round(h) + 'px');

        this.classList.add('rw--zoom');
        this.lb.setAttribute('aria-hidden', 'false');

        if (!MotionFX.reduced() && a.height > 20) {
          const b = cloneFig.getBoundingClientRect();
          wrap.style.transition = 'none';
          wrap.style.transformOrigin = '0 100%';
          wrap.style.transform = `translate3d(${(a.left - b.left).toFixed(1)}px, ${(a.bottom - b.bottom).toFixed(1)}px, 0) scale(${(a.height / b.height).toFixed(3)})`;
          void wrap.offsetWidth;
          wrap.style.transition = '';
          wrap.style.transform = '';
        }
      }

      closeZoom() {
        if (!this.zoomed) return;
        this.zoomed = false;
        this.hot(0, false);
        this.classList.remove('rw--zoom');
        this.lb.setAttribute('aria-hidden', 'true');
        setTimeout(() => { if (!this.zoomed) this.lbStage.innerHTML = ''; }, 550);
      }

      put(b, x, bottom, scale, opacity, blur, z) {
        if (x + (b.w * scale) / 2 < -6 || x - (b.w * scale) / 2 > this.W + 6) opacity = 0;
        b.el.style.transform = `translate3d(${x.toFixed(1)}px, ${(-bottom).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(3)})`;
        b.el.style.opacity = opacity.toFixed(3);
        b.el.style.zIndex = String(z);
        b.el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
        b.el.style.pointerEvents = opacity < 0.5 ? 'none' : 'auto';
        const bs = blur > 0.05 ? `blur(${blur.toFixed(1)}px)` : '';
        if (bs !== b.blurStr) { b.blurStr = bs; b.el.style.filter = bs; }
      }

      renderAll() {
        const W = this.W, H = this.H;
        const step = (Math.PI * 2) / this.N;
        const cx = 0.5 * W;
        const R = (this.isPhone ? 0.68 : 0.60) * W;
        const P = (this.isPhone ? 1.85 : 1.65) * W;
        const floor = H - (this.isPhone ? 22 : 28);
        const horizon = 0.36 * H;
        const fs = this.isPhone ? 1 : 1.08;

        for (let a = 0; a < this.N; a++) {
          const b = this.bodies[a];
          let phi = this.wrapMod((a - this.cur) * step, Math.PI * 2);
          if (phi > Math.PI) phi -= Math.PI * 2;
          const z = R * (1 - Math.cos(phi));
          const persp = P / (P + z);
          const sl = Math.abs(phi) / step;
          const scale = persp * (1 + (fs - 1) * Math.max(0, Math.min(1, 1 - sl)));
          const x = cx + R * Math.sin(phi) * persp;
          const feet = horizon + (floor - horizon) * persp;
          const bottom = H - feet;
          const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.2);
          let op = Math.max(0, Math.min(1, (Math.cos(phi) + 0.55) / 0.3));
          if (this.still && sl < 0.03) op = 0;
          const zIdx = Math.round(scale * 1000);
          this.put(b, x, bottom, scale, op, blur, zIdx);
        }
      }

      kick() {
        if (this.rafId) return;
        this.lastTime = 0;
        const loop = (now) => {
          this.rafId = null;
          if (!this.visible || document.hidden) return;
          const dt = this.lastTime ? Math.min(0.034, (now - this.lastTime) / 1000) : 1 / 60;
          this.lastTime = now;

          if (MotionFX.reduced()) {
            this.cur = this.target; this.vel = 0;
          } else {
            const K = 95, C = 2 * Math.sqrt(K);
            const h = dt / 3;
            for (let s = 0; s < 3; s++) {
              const acc = -K * (this.cur - this.target) - C * this.vel;
              this.vel += acc * h;
              this.cur += this.vel * h;
            }
          }

          const settled = !this.dragging && Math.abs(this.cur - this.target) <= 0.0005 && Math.abs(this.vel) <= 0.0005;
          if (settled) {
            this.cur = this.target;
            this.vel = 0;
            this.setStill(true);
            this.renderAll();
            return;
          }
          this.setStill(false);
          this.renderAll();
          this.rafId = requestAnimationFrame(loop);
        };
        this.rafId = requestAnimationFrame(loop);
      }
    }
    if (!customElements.get('runway-section')) {
      customElements.define('runway-section', RunwaySection);
    }

    /* =========================================================================
       ENCYCLOPEDIA CINEMATIC 3-SLIDE HERO & FLOATING SEARCH BAR
       ========================================================================= */
    const HeroEngine = {
      idx: 0,
      wiping: false,
      autoTimer: null,
      rafId: null,
      inView: true,
      kbStart: performance.now(),
      px: 0, py: 0,
      slides: [
        {
          photo: WIKI.damask,
          localPhoto: WIKI_LOCAL.damask,
          thumb: WIKI.damask,
          localThumb: WIKI_LOCAL.damask,
          mood: 'rose',
          title: 'شناسنامه محصولات ریحان کاشان'
        },
        {
          photo: WIKI.orangeBlossom,
          localPhoto: WIKI_LOCAL.orangeBlossom,
          thumb: WIKI.orangeBlossom,
          localThumb: WIKI_LOCAL.orangeBlossom,
          mood: 'sage',
          title: 'شناخت گیاهان اصیل'
        },
        {
          photo: WIKI.chicory,
          localPhoto: WIKI_LOCAL.chicory,
          thumb: WIKI.chicory,
          localThumb: WIKI_LOCAL.chicory,
          mood: 'mint',
          title: 'مصرف ایمن و علمی'
        },
        {
          photo: WIKI.lavender,
          localPhoto: WIKI_LOCAL.lavender,
          thumb: WIKI.lavender,
          localThumb: WIKI_LOCAL.lavender,
          mood: 'lavender',
          title: 'اصالت گلاب کاشان'
        }
      ],
      init() {
        this.slides.forEach((s, i) => {
          const el = document.getElementById('hero-photo-' + i);
          if (el) el.style.backgroundImage = `url('${s.localPhoto}'), url('${s.photo}')`;
        });
        ['cloud-front', 'cloud-back', 'cloud-layer-top'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.style.backgroundImage = `url('${CLOUD_URL}')`;
        });
        const tMap = [
          { id: 'thumb-0', slide: 3 },
          { id: 'thumb-1', slide: 2 },
          { id: 'thumb-2', slide: 1 },
          { id: 'thumb-3', slide: 0 }
        ];
        tMap.forEach((t, k) => {
          const el = document.getElementById(t.id);
          const s = this.slides[t.slide];
          if (el && s) {
            el.style.backgroundImage = `url('${s.localThumb}'), url('${s.thumb}')`;
            el.style.transitionDelay = (140 + k * 65) + 'ms';
          }
        });

        document.querySelectorAll('#hero-slides .hero-slide').forEach((sl, i) => {
          sl.style.opacity = i === 0 ? '1' : '0';
          sl.style.visibility = i === 0 ? 'visible' : 'hidden';
        });

        this.layoutRail(0);
        window.addEventListener('resize', () => this.layoutRail(this.idx));

        if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
          window.addEventListener('pointermove', (e) => {
            if (!document.getElementById('page-encyclopedia')?.classList.contains('active')) return;
            this.px = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
            this.py = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
          }, { passive: true });
        }

        const heroEl = document.getElementById('hero');
        if (window.IntersectionObserver && heroEl) {
          const io = new IntersectionObserver((entries) => {
            this.inView = !!entries[0]?.isIntersecting;
            this.syncLoop();
          }, { rootMargin: '100px 0px' });
          io.observe(heroEl);
        }

        setTimeout(() => {
          heroEl?.classList.add('intro-done');
        }, 120);

        this.syncLoop();
      },
      canRun() {
        if (!this.inView || document.hidden || DetailView.isOpen()) return false;
        return !!document.getElementById('page-encyclopedia')?.classList.contains('active');
      },
      startLoop() {
        if (this.rafId || MotionFX.reduced() || !this.canRun()) return;
        const tick = (now) => {
          this.rafId = null;
          if (!this.canRun() || MotionFX.reduced()) return;
          if (!this.wiping) {
            const elapsed = Math.min(10, (now - this.kbStart) / 1000);
            const scale = 1.04 + elapsed * 0.0035;
            const tx = (this.px * 0.55).toFixed(3);
            const ty = (this.py * 0.45).toFixed(3);
            const photo = document.getElementById('hero-photo-' + this.idx);
            if (photo) photo.style.transform = `translate3d(${tx}%, ${ty}%, 0) scale(${scale.toFixed(4)})`;
          }
          this.rafId = requestAnimationFrame(tick);
        };
        this.rafId = requestAnimationFrame(tick);
      },
      stopLoop() {
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        clearInterval(this.autoTimer);
        this.autoTimer = null;
      },
      syncLoop() {
        if (this.canRun()) {
          this.startLoop();
          this.resetAuto();
        } else {
          this.stopLoop();
        }
      },
      resetAuto() {
        clearInterval(this.autoTimer);
        this.autoTimer = null;
        if (!this.canRun()) return;
        this.autoTimer = setInterval(() => {
          if (this.canRun()) this.goTo((this.idx + 1) % this.slides.length);
        }, 5500);
      },
      layoutRail(activeSlideIdx) {
        const heroEl = document.getElementById('hero');
        if (!heroEl) return;
        const vw = heroEl.clientWidth || Math.min(1168, window.innerWidth - 32);
        const vh = heroEl.clientHeight || 420;
        const isSmall = vw < 700;
        const activeSize = isSmall ? Math.max(58, Math.min(76, vw * 0.175)) : Math.max(76, Math.min(104, vw * 0.092));
        const inactiveSize = isSmall ? Math.max(32, Math.min(40, vw * 0.092)) : Math.max(38, Math.min(50, vw * 0.044));
        const gap = isSmall ? 8 : Math.max(9, vw * 0.009);
        const dockReserve = isSmall ? 24 : 24;
        const maxRailSpace = Math.max(160, vh - dockReserve - 24);
        const rawRailH = activeSize + 3 * inactiveSize + 3 * gap;
        const hScale = rawRailH > maxRailSpace ? (maxRailSpace / rawRailH) : 1;
        const actSz = Math.round(activeSize * hScale);
        const inactSz = Math.round(inactiveSize * hScale);
        const gSz = Math.max(6, Math.round(gap * hScale));
        const totalRailH = actSz + 3 * inactSz + 3 * gSz;
        const cx = isSmall ? Math.max(42, vw * 0.13) : Math.max(74, vw * 0.09);
        const availH = Math.max(totalRailH + 16, vh - dockReserve);
        let y = Math.max(16, Math.round((availH - totalRailH) * 0.5));

        const order = [
          { id: 'thumb-0', slide: 3 },
          { id: 'thumb-1', slide: 2 },
          { id: 'thumb-2', slide: 1 },
          { id: 'thumb-3', slide: 0 }
        ];
        let activeCy = y + actSz / 2;
        order.forEach(item => {
          const el = document.getElementById(item.id);
          if (!el) return;
          const isAct = item.slide === activeSlideIdx;
          const sz = isAct ? actSz : inactSz;
          el.classList.toggle('active', isAct);
          el.style.width = sz + 'px';
          el.style.height = sz + 'px';
          el.style.left = (cx - sz / 2) + 'px';
          el.style.top = y + 'px';
          if (isAct) activeCy = y + sz / 2;
          y += sz + gSz;
        });

        const rIn = actSz / 2 + (isSmall ? 10 : Math.min(26, vw * 0.022));
        const rOut = actSz / 2 + (isSmall ? 22 : Math.min(50, vw * 0.044));
        const ringIn = document.getElementById('ring-inner');
        const ringOut = document.getElementById('ring-outer');
        if (ringIn) {
          ringIn.style.width = (rIn * 2) + 'px';
          ringIn.style.height = (rIn * 2) + 'px';
          ringIn.style.left = (cx - rIn) + 'px';
          ringIn.style.top = (activeCy - rIn) + 'px';
        }
        if (ringOut) {
          ringOut.style.width = (rOut * 2) + 'px';
          ringOut.style.height = (rOut * 2) + 'px';
          ringOut.style.left = (cx - rOut) + 'px';
          ringOut.style.top = (activeCy - rOut) + 'px';
        }
      },
      goTo(nextIdx) {
        if (this.wiping || nextIdx === this.idx) return;
        this.wiping = true;
        this.resetAuto();

        const fromIdx = this.idx;
        const slideEls = document.querySelectorAll('#hero-slides .hero-slide');
        const outEl = slideEls[fromIdx];
        const inEl = slideEls[nextIdx];
        if (!outEl || !inEl) { this.wiping = false; return; }
        const outPhoto = outEl.querySelector('.hero-photo');
        const inPhoto = inEl.querySelector('.hero-photo');
        const outTitle = outEl.querySelector('.hero-title-wrap');
        const inTitle = inEl.querySelector('.hero-title-wrap');
        const mist = document.getElementById('hero-mist-band');

        this.layoutRail(nextIdx);

        if (outTitle) outTitle.style.opacity = '0';
        if (inTitle) inTitle.style.opacity = '1';

        outEl.classList.add('outgoing');
        inEl.classList.add('incoming');
        inEl.style.visibility = 'visible';
        inEl.style.opacity = '1';

        const dur = MotionFX.reduced() ? 60 : 680;
        const t0 = performance.now();
        const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const step = (now) => {
          const raw = Math.min(1, (now - t0) / dur);
          const p = ease(raw);
          const lead = p * 135;
          const solid = lead - 35;
          const mid = lead - 17.5;
          const maskStr = `linear-gradient(270deg, rgba(0,0,0,1) ${solid}%, rgba(0,0,0,.6) ${mid}%, rgba(0,0,0,0) ${lead}%)`;
          inEl.style.webkitMaskImage = maskStr;
          inEl.style.maskImage = maskStr;

          const inScale = 1.09 - 0.05 * p;
          const inX = 1.5 * (1 - p);
          if (inPhoto) inPhoto.style.transform = `translate3d(${inX.toFixed(2)}%, 0, 0) scale(${inScale.toFixed(4)})`;

          const outScale = 1.04 + 0.03 * p;
          const outX = -1.5 * p;
          if (outPhoto) outPhoto.style.transform = `translate3d(${outX.toFixed(2)}%, 0, 0) scale(${outScale.toFixed(4)})`;

          if (mist) {
            const edgeLeft = 100 - Math.max(0, Math.min(100, mid));
            mist.style.left = edgeLeft + '%';
            mist.style.opacity = (Math.sin(Math.PI * raw) * 0.72).toFixed(3);
          }

          if (raw < 1) {
            requestAnimationFrame(step);
          } else {
            outEl.classList.remove('active', 'outgoing');
            outEl.style.opacity = '0';
            outEl.style.visibility = 'hidden';
            if (outTitle) outTitle.style.opacity = '';
            inEl.classList.remove('incoming');
            inEl.classList.add('active');
            inEl.style.visibility = 'visible';
            inEl.style.opacity = '1';
            inEl.style.webkitMaskImage = '';
            inEl.style.maskImage = '';
            if (mist) mist.style.opacity = '0';
            this.idx = nextIdx;
            this.kbStart = performance.now();
            this.wiping = false;
          }
        };
        requestAnimationFrame(step);
      },
      kenBurnsLoop() { this.syncLoop(); }
    };

    /* =========================================================================
       11. ENCYCLOPEDIA UI (5 RICH TABS INCLUDING 4-MIZAJ & MASLD & 7-Q PROTOCOL)
       ========================================================================= */
    const EncycUI = {
      subTab: 'brochures',
      searchQ: '',
      category: 'همه',
      need: 'همه',
      temp: 'all',
      likedOnly: false,
      limit: 12,
      setTab(t, fromUserClick = false) {
        this.subTab = 'brochures';
        this.renderBrochures();
        document.getElementById('encyc-brochures-wrap')?.classList.remove('hidden');
        if (typeof SiteMood !== 'undefined') SiteMood.applyForPage('encyclopedia');
        if (fromUserClick) {
          const targetPanel = document.getElementById('encyc-brochures-wrap');
          if (targetPanel) setTimeout(() => targetPanel.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
        }
        MotionFX.observeAll();
      },
      loadMore() { this.limit += 12; this.renderBrochures(); },
      setCategory(c) {
        this.category = c;
        this.limit = 12;
        this.renderCatTabs();
        this.renderBrochures();
        if (typeof SiteMood !== 'undefined' && !SiteMood.manualLocked) SiteMood.apply(c === 'همه' ? 'mint' : SiteMood.moodForCategory(c), false);
      },
      setTemp(t) {
        this.temp = t;
        this.limit = 12;
        document.querySelectorAll('#encyc-temp-chips .chip-btn[data-etemp]').forEach(b => b.classList.toggle('active', b.dataset.etemp === t));
        this.renderBrochures();
      },
      toggleLikedOnly() {
        this.likedOnly = !this.likedOnly;
        document.getElementById('encyc-liked-chip')?.classList.toggle('active', this.likedOnly);
        this.renderBrochures();
      },
      toggleFiltersPanel() {
        document.getElementById('encyc-filters-panel')?.classList.toggle('hidden');
      },
      clearSearch() {
        const inp = document.getElementById('encyc-search');
        if (inp) inp.value = '';
        this.onSearch('');
      },
      resetFilters() {
        this.category = 'همه';
        this.need = 'همه';
        this.temp = 'all';
        this.likedOnly = false;
        this.searchQ = '';
        const inp = document.getElementById('encyc-search');
        if (inp) inp.value = '';
        document.getElementById('encyc-search-clear')?.classList.add('hidden');
        document.querySelectorAll('#encyc-temp-chips .chip-btn[data-etemp]').forEach(b => b.classList.toggle('active', b.dataset.etemp === 'all'));
        this.renderCatTabs();
        this.renderBrochures();
      },
      activeFilterCount() {
        let c = 0;
        if (this.category !== 'همه') c++;
        if (this.need !== 'همه') c++;
        if (this.temp !== 'all') c++;
        if (this.likedOnly) c++;
        return c;
      },
      setNeed(n) {
        this.need = (this.need === n && n !== 'همه') ? 'همه' : n;
        this.limit = 12;
        this.renderCatTabs();
        this.renderBrochures();
        if (typeof SiteMood !== 'undefined' && !SiteMood.manualLocked) SiteMood.applyForPage('encyclopedia');
      },
      renderCatTabs() {
        const primaryGoals = HEALTH_GOALS.slice(0, 8);
        const secondaryGoals = HEALTH_GOALS.slice(8);
        const gEl = document.getElementById('encyc-goal-tabs');
        if (gEl) {
          gEl.innerHTML = primaryGoals.map(g => `
            <button type="button" class="chip-btn ${this.need === g.id ? 'active' : ''}" onclick="EncycUI.setNeed('${Utils.escJs(g.id)}')">${g.icon} ${g.label || g.id}</button>
          `).join('');
        }
        const mEl = document.getElementById('encyc-more-goals');
        if (mEl) {
          mEl.innerHTML = secondaryGoals.map(g => `
            <button type="button" class="chip-btn ${this.need === g.id ? 'active' : ''}" onclick="EncycUI.setNeed('${Utils.escJs(g.id)}')">${g.icon} ${g.label || g.id}</button>
          `).join('') + `
            <button type="button" class="chip-btn ${this.likedOnly ? 'active' : ''}" id="encyc-liked-chip" onclick="EncycUI.toggleLikedOnly()">❤️ فقط نشان‌شده‌ها</button>
          `;
        }
        const el = document.getElementById('encyc-cat-tabs');
        if (el) {
          const cats = ['همه', ...CATEGORIES.map(c => c.id)];
          el.innerHTML = cats.map(c => `
            <button type="button" class="chip-btn ${this.category === c ? 'active' : ''}" onclick="EncycUI.setCategory('${Utils.escJs(c)}')">${c}</button>
          `).join('');
        }
        document.querySelectorAll('#encyc-temp-chips .chip-btn[data-etemp]').forEach(b => b.classList.toggle('active', b.dataset.etemp === this.temp));
        const fc = this.activeFilterCount();
        const badge = document.getElementById('encyc-filter-badge');
        if (badge) {
          badge.textContent = Utils.faNum(fc);
          badge.classList.toggle('hidden', fc === 0);
        }
        document.getElementById('encyc-reset-btn')?.classList.toggle('hidden', fc === 0 && !this.searchQ);
      },
      onSearch(v) {
        this.searchQ = Utils.normalizeFa(v);
        this.limit = 12;
        document.getElementById('encyc-search-clear')?.classList.toggle('hidden', !v);
        this.renderBrochures();
      },
      openProductInEncyclopedia(pid) {
        DetailView.close(false, true);
        this.category = 'همه';
        this.need = 'همه';
        this.temp = 'all';
        this.likedOnly = false;
        this.searchQ = '';
        this.limit = CATALOG.length;
        document.getElementById('encyc-liked-chip')?.classList.remove('active');
        document.querySelectorAll('#encyc-temp-chips .chip-btn[data-etemp]').forEach(b => b.classList.toggle('active', b.dataset.etemp === 'all'));
        const inp = document.getElementById('encyc-search');
        if (inp) inp.value = '';
        this.setTab('brochures');
        Router.go('encyclopedia');
        setTimeout(() => {
          const card = document.querySelector(`[data-encyc-card="${pid}"]`);
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.querySelectorAll('details.acc').forEach(d => d.open = true);
            card.classList.remove('encyc-spotlight');
            void card.offsetWidth;
            card.classList.add('encyc-spotlight');
          }
        }, 160);
      },
      renderBrochures() {
        this.renderCatTabs();
        const inCart = new Set(Object.keys(Cart.data.items).filter(id => Cart.data.items[id] > 0));
        const list = CATALOG.filter(p => {
          if (GOLAB_HIDDEN_CARDS.has(p.id)) return false;
          if (this.category !== 'همه' && p.cat !== this.category) return false;
          if (this.need !== 'همه' && !(p.tags || []).includes(this.need)) return false;
          if (!matchesTempFilter(p, this.temp)) return false;
          if (this.likedOnly) {
            const isLiked = p.id === 'golab-ala' ? GOLAB_VARIANT_IDS.some(id => Likes.set.has(id)) : Likes.set.has(p.id);
            if (!isLiked) return false;
          }
          if (!this.searchQ) return true;
          const s = ProductSpec.get(p);
          const extraGolab = p.id === 'golab-ala' ? ' گلاب ممتاز گلاب معمولی گل محمدی ' : '';
          const hay = Utils.normalizeFa(`${p.name} ${extraGolab} ${s.cat} ${s.tempLabel} ${s.shortProps} ${s.propertiesUse} ${s.servingWays} ${s.cautions} ${s.scientificEvidence}`);
          return hay.includes(this.searchQ);
        }).sort((a, b) => (inCart.has(b.id) ? 1 : 0) - (inCart.has(a.id) ? 1 : 0));

        const shown = list.slice(0, this.limit);
        const cntEl = document.getElementById('encyc-count-label');
        if (cntEl) cntEl.textContent = `نمایش ${Utils.faNum(shown.length)} از ${Utils.faNum(list.length)} شناسنامه محصول`;

        const moreBtn = document.getElementById('encyc-load-more');
        if (moreBtn) {
          moreBtn.classList.toggle('hidden', list.length <= this.limit);
          const rem = list.length - this.limit;
          if (rem > 0) moreBtn.textContent = `نمایش ${Utils.faNum(Math.min(12, rem))} شناسنامه بعدی (${Utils.faNum(rem)} مورد دیگر)`;
        }

        const el = document.getElementById('encyc-brochures');
        if (!list.length) {
          el.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center; padding:26px;"><strong>محصولی با این جستجو یا فیلتر در دانشنامه یافت نشد.</strong></div>`;
          return;
        }
        el.innerHTML = shown.map((p, idx) => {
          const qty = Cart.data.items[p.id] || 0;
          const liked = Likes.set.has(p.id);
          const s = ProductSpec.get(p);
          const remote = p.wikiImg || Media.packSrc();
          const local = wikiLocal(remote);
          const fallback = SVG.bottleDataUri(p.name, p.vol);
          const tapFx = MotionFX.tapTypeFor(p.id, idx);
          const tempBadgeCls = p.warm < 0 ? 'pill-green' : (p.warm > 0 ? 'pill-rose' : 'pill-saffron');
          return `
            <article class="ep-compact-card ${qty > 0 ? 'in-cart' : ''}" data-encyc-card="${p.id}">
              <div class="ep-c-head">
                <div class="ep-c-thumb" onclick="DetailView.open('${p.id}', this)">
                  <img src="${local}" alt="${Utils.esc(p.name)}" loading="lazy" decoding="async"
                       onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${remote}';}else{this.onerror=null;this.src='${fallback}';}" />
                </div>
                <div class="ep-c-meta">
                  <div class="ep-c-title-row">
                    <button type="button" class="ep-c-title" onclick="DetailView.open('${p.id}', this.closest('.ep-compact-card').querySelector('.ep-c-thumb'))">${Utils.esc(p.name)}</button>
                    <button type="button" class="ep-c-heart ${liked ? 'liked' : ''}" data-like-id="${p.id}" aria-label="نشان‌دار کردن" onclick="Likes.toggle('${p.id}', this, event)">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="${liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                    </button>
                  </div>
                  <div class="ep-c-badges">
                    <span class="pill ${tempBadgeCls}" style="font-size:10.5px; padding:2px 8px;">${Utils.esc(p.tempLabel)}</span>
                    <span class="ep-c-price">${Utils.faNum(p.price)} تومان <small>/ ${Utils.esc(p.vol)}</small></span>
                    <span class="pill pill-green ${qty > 0 ? '' : 'hidden'}" data-encyc-badge style="font-size:10.5px; padding:2px 7px;">✓ در سبد (${Utils.faNum(qty)})</span>
                  </div>
                </div>
              </div>

              <p class="ep-c-summary">${Utils.esc(s.shortProps)}</p>

              <details class="acc ep-c-acc">
                <summary><span>📖 نحوه مصرف، شواهد علمی و هشدارها</span><span class="acc-chev">▾</span></summary>
                <div class="acc-body stack-sm">
                  <div><strong>🥄 نحوه مصرف:</strong> ${Utils.esc(s.howToUse)}</div>
                  <div><strong>🍵 روش‌های سرو:</strong> ${Utils.esc(s.servingWays)}</div>
                  ${s.scientificEvidence ? `<div><strong>🔬 دیدگاه علمی:</strong> ${Utils.esc(s.scientificEvidence)}</div>` : ''}
                  <div class="ep-c-caution"><strong>⚠️ هشدار و منع مصرف:</strong> ${Utils.esc(s.cautions)}</div>
                </div>
              </details>

              <div class="ep-c-foot">
                <button type="button" class="btn btn-outline btn-sm" style="flex:1;" onclick="DetailView.open('${p.id}', this.closest('.ep-compact-card').querySelector('.ep-c-thumb'))">نمای محصول</button>
                <button type="button" class="btn btn-soft btn-sm" onclick="PrintService.printProductPassport('${p.id}')" title="دانلود PDF شناسنامه">📄 PDF</button>
                <div data-inline-qty="${p.id}" data-inline-label="+ سبد" data-inline-full="1" style="flex:1.1; display:flex; align-items:center;">${Cart.inlineStepperHtml(p, '+ سبد', true)}</div>
              </div>
            </article>
          `;
        }).join('');
      },
      syncButtons() {
        document.querySelectorAll('[data-encyc-card]').forEach(card => {
          const pid = card.dataset.encycCard;
          const qty = Cart.data.items[pid] || 0;
          card.classList.toggle('in-cart', qty > 0);
          const badge = card.querySelector('[data-encyc-badge]');
          if (badge) {
            badge.classList.toggle('hidden', qty === 0);
            badge.textContent = `✓ در سبد (${Utils.faNum(qty)})`;
          }

        });
      },
      render() {
        this.renderBrochures();

        MotionFX.observeAll();
      }
    };

    /* =========================================================================
       12. ORDER TRACKER (LOCAL SAVED ORDERS + REMOTE LOOKUP FALLBACK)
       ========================================================================= */
    const OrderTracker = {
      loadOrders() {
        try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch (e) { return []; }
      },
      saveOrder(record) {
        try {
          // Privacy-first: never store full phone number or street address in browser localStorage
          const clean = {
            trackingCode: record.trackingCode,
            phoneMasked: Utils.maskPhone(record.phone),
            phoneLast4: Utils.normalizeIranPhone(record.phone).slice(-4),
            deliveryCarrier: record.deliveryCarrier || 'pickup',
            deliveryTypeLabel: record.deliveryTypeLabel,
            freightType: record.freightType || '',
            postalCode: record.postalCode || '',
            itemsSummary: record.itemsSummary,
            grandTotal: record.grandTotal,
            itemsStructured: Array.isArray(record.itemsStructured) ? record.itemsStructured : [],
            onlineConfirmed: !!record.onlineConfirmed,
            date: record.date
          };
          const arr = this.loadOrders().filter(x => x.trackingCode !== clean.trackingCode);
          arr.unshift(clean);
          localStorage.setItem(ORDERS_KEY, JSON.stringify(arr.slice(0, 15)));
        } catch (e) {}
      },
      getRepeatableOrder() {
        const list = this.loadOrders();
        return list.find(o => Array.isArray(o.itemsStructured) && o.itemsStructured.length > 0) || null;
      },
      repeatLastOrder() {
        const last = this.getRepeatableOrder();
        if (!last) { Utils.toast('سابقه سفارشی برای تکرار در این مرورگر یافت نشد.', true); return; }
        let added = 0;
        last.itemsStructured.forEach(({ id, qty }) => {
          const p = CATALOG.find(x => x.id === id && x.inStock);
          if (p && qty > 0) {
            Cart.data.items[id] = (Cart.data.items[id] || 0) + Number(qty);
            added += Number(qty);
          }
        });
        if (added > 0) {
          Cart.save();
          Utils.toast(`✅ ${Utils.faNum(added)} قلم از سفارش قبلی دوباره به سبد اضافه شد`);
        }
      },
      async tryServerTrack(code, last4) {
        if (!code || !last4 || last4.length < 4) return null;
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 12000);
        try {
          const url = `${APPS_SCRIPT_URL}?action=track&code=${encodeURIComponent(code)}&last4=${encodeURIComponent(last4.slice(-4))}`;
          const res = await fetch(url, { method: 'GET', signal: ctrl.signal });
          if (res.ok) {
            const json = await res.json();
            if (json && json.ok === true && json.found === true && json.order) return json.order;
          }
        } catch (e) {}
        finally { clearTimeout(timer); }
        return null;
      },
      async refreshLocal(code, last4, outputId) {
        const codeEl = document.getElementById('modal-track-input');
        const l4El = document.getElementById('modal-track-last4');
        if (codeEl) codeEl.value = code;
        if (l4El) l4El.value = last4;
        await this.search('modal-track-input', 'modal-track-last4', outputId || 'modal-track-result');
      },
      async search(codeInputId, last4InputId, outputId) {
        const rawCode = (document.getElementById(codeInputId)?.value || '').trim();
        const rawLast4 = Utils.normDigits(document.getElementById(last4InputId)?.value || '').replace(/\D/g, '');
        const out = document.getElementById(outputId);
        if (!rawCode && !rawLast4) {
          const all = this.loadOrders();
          if (!all.length) {
            out.innerHTML = `<div class="card" style="font-size:13px;">هنوز سفارشی در این دستگاه ثبت نشده است. کد پیگیری و ۴ رقم آخر موبایل را وارد کنید یا از طریق <a href="https://ble.ir/reihan_kashan_313" target="_blank" rel="noopener" style="color:var(--green-800); font-weight:800;">پشتیبانی بله</a> وضعیت سفارش را استعلام بگیرید.</div>`;
            return;
          }
          out.innerHTML = `<div style="font-size:12px; color:var(--text-light); font-weight:700;">سوابق ثبت‌شده روی همین مرورگر (برای دیدن کد رهگیری پست/تیپاکس روی «بررسی آنلاین» بزنید):</div>` + all.slice(0, 5).map(o => this.renderCard(o, false, outputId)).join('');
          return;
        }
        const normCode = Utils.normDigits(rawCode).toUpperCase().replace(/\s+/g, '');
        let last4 = rawLast4.slice(-4);
        const localAll = this.loadOrders();
        if (normCode && last4.length < 4) {
          const localMatch = localAll.find(o => String(o.trackingCode || '').toUpperCase() === normCode);
          if (localMatch && localMatch.phoneLast4) last4 = String(localMatch.phoneLast4).slice(-4);
        }
        out.innerHTML = `<div class="card" style="font-size:13px; text-align:center;">⏳ در حال بررسی آخرین وضعیت سفارش از سرور...</div>`;

        // 1. Try live server tracking if both code and last 4 digits are available
        const remote = await this.tryServerTrack(normCode, last4);
        if (remote) {
          out.innerHTML = this.renderCard({
            trackingCode: remote.trackingCode || normCode,
            date: remote.date || '-',
            grandTotal: remote.totalPrice || 0,
            deliveryCarrier: remote.deliveryCarrier || '',
            carrierName: remote.carrierName || '',
            carrierTrackUrl: remote.carrierTrackUrl || '',
            deliveryTypeLabel: remote.deliveryMethod || '-',
            freightType: remote.freightType || '',
            itemsSummary: remote.itemsSummary || '-',
            onlineConfirmed: true,
            serverStatus: remote.status || 'در حال آماده‌سازی',
            handedOver: !!remote.handedOver,
            handoverLabel: remote.handoverLabel || '',
            carrierTrackingCode: remote.carrierTrackingCode || '',
            handoverDate: remote.handoverDate || ''
          }, true, outputId);
          return;
        }

        // 2. Check local browser history (honestly labeled)
        const matches = localAll.filter(o => {
          const codeOk = !normCode || String(o.trackingCode || '').toUpperCase() === normCode;
          const phoneOk = !last4 || String(o.phoneLast4 || Utils.normalizeIranPhone(o.phone || '').slice(-4)) === last4;
          return codeOk && phoneOk;
        });
        if (matches.length) {
          out.innerHTML = matches.map(o => this.renderCard(o, false, outputId)).join('');
        } else {
          const needLast4Hint = normCode && last4.length < 4
            ? '<div style="color:var(--rose-700); font-weight:800; margin-top:4px;">💡 برای دریافت وضعیت آنلاین و کد رهگیری مرسوله از سرور، لطفاً ۴ رقم آخر شماره موبایل را هم وارد کنید.</div>'
            : '';
          const queryText = [normCode, last4 ? ('۴ رقم آخر: ' + last4) : ''].filter(Boolean).join(' | ');
          out.innerHTML = `
            <div class="card card-saffron stack-sm" style="font-size:13px;">
              <div>سفارشی با مشخصات <strong>${Utils.esc(queryText)}</strong> یافت نشد.${needLast4Hint}</div>
              <div class="flex-row">
                <a href="https://ble.ir/reihan_kashan_313" target="_blank" rel="noopener" class="btn btn-primary btn-sm">استعلام سریع در بله (@reihan_kashan_313)</a>
                <a href="https://wa.me/989134493244?text=${encodeURIComponent('سلام، پیگیری سفارش ریحان کاشان: ' + queryText)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">پیگیری در واتساپ</a>
              </div>
            </div>
          `;
        }
      },
      renderTimeline(stageIdx = 1) {
        const steps = ['دریافت سفارش', 'بررسی رسید', 'آماده‌سازی', 'ارسال / تحویل', 'تکمیل سفارش'];
        return `<div class="order-tl" aria-label="مراحل پیگیری سفارش">
          ${steps.map((lbl, i) => {
            const cls = i < stageIdx ? 'done' : (i === stageIdx ? 'active' : '');
            return `<div class="order-tl-step ${cls}"><span class="order-tl-dot">${i < stageIdx ? '✓' : Utils.faNum(i + 1)}</span><span>${lbl}</span></div>`;
          }).join('')}
        </div>`;
      },
      inferCarrier(o) {
        if (o.deliveryCarrier) return o.deliveryCarrier;
        const txt = String(o.deliveryTypeLabel || o.deliveryLabel || '');
        if (/تیپاکس|تیباکس/i.test(txt)) return 'tipax';
        if (/پست/i.test(txt)) return 'post';
        if (/پیک|درون/i.test(txt)) return 'courier';
        return 'pickup';
      },
      inferStage(o) {
        if (!o.onlineConfirmed) return 0;
        const hasCode = !!String(o.carrierTrackingCode || '').trim();
        if (o.handedOver || hasCode) return 3;
        const st = String(o.serverStatus || '');
        if (/تکمیل/.test(st)) return 4;
        if (/تحویل|ارسال|پست|تیپاکس|پیک/.test(st)) return 3;
        return 2;
      },
      renderCard(o, isLiveServer = false, outputId = 'modal-track-result') {
        const carrier = this.inferCarrier(o);
        const hasCode = !!String(o.carrierTrackingCode || '').trim();
        const isDispatched = !!(o.handedOver || hasCode);
        const badgeText = isDispatched
          ? `✅ ${Utils.esc(o.handoverLabel || o.serverStatus || 'تحویل به حمل داده شد')}`
          : (o.onlineConfirmed || isLiveServer
            ? '⏳ در حال آماده‌سازی'
            : '⚠️ ارسال ناموفق (نیازمند ارسال رسید در بله)');

        const trackUrl = o.carrierTrackUrl || (carrier === 'tipax' ? 'https://tipaxco.com/tracking' : (carrier === 'post' ? 'https://tracking.post.ir/' : ''));
        const carrierBtnLabel = carrier === 'tipax'
          ? '📦 پیگیری مرسوله در سایت تیپاکس ↗'
          : (carrier === 'post' ? '📮 پیگیری مرسوله در سامانه اداره پست ↗' : (o.carrierName ? `🚚 پیگیری در سامانه ${Utils.esc(o.carrierName)} ↗` : ''));

        const carrierBtnInBox = trackUrl && carrierBtnLabel ? `
          <div style="margin-top:8px; padding-top:8px; border-top:1px dashed var(--border-green);">
            <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:6px;">کد رهگیری بالا را کپی کرده و با زدن کلید زیر در سامانه شرکت حمل وارد کنید:</div>
            <a href="${Utils.esc(trackUrl)}" target="_blank" rel="noopener" class="btn btn-rose btn-sm btn-full">${carrierBtnLabel}</a>
          </div>
        ` : '';

        const handoverBox = isDispatched ? `
          <div class="card card-mint stack-sm" style="padding:12px; font-size:12.5px;">
            <div>
              <strong style="color:var(--green-800);">✅ ${Utils.esc(o.handoverLabel || 'بسته تحویل شرکت حمل داده شد')}</strong>
              ${o.handoverDate ? `<span style="color:var(--text-muted);"> (${Utils.esc(o.handoverDate)})</span>` : ''}
            </div>
            ${hasCode ? `
              <div class="flex-between" style="background:var(--bg-card); border:1px solid var(--border-green); border-radius:10px; padding:8px 10px;">
                <span>کد پیگیری مرسوله: <strong dir="ltr" style="font-family:monospace; font-size:14px; color:var(--rose-700);">${Utils.esc(o.carrierTrackingCode)}</strong></span>
                <button type="button" class="btn btn-primary btn-sm" onclick="Utils.copy('${Utils.escJs(o.carrierTrackingCode)}', 'کد رهگیری مرسوله کپی شد')">کپی کد مرسوله</button>
              </div>
            ` : ''}
            ${carrierBtnInBox}
          </div>
        ` : (o.onlineConfirmed || isLiveServer ? `
          <div class="card card-saffron" style="padding:10px 12px; font-size:12.5px;">
            <strong style="color:var(--saffron-700);">⏳ سفارش شما در حال آماده‌سازی است</strong>
            <div style="color:var(--text-muted); margin-top:3px;">تا پیش از ثبت کد رهگیری و تحویل به شرکت حمل، وضعیت سفارش در حال آماده‌سازی نمایش داده می‌شود.</div>
          </div>
        ` : '');

        const liveRefreshBtn = (!isLiveServer && o.onlineConfirmed && o.phoneLast4)
          ? `<button type="button" class="btn btn-outline btn-sm" onclick="OrderTracker.refreshLocal('${Utils.escJs(o.trackingCode)}','${Utils.escJs(o.phoneLast4)}','${Utils.escJs(outputId)}')">🔄 استعلام وضعیت و کد مرسوله</button>`
          : '';

        return `
          <div class="card stack-sm" style="padding:14px;">
            <div class="flex-between">
              <strong dir="ltr" style="font-family:monospace; color:var(--rose-700); font-size:15px;">${Utils.esc(o.trackingCode)}</strong>
              <span class="pill ${isDispatched ? 'pill-green' : 'pill-saffron'}">${badgeText}</span>
            </div>
            ${this.renderTimeline(this.inferStage(o))}
            ${handoverBox}
            <div style="font-size:12.5px; color:var(--text-muted);">
              <div><strong>تاریخ:</strong> ${Utils.esc(o.date)} • <strong>مبلغ:</strong> ${Utils.faNum(o.grandTotal)} تومان${o.phoneMasked ? ` • <strong>موبایل:</strong> <span dir="ltr">${Utils.esc(o.phoneMasked)}</span>` : ''}</div>
              <div><strong>روش تحویل:</strong> ${Utils.esc(o.deliveryTypeLabel || o.deliveryLabel || '-')}${o.freightType ? ` (${Utils.esc(o.freightType)})` : ''}</div>
              <div style="white-space:pre-line; margin-top:4px;">${Utils.esc(o.itemsSummary)}</div>
            </div>
            <div class="flex-row">
              ${liveRefreshBtn}
              <a href="https://ble.ir/reihan_kashan_313" target="_blank" rel="noopener" class="btn btn-primary btn-sm">پشتیبانی در بله</a>
              <button type="button" class="btn btn-soft btn-sm" onclick="Utils.copy('${Utils.escJs(o.trackingCode)}', 'کد پیگیری سفارش کپی شد')">کپی کد سفارش</button>
            </div>
          </div>
        `;
      }
    };

    /* =========================================================================
       13. CHECKOUT SERVICE (STRICT IRAN PHONE REGEX + >5MB ERROR + AUTO COMPRESS)
       ========================================================================= */
    const Checkout = {
      receipt: null,
      idempotencyKey: '',
      lastInvoiceText: '',
      lastInvoiceHtml: '',
      copyExactAmount() {
        const t = Cart.totals();
        if (t.grandTotal <= 0) { Utils.toast('ابتدا محصولی به سبد خرید اضافه کنید.', true); return; }
        Utils.copy(String(t.grandTotal), `مبلغ ${Utils.faNum(t.grandTotal)} تومان کپی شد`);
      },
      copyExactAmountRial() {
        const t = Cart.totals();
        if (t.grandTotal <= 0) { Utils.toast('ابتدا محصولی به سبد خرید اضافه کنید.', true); return; }
        const rials = t.grandTotal * 10;
        Utils.copy(String(rials), `مبلغ ${Utils.faNum(rials)} ریال کپی شد`);
      },
      validatePhoneInline() {
        const inp = document.getElementById('cust-phone');
        const msg = document.getElementById('phone-inline-msg');
        if (!inp || !msg) return false;
        const normalized = Utils.normalizeIranPhone(inp.value);
        if (!inp.value.trim()) {
          inp.classList.remove('is-valid', 'is-invalid');
          msg.textContent = ''; msg.className = 'field-msg';
          return false;
        }
        if (/^09\d{9}$/.test(normalized)) {
          if (inp.value !== normalized) inp.value = normalized;
          inp.classList.add('is-valid'); inp.classList.remove('is-invalid');
          msg.textContent = '✓ شماره موبایل معتبر است'; msg.className = 'field-msg ok';
          return true;
        }
        inp.classList.add('is-invalid'); inp.classList.remove('is-valid');
        msg.textContent = 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود (مثل 09123456789)';
        msg.className = 'field-msg err';
        return false;
      },
      setFieldErr(inputId, msgId, text) {
        const inp = document.getElementById(inputId);
        const msg = document.getElementById(msgId);
        if (inp) { inp.classList.add('is-invalid'); inp.classList.remove('is-valid'); inp.focus(); }
        if (msg) { msg.textContent = text; msg.className = 'field-msg err'; }
      },
      clearFieldErr(inputId, msgId) {
        const inp = document.getElementById(inputId);
        const msg = document.getElementById(msgId);
        if (inp) inp.classList.remove('is-invalid');
        if (msg) { msg.textContent = ''; msg.className = 'field-msg'; }
      },
      saveDraft() {
        try {
          // Privacy-first: store only non-sensitive delivery preference (never name or full address)
          const del = document.querySelector('input[name="deliveryType"]:checked')?.value || 'pickup';
          sessionStorage.setItem('reyhan-draft-v9', JSON.stringify({ deliveryType: del }));
        } catch (e) {}
      },
      loadDraft() {
        try {
          // Scrub any legacy draft key that previously held personal fields
          sessionStorage.removeItem('reyhan-draft-v8');
          const d = JSON.parse(sessionStorage.getItem('reyhan-draft-v9') || 'null');
          if (!d) return;
          if (d.deliveryType) {
            const rad = document.querySelector(`input[name="deliveryType"][value="${d.deliveryType}"]`);
            if (rad) { rad.checked = true; this.onDeliveryChange(false); }
          }
        } catch (e) {}
      },
      mapState: { lat: 35.7575, lng: 51.3755, zone: 'west', label: 'شهرک غرب، تهران', userPinned: false, confirmed: false },
      CARRIER_META: {
        pickup:  { label: 'تحویل حضوری و فوری (محدوده شهرک غرب، سعادت‌آباد و اطراف)', freight: 'رایگان (تحویل حضوری فوری)', needsRegion: false, needsPostal: false, guide: '⚡ <strong>تحویل حضوری فوری:</strong> بدون هزینه ارسال؛ مناسب مشتریان محدوده شهرک غرب، سعادت‌آباد و محله‌های اطراف.' },
        courier: { label: 'پیک درون‌شهری تهران (پس‌کرایه)', freight: 'پس‌کرایه (پرداخت به پیک هنگام تحویل)', needsRegion: false, needsPostal: false, guide: '🛵 <strong>پیک درون‌شهری تهران (پس‌کرایه):</strong> کرایه پیک بر اساس مسافت هنگام تحویل بسته به مامور پیک پرداخت می‌شود.' },
        tipax:   { label: 'تیپاکس سراسر کشور (پس‌کرایه)', freight: 'پس‌کرایه (پرداخت در مقصد به تیپاکس)', needsRegion: true, needsPostal: true, guide: '📦 <strong>تیپاکس پس‌کرایه:</strong> ارسال به سراسر کشور (۲۴ تا ۷۲ ساعته)؛ هزینه حمل هنگام تحویل در مقصد تسویه و کد رهگیری تیپاکس در بخش پیگیری ثبت می‌شود.' },
        post:    { label: 'پست پیشتاز سراسر کشور (پس‌کرایه / هماهنگی ارسال)', freight: 'پس‌کرایه / هماهنگی هزینه پست', needsRegion: true, needsPostal: true, guide: '📮 <strong>پست پیشتاز سراسر کشور:</strong> مناسب تمامی شهرها و روستاها؛ وارد کردن <strong>کد پستی ۱۰ رقمی</strong> الزامی است و پس از تحویل به پست، لینک مستقیم رهگیری در سایت فعال می‌شود.' }
      },
      validatePostalInline() {
        const inp = document.getElementById('cust-postal');
        const msg = document.getElementById('postal-inline-msg');
        if (!inp || !msg) return true;
        const clean = Utils.normDigits(inp.value).replace(/\D/g, '');
        if (inp.value !== clean) inp.value = clean;
        const del = document.querySelector('input[name="deliveryType"]:checked')?.value || 'pickup';
        const req = !!(this.CARRIER_META[del]?.needsPostal);
        if (!clean) {
          inp.classList.remove('is-valid', 'is-invalid');
          msg.textContent = ''; msg.className = 'field-msg';
          return !req;
        }
        if (/^\d{10}$/.test(clean)) {
          inp.classList.add('is-valid'); inp.classList.remove('is-invalid');
          msg.textContent = '✓ کد پستی ۱۰ رقمی معتبر است'; msg.className = 'field-msg ok';
          return true;
        }
        inp.classList.add('is-invalid'); inp.classList.remove('is-valid');
        msg.textContent = 'کد پستی باید دقیقاً ۱۰ رقم بدون خط تیره باشد';
        msg.className = 'field-msg err';
        return false;
      },
      setMapPreset(zone) {
        const presets = {
          west:   { lat: 35.7575, lng: 51.3755, delta: 0.024, badge: 'محدوده شهرک غرب و اطراف', label: 'شهرک غرب، تهران' },
          tehran: { lat: 35.6892, lng: 51.3890, delta: 0.14,  badge: 'سراسر تهران', label: 'تهران' },
          iran:   { lat: 32.6546, lng: 51.6680, delta: 4.5,   badge: 'سراسر ایران', label: 'ایران (مقصد کشوری)' }
        };
        const p = presets[zone] || presets.west;
        this.mapState = { lat: p.lat, lng: p.lng, zone, label: p.label, userPinned: false, confirmed: false };
        const cBox = document.getElementById('map-gps-confirm');
        if (cBox) cBox.classList.add('hidden');
        this.updateMapUI(p.delta, p.badge);
      },
      updateMapUI(delta = 0.015, badgeText = '') {
        const { lat, lng, zone, label, userPinned } = this.mapState;
        const bbox = `${(lng - delta).toFixed(5)}%2C${(lat - delta * 0.72).toFixed(5)}%2C${(lng + delta).toFixed(5)}%2C${(lat + delta * 0.72).toFixed(5)}`;
        const iframe = document.getElementById('checkout-map-iframe');
        if (iframe) iframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(5)}%2C${lng.toFixed(5)}`;
        const gUrl = `https://maps.google.com/?q=${lat.toFixed(5)},${lng.toFixed(5)}`;
        const linkEl = document.getElementById('map-open-gmaps');
        if (linkEl) linkEl.href = gUrl;
        const coordsEl = document.getElementById('map-coords-label');
        if (coordsEl) coordsEl.innerHTML = `${userPinned ? '✅ موقعیت GPS ثبت شد' : 'موقعیت انتخاب‌شده'}: ${Utils.esc(label)} (<span dir="ltr">${lat.toFixed(4)}, ${lng.toFixed(4)}</span>)`;
        const badge = document.getElementById('map-scope-badge');
        if (badge && badgeText) badge.textContent = badgeText;
        ['west', 'tehran', 'iran'].forEach(z => {
          document.getElementById('map-zone-' + z)?.classList.toggle('active', z === zone);
        });
        if (userPinned) {
          const inp = document.getElementById('cust-map-link');
          if (inp) inp.value = gUrl;
        }
      },
      locateMe() {
        const btn = document.getElementById('map-gps-btn');
        if (!navigator.geolocation) {
          Utils.toast('مرورگر شما از GPS پشتیبانی نمی‌کند؛ لینک مکان را دستی وارد کنید.', true);
          return;
        }
        if (btn) { btn.disabled = true; btn.textContent = '⏳ در انتظار اجازه دسترسی مکان...'; }
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            const nearWest = Math.abs(lat - 35.7575) < 0.045 && Math.abs(lng - 51.3755) < 0.045;
            const nearTehran = Math.abs(lat - 35.69) < 0.25 && Math.abs(lng - 51.39) < 0.30;
            const zone = nearWest ? 'west' : (nearTehran ? 'tehran' : 'iran');
            this.mapState = {
              lat, lng, zone,
              label: nearWest ? 'محدوده شهرک غرب / سعادت‌آباد (تحویل فوری)' : (nearTehran ? 'تهران (موقعیت دقیق GPS)' : 'موقعیت دقیق GPS در ایران'),
              userPinned: true,
              confirmed: false
            };
            this.updateMapUI(0.006, nearWest ? '⚡ داخل محدوده تحویل فوری شهرک غرب' : '📍 موقعیت GPS دریافت شد (در انتظار تأیید)');
            const cBox = document.getElementById('map-gps-confirm');
            const cTxt = document.getElementById('map-gps-confirm-text');
            const cAct = document.getElementById('map-gps-confirm-actions');
            if (cBox) {
              cBox.classList.remove('hidden', 'card-mint');
              cBox.classList.add('card-saffron');
            }
            if (cTxt) {
              cTxt.style.color = 'var(--saffron-700)';
              cTxt.textContent = '📍 موقعیت شما روی نقشه بالا نمایش داده شد. لطفاً بررسی کرده و تأیید کنید:';
            }
            if (cAct) cAct.classList.remove('hidden');
            if (btn) { btn.disabled = false; btn.textContent = '🔄 دریافت مجدد با GPS'; }
            Utils.toast('📍 موقعیت دریافت شد — لطفاً دکمه «تأیید این موقعیت» را بزنید');
          },
          () => {
            if (btn) { btn.disabled = false; btn.textContent = '🎯 دریافت موقعیت من با GPS'; }
            Utils.toast('دسترسی به موقعیت (GPS) مجاز نشد؛ می‌توانید لینک نشان/گوگل مپ را وارد کنید.', true);
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      },
      confirmGpsLocation() {
        this.mapState.confirmed = true;
        const gUrl = `https://maps.google.com/?q=${this.mapState.lat.toFixed(5)},${this.mapState.lng.toFixed(5)}`;
        const inp = document.getElementById('cust-map-link');
        if (inp) inp.value = gUrl;
        const badge = document.getElementById('map-scope-badge');
        if (badge) badge.textContent = '✅ موقعیت GPS تأیید شد';
        const cBox = document.getElementById('map-gps-confirm');
        const cTxt = document.getElementById('map-gps-confirm-text');
        const cAct = document.getElementById('map-gps-confirm-actions');
        if (cBox) {
          cBox.classList.remove('hidden', 'card-saffron');
          cBox.classList.add('card-mint');
        }
        if (cTxt) {
          cTxt.style.color = 'var(--green-800)';
          cTxt.textContent = `✅ موقعیت دقیق شما (${this.mapState.label}) تأیید و برای ارسال ثبت شد.`;
        }
        if (cAct) cAct.classList.add('hidden');
        Utils.toast('✅ موقعیت GPS شما تأیید شد');
      },
      onDeliveryChange(shouldSave = true) {
        const del = document.querySelector('input[name="deliveryType"]:checked')?.value || 'pickup';
        const meta = this.CARRIER_META[del] || this.CARRIER_META.pickup;
        const regGrp = document.getElementById('region-field-group');
        const postalInp = document.getElementById('cust-postal');
        const postalLbl = document.getElementById('postal-label');
        const addrLbl = document.getElementById('address-label');
        const guideBox = document.getElementById('delivery-guide-box');
        const freightLbl = document.getElementById('cart-freight-label');
        if (regGrp) regGrp.classList.toggle('hidden', !meta.needsRegion);
        if (postalInp) postalInp.required = meta.needsPostal;
        if (postalLbl) postalLbl.textContent = meta.needsPostal ? 'کد پستی ۱۰ رقمی * (الزامی)' : 'کد پستی ۱۰ رقمی (اختیاری)';
        if (addrLbl) addrLbl.textContent = del === 'pickup' ? 'نشانی یا محله در محدوده شهرک غرب (جهت هماهنگی تحویل فوری) *' : 'آدرس دقیق تحویل (خیابان، کوچه، پلاک، واحد) *';
        if (guideBox) guideBox.innerHTML = meta.guide;
        if (freightLbl) freightLbl.textContent = meta.freight;
        if (!this.mapState.userPinned) {
          this.setMapPreset(del === 'pickup' ? 'west' : (del === 'courier' ? 'tehran' : 'iran'));
        }
        if (!meta.needsPostal) this.clearFieldErr('cust-postal', 'postal-inline-msg');
        if (shouldSave) this.saveDraft();
      },
      onReceiptSelect(e) {
        const file = e.target.files && e.target.files[0];
        const errBox = document.getElementById('receipt-error-msg');
        errBox.classList.add('hidden');
        if (!file) return;
        const okType = ['image/jpeg','image/png','image/webp','application/pdf'].includes(file.type) || /\.(jpe?g|png|webp|pdf)$/i.test(file.name);
        const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
        const failWith = (msg, toastMsg) => {
          this.receipt = null;
          this.renderReceipt();
          errBox.textContent = msg;
          errBox.classList.remove('hidden');
          Utils.toast(toastMsg || 'خطا در فایل رسید.', true);
          e.target.value = '';
        };
        if (!okType) {
          failWith('❌ فرمت فایل مجاز نیست. فقط تصویر (JPG, PNG, WebP) یا فایل PDF انتخاب کنید.', 'فرمت فایل مجاز نیست.');
          return;
        }
        const maxBytes = isPdf ? (3.5 * 1024 * 1024) : (10 * 1024 * 1024);
        const maxLabel = isPdf ? '۳.۵' : '۱۰';
        if (file.size > maxBytes) {
          const mb = (file.size / (1024 * 1024)).toFixed(1);
          failWith(`❌ حجم فایل انتخاب‌شده (${mb} مگابایت) بیشتر از سقف ${maxLabel} مگابایت است. لطفاً فایل کم‌حجم‌تری انتخاب کنید.`, `حجم فایل بیش از ${maxLabel} مگابایت است.`);
          return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
          if (isPdf) {
            this.receipt = { name: file.name, size: `${Math.round(file.size/1024)} KB`, base64: ev.target.result.split(',')[1], mime: 'application/pdf', isPdf: true, preview: '' };
            this.renderReceipt();
            return;
          }
          const img = new Image();
          img.onload = () => {
            const maxW = 1000;
            let w = img.width, h = img.height;
            if (w > maxW) { h = Math.round((h * maxW) / w); w = maxW; }
            const canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            const url = canvas.toDataURL('image/jpeg', 0.72);
            const b64 = url.split(',')[1];
            this.receipt = { name: file.name, size: `${Math.round((b64.length*3)/4/1024)} KB (فشرده‌شده)`, base64: b64, mime: 'image/jpeg', isPdf: false, preview: url };
            this.renderReceipt();
          };
          img.onerror = () => {
            failWith('❌ فایل تصویر قابل خواندن نبود. لطفاً تصویر دیگری انتخاب کنید.', 'تصویر قابل خواندن نبود.');
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      },
      renderReceipt() {
        const empty = document.getElementById('receipt-empty');
        const prev = document.getElementById('receipt-preview');
        const img = document.getElementById('receipt-img');
        const info = document.getElementById('receipt-info');
        if (!this.receipt) { empty.classList.remove('hidden'); prev.classList.add('hidden'); return; }
        empty.classList.add('hidden'); prev.classList.remove('hidden');
        if (this.receipt.isPdf) img.classList.add('hidden');
        else { img.src = this.receipt.preview; img.classList.remove('hidden'); }
        info.textContent = `✓ فایل آماده ارسال: ${this.receipt.name} (${this.receipt.size})`;
      },
      clearReceipt(e) {
        if (e) e.stopPropagation();
        this.receipt = null;
        document.getElementById('receipt-input').value = '';
        document.getElementById('receipt-error-msg').classList.add('hidden');
        this.renderReceipt();
      },
      async submit(e) {
        e.preventDefault();
        const t = Cart.totals();
        if (t.itemsCount === 0) { Utils.toast('ابتدا محصولی به سبد خرید اضافه کنید.', true); return; }
        if (!this.receipt) {
          const errBox = document.getElementById('receipt-error-msg');
          if (errBox) { errBox.textContent = '❌ برای ثبت سفارش، بارگذاری تصویر یا PDF رسید پرداخت الزامی است.'; errBox.classList.remove('hidden'); }
          Utils.toast('لطفاً ابتدا تصویر یا PDF رسید پرداخت را بارگذاری کنید.', true);
          return;
        }

        const name = (document.getElementById('cust-name').value || '').trim();
        const phone = Utils.normalizeIranPhone(document.getElementById('cust-phone').value);
        const delType = document.querySelector('input[name="deliveryType"]:checked')?.value || 'pickup';
        const meta = this.CARRIER_META[delType] || this.CARRIER_META.pickup;
        const province = meta.needsRegion ? (document.getElementById('cust-province')?.value || '').trim() : 'تهران';
        const city = meta.needsRegion ? (document.getElementById('cust-city')?.value || '').trim() : (delType === 'pickup' ? 'تهران (شهرک غرب و اطراف)' : 'تهران');
        const address = (document.getElementById('cust-address').value || '').trim();
        const postalCode = Utils.normDigits(document.getElementById('cust-postal')?.value || '').replace(/\D/g, '');
        const customMapLink = (document.getElementById('cust-map-link')?.value || '').trim();
        const mapUrl = customMapLink || `https://maps.google.com/?q=${this.mapState.lat.toFixed(5)},${this.mapState.lng.toFixed(5)}`;
        const notes = (document.getElementById('cust-notes').value || '').trim();
        const consent = document.getElementById('privacy-consent').checked;

        if (name.length < 3) {
          this.setFieldErr('cust-name', 'name-inline-msg', 'لطفاً نام و نام خانوادگی را کامل وارد کنید (حداقل ۳ حرف).');
          Utils.toast('لطفاً نام و نام خانوادگی را کامل وارد کنید.', true);
          return;
        }
        if (!/^09\d{9}$/.test(phone)) {
          this.setFieldErr('cust-phone', 'phone-inline-msg', 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود (مثل 09123456789).');
          Utils.toast('شماره موبایل معتبر ایران وارد کنید.', true);
          return;
        }
        if (meta.needsRegion && province.length < 2) {
          this.setFieldErr('cust-province', 'province-inline-msg', 'لطفاً نام استان را وارد کنید.');
          Utils.toast('لطفاً نام استان را وارد کنید.', true);
          return;
        }
        if (meta.needsRegion && city.length < 2) {
          this.setFieldErr('cust-city', 'city-inline-msg', 'لطفاً نام شهر را وارد کنید.');
          Utils.toast('لطفاً نام شهر را وارد کنید.', true);
          return;
        }
        if (address.length < (delType === 'pickup' ? 4 : 10)) {
          this.setFieldErr('cust-address', 'address-inline-msg', delType === 'pickup' ? 'لطفاً محله یا نشانی تحویل فوری را وارد کنید.' : 'وارد کردن آدرس دقیق ارسال (حداقل ۱۰ کاراکتر) الزامی است.');
          Utils.toast('لطفاً آدرس دقیق تحویل را وارد کنید.', true);
          return;
        }
        if (meta.needsPostal && !/^\d{10}$/.test(postalCode)) {
          this.setFieldErr('cust-postal', 'postal-inline-msg', 'برای ارسال با تیپاکس و پست پیشتاز، کد پستی دقیقاً ۱۰ رقمی الزامی است.');
          Utils.toast('لطفاً کد پستی ۱۰ رقمی معتبر وارد کنید.', true);
          return;
        }
        if (postalCode && !/^\d{10}$/.test(postalCode)) {
          this.setFieldErr('cust-postal', 'postal-inline-msg', 'کد پستی باید دقیقاً ۱۰ رقم باشد.');
          Utils.toast('کد پستی باید ۱۰ رقم باشد.', true);
          return;
        }
        if (this.mapState.userPinned && !this.mapState.confirmed) {
          const cBox = document.getElementById('map-gps-confirm');
          if (cBox) {
            cBox.classList.remove('hidden');
            cBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          Utils.toast('لطفاً ابتدا دکمه «✅ تأیید این موقعیت» را در کادر نقشه بزنید.', true);
          return;
        }
        if (!consent) {
          this.setFieldErr('privacy-consent', 'consent-inline-msg', 'برای ارسال سفارش، تأیید این گزینه الزامی است.');
          Utils.toast('لطفاً تیک رضایت ارسال اطلاعات سفارش را بزنید.', true);
          return;
        }

        const deliveryLabel = `${meta.label} | ${province} - ${city} | آدرس: ${address}${postalCode ? ' | کد پستی: ' + postalCode : ''}`;

        const lines = [];
        const detailedLines = [];
        let itemsHtml = '';
        for (const [id, qty] of Object.entries(Cart.data.items)) {
          const p = CATALOG.find(x => x.id === id);
          if (p && qty > 0) {
            const spec = ProductSpec.get(p);
            lines.push(`• ${p.name} (${p.vol}) × ${Utils.faNum(qty)} = ${Utils.faNum(p.price * qty)} تومان`);
            detailedLines.push(`• ${p.name} (${p.vol} | طبع: ${p.tempLabel}) × ${Utils.faNum(qty)} = ${Utils.faNum(p.price * qty)} تومان\n   شرح محصول: ${spec.shortProps}`);
            itemsHtml += `<div class="flex-between" style="padding:6px 0; border-bottom:1px solid #e5e7eb;"><span>${Utils.esc(p.name)} × ${Utils.faNum(qty)}</span><strong>${Utils.faNum(p.price * qty)} تومان</strong></div>`;
          }
        }
        const giftSummary = Cart.data.giftEnabled ? `جعبه کادویی ۴ عددی بطری × ${Utils.faNum(Cart.data.giftQty)} (${Utils.faNum(t.giftTotal)} تومان)` : 'ندارد';
        if (Cart.data.giftEnabled) {
          itemsHtml += `<div class="flex-between" style="padding:6px 0; color:#be123c;"><span>🎁 جعبه کادویی ۴ عددی × ${Utils.faNum(Cart.data.giftQty)}</span><strong>${Utils.faNum(t.giftTotal)} تومان</strong></div>`;
        }

        if (!this.idempotencyKey) this.idempotencyKey = 'IDEMP-' + Utils.secureCode(12);
        const clientRef = 'RYH-' + Utils.secureCode(8);
        const itemsStructured = Object.entries(Cart.data.items)
          .filter(([, q]) => q > 0)
          .map(([id, qty]) => ({ id, qty }));
        const payload = {
          clientSource: APP_CLIENT_SOURCE,
          idempotencyKey: this.idempotencyKey,
          trackingCode: clientRef,
          customerName: name,
          customerPhone: phone,
          deliveryCarrier: delType,
          deliveryMethod: meta.label,
          freightType: meta.freight,
          province,
          city,
          address,
          postalCode: postalCode || '-',
          mapLat: this.mapState.lat,
          mapLng: this.mapState.lng,
          mapUrl,
          itemsStructured,
          giftBoxQty: Cart.data.giftEnabled ? Cart.data.giftQty : 0,
          itemsSummary: lines.join('\n'),
          itemsDetailed: detailedLines.join('\n'),
          giftPackSummary: giftSummary,
          totalPrice: t.grandTotal,
          notes: notes || '-',
          receiptBase64: this.receipt.base64,
          receiptMimeType: this.receipt.mime
        };

        const btn = document.getElementById('checkout-submit-btn');
        btn.disabled = true;
        btn.textContent = 'در حال ارسال آنلاین سفارش و رسید...';

        let onlineConfirmed = false;
        let finalTracking = clientRef;
        let errorDetail = '';
        for (let attempt = 1; attempt <= 2 && !onlineConfirmed; attempt++) {
          if (attempt === 2) {
            btn.textContent = 'تلاش مجدد خودکار برای اتصال به سرور...';
            await new Promise(r => setTimeout(r, 1500));
          }
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 30000);
          try {
            const res = await fetch(APPS_SCRIPT_URL, {
              method: 'POST',
              redirect: 'follow',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify(payload),
              signal: ctrl.signal
            });
            const rawText = await res.text();
            let json = null;
            try { json = JSON.parse(rawText); } catch (_) { json = null; }
            if (res.ok && json && (json.ok === true || json.success === true)) {
              onlineConfirmed = true;
              errorDetail = '';
              if (json.trackingCode) finalTracking = String(json.trackingCode);
            } else if (json && json.error) {
              errorDetail = 'خطای اسکریپت گوگل شیت: ' + String(json.error);
              break;
            } else if (/<html|<!doctype|ServiceLogin|accounts\.google/i.test(rawText)) {
              errorDetail = 'دسترسی اسکریپت عمومی نیست (به صفحه ورود گوگل هدایت شد) — در Apps Script بخش Deploy گزینه Who has access را روی Anyone بگذارید.';
              break;
            } else {
              errorDetail = `پاسخ نامعتبر از سرور (کد وضعیت ${res.status})`;
            }
          } catch (err) {
            onlineConfirmed = false;
            if (err && err.name === 'AbortError') {
              errorDetail = 'زمان انتظار (۳۰ ثانیه) به پایان رسید — سرعت اینترنت یا حجم رسید باعث قطع ارتباط شد.';
            } else if (location.protocol === 'content:' || location.protocol === 'file:') {
              errorDetail = `فایل به‌صورت محلی (${location.protocol}) باز شده یا دسترسی Anyone در Apps Script فعال نیست. سایت را از لینک https:// باز کنید و دسترسی اسکریپت را روی Anyone بگذارید.`;
            } else {
              errorDetail = 'عدم پاسخ از سرور (خطای شبکه / CORS) — معمولاً به دلیل تنظیم نبودن Who has access روی Anyone در Apps Script یا اختلال اتصال به script.google.com.';
            }
          } finally {
            clearTimeout(timer);
          }
        }
        btn.disabled = false;
        btn.textContent = 'ثبت آنلاین سفارش و ارسال رسید';

        const deliveryTypeLabel = meta.label;
        const displayRef = onlineConfirmed ? finalTracking : ('TMP-' + finalTracking.replace(/^RYH-/, ''));
        if (onlineConfirmed) {
          OrderTracker.saveOrder({
            trackingCode: displayRef,
            phone,
            deliveryCarrier: delType,
            deliveryTypeLabel,
            freightType: meta.freight,
            postalCode: postalCode || '',
            itemsSummary: lines.join('\n'),
            itemsStructured,
            grandTotal: t.grandTotal,
            onlineConfirmed: true,
            date: new Date().toLocaleDateString('fa-IR')
          });
        }

        this.lastInvoiceText = [
          `🌿 سفارش ریحان کاشان`,
          onlineConfirmed ? `🔖 کد پیگیری سفارش: ${displayRef}` : `⚠️ کد مرجع موقت (ارسال دستی): ${displayRef}`,
          `👤 نام: ${name}`,
          `📞 تماس: ${phone}`,
          `🚚 تحویل: ${deliveryLabel}`,
          notes ? `📝 توضیحات: ${notes}` : '',
          `------------------`,
          ...lines,
          `🎁 بسته‌بندی: ${giftSummary}`,
          `------------------`,
          `💰 جمع کل: ${Utils.faNum(t.grandTotal)} تومان (هزینه ارسال با مشتری)`,
          `📎 فایل رسید: ${this.receipt.name}`
        ].filter(Boolean).join('\n');

        const receiptPreviewUrl = !this.receipt.isPdf ? this.receipt.preview : '';

        if (onlineConfirmed) {
          this.idempotencyKey = '';
          try { sessionStorage.removeItem('reyhan-draft-v8'); sessionStorage.removeItem('reyhan-draft-v9'); } catch (e) {}
          Cart.clear(true);
          this.clearReceipt();
          document.getElementById('checkout-form').reset();
          this.onDeliveryChange();
          MotionFX.petalBurst(window.innerWidth / 2, window.innerHeight * 0.35, 12);
        }

        Modal.openInvoice({ onlineConfirmed, finalTracking: displayRef, name, phone, deliveryLabel, itemsHtml, grandTotal: t.grandTotal, receiptPreviewUrl, errorDetail });
      },
      async testConnection(outId) {
        const out = document.getElementById(outId);
        if (!out) return;
        out.textContent = '⏳ در حال تست اتصال مستقیم به سرور...';
        out.style.color = 'var(--text-muted)';
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 12000);
        try {
          const res = await fetch(APPS_SCRIPT_URL, { method: 'GET', redirect: 'follow', signal: ctrl.signal });
          const txt = await res.text();
          let json = null;
          try { json = JSON.parse(txt); } catch (_) {}
          if (res.ok && json && json.ok) {
            out.textContent = '✅ سرور فعال و عمومی است! اگر ارسال سفارش خطا داد، حجم رسید یا سرعت اینترنت باعث آن شده است.';
            out.style.color = 'var(--green-800)';
          } else if (/<html|<!doctype|ServiceLogin|accounts\.google/i.test(txt)) {
            out.textContent = '❌ اسکریپت عمومی نیست (صفحه لاگین گوگل برمی‌گرداند). در Apps Script گزینه Who has access را روی Anyone بگذارید.';
            out.style.color = 'var(--rose-700)';
          } else if (json && json.error) {
            out.textContent = '❌ خطای کد اسکریپت: ' + json.error;
            out.style.color = 'var(--rose-700)';
          } else {
            out.textContent = `❌ پاسخ غیرمنتظره از سرور (HTTP ${res.status}).`;
            out.style.color = 'var(--rose-700)';
          }
        } catch (err) {
          if (err && err.name === 'AbortError') {
            out.textContent = '❌ سرور ظرف ۱۲ ثانیه پاسخ نداد (احتمالاً اینترنت یا فیلتر روی script.google.com).';
          } else {
            out.textContent = '❌ خطای CORS/شبکه — تقریباً همیشه یعنی دسترسی Deploy روی Anyone نیست یا فایل به‌صورت محلی (content://) باز شده است.';
          }
          out.style.color = 'var(--rose-700)';
        } finally {
          clearTimeout(timer);
        }
      }
    };

    /* =========================================================================
       14. PRINTABLE DIGITAL PRODUCT PASSPORT (PDF) & INVOICE PRINT HELPER
       ========================================================================= */
    const PrintService = {
      printHtml(htmlContent) {
        const area = document.getElementById('print-target');
        area.innerHTML = htmlContent;
        area.classList.remove('hidden');
        window.print();
        setTimeout(() => { area.classList.add('hidden'); area.innerHTML = ''; }, 400);
      },
      printProductPassport(productId) {
        const p = CATALOG.find(x => x.id === productId);
        if (!p) return;
        const s = ProductSpec.get(p);
        const evPrint = s.scientificEvidence
          ? `<div style="background:#f9fafb; padding:12px; border-radius:10px; border:1px solid #e5e7eb; margin-bottom:12px;">
              <strong>🔬 شواهد علمی:</strong>
              <p style="margin:6px 0 0; line-height:1.8;">${Utils.esc(s.scientificEvidence)}</p>
            </div>`
          : '';
        const html = `
          <div style="font-family:Vazirmatn,Tahoma,sans-serif; direction:rtl; border:2px solid #047857; border-radius:16px; padding:24px; max-width:720px; margin:0 auto;">
            <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:2px solid #fecdd3; padding-bottom:14px; margin-bottom:16px;">
              <div style="display:flex; align-items:center; gap:12px;">
                <img class="brand-logo-cutout" src="${Media.logoSrc()}" alt="ریحان؛ عرقیات کاشان" style="height:82px; width:auto; object-fit:contain;" />
                <div>
                  <div style="font-size:20px; font-weight:900; color:#be123c;">شناسنامه محصول — ریحان؛ عرقیات کاشان</div>
                  <div style="font-size:12px; color:#047857;">کیفیت ناب؛ قیمت مناسب • عرضه مستقیم از کاشان</div>
                </div>
              </div>
              <div style="text-align:left; font-size:12px; color:#4b5563;">
                <div>تاریخ چاپ: ${new Date().toLocaleDateString('fa-IR')}</div>
                <div>تماس: ۰۹۲۲۱۴۹۹۰۸۶</div>
              </div>
            </div>
            <h1 style="font-size:22px; margin:0 0 10px;">${Utils.esc(p.name)}</h1>
            <div style="margin-bottom:14px; font-size:13px; color:#374151; line-height:2;">
              <strong>حجم / وزن:</strong> ${Utils.esc(s.vol)} &nbsp;|&nbsp;
              <strong>دسته‌بندی:</strong> ${Utils.esc(s.cat)} &nbsp;|&nbsp;
              <strong>مزاج:</strong> ${Utils.esc(s.tempLabel)} &nbsp;|&nbsp;
              <strong>نوع فرآورده:</strong> ${Utils.esc(s.processType)}<br/>
              <strong>خواص:</strong> ${Utils.esc(s.shortProps)}<br/>
              <strong>شرایط نگهداری:</strong> ${Utils.esc(s.storage)}
            </div>
            <div style="background:#ecfdf5; padding:12px; border-radius:10px; margin-bottom:10px;">
              <strong>🌿 خواص و کاربرد:</strong>
              <p style="margin:6px 0 0; line-height:1.8;">${Utils.esc(s.propertiesUse)}</p>
            </div>
            <div style="background:#f9fafb; padding:12px; border-radius:10px; border:1px solid #e5e7eb; margin-bottom:10px;">
              <strong>🥄 نحوه استفاده:</strong>
              <p style="margin:6px 0 0; line-height:1.8;">${Utils.esc(s.howToUse)}</p>
            </div>
            <div style="background:#fffbeb; padding:12px; border-radius:10px; border:1px solid #fde68a; margin-bottom:10px;">
              <strong>🍹 موارد استفاده:</strong>
              <p style="margin:6px 0 0; line-height:1.8;">${Utils.esc(s.servingWays)}</p>
            </div>
            <div style="background:#fff1f2; padding:12px; border-radius:10px; border:1px solid #fecdd3; margin-bottom:10px; color:#881337;">
              <strong>⚠️ ملاحظات مصرف:</strong>
              <p style="margin:6px 0 0; line-height:1.8;">${Utils.esc(s.cautions)}</p>
            </div>
            ${evPrint}
            <div style="font-size:11.5px; color:#6b7280; border-top:1px solid #e5e7eb; padding-top:10px;">
              پشتیبانی ریحان؛ عرقیات کاشان: ble.ir/@reihan_kashan_313 | ۰۹۲۲۱۴۹۹۰۸۶
            </div>
          </div>
        `;
        this.printHtml(html);
      },
      printInvoice() {
        const inner = document.getElementById('invoice-print-area').innerHTML;
        this.printHtml(`
          <div style="font-family:Vazirmatn,Tahoma,sans-serif; direction:rtl; max-width:680px; margin:0 auto;">
            <div style="display:flex; align-items:center; gap:12px; border-bottom:2px solid #047857; padding-bottom:12px; margin-bottom:14px;">
              <img class="brand-logo-cutout" src="${Media.logoSrc()}" alt="ریحان کاشان" style="height:72px; width:auto; object-fit:contain;" />
              <div><strong style="font-size:18px; color:#be123c;">فاکتور سفارش ریحان کاشان</strong><div style="font-size:12px;">۰۹۲۲۱۴۹۹۰۸۶ | ble.ir/@reihan_kashan_313</div></div>
            </div>
            ${inner}
          </div>
        `);
      },
      printMizajResult() {
        const res = MizajApp.state.lastResult;
        if (!res) { Utils.toast('ابتدا آزمون مزاج را تکمیل کنید.', true); return; }
        const prof = MIZAJ_PROFILES[res.profileKey || 'motadel'] || MIZAJ_PROFILES.motadel;
        const suggestions = MizajApp.getTailoredSuggestions(res);
        const safetyLabels = MizajApp.effectiveSafety().map(id => (SAFETY_FLAGS.find(f => f.id === id) || {}).label || id);
        const html = `
          <div style="font-family:Vazirmatn,Tahoma,sans-serif; direction:rtl; border:2px solid #047857; border-radius:16px; padding:24px; max-width:720px; margin:0 auto;">
            <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:2px solid #fecdd3; padding-bottom:14px; margin-bottom:16px;">
              <div style="display:flex; align-items:center; gap:12px;">
                <img class="brand-logo-cutout" src="${Media.logoSrc()}" alt="ریحان کاشان" style="height:80px; width:auto; object-fit:contain;" />
                <div>
                  <div style="font-size:19px; font-weight:900; color:#be123c;">کارنامه آموزشی آزمون مزاج — ریحان کاشان</div>
                  <div style="font-size:12px; color:#047857;">برآورد خوداظهاری طب سنتی (تشخیص پزشکی نیست)</div>
                </div>
              </div>
              <div style="text-align:left; font-size:12px; color:#4b5563;">
                <div>تاریخ: ${Utils.esc(res.date || new Date().toLocaleDateString('fa-IR'))}</div>
                <div>تماس: ۰۹۲۲۱۴۹۹۰۸۶</div>
              </div>
            </div>
            <h1 style="font-size:21px; margin:0 0 8px;">${res.insufficientData ? 'داده کافی برای برآورد ثبت نشد' : 'برآورد مزاج: ' + Utils.esc(prof.title)}</h1>
            <div style="margin-bottom:14px; font-size:13px; color:#374151;">
              <strong>نمره محور گرمی/سردی:</strong> ${Utils.faNum(res.hot)} از ۷۵ (${Utils.esc(res.warmth)}) &nbsp;|&nbsp;
              <strong>نمره محور تری/خشکی:</strong> ${Utils.faNum(res.dry)} از ۲۵ (${Utils.esc(res.moisture)})
            </div>
            <div style="background:#ecfdf5; padding:12px; border-radius:10px; margin-bottom:12px; font-size:13px; line-height:1.8;">
              <div><strong>ویژگی‌های جسمانی (سنتی):</strong> ${Utils.esc(prof.physical)}</div>
              <div><strong>ویژگی‌های رفتاری:</strong> ${Utils.esc(prof.behavior)}</div>
              <div><strong>سبک زندگی و تغذیه:</strong> ${Utils.esc(prof.lifestyle)}</div>
              <div style="font-size:12px; color:#6b7280;">اقتباس از پرسشنامه ۲۰ سؤالی سلمان‌نژاد و مقیاس خوداظهاری مجاهدی و همکاران (۲۰۱۴)؛ آستانه‌ها و نسخه کوتاه این سایت اختصاصی است${res.mode === 10 ? ' — نسخه سریع ۱۰ سؤالی اعتبارسنجی مستقل نشده است' : ''}.</div>
            </div>
            ${safetyLabels.length ? `<div style="background:#fff1f2; padding:10px 12px; border-radius:10px; margin-bottom:12px; font-size:12.5px; color:#881337;"><strong>فیلتر ایمنی اعمال‌شده:</strong> ${Utils.esc(safetyLabels.join('، '))}</div>` : ''}
            <div style="background:#fffbeb; padding:12px; border-radius:10px; border:1px solid #fde68a; margin-bottom:14px; font-size:13px;">
              <strong>🌿 محصولات پیشنهادی ایمن متناسب با برآورد شما:</strong>
              <ul style="margin:6px 0 0; padding-right:18px; line-height:1.9;">
                ${suggestions.length ? suggestions.map(p => `<li><strong>${Utils.esc(p.name)}</strong> (${Utils.esc(p.vol)} — ${Utils.esc(p.tempLabel)}) • ${Utils.faNum(p.price)} تومان</li>`).join('') : '<li>با توجه به شرایط ایمنی، پیش از انتخاب محصول با پزشک یا پشتیبانی مشورت کنید.</li>'}
              </ul>
            </div>
            <div style="font-size:11.5px; color:#6b7280; border-top:1px solid #e5e7eb; padding-top:10px;">
              توجه: این برگه صرفاً جنبه آموزشی دارد و جایگزین معاینه یا تشخیص پزشک نیست. پشتیبانی: ble.ir/@reihan_kashan_313
            </div>
          </div>
        `;
        this.printHtml(html);
      }
    };

    /* =========================================================================
       15. LIGHTBOX & MODALS (WITH FOCUS TRAP + ESC CLOSE + FALLBACK)
       ========================================================================= */
    const Lightbox = {
      prevActiveId: null,
      prevFocused: null,
      open(src, caption) {
        const modal = document.getElementById('lightbox-modal');
        const img = document.getElementById('lb-img');
        document.getElementById('lb-caption').textContent = caption || 'تصویر';
        img.dataset.fbStep = '';
        img.src = src || Media.packSrc();
        this.prevActiveId = (Modal.activeId && Modal.activeId !== 'lightbox-modal') ? Modal.activeId : null;
        this.prevFocused = document.activeElement;
        modal.classList.add('open');
        Modal.activeId = 'lightbox-modal';
        document.body.style.overflow = 'hidden';
        const closeBtn = modal.querySelector('button');
        if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
      },
      onImgError(img) {
        const step = img.dataset.fbStep || '0';
        const curSrc = img.getAttribute('src') || img.src || '';
        if (step === '0') {
          img.dataset.fbStep = '1';
          const remoteEntry = Object.entries(WIKI_LOCAL_BY_URL).find(([, l]) => curSrc.endsWith(l));
          if (remoteEntry) { img.src = remoteEntry[0]; return; }
          if (curSrc.endsWith('hero.webp')) { img.src = 'https://commons.wikimedia.org/wiki/Special:FilePath/Bulgarian_Rosa_damascena.JPG?width=800'; return; }
          if (curSrc.endsWith(PACK_LOCAL_FALLBACK) || curSrc === DRIVE_PACK_PRIMARY) {
            img.src = (curSrc === DRIVE_PACK_PRIMARY) ? DRIVE_PACK_THUMB : DRIVE_PACK_PRIMARY;
            return;
          }
          img.src = DRIVE_PACK_PRIMARY;
        } else if (step === '1' && curSrc === DRIVE_PACK_PRIMARY) {
          img.dataset.fbStep = '2';
          img.src = DRIVE_PACK_THUMB;
        } else {
          img.onerror = null;
          img.src = SVG.bottleDataUri('تصویر در دسترس نیست', 'ریحان کاشان', '#be123c');
        }
      },
      close() {
        document.getElementById('lightbox-modal').classList.remove('open');
        if (Modal.activeId === 'lightbox-modal') {
          Modal.activeId = this.prevActiveId;
        }
        if (!Modal.activeId) {
          document.body.style.overflow = '';
        }
        if (this.prevFocused && this.prevFocused.focus) {
          try { this.prevFocused.focus(); } catch (e) {}
        }
        this.prevActiveId = null;
        this.prevFocused = null;
      }
    };

    const Modal = {
      activeId: null,
      lastFocused: null,
      open(id) {
        if (id === 'credits-modal' && typeof AppUI.ensureCreditsRendered === 'function') AppUI.ensureCreditsRendered();
        const el = document.getElementById(id);
        this.lastFocused = document.activeElement;
        el.classList.add('open');
        this.activeId = id;
        document.body.style.overflow = 'hidden';
        const firstFocusable = el.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) setTimeout(() => firstFocusable.focus(), 40);
      },
      close(id) {
        const el = document.getElementById(id);
        if (!el || !el.classList.contains('open')) return;
        el.classList.remove('open');
        if (this.activeId === id) this.activeId = null;
        document.body.style.overflow = '';
        if (this.lastFocused && this.lastFocused.focus) {
          try { this.lastFocused.focus(); } catch (e) {}
        }
        if (typeof TarrowRamp !== 'undefined' && TarrowRamp.initialized) {
          TarrowRamp.panelFocus = false;
          TarrowRamp.focusedSlot = -1;
          TarrowRamp.resetAutoplay();
        }
      },
      trapFocus(e) {
        if (e.key !== 'Tab' || !this.activeId) return;
        const modal = document.getElementById(this.activeId);
        if (!modal) return;
        const focusables = modal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      },
      openTracker() {
        this.open('tracker-modal');
        OrderTracker.search('modal-track-input', 'modal-track-last4', 'modal-track-result');
      },
      openLikes() {
        const body = document.getElementById('likes-modal-body');
        const items = CATALOG.filter(p => Likes.set.has(p.id));
        if (!items.length) {
          body.innerHTML = `<div style="text-align:center; padding:26px; color:var(--text-muted);">هنوز محصولی را نشان‌دار نکرده‌اید. روی آیکون قلب (♡) هر محصول در فروشگاه یا دانشنامه بزنید تا اینجا ذخیره شود.</div>`;
        } else {
          body.innerHTML = items.map(p => {
            const qty = Cart.data.items[p.id] || 0;
            return `
              <div class="flex-between" style="padding:10px 12px; background:var(--bg-subtle); border-radius:14px;">
                <div class="flex-row" style="gap:10px;">
                  <div class="product-thumb" style="width:48px; height:48px;" onclick="Modal.close('likes-modal'); DetailView.open('${p.id}');">${StoreUI.productImgHtml(p)}</div>
                  <div>
                    <button type="button" class="product-name" onclick="Modal.close('likes-modal'); DetailView.open('${p.id}');">${Utils.esc(p.name)}</button>
                    <div style="font-size:12px; color:var(--text-muted);">${p.inStock ? Utils.faNum(p.price) + ' تومان' : 'معرفی دانشنامه‌ای'} • ${Utils.esc(p.tempLabel)}</div>
                  </div>
                </div>
                <div class="flex-row" style="gap:6px;">
                  ${p.inStock ? `<div data-inline-qty="${p.id}" data-inline-label="+ سبد">${Cart.inlineStepperHtml(p, '+ سبد')}</div>` : ''}
                  <button type="button" class="btn btn-soft btn-sm" onclick="Likes.toggle('${p.id}', this, event)" aria-label="حذف از نشان‌شده‌ها">حذف</button>
                </div>
              </div>
            `;
          }).join('');
        }
        if (!document.getElementById('likes-modal').classList.contains('open')) this.open('likes-modal');
      },
      openProduct(productId, sourceEl = null) {
        DetailView.open(productId, sourceEl);
      },
      openInvoice({ onlineConfirmed, finalTracking, name, phone, deliveryLabel, itemsHtml, grandTotal, receiptPreviewUrl, errorDetail = '' }) {
        document.getElementById('inv-head').innerHTML = `
          <div class="flex-between">
            <h2 id="inv-title" style="font-size:17px; font-weight:900; color:${onlineConfirmed ? 'var(--green-800)' : 'var(--saffron-700)'};">
              ${onlineConfirmed ? '✅ سفارش شما دریافت شد (در انتظار بررسی رسید)' : '❌ خطای اتصال — سفارش هنوز به سرور نرسیده'}
            </h2>
            <button type="button" class="btn btn-soft btn-sm" aria-label="بستن" onclick="Modal.close('invoice-modal')">✕</button>
          </div>
        `;
        document.getElementById('invoice-print-area').innerHTML = `
          <div class="card ${onlineConfirmed ? 'card-mint' : 'card-saffron'}" style="font-size:13.5px; font-weight:700;">
            ${onlineConfirmed
              ? 'سفارش و فایل رسید شما دریافت و ثبت شد و کد پیگیری در مرورگر ذخیره گردید. توجه: دریافت سفارش به معنای تأیید نهایی پرداخت نیست؛ پس از بررسی و تطبیق رسید توسط پشتیبانی، سفارش وارد مرحله آماده‌سازی می‌شود.'
              : 'سفارش شما هنوز به سرور نرسیده است. تصویر رسید پرداخت را نگه دارید و دکمه «تلاش مجدد» را بزنید؛ یا متن فاکتور را کپی کرده و همراه رسید در بله بفرستید (سبد و اطلاعات فرم شما حفظ شده‌اند).'}
            ${(!onlineConfirmed && errorDetail) ? `<div style="margin-top:8px; padding:8px 10px; border-radius:10px; background:var(--bg-rose); border:1px solid var(--border-rose); color:var(--rose-700); font-size:12px; font-weight:800;">🔍 علت دقیق خطا: ${Utils.esc(errorDetail)}</div>` : ''}
            ${!onlineConfirmed ? `<div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;"><button type="button" class="btn btn-soft btn-sm" onclick="Checkout.testConnection('inv-diag-out')">🔍 تست سریع اتصال به سرور</button><div id="inv-diag-out" style="font-size:12px; font-weight:700;" aria-live="polite"></div></div>` : ''}
          </div>
          ${OrderTracker.renderTimeline(onlineConfirmed ? 1 : 0)}
          <div class="flex-between card" style="padding:12px;">
            <span>${onlineConfirmed ? 'کد پیگیری سفارش شما:' : 'کد مرجع موقت (ثبت‌نشده در سرور):'}</span>
            <strong dir="ltr" style="font-family:monospace; font-size:17px; color:var(--rose-700);">${Utils.esc(finalTracking)}</strong>
          </div>
          <div class="card" style="padding:12px; font-size:13px;">
            <div><strong>تحویل‌گیرنده:</strong> ${Utils.esc(name)} (${Utils.esc(phone)})</div>
            <div><strong>نحوه تحویل:</strong> ${Utils.esc(deliveryLabel)}</div>
          </div>
          <div class="card" style="padding:12px;">${itemsHtml}</div>
          <div class="flex-between card card-mint" style="padding:12px; font-size:16px;">
            <strong>جمع کل قابل پرداخت:</strong>
            <strong style="color:var(--green-800);">${Utils.faNum(grandTotal)} تومان</strong>
          </div>
          ${receiptPreviewUrl ? `<img src="${receiptPreviewUrl}" alt="رسید" style="max-height:120px; margin:0 auto; border-radius:10px;" />` : ''}
        `;
        document.getElementById('inv-foot').innerHTML = onlineConfirmed ? `
          <div class="flex-row">
            <button type="button" class="btn btn-outline btn-sm" style="flex:1;" onclick="PrintService.printInvoice()">🖨️ چاپ / PDF فاکتور</button>
            <a href="https://ble.ir/reihan_kashan_313" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="flex:1;">پیگیری در بله</a>
          </div>
        ` : `
          <button type="button" class="btn btn-rose btn-full" onclick="Modal.close('invoice-modal'); document.getElementById('checkout-form')?.requestSubmit();">🔄 تلاش مجدد برای ارسال آنلاین به سرور</button>
          <div class="flex-row" style="margin-top:6px;">
            <button type="button" class="btn btn-saffron btn-sm" style="flex:1;" onclick="Utils.copy(Checkout.lastInvoiceText, 'متن فاکتور کپی شد')">کپی متن فاکتور</button>
            <a href="https://ble.ir/reihan_kashan_313" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="flex:1;">ارسال دستی در بله</a>
          </div>
        `;
        this.open('invoice-modal');
      }
    };

    /* =========================================================================
       16. CLEAN HASH ROUTER (#/store/<id>, #/home, #/track, etc.) & MAIN APP UI
       ========================================================================= */
    const Router = {
      _skipHashSync: false,
      go(page, updateHash = true) {
        DetailView.close(false, true);
        const target = VALID_PAGES.includes(page) ? page : 'home';
        if (updateHash && window.location.hash !== `#/${target}`) {
          this._skipHashSync = true;
          window.location.hash = `#/${target}`;
        }
        document.querySelectorAll('.page-section').forEach(s => s.classList.toggle('active', s.id === `page-${target}`));
        document.querySelectorAll('[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === target));
        if (typeof SiteMood !== 'undefined') SiteMood.applyForPage(target);
        if (typeof MizajHero !== 'undefined') MizajHero.syncVideo(target === 'mizaj');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
          MotionFX.observeAll();
          MotionFX.updateScrollChrome();
          if (target === 'home') {
            if (typeof TarrowRamp !== 'undefined' && TarrowRamp.initialized) TarrowRamp.layout();
          }
          if (target === 'cart') {
            if (typeof GolabStory !== 'undefined' && GolabStory.initialized) {
              GolabStory.resize();
              GolabStory.renderFrame(performance.now());
            }
          }
          if (target === 'store') {
            if (typeof StoreUI.ensureRendered === 'function') StoreUI.ensureRendered();
            const rw = document.getElementById('reyhan-runway');
            if (rw && typeof rw.measure === 'function') { rw.measure(); rw.kick(); }
            MotionFX.stagger(document.getElementById('store-grid'));
          }
          if (target === 'mizaj') {
            if (typeof MizajApp.ensureRendered === 'function') MizajApp.ensureRendered();
          }
          if (target === 'encyclopedia') {
            if (typeof EncycUI.ensureRendered === 'function') EncycUI.ensureRendered();
            if (typeof HeroEngine !== 'undefined') HeroEngine.layoutRail(HeroEngine.idx);
            if (EncycUI.subTab === 'brochures') EncycUI.renderBrochures();
          }
          if (target === 'support') {
            if (typeof AppUI.ensureFAQRendered === 'function') AppUI.ensureFAQRendered();
          }
          if (typeof syncActiveAnimations === 'function') syncActiveAnimations();
        }, 55);
      },
      syncFromHash() {
        if (this._skipHashSync) { this._skipHashSync = false; return; }
        const raw = (window.location.hash || '#/home').replace(/^#\/?/, '');
        if (raw.startsWith('store/')) {
          const pid = raw.replace('store/', '');
          this.go('store', false);
          if (CATALOG.some(p => p.id === pid)) setTimeout(() => Modal.openProduct(pid), 90);
          return;
        }
        if (raw.startsWith('product-')) {
          const pid = raw.replace('product-', '');
          this.go('store', false);
          if (CATALOG.some(p => p.id === pid)) setTimeout(() => Modal.openProduct(pid), 90);
          return;
        }
        if (raw === 'track') {
          this.go('home', false);
          setTimeout(() => Modal.openTracker(), 120);
          return;
        }
        this.go(raw || 'home', false);
      }
    };

    const AppUI = {
      activeComboTab: 'all',
      initBrandMedia() {
        ['brand-logo-slot','hero-logo-slot','footer-logo-slot'].forEach(id => {
          const slot = document.getElementById(id);
          if (slot) slot.innerHTML = Media.logoImgHtml('لوگوی اختصاصی ریحان؛ عرقیات کاشان');
        });
        ['home-real-pack-img','store-gift-thumb','cart-gift-thumb'].forEach(id => {
          Media.bindPackImg(document.getElementById(id));
        });
      },
      renderHomeGuide() {
        const tabsEl = document.getElementById('home-combo-tabs');
        if (!tabsEl) return;
        tabsEl.innerHTML = COMBO_TABS.map(t => `
          <button type="button" class="tab-btn ${this.activeComboTab === t.id ? 'active' : ''}" onclick="AppUI.activeComboTab='${t.id}';AppUI.renderHomeGuide();AppUI.renderHomePacks();">${t.label}</button>
        `).join('');
      },
      renderHomePacks() {
        const list = this.activeComboTab === 'all' ? CURATED_PACKS : CURATED_PACKS.filter(pk => pk.group === this.activeComboTab);
        document.getElementById('home-packs-grid').innerHTML = list.map((pk, idx) => {
          const collage = pk.ids.slice(0, 3).map(id => CATALOG.find(x => x.id === id)).filter(Boolean);
          const tapFx = MotionFX.tapTypeFor(pk.id, idx);
          const mediaHtml = pk.useRealPack
            ? `<img src="${PACK_LOCAL_FALLBACK}" alt="${Utils.esc(pk.title)}" referrerpolicy="no-referrer" style="width:100%; height:135px; object-fit:cover; border-radius:12px; cursor:zoom-in;" onclick="Lightbox.open(Media.packSrc(),'${Utils.escJs(pk.title)}')" onerror="if(!this.dataset.s){this.dataset.s='1';this.src=DRIVE_PACK_PRIMARY;}else if(this.dataset.s==='1'){this.dataset.s='2';this.src=DRIVE_PACK_THUMB;}else{this.onerror=null;this.src=SVG.bottleDataUri('بسته سفره','۴ بطری','#be123c');}" />`
            : `<div style="display:grid; grid-template-columns:repeat(${Math.max(1, collage.length)},1fr); gap:4px; height:135px; border-radius:12px; overflow:hidden;">
                ${collage.map(cp => `<img src="${wikiLocal(cp.wikiImg || Media.packSrc())}" alt="${Utils.esc(cp.name)}" loading="lazy" style="width:100%; height:135px; object-fit:cover; cursor:zoom-in;" onclick="Lightbox.open('${wikiLocal(cp.wikiImg || Media.packSrc())}','${Utils.escJs(cp.name)}')" onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${cp.wikiImg || Media.packSrc()}';}else{this.onerror=null;this.src='${SVG.bottleDataUri(cp.name, cp.vol)}';}" />`).join('')}
              </div>`;
          return `
          <article class="card stack-sm scroll-zoom" data-tap="${tapFx}" style="display:flex; flex-direction:column; justify-content:space-between;">
            <div class="stack-sm">
              ${mediaHtml}
              <span class="pill pill-saffron">${Utils.esc(pk.badge)}</span>
              <h3 style="font-size:15.5px; font-weight:900;">${Utils.esc(pk.title)}</h3>
              <p class="product-summary">${Utils.esc(pk.desc)}</p>
            </div>
            <div class="stack-sm" style="padding-top:10px; border-top:1px solid var(--border-soft);">
              <div class="flex-row" style="align-items:baseline; gap:8px;"><div class="price-text">${Utils.faNum(pk.price)} <span class="price-unit">تومان</span></div>${pk.origPrice ? `<span style="font-size:12.5px; color:var(--text-light); text-decoration:line-through;">${Utils.faNum(pk.origPrice)} ت</span>` : ''}</div>
              <button type="button" class="btn btn-primary btn-sm btn-full" onclick="Cart.addPack('${pk.id}', this)">+ افزودن کل ترکیب به سبد</button>
              <button type="button" class="btn btn-soft btn-sm btn-full" onclick="Modal.openProduct('${pk.infoId}')">مشاهده شناسنامه</button>
            </div>
          </article>
        `; }).join('');
        MotionFX.observeAll();
        MotionFX.stagger(document.getElementById('home-packs-grid'));
      },
      renderHomeBestsellers() {
        const bestIds = ['golab-ala', 'bidmeshk', 'nana', 'kasni', 'baharnarenj', 'shatereh', 'ostokhodoos', 'serkeh-sib'];
        const items = bestIds.map(id => CATALOG.find(p => p.id === id)).filter(Boolean);
        const grid = document.getElementById('home-bestsellers-grid');
        if (!grid) return;
        grid.innerHTML = items.map((p, idx) => renderPhotoCard(p, idx)).join('');
        MotionFX.observeAll();
      },
      syncHomeBestsellers() {
        StoreUI.syncCardStates();
      },
      renderHomePacksAndCats() {
        this.renderHomePacks();
        const goalsEl = document.getElementById('home-goals-grid');
        if (goalsEl) {
          goalsEl.innerHTML = HEALTH_GOALS.map((g, idx) => `
            <button type="button" class="goal-tile scroll-zoom" data-tap="${MotionFX.tapTypeFor(g.id, idx)}" onclick="StoreUI.jumpNeed('${Utils.escJs(g.id)}')">
              <span class="goal-tile-ico">${g.icon}</span>
              <span class="goal-tile-title">${g.label || g.id}</span>
              <span class="goal-tile-sub">${g.sub}</span>
            </button>
          `).join('');
        }
        const homeCatsEl = document.getElementById('home-cats-grid');
        if (homeCatsEl) homeCatsEl.innerHTML = '';
      },
      renderFAQ() {
        document.getElementById('support-faq-list').innerHTML = FAQS.map((f, i) => `
          <details class="acc" ${i === 0 ? 'open' : ''}>
            <summary><span>${Utils.esc(f.q)}</span><span class="acc-chev">⌄</span></summary>
            <div class="acc-body">${Utils.esc(f.a)}</div>
          </details>
        `).join('');
      },
      renderCredits() {
        const el = document.getElementById('credits-list');
        if (!el) return;
        // از هر آدرس Special:FilePath، نام فایل و پیوند صفحهٔ توصیف (برای ذکر منبع/مجوز) ساخته می‌شود
        const rows = Object.entries(WIKI).map(([key, url]) => {
          const m = url.match(/Special:FilePath\/([^?]+)/);
          if (!m) return '';
          const file = decodeURIComponent(m[1]);
          const page = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file);
          const plant = (VERIFIED_PLANTS.find(pl => pl.img === url) || {}).name || key;
          return `<div class="flex-between" style="padding:6px 10px; background:var(--bg-subtle); border-radius:10px; gap:8px;">
            <span style="font-weight:700;">${Utils.esc(plant)}</span>
            <a href="${page}" target="_blank" rel="noopener" dir="ltr" style="color:var(--green-800); font-size:11.5px; text-decoration:underline; word-break:break-all;">${Utils.esc(file)}</a>
          </div>`;
        }).join('');
        el.innerHTML = rows;
      },
      syncCart(t) {
        const badgeCount = t.itemsCount + (Cart.data.giftEnabled ? Cart.data.giftQty : 0);
        ['nav-cart-badge', 'mob-top-badge', 'mob-nav-badge'].forEach(bid => {
          const bel = document.getElementById(bid);
          if (!bel) return;
          bel.textContent = Utils.faNum(badgeCount);
          bel.classList.toggle('hidden', badgeCount <= 0);
        });
        const mtt = document.getElementById('mob-top-total');
        if (mtt) {
          mtt.textContent = `${Utils.faNum(t.grandTotal)} ت`;
          mtt.classList.toggle('hidden', badgeCount <= 0);
        }
        document.getElementById('store-bar-count').textContent = `${Utils.faNum(badgeCount)} قلم`;
        document.getElementById('store-bar-total').textContent = `${Utils.faNum(t.grandTotal)} تومان`;
        document.getElementById('cart-subtotal').textContent = `${Utils.faNum(t.subtotal)} تومان`;
        document.getElementById('cart-gift-total').textContent = `${Utils.faNum(t.giftTotal)} تومان`;
        document.getElementById('cart-grand-total').textContent = `${Utils.faNum(t.grandTotal)} تومان`;
        const cbt = document.getElementById('checkout-btn-total');
        if (cbt) cbt.textContent = `${Utils.faNum(t.grandTotal)} تومان`;
        const bca = document.getElementById('bank-card-amount');
        if (bca) bca.textContent = `${Utils.faNum(t.grandTotal)} تومان`;
        const bcar = document.getElementById('bank-card-amount-rial');
        if (bcar) bcar.textContent = `${Utils.faNum(t.grandTotal * 10)} ریال`;
        const approxKg = t.approxKg || 0;
        const wEl = document.getElementById('cart-approx-weight');
        if (wEl) wEl.textContent = approxKg > 0 ? `${approxKg.toLocaleString('fa-IR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} کیلوگرم` : '۰ کیلوگرم';
        MotionFX.flashPrice('cart-grand-total');
        MotionFX.flashPrice('store-bar-total');

        const canGift = t.maxBoxes >= 1;
        const hint = canGift
          ? `فعال شد — می‌توانید تا ${Utils.faNum(t.maxBoxes)} جعبه هدیه سلامت انتخاب کنید (${Utils.faNum(t.bottleCount)} بطری در سبد).`
          : `با انتخاب ۴ بطری ۱ لیتری فعال می‌شود (فعلاً ${Utils.faNum(t.bottleCount)} از ۴ بطری).`;

        ['store-gift-check','cart-gift-check'].forEach(id => {
          const el = document.getElementById(id);
          el.disabled = !canGift; el.checked = Cart.data.giftEnabled && canGift;
        });
        ['store-gift-hint','cart-gift-hint'].forEach(id => { document.getElementById(id).textContent = hint; });
        ['store-gift-qty-wrap','cart-gift-qty-wrap'].forEach(id => { document.getElementById(id).classList.toggle('hidden', !(Cart.data.giftEnabled && canGift)); });
        ['store-gift-qty','cart-gift-qty'].forEach(id => { document.getElementById(id).textContent = Utils.faNum(Cart.data.giftQty); });
        ['store-gift-minus','cart-gift-minus'].forEach(id => { const el = document.getElementById(id); if (el) el.disabled = Cart.data.giftQty <= 1; });
        ['store-gift-plus','cart-gift-plus'].forEach(id => { const el = document.getElementById(id); if (el) el.disabled = Cart.data.giftQty >= t.maxBoxes; });

        const nudgeText = (t.bottleCount === 3)
          ? '🎁 فقط ۱ بطری ۱ لیتری دیگر تا فعال‌شدن هدیه سلامت!'
          : ((canGift && !Cart.data.giftEnabled) ? `✨ ${Utils.faNum(t.bottleCount)} بطری در سبد دارید — هدیه سلامت فعال شد؛ برای افزودن تیک بالا را بزنید.` : '');
        ['store-gift-nudge','cart-gift-nudge'].forEach(id => {
          const el = document.getElementById(id);
          if (!el) return;
          el.textContent = nudgeText;
          el.classList.toggle('hidden', !nudgeText);
        });

        const entries = Object.entries(Cart.data.items).filter(([, q]) => q > 0);
        const isEmptyCart = !entries.length;
        ['cart-gift-card', 'cart-totals-card', 'cart-checkout-col'].forEach(cid => {
          document.getElementById(cid)?.classList.toggle('hidden', isEmptyCart);
        });
        const listEl = document.getElementById('cart-items-list');
        if (isEmptyCart) {
          const prevOrd = OrderTracker.getRepeatableOrder();
          listEl.innerHTML = `
            <div class="stack-sm" style="text-align:center; padding:26px 14px;">
              <div style="font-size:34px; line-height:1;">🛒</div>
              <div style="font-size:15px; font-weight:800; color:var(--text-strong);">سبد خرید شما خالی است</div>
              <p style="font-size:13px; color:var(--text-muted);">پس از انتخاب محصولات از فروشگاه، جمع کل، شماره کارت و فرم ارسال رسید در همین صفحه نمایش داده می‌شود.</p>
              <div class="flex-row" style="justify-content:center; margin-top:6px;">
                <button type="button" class="btn btn-primary" onclick="Router.go('store')">مشاهده محصولات فروشگاه</button>
                ${prevOrd ? `<button type="button" class="btn btn-outline" onclick="OrderTracker.repeatLastOrder()">🔄 تکرار سفارش قبلی (${Utils.esc(prevOrd.date)})</button>` : ''}
              </div>
            </div>`;
        } else {
          listEl.innerHTML = entries.map(([id, qty]) => {
            const p = CATALOG.find(x => x.id === id);
            if (!p) return '';
            return `
              <div class="cart-item-row">
                <div class="cart-item-main" onclick="DetailView.open('${p.id}')">
                  <div class="cart-item-thumb">${StoreUI.productImgHtml(p)}</div>
                  <div class="cart-item-info">
                    <div class="cart-item-title">${Utils.esc(p.name)}</div>
                    <div class="cart-item-sub">
                      <span class="cart-item-price">${Utils.faNum(p.price * qty)} تومان</span>
                      <span class="cart-item-vol">• ${Utils.esc(p.vol)}</span>
                    </div>
                  </div>
                </div>
                <div class="cart-item-qty">
                  <button type="button" class="cart-qbtn is-minus" aria-label="کاهش" onclick="Cart.changeQty('${p.id}',-1,this)">${qty === 1 ? '×' : '−'}</button>
                  <span class="cart-qval">${Utils.faNum(qty)}</span>
                  <button type="button" class="cart-qbtn is-plus" aria-label="افزایش" onclick="Cart.changeQty('${p.id}',1,this)">+</button>
                </div>
              </div>
            `;
          }).join('');
        }

        StoreUI.syncCardStates();
        EncycUI.syncButtons();
        Cart.syncInlineSteppers();
        if (typeof DetailView !== 'undefined' && DetailView.isOpen()) DetailView.syncFromCart();
        this.syncHomeBestsellers();
        if (typeof TarrowRamp !== 'undefined') TarrowRamp.syncCartUI(t);
        document.getElementById('reyhan-runway')?.syncFromCart?.();
      }
    };


    /* =========================================================================
       16.5 TARROW-ADAPTED DEPTH-RAMP SHOPPABLE LOOKBOOK (6 KITS + REAL DRIVE LABELS)
       ========================================================================= */
    /* TRW_DRIVE_LABELS declared once above in Aero Drift Engine */

    const TRW_LOOKS = [
      {
        id: 'kit-rosewater',
        moodKey: 'rose',
        name: 'پذیرایی و آرامش روزانه',
        icon: '🌹',
        heroProd: 'golab-ala',
        pieces: ['golab-ala', 'golab-momtaz', 'sharbat-golab', 'golab-mamooli'],
        heightRatio: 1.00,
        shadowCenter: 0.50,
        shadowWidth: 1.18,
        theme: { sand:'#E9DCDA', sand2:'#DBCBC7', panel:'#EFEAE8', pack:'#DFD6D3', ink:'#2F2230', brick:'#9F2B46', btn:'#F3EEEC', glow:'rgba(159,43,70,0.19)' }
      },
      {
        id: 'kit-spring',
        moodKey: 'rose',
        name: 'پذیرایی و طراوت بهاری',
        icon: '🌸',
        heroProd: 'bidmeshk',
        pieces: ['bidmeshk', 'baharnarenj', 'golab-momtaz', 'nastaran'],
        heightRatio: 0.992,
        shadowCenter: 0.50,
        shadowWidth: 1.16,
        theme: { sand:'#EAE0DC', sand2:'#DDD0CA', panel:'#F1ECEA', pack:'#E2D8D4', ink:'#2D2332', brick:'#A5344E', btn:'#F5F0EE', glow:'rgba(165,52,78,0.18)' }
      },
      {
        id: 'kit-liver',
        moodKey: 'sage',
        name: 'کبد، صفرا و پوست',
        icon: '🍃',
        heroProd: 'kasni',
        pieces: ['kasni', 'shatereh', 'kharmaryam'],
        heightRatio: 0.985,
        shadowCenter: 0.49,
        shadowWidth: 1.24,
        theme: { sand:'#D6E0D7', sand2:'#C4D3C6', panel:'#E6ECE7', pack:'#D3DDD5', ink:'#1E352D', brick:'#1E6E54', btn:'#ECF1ED', glow:'rgba(30,110,84,0.18)' }
      },
      {
        id: 'kit-digest',
        moodKey: 'mint',
        name: 'معده و گوارش',
        icon: '🌿',
        heroProd: 'nanafelfeli',
        pieces: ['nanafelfeli', 'chehelgiyah', 'zeniyan', 'zirehsabz', 'hel'],
        heightRatio: 0.988,
        shadowCenter: 0.50,
        shadowWidth: 1.15,
        theme: { sand:'#D1E0DC', sand2:'#BED3CD', panel:'#E5EDEB', pack:'#D0DDD9', ink:'#1C3635', brick:'#146E68', btn:'#EBF2F0', glow:'rgba(20,110,104,0.18)' }
      },
      {
        id: 'kit-calm',
        moodKey: 'lavender',
        name: 'مغز، آرامش و خواب',
        icon: '💜',
        heroProd: 'ostokhodoos',
        pieces: ['ostokhodoos', 'golgavzaban', 'badrangbooyeh', 'sonbol', 'baharnarenj'],
        heightRatio: 0.992,
        shadowCenter: 0.50,
        shadowWidth: 1.12,
        theme: { sand:'#DDD7E5', sand2:'#CDC4D9', panel:'#ECE9F1', pack:'#DAD3E3', ink:'#2B2444', brick:'#64419B', btn:'#F1EEF5', glow:'rgba(100,65,155,0.18)' }
      },
      {
        id: 'kit-warm',
        moodKey: 'terracotta',
        name: 'تنفس، گلو و فصل سرد',
        icon: '🔥',
        heroProd: 'avishan',
        pieces: ['avishan', 'zanjabil', 'darchin', 'pooneh', 'kakooti'],
        heightRatio: 0.981,
        shadowCenter: 0.52,
        shadowWidth: 1.18,
        theme: { sand:'#D8C7BA', sand2:'#C8B4A4', panel:'#EAE3DF', pack:'#D7CCC4', ink:'#2E3754', brick:'#874839', btn:'#EFEAE7', glow:'rgba(135,72,57,0.20)' }
      },
      {
        id: 'kit-vinegar',
        moodKey: 'linen',
        name: 'چاشنی سالم سفره و رژیم',
        icon: '🍋',
        heroProd: 'serkeh-sib',
        pieces: ['serkeh-sib', 'serkeh-angoor', 'abghooreh', 'serkeh-khorma'],
        heightRatio: 0.985,
        shadowCenter: 0.51,
        shadowWidth: 1.15,
        theme: { sand:'#DFDACB', sand2:'#CFC8B4', panel:'#EDEAE1', pack:'#DCD6C7', ink:'#2E3424', brick:'#7B5A20', btn:'#F2EFE8', glow:'rgba(123,90,32,0.18)' }
      },
      {
        id: 'kit-specialty',
        moodKey: 'sage',
        name: 'کلیه، بانوان و متابولیسم',
        icon: '💧',
        heroProd: 'raziyaneh',
        pieces: ['raziyaneh', 'kharshotor', 'booghnagh', 'majoon-ghand', 'gazneh'],
        heightRatio: 0.984,
        shadowCenter: 0.50,
        shadowWidth: 1.16,
        theme: { sand:'#D8E1DC', sand2:'#C7D5CD', panel:'#E8EFEA', pack:'#D6E0DA', ink:'#1F352E', brick:'#1C6B55', btn:'#EEF3F0', glow:'rgba(28,107,85,0.18)' }
      }
    ];

    const TarrowRamp = {
      N: TRW_LOOKS.length,
      // Exact 6-slot depth ramp geometry (TARROW Section 8)
      SLOTS: [
        { xW: 0.818, xS: 0.800, rise: 0.000, sc: 1.000, op: 1.00, z: 10 },
        { xW: 0.586, xS: 0.555, rise: 0.061, sc: 0.800, op: 1.00, z: 9 },
        { xW: 0.368, xS: 0.363, rise: 0.095, sc: 0.640, op: 0.97, z: 8 },
        { xW: 0.180, xS: 0.205, rise: 0.110, sc: 0.550, op: 0.82, z: 7 },
        { xW: 0.027, xS: 0.068, rise: 0.142, sc: 0.436, op: 0.50, z: 6 },
        { xW: -0.13, xS: -0.13, rise: 0.160, sc: 0.380, op: 0.00, z: 5 }
      ],
      ASPECT: 0.64, // vertical label poster proportion (width / height)

      // DOM refs
      appEl: null, stageEl: null, plateEl: null, introEl: null, looksEl: null,
      slotsEl: null, pillEl: null, panelEl: null, scrollEl: null, cardsEl: null,
      sbEl: null, thumbEl: null, liveEl: null,
      lookEls: [], slotBtns: [],

      // Layout metrics
      layoutMode: 'wide',
      W: 800, H: 600, floor: 500, S: 360,
      natW: [], natH: [],

      // Queue state
      frontIdx: 0,
      shownIdx: 0,
      curStates: [], // [{x, rise, sc, op, blur, z}] per look

      // Motion A (timed advance)
      timed: null,

      // Motion B (continuous wheel/drag spring)
      cont: null, // { P, target, vel, lastT, snapPending, handoffStart, diffs }
      wheelTimer: null,
      wheelDir: 0,

      // Drag state
      drag: null,
      swallowClickUntil: 0,

      // Hover Pill state
      hoveredSlot: -1,
      focusedSlot: -1,
      pillOp: 0,
      pillLabel: '',
      pillTrackLook: -1,

      // Panel smooth scroll & swap
      panelTargetY: null,
      swapTimer: null,
      panelHover: false,
      panelFocus: false,
      panelTouchUntil: 0,
      sbDragging: false,

      // Autoplay & rAF lifecycle
      autoTimer: null,
      rafId: null,
      inView: true,
      lastFrame: 0,
      initialized: false,

      mod(n, m) { return ((n % m) + m) % m; },
      clamp(v, a, b) { return Math.max(a, Math.min(b, v)); },
      smoothstep(t) { t = this.clamp(t, 0, 1); return t * t * (3 - 2 * t); },
      // Numerical cubic-bezier(.75, 0, .3, .95) solver (22 bisection steps)
      bezierY(x, x1 = 0.75, y1 = 0, x2 = 0.3, y2 = 0.95) {
        if (x <= 0) return 0;
        if (x >= 1) return 1;
        let lo = 0, hi = 1, t = x;
        for (let i = 0; i < 22; i++) {
          t = (lo + hi) * 0.5;
          const u = 1 - t;
          const bx = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t;
          if (bx < x) lo = t; else hi = t;
        }
        const u = 1 - t;
        return 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t;
      },
      labelUrls(prodId) {
        const did = TRW_DRIVE_LABELS[prodId];
        const p = CATALOG.find(x => x.id === prodId) || {};
        const fallback = wikiLocal(p.wikiImg || '');
        if (did) {
          return {
            primary: `labels/${prodId}.webp`,
            thumb: `https://lh3.googleusercontent.com/d/${did}=w480`,
            fallback: fallback || SVG.bottleDataUri(p.name, p.vol)
          };
        }
        return {
          primary: fallback || SVG.bottleDataUri(p.name, p.vol),
          thumb: fallback || SVG.bottleDataUri(p.name, p.vol),
          fallback: SVG.bottleDataUri(p.name, p.vol)
        };
      },
      slotX(slot) {
        const s = this.SLOTS[Math.min(slot, this.SLOTS.length - 1)];
        return this.layoutMode === 'stacked' ? s.xS : s.xW;
      },
      slotState(slot) {
        const idx = Math.min(slot, this.SLOTS.length - 1);
        const s = this.SLOTS[idx];
        return { x: this.slotX(idx), rise: s.rise, sc: s.sc, op: s.op, blur: 0, z: s.z };
      },

      init() {
        this.appEl = document.getElementById('trw-app');
        if (!this.appEl || this.initialized) return;
        this.initialized = true;

        this.stageEl = document.getElementById('trw-stage');
        this.plateEl = document.getElementById('trw-plate');
        this.introEl = document.getElementById('trw-intro');
        this.looksEl = document.getElementById('trw-looks');
        this.slotsEl = document.getElementById('trw-slots');
        this.pillEl  = document.getElementById('trw-pill');
        this.panelEl = document.getElementById('trw-panel');
        this.scrollEl = document.getElementById('trw-scroll');
        this.cardsEl = document.getElementById('trw-cards');
        this.sbEl    = document.getElementById('trw-scrollbar');
        this.thumbEl = document.getElementById('trw-thumb');
        this.liveEl  = document.getElementById('trw-live');

        // Build 6 look elements + 5 slot hit buttons
        this.looksEl.innerHTML = '';
        this.lookEls = TRW_LOOKS.map((lk, idx) => {
          const urls = this.labelUrls(lk.heroProd);
          const wrap = document.createElement('div');
          wrap.className = 'trw-look';
          wrap.innerHTML = `
            <div class="trw-shadow"></div>
            <div class="trw-poster">
              <img src="${urls.primary}" alt="${Utils.esc(lk.name)}" referrerpolicy="no-referrer" loading="${idx <= 2 ? 'eager' : 'lazy'}" ${idx === 0 ? 'fetchpriority="high"' : ''} decoding="async"
                   onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${urls.thumb}';}else if(this.dataset.s==='1'){this.dataset.s='2';this.src='${urls.fallback}';}" />
              <div class="trw-poster-tag">${lk.icon} ${Utils.esc(lk.name)} • دانشنامه و سفارش</div>
            </div>
          `;
          this.looksEl.appendChild(wrap);
          return wrap;
        });

        this.slotsEl.innerHTML = '';
        this.slotBtns = [];
        for (let s = 0; s < 5; s++) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'trw-slot-btn';
          btn.dataset.slot = String(s);
          btn.addEventListener('click', (e) => {
            if (performance.now() < this.swallowClickUntil) { e.preventDefault(); return; }
            if (s === 0) {
              const lk = TRW_LOOKS[this.mod(this.shownIdx, this.N)];
              if (lk) DetailView.open(lk.heroProd, this.lookEls[this.mod(this.shownIdx, this.N)]);
              return;
            }
            this.startTimedAdvance(s, true);
          });
          btn.addEventListener('pointerenter', (e) => {
            if (e.pointerType === 'mouse') this.hoveredSlot = s;
          });
          btn.addEventListener('pointerleave', () => {
            if (this.hoveredSlot === s) this.hoveredSlot = -1;
          });
          btn.addEventListener('focus', (e) => {
            if (e.target && e.target.matches && e.target.matches(':focus-visible')) this.focusedSlot = s;
          });
          btn.addEventListener('blur', () => { if (this.focusedSlot === s) this.focusedSlot = -1; });
          this.slotsEl.appendChild(btn);
          this.slotBtns.push(btn);
        }

        // Initial resting states
        this.curStates = TRW_LOOKS.map((_, i) => this.slotState(i));

        // Bind interactions
        this.bindStageEvents();
        this.bindPanelEvents();
        this.bindObservers();

        // First layout + panel + theme
        this.applyLookTheme(0);
        this.layout();
        this.renderPanelImmediate(0);
        this.updateSlotLabels();
        this.paintAllLooks();
        this.appEl.classList.add('trw-ready');

        // Opening text entrance animation (TARROW Section 13)
        this.runOpeningAnimation();

        // Start single rAF loop & autoplay only when active and visible
        this.syncLoop();
      },

      runOpeningAnimation() {
        const reduced = MotionFX.reduced();
        if (reduced) {
          this.appEl.classList.remove('trw-pre-enter');
          return;
        }
        const failsafe = setTimeout(() => {
          this.appEl.classList.remove('trw-pre-enter');
        }, 2500);
        const startAnim = () => {
          clearTimeout(failsafe);
          this.appEl.classList.remove('trw-pre-enter');
          const targets = this.appEl.querySelectorAll('.trw-enter-target');
          targets.forEach((el, idx) => {
            const anim = el.animate(
              [
                { transform: 'translateY(45%)', opacity: 0 },
                { transform: 'translateY(0%)', opacity: 1 }
              ],
              { duration: 950, delay: idx * 75, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }
            );
            setTimeout(() => { try { anim.finish(); } catch (e) {} }, 2200);
          });
        };
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => { this.layout(); startAnim(); });
        } else {
          setTimeout(startAnim, 80);
        }
      },

      applyLookTheme(idx) {
        const lk = TRW_LOOKS[this.mod(idx, this.N)];
        if (!lk || !this.appEl) return;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const darkAccents = { rose:'#FB7185', sage:'#34D399', lavender:'#C084FC', mint:'#2DD4BF', linen:'#FBBF24', terracotta:'#E88D72' };
        if (!isDark) {
          this.appEl.style.setProperty('--trw-sand', lk.theme.sand);
          this.appEl.style.setProperty('--trw-sand2', lk.theme.sand2);
          this.appEl.style.setProperty('--trw-panel', lk.theme.panel);
          this.appEl.style.setProperty('--trw-pack', lk.theme.pack);
          this.appEl.style.setProperty('--trw-ink', lk.theme.ink);
          this.appEl.style.setProperty('--trw-btn', lk.theme.btn);
          this.appEl.style.setProperty('--trw-brick', lk.theme.brick);
        } else {
          ['--trw-sand','--trw-sand2','--trw-panel','--trw-pack','--trw-ink','--trw-btn'].forEach(p => this.appEl.style.removeProperty(p));
          this.appEl.style.setProperty('--trw-brick', darkAccents[lk.moodKey] || '#34D399');
        }
        this.appEl.style.setProperty('--trw-glow', lk.theme.glow);

        const urls = this.labelUrls(lk.heroProd);
        if (this.plateEl) this.plateEl.style.backgroundImage = `url('${urls.thumb}')`;
        const kicker = document.getElementById('trw-active-kicker');
        if (kicker) kicker.textContent = `${lk.icon} ${lk.name}`;
      },

      layout() {
        if (!this.appEl || !this.stageEl) return;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const ratio = vw / Math.max(1, vh);
        let mode = 'wide';
        if (ratio <= 1.15 || vw <= 840) mode = 'stacked';
        else if (vh <= 520 && vw >= 541) mode = 'short';
        this.layoutMode = mode;

        this.appEl.classList.toggle('trw-short', mode === 'short');
        this.appEl.classList.toggle('trw-stacked', mode === 'stacked');

        const rect = this.stageEl.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        this.W = rect.width;
        this.H = rect.height;

        const titleBottom = (this.introEl ? this.introEl.offsetTop + this.introEl.offsetHeight : 140);
        const titleRight = (this.introEl ? this.introEl.offsetLeft + this.introEl.offsetWidth : 280);

        let floor, S;
        if (mode === 'wide') {
          S = Math.min(this.H * 0.658, this.W * 0.50);
          floor = this.H * 0.858 - 0.3 * (this.H * 0.658 - S);
        } else if (mode === 'short') {
          floor = this.H - 18;
          S = Math.min((floor - 72) / 1.035, this.W * 0.52);
        } else {
          floor = this.H - Math.max(16, this.H * 0.05);
          S = Math.min((floor - titleBottom - 16) / 1.015, this.W * 0.54);
        }

        // Keep men clear of title in wide & short layouts (TARROW Section 8)
        if (mode !== 'stacked') {
          const pillH = 28;
          for (let sl = 1; sl <= 4; sl++) {
            const x = this.slotX(sl);
            const sc = this.SLOTS[sl].sc;
            const rise = this.SLOTS[sl].rise;
            if (x * this.W - S * sc * 0.22 <= titleRight) {
              const limit = (floor - titleBottom - 8 - pillH) / (sc * 1.06 + rise);
              if (limit > 0) S = Math.min(S, limit);
            }
          }
        }
        this.S = Math.max(115, S);
        this.floor = floor;

        // Size each look proportionally & shadow
        TRW_LOOKS.forEach((lk, i) => {
          const h = this.S * lk.heightRatio;
          const w = h * this.ASPECT;
          this.natW[i] = w;
          this.natH[i] = h;
          const el = this.lookEls[i];
          if (el) {
            el.style.width = w.toFixed(1) + 'px';
            el.style.height = h.toFixed(1) + 'px';
            const sh = el.querySelector('.trw-shadow');
            if (sh) {
              sh.style.width = (w * lk.shadowWidth).toFixed(1) + 'px';
              sh.style.left = (w * lk.shadowCenter).toFixed(1) + 'px';
            }
          }
        });

        // Position 5 invisible slot hit-buttons
        for (let s = 0; s < 5; s++) {
          const btn = this.slotBtns[s];
          const xCur = this.slotX(s) * this.W;
          const leftBound = (s === 4) ? 0 : ((xCur + this.slotX(s + 1) * this.W) * 0.5);
          const rightBound = (s === 0) ? this.W : ((xCur + this.slotX(s - 1) * this.W) * 0.5);
          const bot = this.floor - this.SLOTS[s].rise * this.S + 8;
          const top = Math.max(52, bot - this.SLOTS[s].sc * this.S * 1.12 - 8);
          btn.style.left = Math.max(0, leftBound).toFixed(1) + 'px';
          btn.style.width = Math.max(28, rightBound - leftBound).toFixed(1) + 'px';
          btn.style.top = top.toFixed(1) + 'px';
          btn.style.height = Math.max(40, bot - top).toFixed(1) + 'px';
        }

        // If resting, refresh resting positions to match new layout
        if (!this.timed && !this.cont) {
          for (let i = 0; i < this.N; i++) {
            const sl = this.mod(i - this.frontIdx, this.N);
            this.curStates[i] = this.slotState(sl);
          }
          this.paintAllLooks();
        }
        this.updateScrollbar();
      },

      paintLook(i, st) {
        const el = this.lookEls[i];
        if (!el) return;
        const w = this.natW[i] || 180;
        const h = this.natH[i] || 280;
        const left = st.x * this.W - 0.5 * (w * st.sc);
        const top = this.floor - st.rise * this.S - h * st.sc;
        el.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) scale(${st.sc.toFixed(4)})`;
        el.style.opacity = st.op.toFixed(3);
        el.style.zIndex = String(Math.round(st.z));
        if (st.blur > 0.05) {
          const rad = (st.blur * (this.S / 592)) / Math.max(st.sc, 0.4);
          el.style.filter = `blur(${rad.toFixed(2)}px)`;
        } else {
          el.style.filter = '';
        }
      },
      paintAllLooks() {
        for (let i = 0; i < this.N; i++) this.paintLook(i, this.curStates[i]);
      },

      updateSlotLabels() {
        for (let s = 0; s < 5; s++) {
          const lookIdx = this.mod(this.shownIdx + s, this.N);
          const lk = TRW_LOOKS[lookIdx];
          if (this.slotBtns[s] && lk) {
            const heroP = CATALOG.find(x => x.id === lk.heroProd);
            this.slotBtns[s].setAttribute('aria-label', s === 0 ? `باز کردن دانشنامه و سفارش ${heroP ? heroP.name : lk.name}` : `نمایش ترکیب ${lk.name}`);
          }
        }
      },

      announceLook(idx) {
        if (!this.liveEl) return;
        const lk = TRW_LOOKS[this.mod(idx, this.N)];
        if (lk) this.liveEl.textContent = `${lk.name}، ${Utils.faNum(lk.pieces.length)} قلم`;
      },

      /* ---------- MOTION A: TIMED ADVANCE (TARROW Section 10) ---------- */
      startTimedAdvance(k, userInitiated = false) {
        if (k <= 0) return;
        k = this.mod(k, this.N);
        if (k === 0) return;

        // Snapshot current rendered states (zero jump even mid-scroll/mid-glide)
        const starts = this.curStates.map(st => ({ ...st }));
        const prevFront = this.cont ? this.mod(Math.round(this.cont.P), this.N) : this.frontIdx;
        this.cont = null;

        const nextFront = this.mod(prevFront + k, this.N);
        this.frontIdx = nextFront;

        const reduced = MotionFX.reduced();
        if (reduced) {
          this.timed = null;
          for (let i = 0; i < this.N; i++) {
            const newSlot = this.mod(i - nextFront, this.N);
            this.curStates[i] = this.slotState(newSlot);
          }
          this.paintAllLooks();
          this.onShownIndexChange(nextFront, userInitiated, true);
          return;
        }

        const now = performance.now();
        const meta = [];
        for (let i = 0; i < this.N; i++) {
          const oldSlot = this.mod(i - prevFront, this.N);
          const newSlot = this.mod(i - nextFront, this.N);
          const wrapping = oldSlot < k;
          const popping = k >= 2 && oldSlot === k;
          const dest = this.slotState(newSlot);
          meta.push({
            start: starts[i],
            dest,
            oldSlot,
            newSlot,
            wrapping,
            popping,
            z: wrapping ? 1 : (10 - newSlot)
          });
        }

        // Remember pill's tracked look so it rides until 270ms
        if (this.hoveredSlot >= 0) {
          this.pillTrackLook = this.mod(prevFront + this.hoveredSlot, this.N);
        }

        this.timed = { startTime: now, k, meta };
        this.onShownIndexChange(nextFront, userInitiated, false);
        this.resetAutoplay();
      },

      /* ---------- MOTION B: CONTINUOUS LOOP (TARROW Section 11) ---------- */
      evalContinuousAt(P, speed) {
        const B = Math.floor(P + 0.000001);
        const q = this.clamp(P - B, 0, 1);
        const m = Math.sin(Math.PI * q);
        const states = [];
        for (let i = 0; i < this.N; i++) {
          const s = this.mod(i - B, this.N);
          const a = this.slotState(s);
          if (q < 0.0001) {
            states.push(a);
          } else {
            const nextS = this.mod(s - 1, this.N);
            const b = this.slotState(nextS);
            let x = a.x + (b.x - a.x) * q;
            let rise = a.rise + (b.rise - a.rise) * q;
            let sc = a.sc + (b.sc - a.sc) * q;
            let op = a.op + (b.op - a.op) * q;
            let blur = 0;
            let z = 10 - nextS;
            if (s === 0) {
              const g = Math.pow(m, 0.7);
              op *= (1 - 0.68 * g);
              blur = 7 * g;
              z = 1;
            } else {
              blur = 1.8 * m * this.clamp(Math.abs(speed) / 2, 0, 1);
            }
            states.push({ x, rise, sc, op, blur, z });
          }
        }
        return states;
      },

      takeOverContinuous(now) {
        if (this.cont) return;
        let P = this.frontIdx;
        let vel = 0;
        if (this.timed && this.timed.k === 1) {
          const el = now - this.timed.startTime;
          const u = this.clamp((el - 33) / 780, 0, 1);
          const prog = this.bezierY(u);
          const pA = this.bezierY(this.clamp((el - 8 - 33) / 780, 0, 1));
          const pB = this.bezierY(this.clamp((el + 8 - 33) / 780, 0, 1));
          P = this.frontIdx - 1 + prog;
          vel = (pB - pA) / 0.016;
        }
        this.timed = null;
        const base = this.evalContinuousAt(P, vel);
        const diffs = this.curStates.map((cur, i) => ({
          x: cur.x - base[i].x,
          rise: cur.rise - base[i].rise,
          sc: cur.sc - base[i].sc,
          op: cur.op - base[i].op,
          blur: cur.blur - base[i].blur
        }));
        this.cont = {
          P,
          target: this.frontIdx,
          vel,
          snapPending: false,
          handoffStart: now,
          diffs
        };
      },

      onShownIndexChange(idx, userInitiated = false, instant = false) {
        idx = this.mod(idx, this.N);
        this.shownIdx = idx;
        this.applyLookTheme(idx);
        const lk = TRW_LOOKS[idx];
        if (lk && typeof SiteMood !== 'undefined' && !SiteMood.manualLocked) {
          const r = this.appEl ? this.appEl.getBoundingClientRect() : null;
          if (userInitiated || (r && r.top < window.innerHeight * 0.65 && r.bottom > 120)) SiteMood.apply(lk.moodKey, false);
        }
        this.updateSlotLabels();
        if (userInitiated) this.announceLook(idx);
        if (instant || MotionFX.reduced()) this.renderPanelImmediate(idx);
        else this.schedulePanelSwap();
      },

      /* ---------- PANEL SWAP, CARDS & SMOOTH SCROLLBAR (TARROW Section 9 & 12) ---------- */
      schedulePanelSwap() {
        if (this.swapTimer) return; // already waiting -> renders latest shownIdx without blanking
        this.cardsEl.style.opacity = '0';
        this.swapTimer = setTimeout(() => {
          this.swapTimer = null;
          this.renderPanelImmediate(this.shownIdx);
          this.cardsEl.style.opacity = '';
          this.cardsEl.animate(
            [{ opacity: 0.35 }, { opacity: 1 }],
            { duration: 30, easing: 'linear', fill: 'forwards' }
          );
        }, 40);
      },

      renderPanelImmediate(idx) {
        const lk = TRW_LOOKS[this.mod(idx, this.N)];
        if (!lk || !this.cardsEl) return;
        const cntEl = document.getElementById('trw-piece-count');
        if (cntEl) cntEl.textContent = `${Utils.faNum(lk.pieces.length)} قلم`;
        const nameEl = document.getElementById('trw-kit-name');
        if (nameEl) nameEl.textContent = `${lk.icon} ${lk.name}`;

        this.cardsEl.innerHTML = lk.pieces.map(pid => {
          const p = CATALOG.find(x => x.id === pid);
          if (!p) return '';
          const urls = this.labelUrls(pid);
          const qty = Cart.data.items[pid] || 0;
          const inCart = qty > 0;
          return `
            <article class="trw-card" data-trw-pid="${p.id}">
              <div class="trw-pack" onclick="DetailView.open('${p.id}', this)" title="مشاهده شناسنامه ${Utils.esc(p.name)}">
                <img class="trw-pack-img" src="${urls.primary}" alt="${Utils.esc(p.name)}" referrerpolicy="no-referrer" loading="lazy" decoding="async"
                     onerror="if(!this.dataset.s){this.dataset.s='1';this.src='${urls.thumb}';}else if(this.dataset.s==='1'){this.dataset.s='2';this.src='${urls.fallback}';}" />
              </div>
              <div class="trw-ctrl" data-trw-ctrl="${p.id}" onclick="event.stopPropagation();">
                ${this.ctrlHtml(p, qty)}
              </div>
              <div class="trw-card-meta">
                <button type="button" class="trw-card-name" onclick="Modal.openProduct('${p.id}')">${Utils.esc(p.name)}</button>
                <p class="trw-card-desc">${Utils.esc(p.summary)}</p>
                <div class="trw-card-price">
                  <span>${Utils.faNum(p.price)} تومان</span>
                  <button type="button" class="trw-card-enc-link" onclick="Modal.openProduct('${p.id}')">جزئیات ←</button>
                </div>
              </div>
            </article>
          `;
        }).join('');

        this.panelTargetY = null;
        this.scrollEl.scrollTop = 0;
        if (this.cardsEl) this.cardsEl.scrollLeft = 0;
        this.updateScrollbar();
      },

      ctrlHtml(p, qty) {
        if (qty > 0) {
          return `
            <div class="trw-qty-pill">
              <button type="button" class="trw-qty-btn" aria-label="افزایش تعداد ${Utils.esc(p.name)}" onclick="event.stopPropagation(); TarrowRamp.changePieceQty('${p.id}', 1, this);">+</button>
              <span class="trw-qty-num">${Utils.faNum(qty)}</span>
              <button type="button" class="trw-qty-btn" aria-label="${qty === 1 ? 'حذف' : 'کاهش تعداد'} ${Utils.esc(p.name)}" onclick="event.stopPropagation(); TarrowRamp.changePieceQty('${p.id}', -1, this);">${qty === 1 ? '×' : '−'}</button>
            </div>
          `;
        }
        return `
          <button type="button" class="trw-plus" aria-label="افزودن ${Utils.esc(p.name)} به سبد خرید" onclick="event.stopPropagation(); TarrowRamp.changePieceQty('${p.id}', 1, this);">
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="6" y1="1.5" x2="6" y2="10.5"/><line x1="1.5" y1="6" x2="10.5" y2="6"/></svg>
          </button>
        `;
      },

      changePieceQty(pid, delta, btn) {
        Cart.changeQty(pid, delta, btn);
        this.resetAutoplay();
      },

      addPiece(pid, btn) {
        this.changePieceQty(pid, 1, btn);
      },

      addWholeKit(btn) {
        const lk = TRW_LOOKS[this.mod(this.shownIdx, this.N)];
        if (lk) Cart.addMultiple(lk.pieces, lk.name, btn);
        this.resetAutoplay();
      },

      syncCartUI(t) {
        if (!this.initialized) return;
        const count = t.itemsCount + (Cart.data.giftEnabled ? Cart.data.giftQty : 0);
        const badge = document.getElementById('trw-bag-badge');
        const bagBtn = document.getElementById('trw-bag-btn');
        if (badge) {
          badge.textContent = Utils.faNum(count);
          badge.classList.toggle('hidden', count === 0);
        }
        if (bagBtn) bagBtn.setAttribute('aria-label', `سبد خرید، ${Utils.faNum(count)} قلم`);

        document.querySelectorAll('[data-trw-ctrl]').forEach(el => {
          const pid = el.dataset.trwCtrl;
          const p = CATALOG.find(x => x.id === pid);
          if (!p) return;
          el.innerHTML = this.ctrlHtml(p, Cart.data.items[pid] || 0);
        });
      },

      updateScrollbar() {
        if (!this.scrollEl || !this.sbEl || !this.thumbEl) return;
        if (this.layoutMode === 'stacked') { this.sbEl.classList.add('is-hidden'); return; }
        const vh = this.scrollEl.clientHeight;
        const ch = this.scrollEl.scrollHeight;
        if (ch <= vh + 2) {
          this.sbEl.classList.add('is-hidden');
          return;
        }
        this.sbEl.classList.remove('is-hidden');
        const thumbH = Math.max(28, (vh * vh) / ch);
        const maxScroll = Math.max(1, ch - vh);
        const ratio = this.scrollEl.scrollTop / maxScroll;
        const y = ratio * (vh - thumbH);
        this.thumbEl.style.height = thumbH.toFixed(1) + 'px';
        this.thumbEl.style.transform = `translateY(${y.toFixed(1)}px)`;
      },

      /* ---------- EVENTS (WHEEL, DRAG, SCROLLBAR, AUTOPLAY) ---------- */
      bindStageEvents() {
        const st = this.stageEl;

        // Wheel over stage (TARROW Section 11)
        st.addEventListener('wheel', (e) => {
          if (e.ctrlKey || this.drag?.active) return;
          const dx = e.deltaX, dy = e.deltaY;
          if (!e.shiftKey && Math.abs(dy) >= Math.abs(dx)) return;
          const raw = Math.abs(dx) > Math.abs(dy) ? dx : dy;
          if (Math.abs(raw) < 2) return;
          e.preventDefault();
          this.panelTouchUntil = 0;

          let delta = raw;
          if (e.deltaMode === 1) delta *= 32;
          else if (e.deltaMode === 2) delta *= 300;

          const now = performance.now();
          if (MotionFX.reduced()) {
            this.startTimedAdvance(delta > 0 ? 1 : this.N - 1, true);
            return;
          }
          this.takeOverContinuous(now);
          const dir = delta > 0 ? 1 : -1;
          if (this.wheelDir && dir !== this.wheelDir) {
            this.cont.target = Math.round(this.cont.P);
          }
          this.wheelDir = dir;
          this.cont.target = this.clamp(this.cont.target + delta / 300, this.cont.P - 6, this.cont.P + 6);
          this.cont.snapPending = true;

          clearTimeout(this.wheelTimer);
          this.wheelTimer = setTimeout(() => {
            if (!this.cont) return;
            this.cont.target = this.wheelDir > 0
              ? Math.ceil(this.cont.target - 0.08)
              : Math.floor(this.cont.target + 0.08);
            this.cont.snapPending = false;
            this.wheelDir = 0;
          }, 130);
          this.resetAutoplay();
        }, { passive: false });

        // Drag on stage (mouse & touch with 6px horizontal lock so vertical page scroll stays native)
        st.addEventListener('pointerdown', (e) => {
          if (!e.isPrimary || e.button !== 0) return;
          if (e.target.closest('.trw-tools')) return;
          this.panelTouchUntil = 0;
          this.drag = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            anchorX: e.clientX,
            active: false,
            aborted: false,
            startP: 0,
            samples: []
          };
        });

        window.addEventListener('pointermove', (e) => {
          if (!this.drag || e.pointerId !== this.drag.pointerId || this.drag.aborted) return;
          if (e.pointerType === 'mouse' && (e.buttons & 1) === 0) {
            this.finishDrag(performance.now());
            return;
          }
          const dx0 = e.clientX - this.drag.startX;
          const dy0 = e.clientY - this.drag.startY;
          if (!this.drag.active) {
            if (e.pointerType === 'touch' && Math.abs(dy0) > Math.abs(dx0) && Math.abs(dy0) > 8) {
              this.drag.aborted = true;
              return;
            }
            if (Math.abs(dx0) < 6) return;
            this.drag.active = true;
            this.drag.anchorX = e.clientX;
            const now = performance.now();
            this.takeOverContinuous(now);
            this.drag.startP = this.cont.P;
            this.drag.samples = [{ t: now, p: this.cont.P }];
            this.stageEl.classList.add('is-dragging');
            try { this.stageEl.setPointerCapture(e.pointerId); } catch (err) {}
          }
          const oneLookPx = Math.max(40, ((this.slotX(0) - this.slotX(4)) / 4) * this.W);
          const dx = e.clientX - this.drag.anchorX;
          const nextP = this.drag.startP + dx / oneLookPx;
          const now = performance.now();
          this.cont.P = nextP;
          this.cont.target = nextP;
          this.cont.vel = 0;
          this.cont.snapPending = true;
          this.drag.samples.push({ t: now, p: nextP });
          const cutoff = now - 100;
          while (this.drag.samples.length > 2 && this.drag.samples[0].t < cutoff) {
            this.drag.samples.shift();
          }
          this.resetAutoplay();
        }, { passive: true });

        const endHandler = (e) => {
          if (!this.drag || e.pointerId !== this.drag.pointerId) return;
          this.finishDrag(performance.now());
        };
        window.addEventListener('pointerup', endHandler);
        window.addEventListener('pointercancel', endHandler);
      },

      finishDrag(now) {
        const d = this.drag;
        this.drag = null;
        this.stageEl.classList.remove('is-dragging');
        if (!d || !d.active || !this.cont) return;

        this.swallowClickUntil = now + 260;
        const samples = d.samples;
        let vel = 0;
        if (samples.length >= 2) {
          const last = samples[samples.length - 1];
          const first = samples[0];
          if (now - last.t <= 90) {
            vel = (last.p - first.p) / Math.max(0.05, (last.t - first.t) / 1000);
          }
        }
        const dragged = this.cont.P - d.startP;
        const absDrag = Math.abs(dragged);
        const allow = Math.min(2, 0.2 + absDrag);
        let target = Math.round(this.cont.P + this.clamp(vel * 0.18, -allow, allow));
        const startRounded = Math.round(d.startP);
        if (target === startRounded && absDrag > 0.22 && (vel === 0 || Math.sign(vel) === Math.sign(dragged))) {
          target = startRounded + Math.sign(dragged);
        }

        if (MotionFX.reduced()) {
          this.frontIdx = this.mod(target, this.N);
          this.cont = null;
          for (let i = 0; i < this.N; i++) {
            this.curStates[i] = this.slotState(this.mod(i - this.frontIdx, this.N));
          }
          this.paintAllLooks();
          this.onShownIndexChange(this.frontIdx, true, true);
          return;
        }

        const dist = target - this.cont.P;
        this.cont.target = target;
        this.cont.snapPending = false;
        this.cont.vel = (dist !== 0 && Math.sign(vel) === Math.sign(dist))
          ? Math.sign(vel) * Math.min(Math.abs(vel), 8.5 * Math.abs(dist))
          : 0;
        this.resetAutoplay();
      },

      bindPanelEvents() {
        this.panelEl.addEventListener('pointerenter', (e) => {
          if (e.pointerType === 'mouse') { this.panelHover = true; this.resetAutoplay(); }
        });
        this.panelEl.addEventListener('pointerleave', () => {
          this.panelHover = false; this.resetAutoplay();
        });
        this.panelEl.addEventListener('focusin', (e) => {
          if (e.target && e.target.matches && e.target.matches(':focus-visible')) {
            this.panelFocus = true;
            this.resetAutoplay();
          }
        });
        this.panelEl.addEventListener('focusout', () => { this.panelFocus = false; this.resetAutoplay(); });

        const markTouch = () => { this.panelTouchUntil = performance.now() + 6000; this.resetAutoplay(); };
        this.panelEl.addEventListener('touchstart', markTouch, { passive: true });
        this.panelEl.addEventListener('touchmove', markTouch, { passive: true });
        this.panelEl.addEventListener('touchend', markTouch, { passive: true });

        this.scrollEl.addEventListener('scroll', () => {
          this.updateScrollbar();
          this.resetAutoplay();
        }, { passive: true });

        // Smooth wheel inside panel on desktop only — chains naturally to page scroll at edges
        this.scrollEl.addEventListener('wheel', (e) => {
          if (e.ctrlKey || MotionFX.reduced() || this.layoutMode === 'stacked') return;
          const maxScroll = this.scrollEl.scrollHeight - this.scrollEl.clientHeight;
          if (maxScroll <= 1) return;
          let dy = e.deltaY;
          if (e.deltaMode === 1) dy *= 32;
          else if (e.deltaMode === 2) dy *= this.scrollEl.clientHeight;
          const cur = this.scrollEl.scrollTop;
          if ((dy > 0 && cur >= maxScroll - 1) || (dy < 0 && cur <= 1)) {
            this.panelTargetY = null;
            return;
          }
          e.preventDefault();
          const base = this.panelTargetY === null ? cur : this.panelTargetY;
          this.panelTargetY = this.clamp(base + dy, 0, maxScroll);
          this.resetAutoplay();
        }, { passive: false });

        this.scrollEl.addEventListener('keydown', () => { this.panelTargetY = null; });
        this.scrollEl.addEventListener('touchstart', () => { this.panelTargetY = null; }, { passive: true });

        // Draggable custom brick scrollbar
        let sbStartY = 0, sbStartScroll = 0;
        this.sbEl.addEventListener('pointerdown', (e) => {
          if (!e.isPrimary) return;
          this.sbDragging = true;
          this.panelTargetY = null;
          sbStartY = e.clientY;
          sbStartScroll = this.scrollEl.scrollTop;
          try { this.sbEl.setPointerCapture(e.pointerId); } catch (err) {}
          e.preventDefault();
        });
        this.sbEl.addEventListener('pointermove', (e) => {
          if (!this.sbDragging) return;
          const vh = Math.max(1, this.scrollEl.clientHeight);
          const ch = this.scrollEl.scrollHeight;
          this.scrollEl.scrollTop = sbStartScroll + (e.clientY - sbStartY) * (ch / vh);
        });
        const stopSb = () => { this.sbDragging = false; };
        this.sbEl.addEventListener('pointerup', stopSb);
        this.sbEl.addEventListener('pointercancel', stopSb);

        document.addEventListener('visibilitychange', () => this.syncLoop());
      },

      bindObservers() {
        if (window.ResizeObserver) {
          const ro = new ResizeObserver(() => this.layout());
          ro.observe(this.stageEl);
          const roP = new ResizeObserver(() => this.updateScrollbar());
          roP.observe(this.cardsEl);
          roP.observe(this.scrollEl);
        }
        if (window.IntersectionObserver && this.appEl) {
          const io = new IntersectionObserver((entries) => {
            this.inView = !!entries[0]?.isIntersecting;
            this.syncLoop();
          }, { rootMargin: '120px 0px' });
          io.observe(this.appEl);
        }
        window.addEventListener('resize', () => this.layout(), { passive: true });
      },

      canRun() {
        if (!this.initialized || !this.inView || document.hidden) return false;
        if (!document.getElementById('page-home')?.classList.contains('active')) return false;
        if (DetailView.isOpen()) return false;
        return true;
      },

      startLoop() {
        if (this.rafId || !this.canRun()) return;
        this.lastFrame = performance.now();
        this.rafId = requestAnimationFrame((n) => this.tick(n));
      },

      stopLoop() {
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        clearTimeout(this.autoTimer);
        this.autoTimer = null;
      },

      syncLoop() {
        if (this.canRun()) {
          this.startLoop();
          this.resetAutoplay();
        } else {
          this.stopLoop();
        }
      },

      shouldPauseAutoplay(now) {
        if (MotionFX.reduced()) return true;
        if (document.hidden || Modal.activeId || DetailView.isOpen()) return true;
        if (this.appEl) {
          const r = this.appEl.getBoundingClientRect();
          if (r.top > window.innerHeight * 0.9 || r.bottom < 80) return true;
        }
        if (!document.getElementById('page-home')?.classList.contains('active')) return true;
        if (this.drag?.active || this.cont || this.panelHover || this.panelFocus) return true;
        if (now < this.panelTouchUntil) return true;
        return false;
      },

      resetAutoplay() {
        clearTimeout(this.autoTimer);
        this.autoTimer = null;
        if (MotionFX.reduced() || !this.canRun()) return;
        this.autoTimer = setTimeout(() => {
          const now = performance.now();
          if (this.shouldPauseAutoplay(now)) {
            this.resetAutoplay();
            return;
          }
          this.startTimedAdvance(1, false);
        }, 4400);
      },

      /* ---------- SINGLE rAF LOOP (MOTION A + MOTION B + PILL + SMOOTH PANEL) ---------- */
      tick(now) {
        this.rafId = null;
        if (!this.canRun()) return;
        const rawDt = Math.max(0.001, (now - this.lastFrame) / 1000);
        this.lastFrame = now;

        if (true) {
          // 1. Motion A: Timed advance (calmer, slower silky glide)
          if (this.timed) {
            const el = now - this.timed.startTime;
            const gU = this.clamp((el - 33) / 1420, 0, 1);
            const gE = this.bezierY(gU);
            const settleU = this.clamp((el - 1380) / 360, 0, 1);
            const settleE = this.smoothstep(settleU);
            const ghostU = (el >= 260 && el <= 1180) ? (el - 260) / 920 : -1;
            const ghostG = ghostU >= 0 ? Math.sin(Math.PI * ghostU) : 0;
            const sfU = (el >= 450 && el <= 1080) ? (el - 450) / 630 : -1;
            const sfG = sfU >= 0 ? Math.sin(Math.PI * sfU) : 0;
            const popU = this.clamp(el / 150, 0, 1);
            const popE = 1 - (1 - popU) * (1 - popU);

            for (let i = 0; i < this.N; i++) {
              const m = this.timed.meta[i];
              const x = m.start.x + (m.dest.x - m.start.x) * gE;
              const rise = m.start.rise + (m.dest.rise - m.start.rise) * gE;

              let sc, op;
              if (m.popping) {
                sc = m.start.sc + (m.dest.sc - m.start.sc) * popE;
                op = m.start.op + (m.dest.op - m.start.op) * popE;
              } else {
                const targetSc = m.newSlot === 1 ? (m.dest.sc / 1.065) : m.dest.sc;
                sc = m.start.sc + (targetSc - m.start.sc) * gE;
                if (m.newSlot === 1 && el >= 1380) {
                  sc = targetSc + (m.dest.sc - targetSc) * settleE;
                }
                op = m.start.op + (m.dest.op - m.start.op) * gE;
              }

              let blur = 0;
              if (m.wrapping) {
                op *= (1 - 0.68 * ghostG);
                blur = 7 * ghostG;
              } else if (!m.popping) {
                blur = 1.6 * sfG;
              }

              this.curStates[i] = { x, rise, sc, op, blur, z: m.z };
            }
            this.paintAllLooks();

            if (el >= 1760) {
              for (let i = 0; i < this.N; i++) {
                this.curStates[i] = this.slotState(this.timed.meta[i].newSlot);
              }
              this.timed = null;
              this.paintAllLooks();
            }
          }
          // 2. Motion B: Continuous critically damped spring (gentler omega = 5.4)
          else if (this.cont) {
            const dt = Math.min(0.25, rawDt);
            if (!this.drag?.active) {
              const w = 5.4;
              const o = this.cont.P - this.cont.target;
              const c = this.cont.vel + w * o;
              const e = Math.exp(-w * dt);
              this.cont.P = this.cont.target + (o + c * dt) * e;
              this.cont.vel = (this.cont.vel - w * c * dt) * e;
            }

            const base = this.evalContinuousAt(this.cont.P, this.cont.vel);
            const hBlend = 1 - this.smoothstep((now - this.cont.handoffStart) / 280);
            for (let i = 0; i < this.N; i++) {
              const d = this.cont.diffs[i];
              this.curStates[i] = {
                x: base[i].x + d.x * hBlend,
                rise: base[i].rise + d.rise * hBlend,
                sc: base[i].sc + d.sc * hBlend,
                op: this.clamp(base[i].op + d.op * hBlend, 0, 1),
                blur: Math.max(0, base[i].blur + d.blur * hBlend),
                z: base[i].z
              };
            }
            this.paintAllLooks();

            // Panel swap during scrubbing when P > 0.54 away from shownIdx
            const nearest = this.mod(Math.round(this.cont.P), this.N);
            let distFromShown = this.cont.P - this.shownIdx;
            distFromShown = ((distFromShown + this.N / 2) % this.N + this.N) % this.N - this.N / 2;
            if (Math.abs(distFromShown) > 0.54 && nearest !== this.shownIdx) {
              this.onShownIndexChange(nearest, true, false);
            }

            // Spring settle check
            if (!this.drag?.active && !this.cont.snapPending &&
                Math.abs(this.cont.P - this.cont.target) < 0.002 &&
                Math.abs(this.cont.vel) < 0.03) {
              this.frontIdx = this.mod(Math.round(this.cont.target), this.N);
              this.cont = null;
              for (let i = 0; i < this.N; i++) {
                this.curStates[i] = this.slotState(this.mod(i - this.frontIdx, this.N));
              }
              this.paintAllLooks();
              if (this.shownIdx !== this.frontIdx) this.onShownIndexChange(this.frontIdx, true, false);
              this.resetAutoplay();
            }
          }

          // 3. Hover Name Pill tracking & fade (TARROW Section 12)
          this.tickPill(now, rawDt);

          // 4. Smooth exponential panel wheel scroll (70ms time constant)
          if (this.panelTargetY !== null) {
            const pDt = Math.min(64, rawDt * 1000);
            const cur = this.scrollEl.scrollTop;
            const diff = this.panelTargetY - cur;
            if (Math.abs(diff) <= 1) {
              this.scrollEl.scrollTop = this.panelTargetY;
              this.panelTargetY = null;
            } else {
              this.scrollEl.scrollTop = cur + diff * (1 - Math.exp(-pDt / 70));
            }
          }
        }

        this.rafId = requestAnimationFrame((n) => this.tick(n));
      },

      tickPill(now, dt) {
        if (!this.pillEl) return;
        const activeSlot = this.focusedSlot >= 0 ? this.focusedSlot : this.hoveredSlot;
        const speed = this.cont ? Math.abs(this.cont.vel) : 0;
        let show = activeSlot >= 0 && !this.drag?.active && speed <= 0.35;
        let targetLook = activeSlot >= 0 ? this.mod(this.shownIdx + activeSlot, this.N) : -1;

        if (this.timed) {
          const el = now - this.timed.startTime;
          if (el < 270 && this.pillTrackLook >= 0) {
            targetLook = this.pillTrackLook;
          } else if (el >= 270 && el < 540) {
            show = false;
          }
        }

        const step = dt / 0.15;
        this.pillOp = this.clamp(this.pillOp + (show ? step : -step), 0, 1);

        if ((!this.timed || this.pillOp < 0.05) && targetLook >= 0) {
          const lk = TRW_LOOKS[targetLook];
          const heroP = lk ? CATALOG.find(x => x.id === lk.heroProd) : null;
          const nextLbl = lk ? (activeSlot === 0 ? `📖 دانشنامه و سفارش ${heroP ? heroP.name : lk.name}` : lk.name) : '';
          if (nextLbl && this.pillLabel !== nextLbl) {
            this.pillLabel = nextLbl;
            this.pillEl.textContent = nextLbl;
          }
        }

        if (this.pillOp > 0.005 && targetLook >= 0) {
          const st = this.curStates[targetLook];
          const h = this.natH[targetLook] || 260;
          const cx = st.x * this.W;
          const pillW = this.pillEl.offsetWidth || 110;
          const pillH = this.pillEl.offsetHeight || 28;
          const clampedX = this.clamp(cx, pillW / 2 + 6, this.W - pillW / 2 - 6);
          const topOfLook = this.floor - st.rise * this.S - h * st.sc;
          const yBot = topOfLook - (st.sc * this.S * 0.035 + 6);
          const yTop = Math.max(4, yBot - pillH);
          const scY = 0.35 + 0.65 * this.smoothstep(this.pillOp);
          this.pillEl.style.opacity = this.pillOp.toFixed(3);
          this.pillEl.style.transform = `translate3d(${(clampedX - pillW / 2).toFixed(1)}px, ${yTop.toFixed(1)}px, 0) scaleY(${scY.toFixed(3)})`;
        } else {
          this.pillEl.style.opacity = '0';
        }
      }
    };



    /* =========================================================================
       16.8 KASHAN ROSEWATER DISTILLATION CONTINUOUS ONE-TAKE FILM ENGINE (60FPS)
       ========================================================================= */
    if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
      CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, radii) {
        const r = typeof radii === 'number' ? radii : (Array.isArray(radii) ? (radii[0] || 0) : 0);
        const rr = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
        this.moveTo(x + rr, y);
        this.arcTo(x + w, y, x + w, y + h, rr);
        this.arcTo(x + w, y + h, x, y + h, rr);
        this.arcTo(x, y + h, x, y, rr);
        this.arcTo(x, y, x + w, y, rr);
        this.closePath();
        return this;
      };
    }

    const GolabStory = {
      wrapEl: null,
      canvas: null,
      ctx: null,
      W: 0,
      H: 0,
      dpr: 1,
      LOOP_SEC: 5.5,
      filmSec: 0,
      inView: false,
      rafId: null,
      initialized: false,
      lastTime: 0,
      curWordIdx: -1,
      WORDS: ['گل محمدی', 'تقطیر', 'عصاره', 'گلاب ناب'],

      petals: [],
      fallingRoses: [],
      bokeh: [],
      oilSwirls: [],

      clamp(v, a, b) { return Math.max(a, Math.min(b, v)); },
      lerp(a, b, t) { return a + (b - a) * t; },
      smoothstep(a, b, x) {
        const t = this.clamp((x - a) / Math.max(0.0001, b - a), 0, 1);
        return t * t * (3 - 2 * t);
      },

      init() {
        this.wrapEl = document.getElementById('golab-story-wrap');
        this.canvas = document.getElementById('gs-canvas');
        if (!this.wrapEl || !this.canvas || this.initialized) return;
        this.ctx = this.canvas.getContext('2d', { alpha: false });
        this.initialized = true;

        for (let i = 0; i < 20; i++) {
          this.petals.push({
            rx: ((i * 37 + 11) % 100) / 100,
            ry: ((i * 53 + 7) % 100) / 100,
            sz: 9 + (i % 5) * 3.8,
            rot: (i * 0.85) % (Math.PI * 2),
            spd: 0.55 + (i % 4) * 0.25,
            phase: i * 1.13,
            hue: i % 3
          });
        }
        for (let i = 0; i < 8; i++) {
          this.fallingRoses.push({
            ox: -55 + (i % 4) * 36 + ((i % 2) ? 8 : -8),
            delay: i * 0.095,
            r: 20 + (i % 3) * 5,
            rot: i * 0.9
          });
        }
        for (let i = 0; i < 14; i++) {
          this.bokeh.push({
            x: ((i * 73 + 19) % 100) / 100,
            y: ((i * 41 + 9) % 85) / 100,
            r: 18 + (i % 5) * 16,
            warm: i % 2 === 0,
            ph: i * 0.7
          });
        }
        for (let i = 0; i < 12; i++) {
          this.oilSwirls.push({
            ang: (i / 12) * Math.PI * 2,
            rad: 0.25 + ((i * 17) % 10) * 0.055,
            sz: 2.2 + (i % 3) * 1.4,
            spd: 1.35 + (i % 3) * 0.55
          });
        }

        this.resize();
        if (window.ResizeObserver) {
          const ro = new ResizeObserver(() => { this.resize(); this.syncLoop(); });
          ro.observe(this.wrapEl);
        }
        window.addEventListener('resize', () => this.resize(), { passive: true });

        if (window.IntersectionObserver) {
          const io = new IntersectionObserver((entries) => {
            this.inView = !!entries[0]?.isIntersecting;
            this.syncLoop();
          }, { rootMargin: '120px 0px' });
          io.observe(this.wrapEl);
        } else {
          this.inView = true;
        }

        this.updateWord(0);
        this.renderFrame(performance.now());
        this.syncLoop();
      },

      canRun() {
        if (!this.initialized || !this.inView || document.hidden) return false;
        if (!document.getElementById('page-cart')?.classList.contains('active')) return false;
        if (DetailView.isOpen()) return false;
        return true;
      },

      startLoop() {
        if (this.rafId || !this.canRun()) return;
        this.resize();
        this.lastTime = performance.now();
        if (!this.W || !this.H) return;
        this.rafId = requestAnimationFrame((t) => this.tick(t));
      },

      stopLoop() {
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
      },

      syncLoop() {
        if (this.canRun()) this.startLoop();
        else this.stopLoop();
      },

      onScroll() {},

      resize() {
        if (!this.wrapEl || !this.canvas) return;
        const r = this.wrapEl.getBoundingClientRect();
        if (r.width < 20 || r.height < 20) return;
        this.W = r.width;
        this.H = r.height;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.canvas.width = Math.round(this.W * this.dpr);
        this.canvas.height = Math.round(this.H * this.dpr);
      },

      updateWord(idx) {
        if (idx === this.curWordIdx) return;
        this.curWordIdx = idx;
        const pill = document.getElementById('gs-word');
        const txt = document.getElementById('gs-word-text');
        if (!pill || !txt) return;
        if (MotionFX.reduced()) {
          txt.textContent = this.WORDS[idx];
          return;
        }
        pill.classList.add('is-fading');
        setTimeout(() => {
          txt.textContent = this.WORDS[idx];
          pill.classList.remove('is-fading');
        }, 95);
      },

      /* ===================== ARTISTIC PROCEDURAL PAINTERS ===================== */
      copperGrad(ctx, x1, y1, x2, y2) {
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        g.addColorStop(0.00, '#441a0c');
        g.addColorStop(0.18, '#a84f2a');
        g.addColorStop(0.36, '#f6be98');
        g.addColorStop(0.50, '#fff2e6');
        g.addColorStop(0.66, '#d97a46');
        g.addColorStop(0.85, '#8a3919');
        g.addColorStop(1.00, '#3a1409');
        return g;
      },

      drawDamaskRose(ctx, x, y, radius, rot, alpha = 1) {
        if (alpha <= 0.01 || radius <= 1) return;
        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.translate(x, y);
        ctx.rotate(rot);

        ctx.fillStyle = 'rgba(18, 4, 9, 0.28)';
        ctx.beginPath();
        ctx.arc(radius * 0.08, radius * 0.14, radius * 0.96, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#047857';
        for (let i = 0; i < 5; i++) {
          ctx.save();
          ctx.rotate((i / 5) * Math.PI * 2 + 0.3);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(radius * 0.42, -radius * 0.22, radius * 1.12, 0);
          ctx.quadraticCurveTo(radius * 0.42, radius * 0.22, 0, 0);
          ctx.fill();
          ctx.restore();
        }

        for (let i = 0; i < 7; i++) {
          ctx.save();
          ctx.rotate((i / 7) * Math.PI * 2);
          const g = ctx.createRadialGradient(radius * 0.22, 0, radius * 0.05, radius * 0.5, 0, radius * 0.65);
          g.addColorStop(0, '#be123c');
          g.addColorStop(0.55, '#f43f5e');
          g.addColorStop(1, '#fda4af');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(radius * 0.48, 0, radius * 0.46, radius * 0.34, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 228, 235, 0.42)';
          ctx.lineWidth = Math.max(0.6, radius * 0.025);
          ctx.stroke();
          ctx.restore();
        }

        for (let i = 0; i < 6; i++) {
          ctx.save();
          ctx.rotate((i / 6) * Math.PI * 2 + 0.45);
          const g = ctx.createRadialGradient(radius * 0.14, 0, radius * 0.04, radius * 0.32, 0, radius * 0.44);
          g.addColorStop(0, '#9f1239');
          g.addColorStop(0.6, '#fb7185');
          g.addColorStop(1, '#fecdd3');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(radius * 0.3, 0, radius * 0.32, radius * 0.25, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        const cg = ctx.createRadialGradient(0, 0, radius * 0.02, 0, 0, radius * 0.28);
        cg.addColorStop(0, '#fef08a');
        cg.addColorStop(0.35, '#f59e0b');
        cg.addColorStop(0.7, '#e11d48');
        cg.addColorStop(1, '#881337');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(radius * 0.44, -radius * 0.22, Math.max(1.3, radius * 0.065), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },

      drawRosePetal(ctx, x, y, sz, rot, hueIdx = 0, alpha = 0.8) {
        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.translate(x, y);
        ctx.rotate(rot);
        const pal = [
          ['#be123c', '#fb7185', '#fecdd3'],
          ['#9f1239', '#e11d48', '#fda4af'],
          ['#e11d48', '#fda4af', '#fff1f2']
        ][hueIdx % 3];
        const g = ctx.createRadialGradient(-sz * 0.2, -sz * 0.2, sz * 0.1, 0, 0, sz);
        g.addColorStop(0, pal[2]);
        g.addColorStop(0.55, pal[1]);
        g.addColorStop(1, pal[0]);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -sz * 0.8);
        ctx.bezierCurveTo(sz * 0.9, -sz * 0.4, sz * 0.75, sz * 0.75, 0, sz * 0.85);
        ctx.bezierCurveTo(-sz * 0.75, sz * 0.75, -sz * 0.9, -sz * 0.4, 0, -sz * 0.8);
        ctx.fill();
        ctx.restore();
      },

      /* ===================== UNIFIED FAST LIVING KASHAN STILL WORLD ===================== */
      drawWorld(ctx, p, t) {
        const lidClose = this.smoothstep(0.20, 0.29, p) * (1 - this.smoothstep(0.91, 0.99, p));
        const steamPower = this.smoothstep(0.25, 0.35, p) * (1 - this.smoothstep(0.90, 0.98, p));
        const dripPower = this.smoothstep(0.35, 0.45, p) * (1 - this.smoothstep(0.92, 0.99, p));
        const fillLevel = this.lerp(0.24, 0.86, this.smoothstep(0.35, 0.85, p)) * (1 - this.smoothstep(0.94, 1.0, p) * 0.72);
        const swirlGlow = this.smoothstep(0.52, 0.64, p) * (1 - this.smoothstep(0.92, 0.99, p));

        // 1. Workshop Arch Silhouettes & Warm Workbench Floor
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 224, 232, 0.08)';
        ctx.lineWidth = 2;
        [-260, 0, 260].forEach(ax => {
          ctx.beginPath();
          ctx.moveTo(ax - 95, 148);
          ctx.lineTo(ax - 95, -45);
          ctx.quadraticCurveTo(ax - 95, -145, ax, -172);
          ctx.quadraticCurveTo(ax + 95, -145, ax + 95, -45);
          ctx.lineTo(ax + 95, 148);
          ctx.stroke();
        });

        const floorG = ctx.createLinearGradient(0, 142, 0, 270);
        floorG.addColorStop(0, 'rgba(255, 235, 240, 0.16)');
        floorG.addColorStop(0.18, 'rgba(62, 22, 32, 0.45)');
        floorG.addColorStop(1, 'rgba(18, 5, 10, 0.92)');
        ctx.fillStyle = floorG;
        ctx.fillRect(-620, 144, 1240, 180);
        ctx.strokeStyle = 'rgba(255, 228, 235, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-620, 144);
        ctx.lineTo(620, 144);
        ctx.stroke();
        ctx.restore();

        // ==================== A. RIGHT: FURNACE + COPPER CAULDRON ====================
        const potX = 225, potY = 30;
        ctx.save();
        ctx.translate(potX, potY);

        const fireHalo = ctx.createRadialGradient(0, 88, 12, 0, 88, 195);
        fireHalo.addColorStop(0, `rgba(251, 146, 60, ${(0.34 + steamPower * 0.18).toFixed(2)})`);
        fireHalo.addColorStop(0.55, 'rgba(225, 29, 72, 0.12)');
        fireHalo.addColorStop(1, 'rgba(225, 29, 72, 0)');
        ctx.fillStyle = fireHalo;
        ctx.beginPath();
        ctx.arc(0, 88, 195, 0, Math.PI * 2);
        ctx.fill();

        const baseY = 72;
        const furnG = ctx.createLinearGradient(-112, baseY, 112, baseY + 46);
        furnG.addColorStop(0, '#2a120d');
        furnG.addColorStop(0.5, '#61281b');
        furnG.addColorStop(1, '#210d09');
        ctx.fillStyle = furnG;
        ctx.beginPath();
        ctx.roundRect(-114, baseY, 228, 46, [10, 10, 14, 14]);
        ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.26)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = '#120403';
        ctx.beginPath();
        ctx.arc(0, baseY + 46, 48, Math.PI, 0);
        ctx.fill();

        const flameBoost = 0.8 + steamPower * 0.35;
        for (let f = -2; f <= 2; f++) {
          const fx = f * 15;
          const fh = (22 + Math.sin(t * 14 + f * 1.8) * 6 + Math.cos(t * 19 + f) * 3) * flameBoost;
          const fg = ctx.createRadialGradient(fx, baseY + 44, 2, fx, baseY + 32, fh);
          fg.addColorStop(0, '#fef9c3');
          fg.addColorStop(0.45, '#f59e0b');
          fg.addColorStop(0.85, '#dc2626');
          fg.addColorStop(1, 'rgba(220, 38, 38, 0)');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.moveTo(fx - 12, baseY + 45);
          ctx.quadraticCurveTo(fx - 5, baseY + 45 - fh * 0.7, fx + Math.sin(t * 15 + f) * 3.5, baseY + 45 - fh);
          ctx.quadraticCurveTo(fx + 7, baseY + 45 - fh * 0.6, fx + 12, baseY + 45);
          ctx.fill();
        }

        ctx.strokeStyle = '#e08d54';
        ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.arc(-98, -14, 20, Math.PI * 0.55, Math.PI * 1.45); ctx.stroke();
        ctx.beginPath(); ctx.arc(98, -14, 20, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();

        ctx.fillStyle = this.copperGrad(ctx, -104, 0, 104, 0);
        ctx.beginPath();
        ctx.moveTo(-82, -62);
        ctx.bezierCurveTo(-116, -20, -108, 60, -64, 76);
        ctx.lineTo(64, 76);
        ctx.bezierCurveTo(108, 60, 116, -20, 82, -62);
        ctx.closePath();
        ctx.fill();

        const specG = ctx.createRadialGradient(-30, 0, 6, -24, 4, 74);
        specG.addColorStop(0, 'rgba(255, 246, 236, 0.45)');
        specG.addColorStop(0.55, 'rgba(255, 210, 178, 0.12)');
        specG.addColorStop(1, 'rgba(255, 210, 178, 0)');
        ctx.fillStyle = specG;
        ctx.beginPath();
        ctx.ellipse(-26, 4, 48, 56, -0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = this.copperGrad(ctx, -88, -64, 88, -64);
        ctx.beginPath();
        ctx.ellipse(0, -62, 86, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#33110b';
        ctx.beginPath();
        ctx.ellipse(0, -62, 76, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        // Damask Roses inside & briskly falling into cauldron
        const openVis = 1 - this.smoothstep(0.65, 0.95, lidClose);
        if (openVis > 0.02) {
          ctx.save();
          ctx.globalAlpha *= openVis;
          const wg = ctx.createRadialGradient(0, -61, 8, 0, -61, 74);
          wg.addColorStop(0, 'rgba(253, 164, 175, 0.78)');
          wg.addColorStop(1, 'rgba(136, 19, 55, 0.88)');
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.ellipse(0, -61, 74, 10.5, 0, 0, Math.PI * 2);
          ctx.fill();

          [[-40, -66, 20], [-10, -71, 24], [26, -68, 22], [48, -62, 18], [6, -61, 19]].forEach(([rx, ry, rr], k) => {
            this.drawDamaskRose(ctx, rx, ry + Math.sin(t * 6.5 + k) * 2.2, rr, k * 0.7 + t * 0.65, 1);
          });

          if (p < 0.30) {
            this.fallingRoses.forEach((fr, idx) => {
              const u = (p * 4.2 - fr.delay + 1) % 1;
              if (u > 0 && u < 0.85) {
                const uu = u / 0.85;
                const fy = this.lerp(-235, -66, uu * uu);
                const fx = fr.ox + Math.sin(t * 5.2 + idx) * 10;
                const fa = Math.sin(Math.PI * uu);
                this.drawDamaskRose(ctx, fx, fy, fr.r, fr.rot + uu * 1.8, fa);
              }
            });
          }
          ctx.restore();
        }

        // Brisk aromatic steam rising
        for (let s = 0; s < 8; s++) {
          const sp = (s / 8 + t * 0.62) % 1;
          const sx = Math.sin(t * 3.8 + s * 1.3) * 26 + (s - 3.5) * 9;
          const sy = -74 - sp * 115;
          const sr = 14 + sp * 30;
          const sa = Math.sin(Math.PI * sp) * (0.24 - lidClose * 0.14);
          if (sa > 0.01) {
            const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
            sg.addColorStop(0, `rgba(255, 242, 246, ${sa.toFixed(3)})`);
            sg.addColorStop(1, 'rgba(255, 242, 246, 0)');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Copper Taghar Lid
        const lidY = this.lerp(-185, -62, lidClose);
        if (lidClose > 0.02) {
          ctx.save();
          ctx.globalAlpha *= this.clamp(lidClose * 1.4, 0, 1);
          ctx.fillStyle = this.copperGrad(ctx, -88, lidY, 88, lidY);
          ctx.beginPath();
          ctx.moveTo(-88, lidY);
          ctx.bezierCurveTo(-86, lidY - 58, -34, lidY - 70, 0, lidY - 70);
          ctx.bezierCurveTo(34, lidY - 70, 86, lidY - 58, 88, lidY);
          ctx.quadraticCurveTo(0, lidY + 16, -88, lidY);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#5c2411';
          ctx.beginPath();
          ctx.ellipse(0, lidY - 67, 16, 5.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#f6be98';
          ctx.lineWidth = 2;
          ctx.stroke();

          if (lidClose > 0.72) {
            ctx.globalAlpha *= this.smoothstep(0.72, 0.94, lidClose);
            ctx.strokeStyle = 'rgba(248, 236, 222, 0.92)';
            ctx.lineWidth = 6.5;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-86, lidY + 1);
            ctx.quadraticCurveTo(0, lidY + 16, 86, lidY + 1);
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.restore();

        // ==================== B. CENTER: 45° NICHEH PIPE & GLASS COOLING BASIN ====================
        const pipeStartX = potX, pipeStartY = potY - 128;
        const pipeKneeX = potX, pipeKneeY = potY - 166;
        const condX = -55, condY = 74;

        ctx.save();
        ctx.strokeStyle = 'rgba(15, 6, 10, 0.42)';
        ctx.lineWidth = 19;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(pipeStartX, pipeStartY + 4);
        ctx.lineTo(pipeKneeX, pipeKneeY + 4);
        ctx.lineTo(condX + 8, condY - 22);
        ctx.stroke();

        const pipeG = ctx.createLinearGradient(pipeKneeX, pipeKneeY, condX, condY);
        pipeG.addColorStop(0, '#f3c19d');
        pipeG.addColorStop(0.5, '#d1dce6');
        pipeG.addColorStop(1, '#94a3b8');
        ctx.strokeStyle = pipeG;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(pipeStartX, pipeStartY);
        ctx.lineTo(pipeKneeX, pipeKneeY);
        ctx.lineTo(condX + 8, condY - 26);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pipeKneeX - 3, pipeKneeY + 1);
        ctx.lineTo(condX + 6, condY - 27);
        ctx.stroke();

        // Fast luminous rose vapor pulses streaming down Nicheh pipe
        if (steamPower > 0.02) {
          for (let vp = 0; vp < 9; vp++) {
            const u = (t * 1.48 + vp / 9) % 1;
            const vx = this.lerp(pipeKneeX, condX + 8, u);
            const vy = this.lerp(pipeKneeY, condY - 26, u);
            const va = Math.sin(Math.PI * u) * steamPower * 0.92;
            const vg = ctx.createRadialGradient(vx, vy, 1, vx, vy, 11);
            vg.addColorStop(0, `rgba(255, 241, 242, ${va.toFixed(2)})`);
            vg.addColorStop(0.55, `rgba(251, 113, 133, ${(va * 0.75).toFixed(2)})`);
            vg.addColorStop(1, 'rgba(251, 113, 133, 0)');
            ctx.fillStyle = vg;
            ctx.beginPath();
            ctx.arc(vx, vy, 11, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();

        // Translucent Glass Cold Water Cooling Basin
        ctx.save();
        ctx.translate(condX, condY);
        const coolGlow = ctx.createRadialGradient(0, 26, 12, 0, 26, 125);
        coolGlow.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
        coolGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = coolGlow;
        ctx.beginPath();
        ctx.arc(0, 26, 125, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.beginPath();
        ctx.roundRect(-84, -18, 168, 92, [10, 10, 18, 18]);
        ctx.fill();

        const waterG = ctx.createLinearGradient(0, -4, 0, 72);
        waterG.addColorStop(0, 'rgba(103, 232, 249, 0.56)');
        waterG.addColorStop(0.5, 'rgba(14, 165, 233, 0.52)');
        waterG.addColorStop(1, 'rgba(12, 74, 110, 0.72)');
        ctx.fillStyle = waterG;
        ctx.beginPath();
        ctx.roundRect(-78, -2, 156, 70, [6, 6, 14, 14]);
        ctx.fill();

        ctx.fillStyle = this.copperGrad(ctx, -38, -28, 38, 60);
        ctx.beginPath();
        ctx.moveTo(-20, -34);
        ctx.lineTo(20, -34);
        ctx.lineTo(17, -12);
        ctx.bezierCurveTo(42, 4, 42, 48, 28, 60);
        ctx.lineTo(-28, 60);
        ctx.bezierCurveTo(-42, 48, -42, 4, -17, -12);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#f0a674';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(28, 16, 15, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(224, 242, 254, 0.68)';
        ctx.lineWidth = 1.8;
        for (let w = 0; w < 3; w++) {
          const wy = 8 + w * 18;
          ctx.beginPath();
          for (let xw = -72; xw <= 72; xw += 8) {
            const yy = wy + Math.sin(t * 7.2 + xw * 0.08 + w) * 2.2;
            if (xw === -72) ctx.moveTo(xw, yy); else ctx.lineTo(xw, yy);
          }
          ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.56)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-84, -18, 168, 92, [10, 10, 18, 18]);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.beginPath();
        ctx.roundRect(-74, -10, 8, 72, 4);
        ctx.fill();
        ctx.restore();

        // ==================== C. LEFT: COPPER SPOUT, FAST DROPS & REYHAN CRYSTAL BOTTLE ====================
        const botX = -268, botY = 76;

        ctx.save();
        ctx.strokeStyle = this.copperGrad(ctx, condX - 75, 20, botX, -62);
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(condX - 30, condY + 12);
        ctx.bezierCurveTo(condX - 115, condY + 8, botX + 68, -68, botX, -66);
        ctx.lineTo(botX, -52);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 244, 234, 0.72)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(condX - 32, condY + 10);
        ctx.bezierCurveTo(condX - 115, condY + 6, botX + 68, -70, botX, -68);
        ctx.stroke();
        ctx.restore();

        // Brisk crystal rosewater drops falling into bottle
        const dropCycle = (t * 2.85) % 1;
        if (dripPower > 0.02) {
          ctx.save();
          ctx.globalAlpha *= dripPower;
          const startY = -48;
          const liquidSurfaceY = (botY + 66) - fillLevel * 108;
          const dy = dropCycle < 0.24
            ? startY + (dropCycle / 0.24) * 8
            : this.lerp(startY + 8, liquidSurfaceY, Math.pow((dropCycle - 0.24) / 0.76, 1.8));
          const dScale = dropCycle < 0.24 ? (0.45 + (dropCycle / 0.24) * 0.55) : 1;

          ctx.translate(botX, dy);
          ctx.scale(dScale, dScale);
          const dg = ctx.createRadialGradient(-2.5, 3, 1, 0, 4, 11);
          dg.addColorStop(0, '#ffffff');
          dg.addColorStop(0.45, '#ffe4e6');
          dg.addColorStop(0.85, '#fb7185');
          dg.addColorStop(1, '#be123c');
          ctx.fillStyle = dg;
          ctx.beginPath();
          ctx.moveTo(0, -11);
          ctx.bezierCurveTo(8, -1, 9, 9, 0, 11);
          ctx.bezierCurveTo(-9, 9, -8, -1, 0, -11);
          ctx.fill();
          ctx.restore();
        }

        // Reyhan Crystal Glass Bottle
        ctx.save();
        ctx.translate(botX, botY);

        const bHalo = ctx.createRadialGradient(0, -4, 10, 0, -4, 138);
        bHalo.addColorStop(0, 'rgba(253, 164, 175, 0.34)');
        bHalo.addColorStop(0.55, 'rgba(245, 158, 11, 0.12)');
        bHalo.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = bHalo;
        ctx.beginPath();
        ctx.arc(0, -4, 138, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(18, 4, 9, 0.38)';
        ctx.beginPath();
        ctx.ellipse(0, 72, 58, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        const traceBottle = () => {
          ctx.beginPath();
          ctx.moveTo(-16, -92);
          ctx.lineTo(16, -92);
          ctx.lineTo(18, -62);
          ctx.bezierCurveTo(46, -48, 54, -26, 54, 4);
          ctx.lineTo(54, 54);
          ctx.quadraticCurveTo(54, 70, 36, 70);
          ctx.lineTo(-36, 70);
          ctx.quadraticCurveTo(-54, 70, -54, 54);
          ctx.lineTo(-54, 4);
          ctx.bezierCurveTo(-54, -26, -46, -48, -18, -62);
          ctx.closePath();
        };

        const bgGlass = ctx.createLinearGradient(-54, 0, 54, 0);
        bgGlass.addColorStop(0, 'rgba(255, 255, 255, 0.44)');
        bgGlass.addColorStop(0.25, 'rgba(255, 240, 244, 0.14)');
        bgGlass.addColorStop(0.75, 'rgba(255, 240, 244, 0.12)');
        bgGlass.addColorStop(1, 'rgba(255, 255, 255, 0.46)');
        ctx.fillStyle = bgGlass;
        traceBottle();
        ctx.fill();

        ctx.save();
        traceBottle();
        ctx.clip();

        const liqTop = 66 - fillLevel * 108;
        const liqG = ctx.createLinearGradient(0, liqTop, 0, 72);
        liqG.addColorStop(0, 'rgba(255, 232, 238, 0.72)');
        liqG.addColorStop(0.5, 'rgba(251, 146, 168, 0.56)');
        liqG.addColorStop(1, 'rgba(190, 18, 60, 0.50)');
        ctx.fillStyle = liqG;
        ctx.fillRect(-58, liqTop, 116, 140);

        if (swirlGlow > 0.01) {
          ctx.save();
          ctx.globalAlpha *= swirlGlow;
          const cyS = liqTop + (66 - liqTop) * 0.54;
          for (let k = 0; k < 4; k++) {
            const ph = t * 3.3 + k * 1.45;
            ctx.strokeStyle = k % 2 === 0 ? 'rgba(253, 224, 71, 0.72)' : 'rgba(251, 113, 133, 0.65)';
            ctx.lineWidth = 4 - k * 0.55;
            ctx.lineCap = 'round';
            ctx.beginPath();
            for (let s = 0; s <= 22; s++) {
              const u = s / 22;
              const a = u * Math.PI * 2.8 + ph;
              const rx = 38 * Math.sin(u * Math.PI);
              const px = Math.cos(a) * rx;
              const py = cyS + Math.sin(a) * 18 + (u - 0.5) * 12;
              if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
          this.oilSwirls.forEach((od) => {
            const a = od.ang + t * od.spd;
            const px = Math.cos(a) * 36 * od.rad;
            const py = cyS + Math.sin(a * 1.3) * 18;
            const og = ctx.createRadialGradient(px, py, 0.5, px, py, od.sz * 1.8);
            og.addColorStop(0, '#fef9c3');
            og.addColorStop(0.55, '#f59e0b');
            og.addColorStop(1, 'rgba(225, 29, 72, 0)');
            ctx.fillStyle = og;
            ctx.beginPath();
            ctx.arc(px, py, od.sz * 1.8, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        }

        ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.beginPath();
        ctx.ellipse(0, liqTop, 48, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        if (dripPower > 0.05 && dropCycle < 0.26) {
          const rip = dropCycle / 0.26;
          ctx.strokeStyle = `rgba(255, 255, 255, ${((1 - rip) * 0.85).toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(0, liqTop, 36 * rip, 5 * rip, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.84)';
        ctx.lineWidth = 2.1;
        traceBottle();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
        ctx.beginPath();
        ctx.roundRect(-42, -16, 8, 70, 4);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.beginPath();
        ctx.roundRect(35, -8, 5, 62, 3);
        ctx.fill();

        ctx.fillStyle = 'rgba(253, 248, 242, 0.92)';
        ctx.beginPath();
        ctx.roundRect(-32, -8, 64, 48, 8);
        ctx.fill();
        ctx.strokeStyle = '#be123c';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = '#9f1239';
        ctx.font = '900 14px Vazirmatn, Tahoma, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ریحان', 0, 14);
        ctx.fillStyle = '#065f46';
        ctx.font = '700 8.5px Vazirmatn, Tahoma, sans-serif';
        ctx.fillText('گلاب کاشان', 0, 29);

        this.drawDamaskRose(ctx, -64, 58, 24, -0.35, 1);
        this.drawDamaskRose(ctx, 64, 62, 21, 0.45, 1);
        this.drawRosePetal(ctx, -28, 76, 11, 0.5, 0, 0.92);
        this.drawRosePetal(ctx, 32, 78, 10, -0.7, 1, 0.9);
        ctx.restore();

        this.drawDamaskRose(ctx, 338, 134, 24, 0.3, 0.96);
        this.drawDamaskRose(ctx, 114, 138, 20, -0.5, 0.94);
      },

      cameraFor(p, isPortrait) {
        if (MotionFX.reduced()) return { x: -10, y: 8, zoom: isPortrait ? 1.05 : 1.02 };

        const kf = isPortrait
          ? [
              [0.00, 215, -14, 1.82],
              [0.24, 205, -6,  1.72],
              [0.45, 55,  10,  1.42],
              [0.65, -262, 18, 1.92],
              [0.82, -258, 22, 1.82],
              [0.92, -14, 12,  1.04],
              [1.00, 215, -14, 1.82]
            ]
          : [
              [0.00, 145, -16, 1.24],
              [0.24, 130, -8,  1.20],
              [0.46, 15,  4,   1.04],
              [0.66, -190, 14, 1.28],
              [0.82, -175, 18, 1.22],
              [0.92, -15, 8,   1.01],
              [1.00, 145, -16, 1.24]
            ];

        for (let i = 0; i < kf.length - 1; i++) {
          const [t0, x0, y0, z0] = kf[i];
          const [t1, x1, y1, z1] = kf[i + 1];
          if (p >= t0 && p <= t1) {
            const u = this.smoothstep(t0, t1, p);
            return {
              x: this.lerp(x0, x1, u),
              y: this.lerp(y0, y1, u),
              zoom: this.lerp(z0, z1, u)
            };
          }
        }
        return { x: 0, y: 0, zoom: 1 };
      },

      renderFrame(now) {
        if (!this.ctx) return;
        if (!this.W || !this.H || this.canvas.width === 0) this.resize();
        if (!this.W || !this.H) return;
        const ctx = this.ctx;
        const t = now / 1000;
        const p = (this.filmSec % this.LOOP_SEC) / this.LOOP_SEC;
        const isPortrait = this.W < 680;

        const wordIdx = p < 0.27 ? 0 : (p < 0.56 ? 1 : (p < 0.82 ? 2 : 3));
        if (wordIdx !== this.curWordIdx) this.updateWord(wordIdx);

        ctx.save();
        ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

        const bgG = ctx.createRadialGradient(this.W * 0.52, this.H * 0.42, 20, this.W * 0.5, this.H * 0.5, Math.max(this.W, this.H) * 0.8);
        bgG.addColorStop(0, '#5a1629');
        bgG.addColorStop(0.52, '#2d0b16');
        bgG.addColorStop(1, '#14050a');
        ctx.fillStyle = bgG;
        ctx.fillRect(0, 0, this.W, this.H);

        this.bokeh.forEach(b => {
          const bx = (b.x + Math.sin(t * 0.55 + b.ph) * 0.03) * this.W;
          const by = (b.y + Math.cos(t * 0.45 + b.ph) * 0.03) * this.H;
          const g = ctx.createRadialGradient(bx, by, 1, bx, by, b.r);
          g.addColorStop(0, b.warm ? 'rgba(253, 186, 116, 0.13)' : 'rgba(253, 164, 175, 0.14)');
          g.addColorStop(1, 'rgba(253, 164, 175, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fill();
        });

        const cam = this.cameraFor(p, isPortrait);
        const worldFit = Math.min(this.W / 860, this.H / 470);
        const scale = worldFit * cam.zoom;

        ctx.save();
        ctx.translate(this.W * 0.5, this.H * 0.53);
        ctx.scale(scale, scale);
        ctx.translate(-cam.x, -cam.y);
        this.drawWorld(ctx, p, t);
        ctx.restore();

        const petalScale = this.clamp(this.W / 900, 0.65, 1.15);
        this.petals.forEach((pt, idx) => {
          const px = ((pt.rx + Math.sin(t * 0.85 * pt.spd + pt.phase) * 0.05) * this.W);
          const py = ((pt.ry + t * 0.088 * pt.spd) % 1.16 - 0.08) * this.H;
          const rot = pt.rot + t * 1.15 * pt.spd;
          this.drawRosePetal(ctx, px, py, pt.sz * petalScale, rot, pt.hue, idx < 8 ? 0.34 : 0.16);
        });

        ctx.restore();
      },

      tick(now) {
        this.rafId = null;
        if (!this.canRun()) return;
        const dt = Math.min(64, Math.max(1, now - this.lastTime));
        this.lastTime = now;
        this.filmSec = (this.filmSec + dt / 1000) % this.LOOP_SEC;
        this.renderFrame(now);
        this.rafId = requestAnimationFrame((n) => this.tick(n));
      }
    };

    /* =========================================================================
       17. BOOTSTRAP
       ========================================================================= */
    window.addEventListener('DOMContentLoaded', () => {
      ThemeUI.init();
      SiteMood.init();
      injectDynamicSchemas();
      Likes.load();
      Cart.load();
      MizajApp.load();
      AppUI.initBrandMedia();
      AppUI.renderHomeGuide();
      AppUI.renderHomeBestsellers();
      AppUI.renderHomePacksAndCats();
      AppUI._faqRendered = false;
      AppUI._creditsRendered = false;
      AppUI.ensureFAQRendered = function() { if (!this._faqRendered) { this._faqRendered = true; this.renderFAQ(); } };
      AppUI.ensureCreditsRendered = function() { if (!this._creditsRendered) { this._creditsRendered = true; this.renderCredits(); } };
      StoreUI._rendered = false;
      EncycUI._rendered = false;
      MizajApp._rendered = false;
      StoreUI.ensureRendered = function() {
        if (this._rendered) return;
        this._rendered = true;
        this.renderFilters();
        this.render();
      };
      EncycUI.ensureRendered = function() {
        if (this._rendered) return;
        this._rendered = true;
        this.render();
      };
      MizajApp.ensureRendered = function() {
        if (this._rendered) return;
        this._rendered = true;
        this.render();
      };
      Checkout.loadDraft();
      AppUI.syncCart(Cart.totals());
      Router.syncFromHash();
      MotionFX.init();
      GolabStory.init();
      TarrowRamp.init();
      if (document.fonts && document.fonts.ready) { document.fonts.ready.then(() => { if (TarrowRamp.initialized) TarrowRamp.layout(); }); }
      TarrowRamp.syncCartUI(Cart.totals());
      HeroEngine.init();
      document.getElementById('reyhan-runway')?.syncFromCart?.();
      window.syncActiveAnimations = () => {
        if (typeof TarrowRamp !== 'undefined' && TarrowRamp.initialized) TarrowRamp.syncLoop();
        if (typeof GolabStory !== 'undefined' && GolabStory.initialized) GolabStory.syncLoop();
        if (typeof HeroEngine !== 'undefined' && typeof HeroEngine.syncLoop === 'function') HeroEngine.syncLoop();
      };
      document.addEventListener('visibilitychange', () => window.syncActiveAnimations());
      window.syncActiveAnimations();

      window.addEventListener('hashchange', () => {
        if (DetailView.isOpen()) { DetailView.close(true, false); return; }
        Router.syncFromHash();
      });
      window.addEventListener('popstate', () => {
        if (DetailView._ignorePopstate) { DetailView._ignorePopstate = false; return; }
        if (Modal.activeId) { Modal.close(Modal.activeId); return; }
        if (DetailView.isOpen()) { DetailView.close(true, false); }
      });
      document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) || '';
        const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag);
        const detailOpen = DetailView.isOpen();
        if (e.key === 'Escape') {
          if (Modal.activeId === 'lightbox-modal') Lightbox.close();
          else if (Modal.activeId) Modal.close(Modal.activeId);
          else if (detailOpen) DetailView.goBack();
          return;
        }
        if (!typing && !Modal.activeId && detailOpen) {
          if (e.key === 'ArrowRight') DetailView.step(-1);
          else if (e.key === 'ArrowLeft') DetailView.step(1);
          else if (e.key.toLowerCase() === 'b') DetailView.addToBag();
          else if (e.key.toLowerCase() === 'y') DetailView.toggleLike();
          else if (e.key.toLowerCase() === 'x') DetailView.openFullPassport();
        }
        Modal.trapFocus(e);
      });
    });
  