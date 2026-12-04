/* ====== CENTRAL CONFIGURABLE WEDDING DATA ====== */
const C = {
  groom: "Shresth Kumar",
  gParents: "Smt. Sunita Devi & Sri Rajeshwar Kumar, Vasant Kunj, New Delhi",
  bride: "Shreya Singh",
  bParents: "Late Smt. Sapna Devi & Late Sri Anand Kumar, Dwarka, New Delhi",

  /* CONFIRMED: Tilak Ceremony from your original invitation */
  tilak: {
    confirmed: true,
    date: "2027-03-14T14:00:00",
    day: "Sunday",
    dd: "14",
    month: "March",
    year: "2027",
    time: "Tilak Ceremony at 2:00 PM"
  },

  /* WEDDING DATE & MUHURAT (Client Showcase Data) */
  wedding: {
    confirmed: true,
    date: "2027-04-24T20:15:00",
    day: "Saturday",
    dd: "24",
    month: "April",
    year: "2027",
    muhurat: "Pheras at 8:15 PM"
  },

  venue: "Shagun Vatika, Vasant Kunj",
  address: "Sector B, Pocket 7, Vasant Kunj, New Delhi 110070",
  maps: "https://www.google.com/maps/search/?api=1&query=Vasant+Kunj+New+Delhi+110070",
  closing: "With blessings, the Kumar & Singh families",

  /* WHATSAPP RSVP NUMBER */
  rsvp: "919811000000",

  /* CONFIRMED FAMILY NAMES */
  family: [
    {
      t: "Eagerly awaiting you",
      n: "Vikram Kumar, Amitesh Kumar, Saurabh Kumar, Siddharth Kumar, Aarav Kumar, Vivaan Kumar"
    },
    {
      t: "On behalf of the bride's family",
      n: "Atharv Singh, Srishti Singh & the Singh family, Dwarka, New Delhi"
    },
    {
      t: "Welcoming you",
      n: "Rajeshwar Kumar & family, Vasant Kunj, New Delhi"
    }
  ],

  /* RECEPTION DETAILS */
  reception: {
    confirmed: true,
    date: "Sunday, 25 April 2027",
    time: "8:00 PM onwards · Dinner & Live Music",
    place: "The Grand Imperial Ballroom, Chanakyapuri, New Delhi",
    dress: "Dress Code: Royal Formals, Sarees & Bandhgala"
  },

  /* PLAYLIST: 2 ACTUAL UPLOADED HINDI SONGS + 13 CONFIGURABLE SLOTS */
  playlist: [
    {
      title: "Ram Siya Ram – Mere Ghar Ram Aaye Hai",
      src: "assets/audio/ram-siya-ram.mp3",
      playable: true
    },
    {
      title: "Dulhe Ki Behen Brigade",
      src: "assets/audio/dulhe-ki-behen-brigade.mp3",
      playable: true
    },
    ...Array.from({ length: 13 }, (_, i) => ({
      title: `Add Your Song (Slot ${i + 3})`,
      src: "",
      playable: false
    }))
  ],

  /* ALL 7 INTERACTIVE EVENTS (Complete New Delhi Showcase Schedule) */
  events: [
    {
      id: "tilak",
      theme: "wedding",
      confirmed: true,
      statusLabel: "17 Apr · 2:00 PM",
      name: "Tilak Ceremony",
      hindiName: "तिलक समारोह",
      icon: "🪔",
      image: "assets/images/wedding/tilak-ceremony.svg",
      date: "17 April 2027",
      day: "Saturday",
      startTime: "2:00 PM",
      endTime: "6:00 PM",
      venue: "Shagun Vatika, Vasant Kunj",
      address: "Sector B, Pocket 7, Vasant Kunj, New Delhi 110070",
      maps: "https://www.google.com/maps/search/?api=1&query=Vasant+Kunj+New+Delhi+110070",
      dressCode: "Traditional Indian Wear",
      instructions: "Please join us with your family for traditional rituals and blessings.",
      inviteMsg: "Sri Rajeshwar Kumar & Smt. Sunita Devi warmly invite you to bless Shresth Kumar at the Tilak Ceremony.",
      description: "The sacred Tilak ceremony marking the formal beginning of our wedding festivities with Vedic mantras, blessings, and family warmth."
    },
    {
      id: "haldi",
      theme: "haldi",
      confirmed: true,
      statusLabel: "22 Apr · 10:30 AM",
      name: "Haldi Ceremony",
      hindiName: "हल्दी उत्सव",
      icon: "🌼",
      image: "assets/images/haldi/haldi-ceremony.svg",
      date: "22 April 2027",
      day: "Thursday",
      startTime: "10:30 AM",
      endTime: "1:30 PM",
      venue: "Marigold Courtyard, Vasant Kunj",
      address: "Sector B, Pocket 7, Vasant Kunj, New Delhi 110070",
      maps: "https://www.google.com/maps/search/?api=1&query=Vasant+Kunj+New+Delhi+110070",
      dressCode: "Yellow & Marigold Attire",
      instructions: "Wear comfortable yellow ethnic outfits for playful turmeric & flower showers.",
      inviteMsg: "Join us for a joyful morning of turmeric blessings, folk songs, and marigold petals.",
      description: "A vibrant sun-kissed celebration filled with auspicious haldi, marigold garlands, and traditional dholak melodies."
    },
    {
      id: "mehendi",
      theme: "mehendi",
      confirmed: true,
      statusLabel: "23 Apr · 1:00 PM",
      name: "Mehendi Ceremony",
      hindiName: "मेहंदी की रस्म",
      icon: "🌿",
      image: "assets/images/mehendi/mehendi-ceremony.svg",
      date: "23 April 2027",
      day: "Friday",
      startTime: "1:00 PM",
      endTime: "5:00 PM",
      venue: "Emerald Lawns, Chattarpur",
      address: "Chattarpur Mandir Road, New Delhi 110074",
      maps: "https://www.google.com/maps/search/?api=1&query=Chattarpur+New+Delhi+110074",
      dressCode: "Emerald Green & Floral",
      instructions: "Henna artists, floral bangles, and festive refreshments await.",
      inviteMsg: "Celebrate love and artistry as intricate henna patterns adorn the hands of family and friends.",
      description: "An afternoon of lush greenery, traditional henna artistry, folk music, and cheerful laughter."
    },
    {
      id: "sangeet",
      theme: "sangeet",
      confirmed: true,
      statusLabel: "23 Apr · 7:30 PM",
      name: "Sangeet Night",
      hindiName: "संगीत संध्या",
      icon: "💃",
      image: "assets/images/sangeet/sangeet-night.svg",
      date: "23 April 2027",
      day: "Friday",
      startTime: "7:30 PM",
      endTime: "11:30 PM",
      venue: "Royal Darbar Hall, Mehrauli",
      address: "Ambawatta One Complex, Mehrauli, New Delhi 110030",
      maps: "https://www.google.com/maps/search/?api=1&query=Mehrauli+New+Delhi+110030",
      dressCode: "Indo-Western · Purple & Gold",
      instructions: "Bring your dancing shoes for family performances and DJ night.",
      inviteMsg: "An unforgettable evening of music, dance, and shimmering lights celebrating Shresth & Shreya.",
      description: "A dazzling musical night with choreographed family dances, festive beats, and royal dinner."
    },
    {
      id: "baraat",
      theme: "baraat",
      confirmed: true,
      statusLabel: "24 Apr · 6:30 PM",
      name: "Royal Baraat",
      hindiName: "शुभ बारात आगमन",
      icon: "🐎",
      image: "assets/images/baraat/baraat-procession.svg",
      date: "24 April 2027",
      day: "Saturday",
      startTime: "6:30 PM",
      endTime: "8:00 PM",
      venue: "Shagun Vatika Grand Gate",
      address: "Sector B, Pocket 7, Vasant Kunj, New Delhi 110070",
      maps: "https://www.google.com/maps/search/?api=1&query=Vasant+Kunj+New+Delhi+110070",
      dressCode: "Festive Red, Maroon & Gold",
      instructions: "Assemble at the Grand Gate for the groom's royal procession with band and dhol.",
      inviteMsg: "Dance alongside the groom's grand procession as we march joyfully toward the wedding mandap.",
      description: "A spirited, colourful wedding procession accompanied by traditional bands, dhol beats, and warm welcomes."
    },
    {
      id: "pheras",
      theme: "wedding",
      confirmed: true,
      statusLabel: "24 Apr · 8:15 PM",
      name: "Wedding & Pheras",
      hindiName: "शुभ विवाह एवं फेरे",
      icon: "🔥",
      image: "assets/images/wedding/pheras-mandap.jpg",
      date: "24 April 2027",
      day: "Saturday",
      startTime: "8:15 PM",
      endTime: "11:45 PM",
      venue: "The Royal Mandap, Shagun Vatika",
      address: "Sector B, Pocket 7, Vasant Kunj, New Delhi 110070",
      maps: "https://www.google.com/maps/search/?api=1&query=Vasant+Kunj+New+Delhi+110070",
      dressCode: "Traditional Silk Sarees & Sherwani",
      instructions: "Your blessings around the sacred fire are our greatest gift.",
      inviteMsg: "Witness Shresth & Shreya take seven sacred vows of love, respect, and lifelong companionship.",
      description: "Under a floral mandap illuminated by sacred fire and Vedic chants, two souls unite for eternity."
    },
    {
      id: "reception",
      theme: "reception",
      confirmed: true,
      statusLabel: "25 Apr · 8:00 PM",
      name: "Grand Reception",
      hindiName: "भव्य स्वागत समारोह",
      icon: "🥂",
      image: "assets/images/reception/grand-reception.jpg",
      date: "25 April 2027",
      day: "Sunday",
      startTime: "8:00 PM Onwards",
      endTime: "11:30 PM",
      venue: "The Grand Imperial Ballroom",
      address: "Chanakyapuri Diplomatic Enclave, New Delhi 110021",
      maps: "https://www.google.com/maps/search/?api=1&query=Chanakyapuri+New+Delhi+110021",
      dressCode: "Royal Formal · Burgundy & Gold",
      instructions: "Join the newlyweds for dinner, blessings, and photographs.",
      inviteMsg: "We look forward to hosting you for a royal evening of celebration and feast.",
      description: "An opulent evening celebrating the newlywed couple with candlelight, music, and a grand banquet."
    }
  ]
};
/* ================================================= */

