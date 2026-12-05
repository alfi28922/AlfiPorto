(() => {
  'use strict';

  const root = document.documentElement;
  const identity = document.querySelector('#home .cv-identity, #home .identity-copy');
  const heroData = document.querySelector('#hero-react-data');
  if (!heroData || !identity || !window.HTMLDialogElement?.prototype.showModal) return;

  const data = JSON.parse(heroData.textContent);
  const en = root.lang === 'en';
  const tr = (id, english) => en ? english : id;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 16.3;
  const motionRate = .72;
  const W = 1000;
  const H = 562.5;
  const TAU = 2 * Math.PI;
  const paper = '#e1e1dc';
  const black = '#121213';
  const sage = '#c7d9ce';
  const lime = '#d1df58';
  const sans = '"Bricolage Grotesque", Arial, sans-serif';
  const serif = '"Alfi Serif", Georgia, serif';
  const mono = 'ui-monospace, Consolas, monospace';
  const clamp = value => Math.min(1, Math.max(0, value));
  const mix = (a, b, amount) => a + (b - a) * amount;
  const out = t => 1 - (1 - clamp(t)) ** 4;
  const ease = t => { const p = clamp(t); return p * p * (3 - 2 * p); };

  const dialog = document.createElement('dialog');
  dialog.className = 'portfolio-reel';
  dialog.setAttribute('aria-label', tr('Intro portofolio Muhammad Alfi', 'Muhammad Alfi portfolio intro'));
  dialog.innerHTML = '<canvas aria-hidden="true"></canvas><div class="reel-exit" aria-hidden="true"></div>';
  const exitPanels = dialog.querySelector('.reel-exit');
  for (let i = 0; i < 6; i++) {
    const panel = document.createElement('span');
    panel.style.setProperty('--exit-delay', `${i * 68}ms`);
    exitPanels.append(panel);
  }
  const canvas = dialog.querySelector('canvas');
  const ctx = canvas.getContext('2d', {alpha: false});
  if (!ctx) return;
  function text(value, x, y, size, {color = black, align = 'left', family = sans,
    style = '800', maxWidth = W} = {}) {
    ctx.font = `${style} ${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y, maxWidth);
  }

  function italic(value, x, y, size, options = {}) {
    text(value, x, y, size, {family: serif, style: 'italic 400', ...options});
  }

  function label(value, x, y, size = 12, options = {}) {
    text(value, x, y, size, {family: mono, style: '500', ...options});
  }

  function measure(value, size, family, style) {
    ctx.font = `${style} ${size}px ${family}`;
    return ctx.measureText(value).width;
  }

  function rect(x, y, w, h, radius, color, border) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fillStyle = color;
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function line(x, y, endX, endY, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function circle(x, y, radius, fill, stroke, width = 1) {
    if (radius <= 0) return;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function oval(x, y, rx, ry, tilt, color, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, tilt, 0, TAU);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function particles(t) {
    const burst = out((t - .1) / .72);
    const join = ease((t - 1.35) / .55);
    const shrink = 1 - ease((t - 2.14) / .44);
    const orbit = t * 1.65;
    const radius = mix(18, 147, burst) * shrink;
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8 + orbit;
      const x = Math.cos(a) * radius;
      const y = Math.sin(a) * radius;
      const fade = burst * shrink;
      ctx.globalAlpha = fade;
      circle(x, y, 13, black);
      circle(x * 1.37, y * 1.37, 2 + i % 3, i % 2 ? lime : black);
    }
    ctx.globalAlpha = 1;
    if (join > 0 && shrink > 0) {
      ctx.globalAlpha = shrink;
      oval(0, 0, 179 * join, 50 * join, -.3, '#15171b55');
      ctx.globalAlpha = 1;
    }
  }

  function rise(draw, progress, distance = 44, reverse = false) {
    const p = out(progress);
    ctx.save();
    ctx.globalAlpha *= p;
    ctx.translate(0, (reverse ? -1 : 1) * (1 - p) * distance);
    draw();
    ctx.restore();
  }

  function card(x, y, w, h, fill = '#fbf8f0', border) {
    ctx.save();
    if (!portrait) ctx.shadowColor = '#24190b23';
    ctx.shadowBlur = portrait ? 0 : 21;
    ctx.shadowOffsetY = 12;
    rect(x, y, w, h, 11, fill);
    ctx.restore();
    if (border) rect(x, y, w, h, 11, fill, border);
  }

  function pill(value, x, y, size, color = lime) {
    const w = measure(value, size, mono, 700) + 56;
    rect(x - w / 2, y - size * 1.08, w, size * 2.16, size * 1.08, black);
    text(value, x, y, size, {color, family: mono, align: 'center', style: '700'});
  }

  function titleCards(t) {
    const heading = tr('Proyek', 'Projects');
    const width = measure(heading, 179, serif, 'italic 400');
    const reveal = out(t / .82);
    const mark = out((t - 1.75) / .27);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-width / 2 - 26, -140, width * reveal + 50, 230);
    ctx.clip();
    if (mark > 0) rect(-width * .44, 1, width * .89 * mark, 21, 1, lime);
    italic(heading, 0, -38, 179, {align: 'center', maxWidth: 690});
    ctx.restore();
    const cards = [
      [-311, -156, -.13, tr('Sistem BPKP', 'BPKP System')],
      [0, -191, -.08, 'HIMTI UNAS'],
      [307, -155, .09, 'Sky Rent'],
      [-371, 55, .12, 'Android'],
      [380, 61, -.12, 'Unity 2D'],
      [-239, 182, -.06, tr('Aplikasi Keuangan', 'Finance Tracker')],
      [266, 172, .12, 'Data & Systems']
    ];
    cards.forEach(([x, y, angle, title], i) => {
      const p = out((t - .28 - i * .105) / .68);
      ctx.save();
      ctx.globalAlpha = p;
      ctx.translate(x, y + 39 * (p - 1) + Math.sin(t * 3 + i) * 2.4);
      ctx.rotate(angle + (1 - p) * .22);
      card(-85, -22, 170, 44);
      rect(-74, -12, 24, 24, 5, black);
      text('+', -62, 0, 15, {color: lime, align: 'center'});
      text(title, -44, 0, 16, {maxWidth: 118});
      ctx.restore();
    });
    rise(() => pill(String(data.projects).padStart(2, '0') + tr(' PROYEK', ' PROJECTS'), 0, 89, 24, mark > .2 ? sage : lime), (t - .37) / .51);
  }

  function stairSweep(progress, exit = false) {
    const rows = 6;
    ctx.fillStyle = black;
    for (let i = 0; i < rows; i++) {
      const step = Math.max(0, Math.min(1, (progress - i * .07) / .65));
      const w = stageWidth * ease(step);
      const y = -stageHeight / 2 + i * stageHeight / rows;
      const rowHeight = stageHeight / rows + 1;
      if (exit) ctx.fillRect(-stageWidth / 2 + w, y, stageWidth - w, rowHeight);
      else ctx.fillRect(-stageWidth / 2, y, w, rowHeight);
    }
  }

  function projects(t) {
    const titleProgress = out((t - .18) / .55);
    const firstLine = tr('Proyek yang', 'Projects I');
    ctx.save();
    ctx.globalAlpha = titleProgress;
    text(firstLine, -421, -172, 53);
    italic(tr('saya bangun.', 'have built.'), -408 + measure(firstLine, 53, sans, '800'), -172, 53);
    ctx.restore();
    const slide = out(t / .68);
    const tilt = ease((t - .28) / .86);
    ctx.save();
    ctx.translate(-92 + 92 * slide - 34 * tilt, 39 - 19 * tilt);
    ctx.rotate(-.085 * tilt);
    ctx.scale(1 + .035 * tilt, 1 + .035 * tilt);
    card(-411, -103, 360, 284, '#101819');
    rect(-390, -82, 32, 32, 8, lime);
    label('</>', -374, -66, 14, {align: 'center'});
    text('BPKP Task System', -390, -14, 36, {color: paper, maxWidth: 316});
    label('REST API   /   RBAC   /   MYSQL', -390, 25, 14, {color: lime});
    rect(-391, 55, 316, 94, 8, '#22312d');
    [`const nama = "${data.name}";`, `const ipk = ${data.gpa};`, 'kopi.seduh().lalu(ngoding);'].forEach((value, i) => {
      rise(() => label(value, -374, 75 + i * 24, 16, {color: i === 0 ? lime : paper, maxWidth: 283}), (t - i * .085 - .21) / .36);
    });
    const names = ['HIMTI UNAS', 'Sky Rent', 'Unity 2D', 'Android', 'Finance'];
    const sections = [[-34,-103,287,122],[269,-103,143,122],[-34,35,138,146],[119,35,134,146],[269,35,143,146]];
    sections.forEach(([x,y,w,h],i) => rise(() => {
      card(x, y, w, h);
      rect(x + 12, y + 13, 23, 23, 5, black);
      label(String(i + 1), x + 23, y + 24, 12, {color: lime, align: 'center'});
      text(names[i], x + 12, y + 64, 25, {maxWidth: w - 21});
      for (let j = 0; j < 5; j++) {
        const n = out((t - .47 - i * .09 - j * .052) / .52);
        rect(x + 14 + j * 13, y + h - 17 - n * (7 + j * 4), 7, n * (7 + j * 4), 2, j === 4 ? lime : black);
      }
    }, (t - .22 - i * .099) / .62, 89));
    ctx.restore();
  }

  function readout(t, amount, name, variant) {
    const enter = out(t / .36);
    if (portrait) {
      ctx.fillStyle = variant === 'dark' ? black : variant === 'lime' ? lime : paper;
      ctx.fillRect(-stageWidth / 2, -stageHeight / 2, stageWidth, stageHeight);
    } else if (variant !== 'paper') {
      const w = mix(680, 914, enter);
      rect(-w / 2, -224, w, 430, 25, variant === 'dark' ? black : lime);
    }
    const color = variant === 'dark' ? lime : black;
    const number = String(Math.round(amount * out(t / .66))).padStart(2, '0');
    ctx.save();
    const bump = 1 + (1 - out(t / .44)) * .14;
    ctx.scale(bump, bump);
    text(number, 0, -7, portrait ? 330 : 194, {align: 'center', color});
    ctx.restore();
    rise(() => label(name, 0, portrait ? 225 : 107, portrait ? 42 : 20, {align: 'center', color}), t / .47);
  }

  const scenes = [
    {at: 0, bg: paper, draw: particles},
    {at: 3.95, bg: paper, draw: titleCards},
    {at: 7.1, bg: paper, transition: true, draw: t => stairSweep(t / .6)},
    {at: 7.97, bg: paper, draw: t => { projects(t); if (t < .62) stairSweep(t / .62, true); }},
    {at: 11.6, bg: paper, draw: t => readout(t, data.projects, tr('PROYEK','PROJECTS'), 'paper')},
    {at: 13.05, bg: paper, darkPortrait: true, draw: t => readout(t, data.skills, tr('KELOMPOK SKILL','SKILL GROUPS'), 'dark')},
    {at: 14.5, bg: paper, draw: t => readout(t, data.experiences, tr('PENGALAMAN','EXPERIENCES'), 'lime')},
  ];

  function frameChrome(color) {
    const x = stageWidth / 2 - (portrait ? 57 : 20), y = stageHeight / 2 - (portrait ? 105 : 20);
    ctx.save();
    ctx.globalAlpha = .56;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      line(sx*x, sy*y, sx*(x-17), sy*y, color, 1.4);
      line(sx*x, sy*y, sx*x, sy*(y-17), color, 1.4);
    }
    label('ALFI.DEV  /  PORTFOLIO', -x + 29, -y + 30, portrait ? 26 : 11, {color});
    ctx.restore();
  }

  let width, height, dpr, scale, stageWidth, stageHeight, portrait, frame, timeout;
  let active = false;
  let focusBefore;

  function resize() {
    const box = canvas.getBoundingClientRect();
    const nextWidth = box.width;
    const nextHeight = box.height;
    if (!nextWidth || !nextHeight) return;
    if (nextWidth === width && nextHeight === height) return;
    width = nextWidth;
    height = nextHeight;
    portrait = width < height;
    scale = portrait ? width / W : Math.min(width / W, height / H);
    stageWidth = width / scale;
    stageHeight = height / scale;
    dpr = Math.min(devicePixelRatio || 1, portrait ? 1.25 : 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  const surfaceObserver = new ResizeObserver(resize);

  function render(time) {
    let index = scenes.length - 1;
    while (index && time < scenes[index].at) index--;
    const scene = scenes[index];
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = scene.bg;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.save();
    scene.draw((time - scene.at) * motionRate);
    ctx.restore();
    if (!scene.transition) frameChrome(portrait && scene.darkPortrait ? paper : black);
    if (time > duration - .36) {
      ctx.globalAlpha = ease((time - duration + .36) / .36);
      ctx.fillStyle = lime;
      ctx.fillRect(-stageWidth / 2, -stageHeight / 2, stageWidth, stageHeight);
    }
    ctx.restore();
  }

  function closeReel() {
    clearTimeout(timeout);
    dialog.classList.remove('is-leaving');
    dialog.close();
    dialog.remove();
    if (focusBefore && focusBefore !== document.body) focusBefore.focus({preventScroll: true});
  }

  function finish() {
    if (!active) {
      if (dialog.open && reducedMotion.matches) closeReel();
      return;
    }
    active = false;
    cancelAnimationFrame(frame);
    clearTimeout(timeout);
    surfaceObserver.disconnect();
    root.classList.remove('intro-pending');
    root.classList.add('entry-complete', 'reel-arrived');
    if (reducedMotion.matches) {
      closeReel();
      return;
    }
    dialog.classList.add('is-leaving');
    timeout = setTimeout(closeReel, 1110);
  }

  function play() {
    if (active || dialog.open || reducedMotion.matches) return;
    root.classList.remove('entry-complete', 'reel-arrived');
    root.classList.add('intro-pending');
    focusBefore = document.activeElement;
    document.body.append(dialog);
    dialog.showModal();
    active = true;
    resize();
    surfaceObserver.observe(canvas);
    clearTimeout(window.entryFallback);
    timeout = setTimeout(finish, (duration + .25) * 1000);
    const start = performance.now();
    function tick(now) {
      const time = Math.max(0, (now - start) / 1000);
      if (time >= duration) { finish(); return; }
      render(time);
      frame = requestAnimationFrame(tick);
    }
    render(0);
    frame = requestAnimationFrame(tick);
  }

  function updateMotionPreference() {
    if (reducedMotion.matches) finish();
  }

  dialog.oncancel = event => { event.preventDefault(); finish(); };
  reducedMotion.addEventListener('change', updateMotionPreference);
  updateMotionPreference();

  document.fonts.load(`800 64px ${sans}`).catch(() => {});
  document.fonts.load(`italic 400 64px ${serif}`).catch(() => {});
  if (root.classList.contains('intro-pending')) {
    play();
  }
})();
