(() => {
  'use strict';

  const WA = '919618300816';
  const HAMPER_BUDGET = 2500;
  const CURRENCY = new Intl.NumberFormat('en-IN');

  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };

  const svgIcon = (paths, vb = '0 0 24 24') => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', vb);
    svg.setAttribute('width', '22');
    svg.setAttribute('height', '22');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = paths;
    return svg;
  };

  /* ---------- DATA ---------- */

  const HERO_INTENTS = {
    gifting: {
      html: 'Hampers wrapped with care, <em>baked by two chefs.</em>',
      sub: 'Build a ₹2,500 keepsake hamper item by item, pair it with a personal card, and let our Kukatpally kitchen pack and deliver it across Hyderabad.',
      primaryLabel: 'Curate your hamper',
      primaryHref: 'hampers.html',
      secondaryLabel: 'Explore the bake menu',
      secondaryHref: 'menu.html',
    },
    bakes: {
      html: 'Small-batch brownies, bomboloni &amp; <em>warm chocolate tubs.</em>',
      sub: 'Freshly baked in Shanthi Nagar, Kukatpally. Add tiramisu cups, pistachio kunafa, or custom celebration cakes straight to your bag.',
      primaryLabel: 'Browse today’s menu',
      primaryHref: 'menu.html',
      secondaryLabel: 'Or build a gift hamper',
      secondaryHref: 'hampers.html',
    },
    events: {
      html: 'Dessert stalls, live workshops &amp; <em>celebration spreads.</em>',
      sub: 'From campus pop-ups at ICFAI, BITS, and Knowledge City to corporate dessert tables — tell us your date and guest count.',
      primaryLabel: 'Request an event date',
      primaryHref: 'events.html',
      secondaryLabel: 'See corporate hampers',
      secondaryHref: 'hampers.html#occasions',
    },
  };

  const START_PATHS = [
    {
      tab: 'A gift for someone',
      title: 'Curate a ₹2,500 keepsake hamper',
      bullets: [
        'Pick cookies, coffee (Sleepy Owl or Blue Tokai), gourmet chocolate, tech pouch & desk accessory',
        'Includes 1 congratulations card, 2 pizza coasters & 1 4700 BC popcorn tin',
        'Choose from 6 woven basket, kraft box, rustic tray, or handle hamper styles',
      ],
      takeawayTitle: 'What arrives at their door',
      takeawayDesc: 'A custom-wrapped hamper packed by Ananya & Praneeth with your card message inside.',
      ctaLabel: 'Start building a hamper',
      ctaHref: 'hampers.html',
    },
    {
      tab: 'Something from the oven',
      title: 'Small-batch bakes & signature tubs',
      bullets: [
        'Triple Chocolate Brownie, Chocolate Bomboloni, Tiramisu & Death by Kunafa',
        'Matilda Cake Tub, Banana Bread, crunchy cookies & bespoke theme cakes',
        'Pick up in Shanthi Nagar, Kukatpally or book delivery across Hyderabad',
      ],
      takeawayTitle: 'What arrives at your door',
      takeawayDesc: 'Freshly baked desserts confirmed with you on WhatsApp for pickup or delivery.',
      ctaLabel: 'Explore the menu',
      ctaHref: 'menu.html',
    },
    {
      tab: 'An event or pop-up',
      title: 'Workshops, stalls & corporate tables',
      bullets: [
        'Live baking workshops for students, teams & weekend guests',
        'Pop-up dessert stalls for college fests, markets & corporate offices',
        'Custom celebration cakes & identical bulk hampers for teams',
      ],
      takeawayTitle: 'What happens next',
      takeawayDesc: 'A quick callback from our chefs to lock in flavours, setup, and headcount.',
      ctaLabel: 'Book an event',
      ctaHref: 'events.html',
    },
  ];

  const ICONS = {
    box: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/><rect x="8" y="13" width="8" height="4" rx="1"/>',
    jar: '<rect x="6" y="6" width="12" height="14" rx="3"/><path d="M8 6V4h8v2"/><path d="M9 12h6"/>',
    pouch: '<path d="M7 4h10l1 15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L7 4z"/><path d="M6 8h12"/>',
    coffee: '<path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 4v2M12 4v2"/>',
    chocSq: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16"/>',
    chocLong: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M9 7v10M15 7v10"/>',
    techOrg: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M12 5v14M8 9h2M14 9h2M8 14h2"/>',
    techPers: '<rect x="5" y="4" width="14" height="16" rx="3"/><rect x="8" y="11" width="8" height="5" rx="1"/><path d="M9 4V2"/>',
    planter: '<path d="M7 12h10l-1.5 8h-7L7 12z"/><path d="M12 12V6"/><path d="M12 9c-2-2-4-1.5-4 0 0 1.5 2 2 4 0z"/><path d="M12 8c2-2 4-1.5 4 0 0 1.5-2 2-4 0z"/>',
    lamp: '<path d="M9 19h6M12 19v-7"/><path d="M7 12h10l-2-7H9l-2 7z"/>',
    goldPot: '<path d="M6 11h12l-1.5 8h-9L6 11z"/><path d="M6 13c-2 0-2.5 3 0 3"/><path d="M18 13c2 0 2.5 3 0 3"/><path d="M9 11c0-2.5 1.5-4 3-4s3 1.5 3 4"/>',
    clock: '<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 1.5M5 5l2 2M19 5l-2 2"/>',
    basket: '<path d="M5 11h14l-1.5 9h-11L5 11z"/><path d="M8 11a4 4 0 0 1 8 0"/>',
    kraft: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8v12M4 13h16"/><path d="M12 8c-2-3-5-2-4 0h8c1-2-2-3-4 0z"/>',
    tray: '<path d="M3 13h18l-2 6H5l-2-6z"/><path d="M7 13V9M17 13V9"/>',
    rope: '<path d="M5 10h14l-1 10H6L5 10z"/><path d="M5 14h14M8 10a4 4 0 0 1 8 0"/>',
    handle: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
  };

  const HAMPER_GROUPS = [
    {
      key: 'cookies',
      step: '01',
      title: 'Cookies presentation',
      note: 'Packaging reference only',
      options: [
        { code: 'C1', label: 'Window box', icon: 'box', img: 'assets/hamper/c1-window-box.jpg' },
        { code: 'C2', label: 'Cookie jar', icon: 'jar', img: 'assets/hamper/c2-cookie-jar.jpg' },
        { code: 'C3', label: 'Cookie pouch', icon: 'pouch', img: 'assets/hamper/c3-cookie-pouch.jpg' },
      ],
    },
    {
      key: 'coffee',
      step: '02',
      title: 'Artisan coffee',
      note: 'Indian roasters',
      refImg: 'assets/hamper/coffee-reference.jpg',
      refAlt: 'Coffee reference pack (Toffee Coffee Roasters pictured)',
      refCaption: 'Catalog reference pictured — Sleepy Owl or Blue Tokai packed per your choice.',
      options: [
        { code: 'Roast A', label: 'Sleepy Owl', icon: 'coffee' },
        { code: 'Roast B', label: 'Blue Tokai', icon: 'coffee' },
      ],
    },
    {
      key: 'choc',
      step: '03',
      title: 'Gourmet chocolate',
      note: 'Assortment confirmed pre-pack',
      options: [
        { code: 'G1', label: 'Square chocolate box', icon: 'chocSq', img: 'assets/hamper/g1-square-choc.jpg' },
        { code: 'G2', label: 'Long chocolate box', icon: 'chocLong', img: 'assets/hamper/g2-long-choc.jpg' },
      ],
    },
    {
      key: 'tech',
      step: '04',
      title: 'Tech pouch',
      note: 'Pouch only; electronics excluded',
      options: [
        { code: 'T1', label: 'Compartment tech organiser', icon: 'techOrg', img: 'assets/hamper/t1-tech-organiser.jpg' },
        { code: 'T2', label: 'Personalised tech pouch', icon: 'techPers', img: 'assets/hamper/t2-personalised-pouch.jpg' },
      ],
    },
    {
      key: 'desk',
      step: '05',
      title: 'Table & desk accessory',
      note: 'Final model matched to box',
      options: [
        { code: 'D1', label: 'Colourful planter', icon: 'planter', img: 'assets/hamper/d1-colourful-planter.jpg' },
        { code: 'D2', label: 'Lamp & pen holder', icon: 'lamp', img: 'assets/hamper/d2-lamp-pen-holder.jpg' },
        { code: 'D3', label: 'Gold-tone planter', icon: 'goldPot', img: 'assets/hamper/d3-gold-planter.jpg' },
        { code: 'D4', label: 'Classic desk clock', icon: 'clock', img: 'assets/hamper/d4-desk-clock.jpg' },
      ],
    },
    {
      key: 'style',
      step: '06',
      title: 'Hamper style',
      note: 'Presentation vessel',
      options: [
        { code: 'H1', label: 'Woven basket · black bow', icon: 'basket', img: 'assets/hamper/h1-woven-basket.jpg' },
        { code: 'H2', label: 'Kraft box · ivory ribbon', icon: 'kraft', img: 'assets/hamper/h2-kraft-box.jpg' },
        { code: 'H3', label: 'Rustic tray · jute ribbon', icon: 'tray', img: 'assets/hamper/h3-rustic-tray.jpg' },
        { code: 'H4', label: 'Pastel woven basket', icon: 'basket', img: 'assets/hamper/h4-pastel-basket.jpg' },
        { code: 'H5', label: 'Charcoal rope basket', icon: 'rope', img: 'assets/hamper/h5-charcoal-basket.jpg' },
        { code: 'H6', label: 'Structured handle hamper', icon: 'handle', img: 'assets/hamper/h6-handle-hamper.jpg' },
      ],
    },
  ];

  const OCCASIONS = [
    {
      tab: 'Congratulations',
      title: 'A milestone worth keeping',
      desc: 'Built around our included congratulations card, paired with Blue Tokai coffee, a personalised tech pouch, and crisp kraft-and-ivory wrapping.',
      steps: [
        'C1 Window box of freshly baked cookies',
        'Blue Tokai coffee + G1 Square chocolate box',
        'T2 Personalised tech pouch + D2 Lamp & pen holder in H2 Kraft box',
      ],
      preset: { cookies: 0, coffee: 1, choc: 0, tech: 1, desk: 1, style: 1 },
      sampleMsg: 'Congratulations on the new chapter — proud of everything ahead!',
    },
    {
      tab: 'Birthday',
      title: 'Sweet bites & a desk keepsake',
      desc: 'A reusable glass cookie jar, Sleepy Owl brew, and a vibrant planter or desk clock they will use long after the treats are gone.',
      steps: [
        'C2 Cookie jar + G2 Long gourmet chocolate box',
        'Sleepy Owl coffee + 4700 BC popcorn tin',
        'D1 Colourful planter inside H4 Pastel woven basket',
      ],
      preset: { cookies: 1, coffee: 0, choc: 1, tech: 0, desk: 0, style: 3 },
      sampleMsg: 'Wishing you the sweetest year ahead — happy birthday!',
    },
    {
      tab: 'Corporate gifting',
      title: 'Consistent onboarding & team boxes',
      desc: 'Order 5 to 200 identical hampers with compartment tech organisers and structured boxes — we keep every ribbon and card uniform.',
      steps: [
        'T1 Compartment tech organiser + D4 Classic desk clock',
        'Blue Tokai coffee + G1 Square chocolate box',
        'H6 Structured handle hamper with bulk quantity pricing check',
      ],
      preset: { cookies: 0, coffee: 1, choc: 0, tech: 0, desk: 3, style: 5 },
      sampleMsg: 'Welcome to the team — thrilled to have you with us!',
    },
    {
      tab: 'Festive table',
      title: 'Ready to unwrap and share',
      desc: 'Sweet, savoury, and chocolatey layers in a rustic jute-tied tray or woven basket ready for family living rooms.',
      steps: [
        'C3 Cookie pouch + G1 Square chocolate box',
        'D3 Gold-tone planter for festive tables',
        'H3 Rustic tray with jute ribbon + 4700 BC popcorn tin',
      ],
      preset: { cookies: 2, coffee: 0, choc: 0, tech: 1, desk: 2, style: 2 },
      sampleMsg: 'Warm wishes and sweet celebrations to you and your family.',
    },
    {
      tab: 'Thank you',
      title: 'Thoughtful, warm, unhurried',
      desc: 'A calm monochrome presentation with crunchy cookies, artisanal chocolate, and an understated woven or rope basket.',
      steps: [
        'C1 Window box + Sleepy Owl coffee',
        'G2 Long chocolate box + T1 Compartment tech organiser',
        'H1 Woven basket with black bow',
      ],
      preset: { cookies: 0, coffee: 0, choc: 1, tech: 0, desk: 2, style: 0 },
      sampleMsg: 'Thank you so much for your kindness and support!',
    },
  ];

  const MENU_SVG = {
    cookies: '<svg viewBox="0 0 120 90" width="130" height="98" aria-hidden="true"><circle cx="48" cy="48" r="24" fill="#d9a166" stroke="#241914" stroke-width="2.5"/><circle cx="75" cy="42" r="21" fill="#e6b77f" stroke="#241914" stroke-width="2.5"/><circle cx="42" cy="42" r="3.2" fill="#3a2216"/><circle cx="54" cy="54" r="3.5" fill="#3a2216"/><circle cx="38" cy="55" r="2.8" fill="#3a2216"/><circle cx="72" cy="36" r="3" fill="#3a2216"/><circle cx="82" cy="47" r="3.2" fill="#3a2216"/></svg>',
    cakes: '<svg viewBox="0 0 120 90" width="130" height="98" aria-hidden="true"><rect x="28" y="48" width="64" height="24" rx="5" fill="#f7e8ea" stroke="#241914" stroke-width="2.5"/><rect x="38" y="30" width="44" height="18" rx="4" fill="#f6c945" stroke="#241914" stroke-width="2.5"/><path d="M60 15v15" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/><path d="M60 9c3 3 3 6 0 7-3-1-3-4 0-7z" fill="#e58a3c" stroke="#241914" stroke-width="1.8"/></svg>',
    cupcakes: '<svg viewBox="0 0 120 90" width="130" height="98" aria-hidden="true"><path d="M40 48h40l-6 26H46l-6-26z" fill="#e9f0df" stroke="#241914" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 48c0-10 10-16 24-16s24 6 24 16H36z" fill="#6b3d2e" stroke="#241914" stroke-width="2.5"/><path d="M48 34c2-8 10-12 14-12 5 0 10 5 10 11" fill="none" stroke="#241914" stroke-width="2.5" stroke-linecap="round"/><circle cx="62" cy="19" r="4.5" fill="#c94a3c" stroke="#241914" stroke-width="2"/></svg>',
    kunafabar: '<svg viewBox="0 0 120 90" width="130" height="98" aria-hidden="true"><rect x="24" y="28" width="72" height="36" rx="8" fill="#4f2d1e" stroke="#241914" stroke-width="2.5"/><rect x="33" y="35" width="54" height="22" rx="4" fill="#b4cc7a" stroke="#241914" stroke-width="2"/><path d="M38 42h44M38 49h44" stroke="#7d9646" stroke-width="2" stroke-dasharray="5 3"/></svg>',
    mousse: '<svg viewBox="0 0 120 90" width="130" height="98" aria-hidden="true"><path d="M42 30h36l-4 42H46l-4-42z" fill="#fff" stroke="#241914" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 46h32l-1.5 13h-29L44 46z" fill="#6b3d2e"/><path d="M45 59h30l-1 13H46l-1-13z" fill="#c79b6d"/><path d="M43 36h34" stroke="#241914" stroke-width="2"/></svg>',
  };

  const MENU_ITEMS = [
    { name: 'Triple Chocolate Brownie', cat: 'signatures', tag: 'Bestseller', desc: 'Dense, fudgy, and crackle-topped. The one that sells out first.', img: 'assets/brownie.jpg' },
    { name: 'Chocolate Bomboloni', cat: 'signatures', tag: 'Filled warm', desc: 'Pillowy sugar-dusted brioche doughnut bursting with molten chocolate.', img: 'assets/bomboloni.jpg' },
    { name: 'Tiramisu', cat: 'signatures', tag: 'Signature cup', desc: 'Espresso-soaked layers, whipped mascarpone cream, and rich cocoa.', img: 'assets/tiramisu.jpg' },
    { name: 'Death by Kunafa', cat: 'signatures', tag: 'Chef favourite', desc: 'Crisp toasted kataifi and pistachio cream beneath smooth dark chocolate.', img: 'assets/kunafa.jpg' },
    { name: 'Matilda Cake Tub', cat: 'signatures', tag: 'Rich chocolate', desc: 'Deep moist chocolate sponge drenched in glossy warm fudge sauce.', img: 'assets/matilda.jpg' },
    { name: 'Banana Bread', cat: 'loaves', tag: 'Everyday loaf', desc: 'A moist loaf for slow mornings — the everyday one.', img: 'assets/banana-bread.jpg' },
    { name: 'Moist Loaves & Bundt Cakes', cat: 'loaves', tag: 'Everyday bakes', desc: 'Moist loaves and bundts for slow mornings.', img: 'assets/loaves-bundt.jpg' },
    { name: 'Small-Batch Cookies', cat: 'loaves', tag: 'Hamper staple', desc: 'Crunchy, fresh cookies made for sharing.', img: 'assets/cookies.jpg' },
    { name: 'Custom Celebration Cakes', cat: 'custom', tag: 'Made to order', desc: 'Bespoke cakes designed entirely around your story. Share your theme in order notes.', img: 'assets/custom-cakes.jpg' },
    { name: 'Cupcakes', cat: 'custom', tag: 'Party boxes', desc: 'Tiny treats for birthdays, dessert tables, and celebrations.', img: 'assets/cupcakes.jpg' },
    { name: 'Pistachio Kunafa Chocolate', cat: 'custom', tag: 'Gift-boxed', desc: 'Crisp kunafa and pistachio wrapped in smooth chocolate — the viral one.', img: 'assets/kunafa-chocolate.jpg' },
    { name: 'Classic Mousse Cups', cat: 'signatures', tag: 'Light & silky', desc: 'Silky, layered, and light — the elegant one.', img: 'assets/mousse-cups.jpg' },
  ];

  const EVENT_FORMATS = [
    { name: 'Live baking workshop', hint: 'Hands-on sessions for students, birthdays & teams' },
    { name: 'Dessert stall or pop-up', hint: 'College fests, markets & weekend community tables' },
    { name: 'Corporate dessert spread', hint: 'Office milestones, townhalls & festive snack bars' },
    { name: 'Celebration cakes and table', hint: 'Curated custom cake & mini dessert display' },
    { name: 'Beeehive Social weekend', hint: 'Intimate tasting & creative gathering in Kukatpally' },
  ];

  /* ---------- STATE ---------- */

  let selectedHamper = {};
  let menuCategory = 'all';
  let menuQuery = '';
  let bag = [];
  let db = null;
  let isAdmin = false;
  let adminFilter = 'All';
  let adminRows = { orders: [], events: [] };
  let unsubscribes = [];

  try {
    bag = JSON.parse(localStorage.getItem('bh_bag') || '[]');
  } catch {
    bag = [];
  }

  const readLocal = (key) => {
    try {
      return JSON.parse(localStorage.getItem('bh_' + key) || '[]');
    } catch {
      return [];
    }
  };

  const writeLocal = (key, value) => {
    try {
      localStorage.setItem('bh_' + key, JSON.stringify(value));
    } catch {
      /* ignore storage quota errors */
    }
  };

  const saveRecord = async (collection, doc) => {
    if (db) {
      try {
        await db.collection(collection).doc(doc.id).set(doc);
        return;
      } catch {
        /* fallback to localStorage */
      }
    }
    const list = readLocal(collection);
    list.push(doc);
    writeLocal(collection, list);
  };

  /* ---------- TOAST & BAG SYNC ---------- */

  const showToast = (msg) => {
    const region = $('#toast-region');
    region.textContent = '';
    const t = el('div', 'toast', msg);
    region.append(t);
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      if (region.contains(t)) t.remove();
    }, 2600);
  };

  const saveBag = () => {
    try {
      localStorage.setItem('bh_bag', JSON.stringify(bag));
    } catch {
      /* ignore */
    }
    const totalCount = bag.reduce((sum, item) => sum + item.q, 0);
    if ($('#bag-count')) $('#bag-count').textContent = String(totalCount);
    renderMenu();
  };

  /* ---------- DIALOG LIGHT-DISMISS FALLBACK ---------- */

  const wireDialogDismiss = (dialog) => {
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  };

  /* ---------- MOBILE DRAWER ---------- */

  const drawer = $('#mobile-drawer');
  wireDialogDismiss(drawer);
  const menuToggle = $('#menu-toggle');

  if (drawer && menuToggle) {
    menuToggle.addEventListener('click', () => {
      drawer.showModal();
      menuToggle.setAttribute('aria-expanded', 'true');
    });
    $('#drawer-close').addEventListener('click', () => drawer.close());
    drawer.addEventListener('close', () => menuToggle.setAttribute('aria-expanded', 'false'));
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => drawer.close());
    });
  }

  /* ---------- HERO INTENT SWITCHER ---------- */

  const setHeroIntent = (key) => {
    const data = HERO_INTENTS[key] || HERO_INTENTS.gifting;
    $('#hero-title').innerHTML = data.html;
    $('#hero-sub').textContent = data.sub;
    const pCta = $('#hero-primary-cta');
    pCta.textContent = data.primaryLabel;
    pCta.href = data.primaryHref;
    const sCta = $('#hero-secondary-cta');
    sCta.textContent = data.secondaryLabel;
    sCta.href = data.secondaryHref;
    document.querySelectorAll('.intent-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.intent === key));
    });
  };

  document.querySelectorAll('.intent-btn').forEach((btn) => {
    btn.addEventListener('click', () => setHeroIntent(btn.dataset.intent));
  });

  /* ---------- ACCESSIBLE TABS HELPER ---------- */

  const buildTabs = (tablistSel, panelId, items, getLabel, onSelect) => {
    const list = $(tablistSel);
    list.textContent = '';

    const activate = (index, shouldFocus = false) => {
      [...list.children].forEach((tab, idx) => {
        const active = idx === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        if (active && shouldFocus) tab.focus();
      });
      onSelect(items[index], index);
    };

    items.forEach((item, i) => {
      const btn = el('button', 'tab-btn', getLabel(item));
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-controls', panelId);
      btn.addEventListener('click', () => activate(i));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activate((i + 1) % items.length, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activate((i - 1 + items.length) % items.length, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activate(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activate(items.length - 1, true);
        }
      });
      list.append(btn);
    });

    activate(0);
  };

  if ($('#start-tablist')) buildTabs('#start-tablist', 'start-panel', START_PATHS, (x) => x.tab, (x) => {
    const panel = $('#start-panel');
    panel.textContent = '';

    const left = el('div', 'start-left');
    left.append(el('h3', null, x.title));
    const ul = el('ul', 'check-list');
    x.bullets.forEach((b) => ul.append(el('li', null, b)));
    left.append(ul);

    const right = el('div', 'start-right');
    const box = el('div', 'takeaway-box');
    box.append(el('strong', null, x.takeawayTitle), el('span', 'note', x.takeawayDesc));
    const cta = el('a', 'pill pill-honey', x.ctaLabel);
    cta.href = x.ctaHref;
    right.append(box, cta);

    panel.append(left, right);
  });

  let activeOccasion = OCCASIONS[0];
  if ($('#occasion-tablist')) buildTabs('#occasion-tablist', 'occasion-panel', OCCASIONS, (x) => x.tab, (x) => {
    activeOccasion = x;
    $('#occ-title').textContent = x.title;
    $('#occ-desc').textContent = x.desc;
    const steps = $('#occ-steps');
    steps.textContent = '';
    x.steps.forEach((s) => steps.append(el('li', null, s)));
  });

  if ($('#occ-apply')) $('#occ-apply').addEventListener('click', () => {
    selectedHamper = { ...activeOccasion.preset };
    const msgInput = $('#hamper-msg');
    if (!msgInput.value.trim()) {
      msgInput.value = activeOccasion.sampleMsg;
    }
    renderHamperBuilder();
    showToast(`${activeOccasion.tab} pairing loaded into hamper builder`);
    $('#hampers').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- INTERACTIVE HAMPER BUILDER ---------- */

  const updateHamperSummary = () => {
    const chosenCount = HAMPER_GROUPS.filter((g) => selectedHamper[g.key] != null).length;
    const allChosen = chosenCount === HAMPER_GROUPS.length;

    const heroStatus = $('#hero-status-text');
    const heroMeter = $('#hero-meter-fill');
    if (heroStatus) heroStatus.textContent = `${chosenCount} of ${HAMPER_GROUPS.length} hamper choices selected`;
    if (heroMeter) heroMeter.style.width = `${(chosenCount / HAMPER_GROUPS.length) * 100}%`;

    const barText = $('#builder-bar-text');
    if (barText) barText.textContent = allChosen ? `All ${HAMPER_GROUPS.length} chosen · ₹${CURRENCY.format(HAMPER_BUDGET)}` : `${chosenCount} of ${HAMPER_GROUPS.length} chosen`;

    const hex = $('#hex-progress');
    hex.textContent = '';
    hex.setAttribute('aria-label', `${chosenCount} of ${HAMPER_GROUPS.length} categories selected`);
    HAMPER_GROUPS.forEach((g) => {
      hex.append(el('span', selectedHamper[g.key] != null ? 'filled' : ''));
    });

    const list = $('#blueprint-list');
    list.textContent = '';
    HAMPER_GROUPS.forEach((g) => {
      const li = el('li');
      li.append(el('span', 'bp-key', g.title));
      const idx = selectedHamper[g.key];
      if (idx != null) {
        const opt = g.options[idx];
        li.append(el('span', 'bp-val', `${opt.code} · ${opt.label}`));
      } else {
        li.append(el('span', 'bp-val pending', 'Choose option'));
      }
      list.append(li);
    });

    const qty = Math.max(1, Math.min(200, parseInt($('#hamper-qty').value, 10) || 1));
    $('#hamper-estimate').textContent = `₹${CURRENCY.format(HAMPER_BUDGET * qty)}`;
    $('#hamper-add').disabled = !allChosen;
    $('#hamper-status-msg').textContent = allChosen
      ? `Ready · ${qty} × ₹${CURRENCY.format(HAMPER_BUDGET)} target`
      : `${HAMPER_GROUPS.length - chosenCount} choice${HAMPER_GROUPS.length - chosenCount === 1 ? '' : 's'} remaining`;
  };

  const renderHamperBuilder = () => {
    const container = $('#builder-groups');
    if (!container) return;
    container.textContent = '';

    HAMPER_GROUPS.forEach((group) => {
      const card = el('div', 'group-card');
      const head = el('div', 'group-head');
      const titleWrap = el('div', 'group-title');
      titleWrap.append(el('span', 'group-step', group.step), el('h3', null, group.title));
      head.append(titleWrap, el('span', 'note', group.note));

      const grid = el('div', 'option-grid');
      group.options.forEach((opt, idx) => {
        const btn = el('button', opt.img ? 'option-card has-img' : 'option-card');
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(selectedHamper[group.key] === idx));
        if (opt.img) {
          const thumb = el('span', 'option-thumb');
          const img = el('img');
          img.src = opt.img;
          img.alt = `${opt.code} ${opt.label} reference`;
          img.loading = 'lazy';
          thumb.append(img);
          const meta = el('span', 'option-meta');
          meta.append(el('span', 'option-code', opt.code), el('span', 'option-label', opt.label));
          btn.append(thumb, meta);
        } else {
          const iconWrap = el('span', 'option-icon');
          iconWrap.append(svgIcon(ICONS[opt.icon]));
          const meta = el('span', 'option-meta');
          meta.append(el('span', 'option-code', opt.code), el('span', 'option-label', opt.label));
          btn.append(iconWrap, meta);
        }
        btn.addEventListener('click', () => {
          selectedHamper[group.key] = idx;
          renderHamperBuilder();
        });
        grid.append(btn);
      });

      if (group.refImg) {
        const ref = el('div', 'group-ref');
        const refImg = el('img');
        refImg.src = group.refImg;
        refImg.alt = group.refAlt || '';
        refImg.loading = 'lazy';
        ref.append(refImg, el('span', 'note', group.refCaption));
        card.append(head, grid, ref);
      } else {
        card.append(head, grid);
      }
      container.append(card);
    });

    updateHamperSummary();
  };

  if ($('#qty-dec')) $('#qty-dec').addEventListener('click', () => {
    const inp = $('#hamper-qty');
    inp.value = String(Math.max(1, (parseInt(inp.value, 10) || 1) - 1));
    updateHamperSummary();
  });

  if ($('#qty-inc')) $('#qty-inc').addEventListener('click', () => {
    const inp = $('#hamper-qty');
    inp.value = String(Math.min(200, (parseInt(inp.value, 10) || 1) + 1));
    updateHamperSummary();
  });

  if ($('#hamper-qty')) $('#hamper-qty').addEventListener('input', updateHamperSummary);

  if ($('#hamper-reset')) $('#hamper-reset').addEventListener('click', () => {
    selectedHamper = {};
    $('#hamper-to').value = '';
    $('#hamper-msg').value = '';
    $('#hamper-qty').value = '1';
    renderHamperBuilder();
    showToast('Hamper selections cleared');
  });

  if ($('#hamper-add')) $('#hamper-add').addEventListener('click', () => {
    if (!HAMPER_GROUPS.every((g) => selectedHamper[g.key] != null)) return;
    const qty = Math.max(1, Math.min(200, parseInt($('#hamper-qty').value, 10) || 1));
    const itemsSummary = HAMPER_GROUPS.map((g) => {
      const opt = g.options[selectedHamper[g.key]];
      return `${opt.code}: ${opt.label}`;
    }).join(' · ');
    const recipient = $('#hamper-to').value.trim();
    const msg = $('#hamper-msg').value.trim();
    const extra = [recipient && `For: ${recipient}`, msg && `Card: "${msg}"`].filter(Boolean).join(' | ');
    const details = `${itemsSummary} + Card, 2 Pizza Coasters, 4700 BC Popcorn${extra ? ` | ${extra}` : ''}`;

    bag.push({ t: 'Curated Gift Hamper (₹2,500 target)', d: details, q: qty });
    saveBag();
    showToast('Curated hamper added to bag');
    openBag();
  });

  /* ---------- FROM THE OVEN MENU ---------- */

  const renderMenu = () => {
    const grid = $('#menu-grid');
    if (!grid) return;
    grid.textContent = '';

    const q = menuQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = menuCategory === 'all' || item.cat === menuCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    $('#menu-empty').hidden = filtered.length > 0;

    filtered.forEach((item) => {
      const card = el('article', 'menu-card');
      const media = el('div', 'menu-media');
      if (item.img) {
        const img = el('img');
        img.src = item.img;
        img.alt = item.name;
        img.width = 480;
        img.height = 360;
        img.loading = 'lazy';
        media.append(img);
      } else {
        media.innerHTML = MENU_SVG[item.svg];
      }

      const body = el('div', 'menu-body');
      body.append(el('span', 'menu-tag', item.tag), el('h3', null, item.name), el('p', null, item.desc));

      const foot = el('div', 'menu-foot');
      const inBag = bag.find((x) => x.t === item.name && !x.d);

      if (inBag) {
        const ctrl = el('div', 'inline-qty');
        const dec = el('button', null, '−');
        dec.type = 'button';
        dec.setAttribute('aria-label', `Remove one ${item.name}`);
        dec.addEventListener('click', () => {
          inBag.q -= 1;
          if (inBag.q < 1) bag = bag.filter((x) => x !== inBag);
          saveBag();
        });

        const count = el('span', null, String(inBag.q));
        const inc = el('button', null, '+');
        inc.type = 'button';
        inc.setAttribute('aria-label', `Add one more ${item.name}`);
        inc.addEventListener('click', () => {
          inBag.q += 1;
          saveBag();
        });

        ctrl.append(dec, count, inc);
        foot.append(ctrl, el('span', 'note', 'In bag'));
      } else {
        const addBtn = el('button', 'pill pill-cocoa pill-sm', 'Add to bag');
        addBtn.type = 'button';
        addBtn.addEventListener('click', () => {
          bag.push({ t: item.name, d: '', q: 1 });
          saveBag();
          showToast(`${item.name} added to bag`);
        });
        foot.append(addBtn);
      }

      body.append(foot);
      card.append(media, body);
      grid.append(card);
    });
  };

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      menuCategory = btn.dataset.cat;
      document.querySelectorAll('.filter-pill').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      renderMenu();
    });
  });

  if ($('#menu-search')) $('#menu-search').addEventListener('input', (e) => {
    menuQuery = e.target.value;
    renderMenu();
  });

  /* ---------- EVENTS & VALIDATION ---------- */

  const todayISO = new Date().toISOString().split('T')[0];
  const eventForm = $('#event-form');
  if (eventForm) {
  $('#ev-date').min = todayISO;

  const eventCardsWrap = $('#event-cards');
  const syncEventCards = (selectedName) => {
    eventCardsWrap.querySelectorAll('.event-option').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.format === selectedName));
    });
  };

  EVENT_FORMATS.forEach((fmt, idx) => {
    const btn = el('button', 'event-option');
    btn.type = 'button';
    btn.dataset.format = fmt.name;
    btn.setAttribute('aria-pressed', String(idx === 0));
    const textWrap = el('div');
    textWrap.append(el('strong', null, fmt.name), el('span', null, fmt.hint));
    btn.append(textWrap, svgIcon('<polyline points="9 6 15 12 9 18"/>'));
    btn.addEventListener('click', () => {
      $('#ev-kind').value = fmt.name;
      syncEventCards(fmt.name);
      $('#ev-date').focus();
    });
    eventCardsWrap.append(btn);
  });

  $('#ev-kind').addEventListener('change', (e) => syncEventCards(e.target.value));

  const evError = $('#ev-error');
  const evStatus = $('#ev-status');

  eventForm.addEventListener('input', () => {
    if (!evError.hidden) evError.hidden = true;
  });

  eventForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    evError.hidden = true;
    evStatus.hidden = true;

    const requiredFields = ['#ev-date', '#ev-name', '#ev-phone', '#ev-guests'];
    const firstInvalid = requiredFields
      .map((s) => $(s))
      .find((field) => !field.checkValidity() || !field.value.trim());

    if (firstInvalid) {
      evError.textContent = 'Please enter your event date, name, phone number, and approximate guest count.';
      evError.hidden = false;
      firstInvalid.focus();
      return;
    }

    const record = {
      id: 'e' + Date.now().toString(36),
      kind: 'event',
      type: $('#ev-kind').value,
      date: $('#ev-date').value,
      name: $('#ev-name').value.trim(),
      phone: $('#ev-phone').value.trim(),
      guests: $('#ev-guests').value.trim(),
      venue: $('#ev-venue').value.trim(),
      notes: $('#ev-notes').value.trim(),
      status: 'New',
      ts: Date.now(),
    };

    await saveRecord('events', record);

    const waText = `Hi Beeehive! Event request (${record.id}): ${record.type} on ${record.date} for ~${record.guests} guests${record.venue ? ` at ${record.venue}` : ''}. Contact: ${record.name} (${record.phone}).${record.notes ? ` Notes: ${record.notes}` : ''}`;

    eventForm.reset();
    syncEventCards($('#ev-kind').value);

    evStatus.textContent = '';
    evStatus.append(
      el('strong', null, `Request saved (Ref: ${record.id})`),
      el('span', null, `We will call ${record.phone} to confirm details.`),
    );
    const waLink = el('a', 'text-link', 'Also send details on WhatsApp');
    waLink.href = `https://wa.me/${WA}?text=${encodeURIComponent(waText)}`;
    waLink.target = '_blank';
    waLink.rel = 'noopener';
    evStatus.append(waLink);
    evStatus.hidden = false;
  });
  }

  /* ---------- BAG MODAL ---------- */

  const bagDialog = $('#bag-dialog');
  wireDialogDismiss(bagDialog);
  $('#bag-close').addEventListener('click', () => bagDialog.close());

  const drawBag = () => {
    const body = $('#bag-body');
    body.textContent = '';

    if (!bag.length) {
      body.append(
        el('p', 'note', 'Your bag is currently empty. Curate a ₹2,500 hamper or add small-batch bakes from the menu.'),
      );
      const jump = el('a', 'pill pill-honey pill-block', 'Browse menu & hampers');
      jump.href = 'hampers.html';
      jump.addEventListener('click', () => bagDialog.close());
      body.append(jump);
      return;
    }

    bag.forEach((item, idx) => {
      const row = el('div', 'bag-item');
      const info = el('div');
      info.append(el('strong', null, item.t));
      if (item.d) info.append(el('small', null, item.d));

      const qtyCtrl = el('div', 'inline-qty');
      const dec = el('button', null, '−');
      dec.type = 'button';
      dec.setAttribute('aria-label', `Decrease quantity of ${item.t}`);
      dec.addEventListener('click', () => {
        item.q -= 1;
        if (item.q < 1) bag.splice(idx, 1);
        saveBag();
        drawBag();
      });

      const count = el('span', null, String(item.q));
      const inc = el('button', null, '+');
      inc.type = 'button';
      inc.setAttribute('aria-label', `Increase quantity of ${item.t}`);
      inc.addEventListener('click', () => {
        item.q += 1;
        saveBag();
        drawBag();
      });

      qtyCtrl.append(dec, count, inc);
      row.append(info, qtyCtrl);
      body.append(row);
    });

    const form = el('form');
    form.noValidate = true;
    form.innerHTML = `
      <div class="field-row">
        <div class="field">
          <label for="ord-name">Your name <span aria-hidden="true">*</span></label>
          <input id="ord-name" type="text" required autocomplete="name">
        </div>
        <div class="field">
          <label for="ord-phone">Phone number <span aria-hidden="true">*</span></label>
          <input id="ord-phone" type="tel" required autocomplete="tel" inputmode="tel">
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="ord-mode">Fulfillment</label>
          <select id="ord-mode">
            <option value="Delivery in Hyderabad">Delivery in Hyderabad</option>
            <option value="Pickup at Shanthi Nagar, Kukatpally">Pickup at Shanthi Nagar, Kukatpally</option>
          </select>
        </div>
        <div class="field">
          <label for="ord-date">Needed on <span aria-hidden="true">*</span></label>
          <input id="ord-date" type="date" min="${todayISO}" required>
        </div>
      </div>
      <div class="field" id="ord-addr-wrap">
        <label for="ord-addr">Delivery address</label>
        <textarea id="ord-addr" rows="2" autocomplete="street-address" placeholder="Flat, street, landmark in Hyderabad"></textarea>
      </div>
      <div class="field">
        <label for="ord-notes">Notes, swaps or allergies</label>
        <textarea id="ord-notes" rows="2" placeholder="Eggless preference, flavour notes, ribbon swaps…"></textarea>
      </div>
      <p class="form-error" id="ord-error" role="alert" hidden></p>
      <button class="pill pill-cocoa pill-block" type="submit">Place order</button>
      <p class="note" style="margin-top:8px">Final flavours, hamper sizes, and payment are confirmed with you on WhatsApp.</p>
    `;

    const modeSel = $('#ord-mode', form);
    const addrWrap = $('#ord-addr-wrap', form);
    modeSel.addEventListener('change', () => {
      addrWrap.hidden = modeSel.value.startsWith('Pickup');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = $('#ord-error', form);
      err.hidden = true;

      const req = ['#ord-name', '#ord-phone', '#ord-date'].map((s) => $(s, form));
      const bad = req.find((f) => !f.checkValidity() || !f.value.trim());
      if (bad) {
        err.textContent = 'Please fill in your name, phone number, and the date needed.';
        err.hidden = false;
        bad.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;

      const order = {
        id: 'o' + Date.now().toString(36),
        kind: 'order',
        name: $('#ord-name', form).value.trim(),
        phone: $('#ord-phone', form).value.trim(),
        mode: modeSel.value,
        address: addrWrap.hidden ? '' : $('#ord-addr', form).value.trim(),
        date: $('#ord-date', form).value,
        notes: $('#ord-notes', form).value.trim(),
        items: bag.map((x) => ({ t: x.t, d: x.d, q: x.q })),
        status: 'New',
        ts: Date.now(),
      };

      await saveRecord('orders', order);

      const summary = order.items
        .map((i) => `${i.q} x ${i.t}${i.d ? ` (${i.d})` : ''}`)
        .join('\n');
      const waMsg = `Hi Beeehive, I placed order ${order.id} for ${order.date} (${order.mode}${order.address ? `: ${order.address}` : ''}):\n${summary}${order.notes ? `\nNotes: ${order.notes}` : ''}`;

      bag = [];
      saveBag();
      body.textContent = '';
      body.append(
        el('h3', null, 'Order received'),
        el('p', null, `Thank you, ${order.name}. Your order reference is ${order.id}.`),
        el('p', 'note', 'Tap below to open this exact order summary in WhatsApp so we can confirm details together.'),
      );

      const waBtn = el('a', 'pill pill-honey pill-block', 'Send details on WhatsApp');
      waBtn.href = `https://wa.me/${WA}?text=${encodeURIComponent(waMsg)}`;
      waBtn.target = '_blank';
      waBtn.rel = 'noopener';
      body.append(waBtn);
    });

    body.append(form);
  };

  const openBag = () => {
    drawBag();
    if (!bagDialog.open) bagDialog.showModal();
  };

  $('#bag-trigger').addEventListener('click', openBag);

  /* ---------- ASK THE CHEFS MODAL ---------- */

  const askDialog = $('#ask-dialog');
  wireDialogDismiss(askDialog);
  const askTrigger = $('#ask-trigger');
  const askClose = $('#ask-close');
  const askInput = $('#ask-input');
  if (askTrigger && askDialog) askTrigger.addEventListener('click', () => askDialog.showModal());
  if (askClose && askDialog) askClose.addEventListener('click', () => askDialog.close());
  if (askInput) askInput.addEventListener('input', (e) => {
    const q = e.target.value.trim() || 'Hi Beeehive!';
    const askWhatsapp = $('#ask-whatsapp');
    if (askWhatsapp) askWhatsapp.href = `https://wa.me/${WA}?text=${encodeURIComponent(q)}`;
  });

  /* ---------- OWNER CONSOLE (#admin) ---------- */

  const STATUSES = ['New', 'Confirmed', 'Ready', 'Done', 'Cancelled'];

  const renderAdmin = () => {
    const filters = $('#admin-filters');
    filters.textContent = '';
    ['All', ...STATUSES].forEach((status) => {
      const btn = el('button', 'filter-pill', status);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(adminFilter === status));
      btn.addEventListener('click', () => {
        adminFilter = status;
        renderAdmin();
      });
      filters.append(btn);
    });

    const list = $('#admin-list');
    list.textContent = '';
    const merged = [...adminRows.orders, ...adminRows.events]
      .filter((r) => adminFilter === 'All' || r.status === adminFilter)
      .sort((a, b) => b.ts - a.ts);

    if (!merged.length) {
      list.append(el('p', 'note', 'No orders or event requests match this filter yet.'));
      return;
    }

    merged.forEach((row) => {
      const card = el('article', 'order-card');
      const head = el('div', 'order-head');
      head.append(
        el('h3', null, `${row.kind === 'order' ? 'Order' : 'Booking'} ${row.id}`),
        el('span', `status-badge ${row.status}`, row.status),
      );

      card.append(head, el('p', 'note', `${new Date(row.ts).toLocaleString()} · ${row.name} · ${row.phone}`));

      if (row.kind === 'order') {
        card.append(el('p', null, `${row.mode}${row.address ? `: ${row.address}` : ''} · needed ${row.date}`));
        const ul = el('ul');
        ul.style.paddingLeft = '18px';
        row.items.forEach((item) => ul.append(el('li', null, `${item.q} × ${item.t}${item.d ? ` — ${item.d}` : ''}`)));
        card.append(ul);
      } else {
        card.append(el('p', null, `${row.type} · ${row.date} · ${row.guests} guests${row.venue ? ` · ${row.venue}` : ''}`));
      }

      if (row.notes) card.append(el('p', 'note', `Notes: ${row.notes}`));

      const controls = el('div', 'order-controls');
      const select = el('select');
      select.setAttribute('aria-label', `Update status for ${row.id}`);
      STATUSES.forEach((st) => {
        const opt = el('option', null, st);
        if (st === row.status) opt.selected = true;
        select.append(opt);
      });

      select.addEventListener('change', async () => {
        const col = row.kind === 'order' ? 'orders' : 'events';
        if (db && isAdmin) {
          await db.collection(col).doc(row.id).update({ status: select.value });
        } else {
          const saved = readLocal(col);
          saved.forEach((item) => {
            if (item.id === row.id) item.status = select.value;
          });
          writeLocal(col, saved);
          row.status = select.value;
          renderAdmin();
        }
      });

      const wa = el('a', 'pill pill-honey pill-sm', 'Message on WhatsApp');
      const digits = (row.phone || '').replace(/\D/g, '').slice(-10);
      wa.href = `https://wa.me/91${digits}?text=${encodeURIComponent(`Hi ${row.name}, this is Beeehive regarding ${row.id}.`)}`;
      wa.target = '_blank';
      wa.rel = 'noopener';

      controls.append(select, wa);
      card.append(controls);
      list.append(card);
    });
  };

  const handleRoute = () => {
    unsubscribes.forEach((fn) => fn());
    unsubscribes = [];

    const showAdmin = document.body.dataset.page === 'admin' || location.hash === '#admin';
    const main = $('#main-content');
    const footer = $('.bh-footer');
    const admin = $('#admin');
    if (main) main.hidden = showAdmin;
    if (footer) footer.hidden = showAdmin;
    if (admin) admin.hidden = !showAdmin;

    if (!showAdmin) return;
    window.scrollTo(0, 0);

    const src = $('#admin-source');
    if (db && isAdmin) {
      src.textContent = 'Synced live from shared database.';
      ['orders', 'events'].forEach((col) => {
        unsubscribes.push(
          db.collection(col).onSnapshot(
            (snap) => {
              adminRows[col] = snap.docs.map((d) => d.data());
              renderAdmin();
            },
            () => {
              src.textContent = 'Could not load shared orders.';
            },
          ),
        );
      });
    } else {
      src.textContent = 'Showing orders and event enquiries saved in this browser.';
      adminRows = { orders: readLocal('orders'), events: readLocal('events') };
      renderAdmin();
    }
  };

  const init = async () => {
    try {
      if (window.claude) {
        db = await claude.use('db');
        const user = await claude.use('user');
        isAdmin = user ? await user.canEdit() : false;
      }
    } catch {
      db = null;
    }

    if ($('#builder-groups')) renderHamperBuilder();
    saveBag();
    handleRoute();
  };

  window.addEventListener('hashchange', handleRoute);
  init();
})();