const $ = (id) => document.getElementById(id);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let toastTimer = null;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2200);
}

/* Populate Static & Confirmed Info */
document.title = `${C.groom} & ${C.bride} · Royal Wedding Invitation`;
$('gS').textContent = 'Son of';
$('gP').textContent = C.gParents;
$('bS').textContent = 'Daughter of';
$('bP').textContent = C.bParents;

$('p2Groom').textContent = C.groom;
$('p2GParents').textContent = C.gParents;
$('p2Bride').textContent = C.bride;
$('p2BParents').textContent = C.bParents;
$('p4Venue').textContent = C.venue;
$('p4Addr').textContent = C.address;
$('p4Close').textContent = C.closing;

const isWeddingConfirmed = Boolean(C.wedding.confirmed && C.wedding.date);
if (isWeddingConfirmed) {
  $('sdBadge').textContent = 'Shubh Vivaah';
  $('sdDay').textContent = C.wedding.day;
  $('sdD').textContent = C.wedding.dd;
  $('sdM').textContent = C.wedding.month;
  $('sdY').textContent = C.wedding.year;
  $('sdP').textContent = `${C.wedding.muhurat} · ${C.venue}`;
} else {
  $('sdBadge').textContent = 'Shubh Vivaah';
  $('sdDay').textContent = 'Wedding Ceremony';
  $('sdD').textContent = 'TBA';
  $('sdM').textContent = 'Date Coming Soon';
  $('sdY').textContent = 'New Delhi';
  $('sdP').textContent = `${C.venue}, New Delhi`;
}

$('fam').innerHTML = C.family.map((g) => `<div class="fam-group"><h3>${g.t}</h3><p>${g.n}</p></div>`).join('');
$('patrikaFam').innerHTML = C.family.map((g) => `<div class="patrika-fam-item"><strong>${g.t}</strong><span>${g.n}</span></div>`).join('');

if (C.reception.confirmed && (C.reception.date || C.reception.place)) {
  $('rDate').textContent = C.reception.date;
  $('rInfo').innerHTML = [C.reception.time, C.reception.place].filter(Boolean).join('<br>');
  $('rDress').textContent = C.reception.dress;
} else {
  $('rDate').textContent = 'Date & Venue Coming Soon';
  $('rInfo').textContent = 'Reception details will be announced soon. We look forward to celebrating with you.';
  $('rDress').textContent = 'Details to be updated';
}

$('vN').textContent = C.venue;
$('mapPinName').textContent = C.venue;
$('vA').textContent = C.address;
$('mapA').href = C.maps;
$('dir').href = C.maps;
$('close').textContent = C.closing;

const rsvpBtn = $('rsvp');
const cleanRsvp = (C.rsvp || '').replace(/\D/g, '');
if (cleanRsvp) {
  rsvpBtn.href = `https://wa.me/${cleanRsvp}?text=${encodeURIComponent(`Hello! We will join ${C.groom} & ${C.bride}'s wedding celebrations.`)}`;
} else {
  rsvpBtn.href = '#rsvpSec';
  rsvpBtn.removeAttribute('target');
  rsvpBtn.setAttribute('aria-disabled', 'true');
  rsvpBtn.addEventListener('click', (e) => {
    e.preventDefault();
    toast('WhatsApp RSVP number will be updated soon');
  });
}

$('cp').addEventListener('click', () => {
  const fullAddr = `${C.venue}, ${C.address}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(fullAddr).then(
      () => toast('Address copied to clipboard'),
      () => toast('Could not copy address')
    );
  } else {
    toast('Could not copy address');
  }
});

/* ===== FOUR-PAGE WEDDING INVITATION ===== */
let currentPage = 0;
const pages = [...document.querySelectorAll('.patrika-page')];
const tabs = [...document.querySelectorAll('.ptab')];

function showPatrikaPage(idx) {
  currentPage = (idx + pages.length) % pages.length;
  pages.forEach((p, i) => p.classList.toggle('active', i === currentPage));
  tabs.forEach((t, i) => {
    const active = i === currentPage;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  $('pageCounter').textContent = `${currentPage + 1} / ${pages.length}`;
}

tabs.forEach((t) => t.addEventListener('click', () => showPatrikaPage(Number(t.dataset.page))));
$('prevPage').addEventListener('click', () => showPatrikaPage(currentPage - 1));
$('nextPage').addEventListener('click', () => showPatrikaPage(currentPage + 1));

let patStartX = 0;
const patVp = $('patrikaViewport');
patVp.addEventListener('pointerdown', (e) => { patStartX = e.clientX; });
patVp.addEventListener('pointerup', (e) => {
  const dx = e.clientX - patStartX;
  if (Math.abs(dx) > 48) showPatrikaPage(dx < 0 ? currentPage + 1 : currentPage - 1);
});

/* ===== 7 INTERACTIVE EVENT CARDS & MODAL ===== */
$('ev').innerHTML = C.events
  .map(
    (ev, idx) => `<article class="ev-card" data-theme="${ev.theme}" data-idx="${idx}" role="button" tabindex="0" aria-label="View details for ${ev.name}">
      <div class="ev-media">
        <img src="${ev.image}" alt="${ev.name}" loading="lazy">
        <div class="ev-media-overlay" aria-hidden="true"></div>
        <span class="ev-status">${ev.statusLabel}</span>
        <div class="ev-badge-icon" aria-hidden="true">${ev.icon}</div>
      </div>
      <div class="ev-body">
        <div class="ev-hindi" lang="hi">${ev.hindiName}</div>
        <h3>${ev.name}</h3>
        <div class="ev-meta">${ev.date} · ${ev.startTime}<br>${ev.venue}</div>
        <div class="ev-cta"><span>Click to explore</span><span aria-hidden="true">→</span></div>
      </div>
    </article>`
  )
  .join('');

const eventModal = $('eventModal');
let savedScrollY = 0;
let lastFocusedCard = null;

function openEventModal(idx, triggerEl = null) {
  const ev = C.events[idx];
  if (!ev) return;
  savedScrollY = window.scrollY;
  lastFocusedCard = triggerEl || document.activeElement;
  $('emImg').src = ev.image;
  $('emImg').alt = ev.name;
  $('emStatus').textContent = ev.statusLabel;
  $('emHindi').textContent = ev.hindiName;
  $('emTitle').textContent = ev.name;
  $('emDesc').textContent = ev.description;
  $('emDate').textContent = `${ev.date} (${ev.day})`;
  $('emTime').textContent = `${ev.startTime} – ${ev.endTime}`;
  $('emVenue').textContent = ev.venue;
  $('emAddress').textContent = ev.address;
  $('emDress').textContent = ev.dressCode;
  $('emInst').textContent = ev.instructions;
  $('emInvite').textContent = ev.inviteMsg;

  const mapBtn = $('emMapBtn');
  if (ev.maps) {
    mapBtn.href = ev.maps;
    mapBtn.hidden = false;
  } else {
    mapBtn.hidden = true;
  }

  eventModal.hidden = false;
  document.body.classList.add('modal-open');
  $('emClose').focus({ preventScroll: true });
}

function closeEventModal() {
  eventModal.hidden = true;
  document.body.classList.remove('modal-open');
  window.scrollTo({ top: savedScrollY, behavior: 'instant' });
  if (lastFocusedCard && typeof lastFocusedCard.focus === 'function') {
    lastFocusedCard.focus({ preventScroll: true });
  }
}

document.querySelectorAll('.ev-card').forEach((card) => {
  card.addEventListener('click', () => openEventModal(Number(card.dataset.idx), card));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEventModal(Number(card.dataset.idx), card);
    }
  });
});

$('emClose').addEventListener('click', closeEventModal);
$('emCloseBtn').addEventListener('click', closeEventModal);
eventModal.addEventListener('click', (e) => { if (e.target === eventModal) closeEventModal(); });

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !eventModal.hidden) closeEventModal();
});

/* ===== GLOBAL CLICK / TAP FLOWER BURST EFFECT ===== */
const burstSymbols = ['🌸', '🌹', '🌺', '🌼', '✨'];
let lastBurstTime = 0;

function spawnClickFlowers(x, y) {
  if (prefersReducedMotion) return;
  const now = performance.now();
  if (now - lastBurstTime < 90) return;
  lastBurstTime = now;

  const count = window.innerWidth < 480 ? 8 : 11;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'click-petal';
    p.textContent = burstSymbols[i % burstSymbols.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 34 + Math.random() * 52;
    p.style.left = `${x - 8}px`;
    p.style.top = `${y - 8}px`;
    p.style.fontSize = `${13 + Math.random() * 8}px`;
    p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--ty', `${Math.sin(angle) * dist - 18}px`);
    p.style.setProperty('--rot', `${(Math.random() * 240 - 120).toFixed(0)}deg`);
    p.style.setProperty('--dur', `${0.95 + Math.random() * 0.45}s`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  }
}

document.addEventListener(
  'pointerdown',
  (e) => {
    if (e.button > 0) return;
    spawnClickFlowers(e.clientX, e.clientY);
  },
  { passive: true }
);

/* ===== AMBIENT PETALS & PARALLAX ===== */
function petals(count, cols, em) {
  if (prefersReducedMotion) return;
  const actualCount = window.innerWidth < 480 ? Math.ceil(count * 0.65) : count;
  for (let i = 0; i < actualCount; i++) {
    const p = document.createElement('div');
    p.className = 'pet';
    if (em) p.textContent = em[i % em.length];
    else { p.style.width = '8px'; p.style.height = '12px'; p.style.background = cols[i % cols.length]; }
    p.style.left = `${Math.random() * 100}vw`;
    p.style.fontSize = `${14 + Math.random() * 10}px`;
    p.style.setProperty('--dx', `${Math.random() * 140 - 70}px`);
    p.style.animationDuration = `${4 + Math.random() * 3.5}s`;
    p.style.animationDelay = `${Math.random() * 1.2}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 9000);
  }
}

if (!prefersReducedMotion) {
  const roses = [...document.querySelectorAll('.rose')];
  const garlands = [...document.querySelectorAll('.garland')];
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        roses.forEach((r, i) => { r.style.translate = `0 ${(i % 2 ? -1 : 1) * y * 0.05}px`; });
        garlands.forEach((g, i) => { g.style.rotate = `${Math.sin(y / 90 + i) * 5}deg`; });
        ticking = false;
      });
    },
    { passive: true }
  );
}

/* Scroll Reveal */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll('.r').forEach((el) => io.observe(el));

/* Typing */
function typeText(el, text, speed = 100) {
  if (prefersReducedMotion) { el.textContent = text; return Promise.resolve(); }
  return new Promise((resolve) => {
    let i = 0;
    const graphemes = window.Intl && Intl.Segmenter
      ? [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(text)].map((x) => x.segment)
      : [...text];
    const iv = setInterval(() => {
      el.textContent = graphemes.slice(0, ++i).join('');
      if (i >= graphemes.length) { clearInterval(iv); resolve(); }
    }, speed);
  });
}

/* Save the Date Tassel */
const paper = $('paper');
const tas = $('tas');
const fin = $('finger');
const MAX_H = 304;
const MIN_H = 24;
let currentH = MIN_H;
let revealed = false;
let startY = 0;
let startH = MIN_H;
let draggingTassel = false;

function setScrollHeight(h, animate) {
  currentH = Math.max(MIN_H, Math.min(MAX_H, h));
  paper.style.transition = animate ? 'height 0.9s cubic-bezier(0.3, 0.7, 0.2, 1)' : 'none';
  paper.style.height = `${currentH}px`;
}

function revealSaveDate() {
  if (revealed) return;
  revealed = true;
  setScrollHeight(MAX_H, true);
  paper.setAttribute('aria-hidden', 'false');
  fin.style.display = 'none';
  $('capt').style.display = 'none';
  setTimeout(() => {
    petals(28, ['#8B1933', '#E7C36F', '#570B18', '#EFC6C8', '#C69A45']);
    petals(12, null, ['🌸', '🌺']);
    $('cd').style.display = 'block';
  }, prefersReducedMotion ? 50 : 750);
}

tas.addEventListener('pointerdown', (e) => {
  if (revealed) return;
  draggingTassel = true;
  startY = e.clientY;
  startH = currentH;
  tas.setPointerCapture(e.pointerId);
  fin.style.display = 'none';
});
tas.addEventListener('pointermove', (e) => {
  if (draggingTassel && !revealed) setScrollHeight(startH + (e.clientY - startY), false);
});
const finishDrag = (e) => {
  if (!draggingTassel) return;
  draggingTassel = false;
  if (currentH > 130 || Math.abs(e.clientY - startY) < 8) revealSaveDate();
  else setScrollHeight(MIN_H, true);
};
tas.addEventListener('pointerup', finishDrag);
tas.addEventListener('pointercancel', finishDrag);
tas.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); revealSaveDate(); } });

/* Countdown & Add to Calendar */
if (isWeddingConfirmed) {
  const target = new Date(C.wedding.date).getTime();
  const updateCountdown = () => {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    $('cdn').innerHTML =
      `<div class="cd-box"><span class="n">${d}</span><span class="u">Days</span></div>` +
      `<div class="cd-box"><span class="n">${h}</span><span class="u">Hours</span></div>` +
      `<div class="cd-box"><span class="n">${m}</span><span class="u">Min</span></div>` +
      `<div class="cd-box"><span class="n">${s % 60}</span><span class="u">Sec</span></div>`;
  };
  updateCountdown();
  setInterval(updateCountdown, 1000);
  $('cdNote').textContent = `Wedding Muhurat: ${C.wedding.muhurat}`;
  $('cal').textContent = 'Add Wedding to Calendar';
} else {
  $('cdn').innerHTML = `<div class="cd-pending"><div class="cd-pending-title">Wedding Date Coming Soon</div></div>`;
  $('cdNote').textContent = `Shubh Vivaah date & muhurat for Shresth & Shreya will be announced soon.`;
  $('cal').hidden = true;
}

$('cal').addEventListener('click', () => {
  if (!isWeddingConfirmed) return;
  const eventDate = C.wedding.date;
  const summary = `Wedding Ceremony - ${C.groom} & ${C.bride}`;
  const fmt = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const start = new Date(eventDate);
  const end = new Date(start.getTime() + 4 * 36e5);
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', `SUMMARY:${summary}`, `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`, `LOCATION:${C.venue}, ${C.address}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'shresth-shreya-wedding.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('Calendar invite downloaded');
});

/* ===== PREMIUM CIRCULAR MUSIC PLAYER & PLAYLIST ===== */
const aud = $('aud');
const muFab = $('muFab');
const muQuick = $('muQuick');
const musicPanel = $('musicPanel');
const mpPlaylist = $('mpPlaylist');
const mpTitle = $('mpTitle');
const mpState = $('mpState');
const mpCurr = $('mpCurr');
const mpDur = $('mpDur');
const mpSeek = $('mpSeek');
const mpPlay = $('mpPlay');
const volRange = $('volRange');
const mpShuffle = $('mpShuffle');
const mpRepeat = $('mpRepeat');

let currentTrackIdx = 0;
let isShuffle = false;
let isRepeat = false;
let targetVol = 0.7;
let fadeTimer = null;

const playableIndices = C.playlist.map((t, i) => (t.playable ? i : -1)).filter((i) => i !== -1);

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function renderPlaylist() {
  mpPlaylist.innerHTML = C.playlist
    .map((track, idx) => {
      const active = idx === currentTrackIdx;
      const cls = `mp-track${active ? ' active' : ''}${track.playable ? '' : ' disabled'}`;
      return `<button type="button" class="${cls}" data-tidx="${idx}" ${track.playable ? '' : 'disabled'} role="listitem">
        <span class="mp-track-num">${idx + 1}.</span>
        <span class="mp-track-name">${track.title}</span>
        <span class="mp-track-badge">${track.playable ? (active && !aud.paused ? 'Playing' : 'Play') : 'Add Your Song'}</span>
      </button>`;
    })
    .join('');

  mpPlaylist.querySelectorAll('.mp-track:not(.disabled)').forEach((btn) => {
    btn.addEventListener('click', () => loadTrack(Number(btn.dataset.tidx), true));
  });
}

function syncPlayerUI() {
  const playing = !aud.paused && !aud.ended;
  muFab.classList.toggle('playing', playing);
  mpPlay.textContent = playing ? '⏸' : '▶';
  muQuick.textContent = playing ? '⏸' : '▶';
  mpState.textContent = playing ? 'Now Playing' : 'Paused';
  mpTitle.textContent = C.playlist[currentTrackIdx]?.title || 'Wedding Music';
  renderPlaylist();
}

function loadTrack(idx, autoPlay = false) {
  const track = C.playlist[idx];
  if (!track || !track.playable) return;
  clearInterval(fadeTimer);
  aud.pause();
  currentTrackIdx = idx;
  aud.src = track.src;
  aud.load();
  mpSeek.value = '0';
  mpCurr.textContent = '0:00';
  mpDur.textContent = '0:00';
  if (autoPlay) {
    aud.volume = targetVol;
    aud.play().then(syncPlayerUI).catch(() => {
      mpState.textContent = 'Tap play to start';
      syncPlayerUI();
    });
  } else {
    syncPlayerUI();
  }
}

function togglePlay() {
  if (!aud.src) loadTrack(playableIndices[0] || 0, false);
  clearInterval(fadeTimer);
  if (aud.paused) {
    aud.volume = targetVol;
    aud.play().then(syncPlayerUI).catch(() => toast('Tap play again to start audio'));
  } else {
    aud.pause();
    syncPlayerUI();
  }
}

function nextTrack() {
  if (!playableIndices.length) return;
  if (isShuffle && playableIndices.length > 1) {
    const others = playableIndices.filter((i) => i !== currentTrackIdx);
    loadTrack(others[Math.floor(Math.random() * others.length)], true);
  } else {
    const pos = playableIndices.indexOf(currentTrackIdx);
    const nextIdx = playableIndices[(pos + 1) % playableIndices.length];
    loadTrack(nextIdx, true);
  }
}

function prevTrack() {
  if (!playableIndices.length) return;
  const pos = playableIndices.indexOf(currentTrackIdx);
  const prevIdx = playableIndices[(pos - 1 + playableIndices.length) % playableIndices.length];
  loadTrack(prevIdx, true);
}

aud.addEventListener('timeupdate', () => {
  mpCurr.textContent = fmtTime(aud.currentTime);
  if (aud.duration) {
    mpDur.textContent = fmtTime(aud.duration);
    mpSeek.value = String((aud.currentTime / aud.duration) * 100);
  }
});

aud.addEventListener('loadedmetadata', () => { mpDur.textContent = fmtTime(aud.duration); });
aud.addEventListener('ended', () => {
  if (isRepeat) {
    aud.currentTime = 0;
    aud.play().catch(() => {});
  } else {
    nextTrack();
  }
});
aud.addEventListener('error', () => {
  mpState.textContent = 'Track unavailable';
  toast('Could not load audio track');
});

mpSeek.addEventListener('input', (e) => {
  if (aud.duration) aud.currentTime = (Number(e.target.value) / 100) * aud.duration;
});

volRange.addEventListener('input', (e) => {
  targetVol = Number(e.target.value) / 100;
  aud.volume = targetVol;
});

mpPlay.addEventListener('click', togglePlay);
muQuick.addEventListener('click', togglePlay);
$('mpNext').addEventListener('click', nextTrack);
$('mpPrev').addEventListener('click', prevTrack);

mpShuffle.addEventListener('click', () => {
  isShuffle = !isShuffle;
  mpShuffle.setAttribute('aria-pressed', String(isShuffle));
});

mpRepeat.addEventListener('click', () => {
  isRepeat = !isRepeat;
  mpRepeat.setAttribute('aria-pressed', String(isRepeat));
});

muFab.addEventListener('click', () => {
  const willOpen = musicPanel.hidden;
  musicPanel.hidden = !willOpen;
  muFab.setAttribute('aria-expanded', String(willOpen));
});

$('mpClose').addEventListener('click', () => {
  musicPanel.hidden = true;
  muFab.setAttribute('aria-expanded', 'false');
});

loadTrack(0, false);

/* ===== LOADER -> OPEN 3D BOOK ===== */
let opened = false;
const cover = $('cover');

async function openInvitation() {
  if (opened) return;
  opened = true;
  cover.classList.add('open');

  clearInterval(fadeTimer);
  aud.volume = 0;
  aud.play().then(() => {
    syncPlayerUI();
    let v = 0;
    fadeTimer = setInterval(() => {
      v = Math.min(targetVol, v + 0.05);
      aud.volume = v;
      if (v >= targetVol) clearInterval(fadeTimer);
    }, 120);
  }).catch(() => syncPlayerUI());

  petals(24, null, ['🌸', '🌹', '🌺']);

  const openDelay = prefersReducedMotion ? 100 : 1450;
  const hideDelay = prefersReducedMotion ? 200 : 2550;

  setTimeout(() => {
    cover.style.opacity = '0';
    document.body.classList.remove('lock');
    window.scrollTo(0, 0);
  }, openDelay);

  setTimeout(() => { cover.style.display = 'none'; }, hideDelay);

  await new Promise((r) => setTimeout(r, openDelay + 150));
  await typeText($('gN'), C.groom);
  await typeText($('bN'), C.bride);
  $('invL').classList.add('in');
}

Promise.all([
  document.fonts.ready,
  new Promise((r) => {
    if (document.readyState === 'complete') r();
    else window.addEventListener('load', r, { once: true });
  })
]).then(() => {
  const spin = $('spin');
  if (spin) spin.outerHTML = '<span class="dot" aria-hidden="true"></span>';
  $('hintTxt').textContent = 'Tap the book to open';
  cover.addEventListener('click', openInvitation);
  cover.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openInvitation(); }
  });
});
