/* Atrum home. The pile: signals land on the headline, get looked at one at a time, and the visitor can add a question. */
(() => {
  const BASE = new URL('.', document.currentScript.src).href;   // assets sit next to this script
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) document.documentElement.classList.add('js');
  const phone = matchMedia('(max-width: 640px)').matches;
  const notesEl = document.getElementById('notes');
  const stack = document.getElementById('stack');
  const countEl = document.getElementById('count');
  const form = document.getElementById('add');
  const input = document.getElementById('task');
  if (!notesEl || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // text, colour, left %, top %, rotation
  const DESK = [
    ['competitor cut a price', 'yellow', 3, 6, -7], ['this post is taking off', 'pink', 23, -4, 5],
    ['searches are up', 'blue', 43, 10, -4], ['same question, 9 times', 'yellow', 64, -2, 8],
    ['two new job posts', 'pink', 11, 52, 6], ['a quiet page got busy', 'yellow', 31, 46, -9],
    ["the agent can't see this", 'blue', 52, 56, 4], ['new page on their site', 'yellow', 73, 44, -6],
    ['an opening this week', 'pink', 60, 90, 3],
  ];
  const PHONE = [
    ['competitor cut a price', 'yellow', 1, 2, -7], ['searches are up', 'pink', 52, 9, 6],
    ['this post is taking off', 'blue', 22, 33, -4], ['two new job posts', 'yellow', 60, 44, 8],
    ['same question, 9 times', 'pink', 4, 62, 5], ['an opening this week', 'yellow', 46, 74, -6],
  ];
  const ORDER = phone ? [0, 3, 1, 4, 2, 5] : [0, 3, 5, 1, 7, 2, 4, 6, 8];
  const COLORS = ['yellow', 'pink', 'blue'];
  // what the little tag says while a note is being looked at
  const TAGS = { 'competitor cut a price': 'checked twice', 'this post is taking off': 'worth a push', 'searches are up': 'few answers yet',
    'same question, 9 times': 'write the answer', 'two new job posts': 'they are hiring', 'a quiet page got busy': 'found the reason',
    "the agent can't see this": 'connected', 'new page on their site': 'read it', 'an opening this week': 'told the team', 'one more signal': 'noted' };
  const tagFor = t => TAGS[t] || (/coffee|espresso|latte/i.test(t) ? 'finally, a real question' : 'looking into it');
  let done = 0, userTurn = 0;

  function makeNote(text, color) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'note';
    b.setAttribute('aria-label', 'Noticed: ' + text);
    b.innerHTML = `<img src="${BASE}assets/note-${color}.webp?v=20261204g" alt="" width="520" height="512"><span class="txt"></span>` +
      `<svg viewBox="0 0 130 130" aria-hidden="true"><path d="M14 70 L50 108 L118 20" pathLength="1"/></svg><span class="tag"></span>`;
    b.querySelector('.txt').textContent = text;
    b.querySelector('.tag').textContent = tagFor(text);
    b.addEventListener('click', () => clear(b));
    return b;
  }

  function settle(note) {            // note becomes part of the done stack
    stack.appendChild(note);
    note.classList.add('done');
    note.tabIndex = -1;
    note.setAttribute('aria-hidden', 'true');
    gsap.set(note, { clearProps: 'all' });
    gsap.set(note, { rotation: (done % 2 ? 5 : -6) + (done % 5), x: (done % 3) * 3, y: -Math.min(done, 9) * 2.5 });
    while (stack.children.length > 9) stack.firstElementChild.remove();
    done += 1;
    countEl.textContent = done;
  }

  function clear(note) {
    if (note.dataset.state) return;
    note.dataset.state = 'busy';
    if (reduce) { note.querySelector('path').style.strokeDashoffset = 0; settle(note); return; }
    const tag = note.querySelector('.tag');
    gsap.timeline()
      .set(note, { zIndex: 40 })
      .to(note, { scale: 1.12, rotation: 0, y: '-=12', duration: .16, ease: 'power2.out' })
      .to(tag, { opacity: 1, duration: .1 }, 0)
      .to(note.querySelector('path'), { strokeDashoffset: 0, duration: .18, ease: 'power2.in' }, .14)
      .to(tag, { opacity: 0, duration: .1 }, .78)
      .add(() => {
        const a = note.getBoundingClientRect(), s = stack.getBoundingClientRect();
        gsap.to(note, {
          x: '+=' + (s.left + s.width / 2 - (a.left + a.width / 2)),
          y: '+=' + (s.top + s.height / 2 - (a.top + a.height / 2)),
          scale: .6, rotation: done % 2 ? 5 : -6, duration: .55, ease: 'power3.inOut',
          onComplete: () => settle(note),
        });
      }, .8);
  }

  function drop(note, left, top, rot, delay) {
    note.style.left = left + '%';
    note.style.top = top + '%';
    notesEl.appendChild(note);
    if (reduce) { gsap.set(note, { rotation: rot }); return; }
    gsap.set(note, { rotation: rot + (Math.random() < .5 ? 16 : -16), scale: 1.4, opacity: 0 });
    gsap.to(note, { opacity: 1, duration: .08, delay });
    gsap.to(note, { scale: 1, duration: .45, ease: 'back.out(2.2)', delay });
    gsap.to(note, { rotation: rot, duration: .55, ease: 'power3.out', delay });
  }

  // the starting pile
  const set = phone ? PHONE : DESK;
  const pile = set.map(([text, color, l, t, r], i) => {
    const n = makeNote(text, color);
    if (reduce) { notesEl.appendChild(n); n.dataset.state = 'busy'; n.querySelector('path').style.strokeDashoffset = 0; settle(n); }
    else drop(n, l, t, r, .5 + i * .2);
    return n;
  });

  // the owner always remembers one more thing
  let more = false;
  const oneMore = () => {
    if (more || document.hidden) return; more = true;
    const n = makeNote('one more signal', 'pink');
    drop(n, phone ? 30 : 40, phone ? 30 : 18, 4, 0);
    gsap.delayedCall(1.6, () => clear(n));
  };

  // one at a time
  if (!reduce) {
    let k = 0;
    const next = () => {
      if (document.hidden) return gsap.delayedCall(1, next);
      while (k < ORDER.length && pile[ORDER[k]].dataset.state) k++;
      if (k >= ORDER.length) return gsap.delayedCall(5, oneMore);
      clear(pile[ORDER[k++]]);
      gsap.delayedCall(Math.max(.8, 1.15 - k * .05), next);
    };
    gsap.delayedCall(.5 + set.length * .2 + .7, next);
  }

  // the visitor's own note
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim().slice(0, 34);
    if (!text) { input.focus(); return; }
    const n = makeNote(text, COLORS[userTurn % 3]);
    const spots = phone ? [[8, 14], [48, 40], [20, 64]] : [[18, 12], [46, 30], [66, 8], [32, 50]];
    const [l, t] = spots[userTurn % spots.length];
    userTurn += 1;
    const list = document.getElementById('list');
    if (list) list.value += (list.value ? '\n' : '') + text;
    drop(n, l, t, (userTurn % 2 ? -5 : 6), 0);
    input.value = '';
    if (phone) document.getElementById('top').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    reduce ? clear(n) : gsap.delayedCall(1.5, () => clear(n));
  });

  // contact form: posts to /contact, falls back to a normal submit without JS
  const contact = document.getElementById('contact');
  if (contact) contact.addEventListener('submit', async e => {
    e.preventDefault();
    const status = contact.querySelector('.form-status'), btn = contact.querySelector('button');
    btn.disabled = true; status.textContent = '';
    try {
      const r = await fetch(contact.action, { method: 'POST', body: new FormData(contact), headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } });
      if (r.ok) { contact.classList.add('sent'); status.textContent = 'Got it. We will write back.'; return; }
      if (r.status === 422) { const d = await r.json(); status.textContent = Object.values(d.errors || {}).flat()[0] || 'Please check the form.'; }
      else status.textContent = 'That did not go through. Write to hello@atrum.dev.';
    } catch (err) { status.textContent = 'That did not go through. Write to hello@atrum.dev.'; }
    if (window.turnstile) try { turnstile.reset(); } catch (err) {}   // a used token cannot be sent twice
    btn.disabled = false;
  });

  // small things
  const title = document.title;
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Something moved. Atrum' : title; });

  const stamp = document.querySelector('.stamp');
  if (stamp) stamp.addEventListener('click', () => {                 // stamp it again
    stamp.style.setProperty('--a', (Math.random() * 26 - 13).toFixed(1) + 'deg');
    stamp.classList.remove('seen'); void stamp.offsetWidth; stamp.classList.add('seen');
  });

  const cup = document.querySelector('.hero .cup');
  let rings = 0;
  if (cup) cup.addEventListener('click', () => {                     // coffee rings, then a telling-off
    rings += 1;
    if (!reduce) gsap.fromTo(cup, { rotation: '-=0' }, { keyframes: [{ rotation: '-=9', duration: .09 }, { rotation: '+=16', duration: .12 }, { rotation: '-=7', duration: .14 }], ease: 'power1.inOut' });
    const hero = document.getElementById('top'), c = cup.getBoundingClientRect(), h = hero.getBoundingClientRect();
    if (rings <= 3) {
      const r = document.createElement('span');
      r.className = 'ring';
      const size = c.width * .5;
      r.style.cssText = `width:${size}px;height:${size}px;left:${c.left - h.left + c.width * .12 - rings * size * .42}px;top:${c.top - h.top + c.height * .3 + (rings % 2) * size * .3}px;rotate:${rings * 70}deg`;
      hero.appendChild(r);
    } else if (!hero.querySelector('.enough')) {
      const s = document.createElement('span');
      s.className = 'enough'; s.textContent = 'enough coffee for today';
      hero.appendChild(s);
    }
  });

  if (reduce) return;

  /* the rest of the page: each section moves the way its object would */
  gsap.to('.hero .cup', { yPercent: 40, rotation: 24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // desk objects drift a little against the scroll
  const drifters = [...document.querySelectorAll('[data-drift]')].map(el => ({ el, k: +el.dataset.drift, on: false }));
  const seen = new IntersectionObserver(es => es.forEach(e => { const d = drifters.find(d => d.el === e.target); if (d) d.on = e.isIntersecting; }), { rootMargin: '20% 0px' });
  drifters.forEach(d => seen.observe(d.el));
  let tick = false;
  const drift = () => { tick = false; const mid = innerHeight / 2; for (const d of drifters) if (d.on) { const r = d.el.parentElement.getBoundingClientRect(); d.el.style.translate = `0 ${((r.top + r.height / 2 - mid) * d.k).toFixed(1)}px`; } };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(drift); } }, { passive: true });
  drift();

  // reveals: a class flips when the thing scrolls in, CSS does the motion (styles.css, "reveals")
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -16% 0px' });
  document.querySelectorAll('.chip, .desk, .stamp, .pains li').forEach(el => io.observe(el));

  // two layers: tracing paper slides over the ruled sheet, the pencil circles where the lines meet
  const layers = document.querySelector('.layers');
  if (layers) {
    const lines = [...layers.querySelectorAll('.lines li')];
    const step = n => lines.forEach((li, i) => li.classList.toggle('on', narrow ? i === n - 1 : i < n));
    const narrow = matchMedia('(max-width: 1000px)').matches;
    step(1);
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: layers, start: 'top top', end: 'bottom bottom', scrub: .6 } });
    const from = narrow ? { xPercent: 150, yPercent: -8, rotation: 16 } : { xPercent: 190, yPercent: -18, rotation: 22 };
    tl.fromTo('.trace', from, { xPercent: 0, yPercent: 0, rotation: 0, duration: 3.2, ease: 'power2.out' }, .6)
      .call(() => step(tl.scrollTrigger.direction < 0 ? 1 : 2), null, 1.3)
      .fromTo('.pad', { rotation: 0 }, { rotation: -1.2, duration: .5 }, 3.4);
    layers.querySelectorAll('.loops path').forEach((p, i) => {
      const at = 4.1 + i * 1.25;
      tl.fromTo(p, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .8, ease: 'power1.inOut' }, at)
        .fromTo('.q' + (i + 1), { autoAlpha: 0, scale: 1.7, rotation: 30 }, { autoAlpha: 1, scale: 1, rotation: 0, duration: .45, ease: 'back.out(1.6)' }, at + .55);
    });
    tl.fromTo('.l-mag', { autoAlpha: 0, xPercent: -150, yPercent: 40, rotation: -60 }, { autoAlpha: 1, xPercent: 0, yPercent: 0, rotation: 0, duration: 1, ease: 'power2.out' }, 3.5);
    tl.fromTo('.l-clip', { autoAlpha: 0, yPercent: -220, rotation: -24 }, { autoAlpha: 1, yPercent: 0, rotation: 0, duration: .5, ease: 'power3.in' }, 8)
      .call(() => step(tl.scrollTrigger.direction < 0 ? 2 : 3), null, 8.4)
      .fromTo('.layers .rule', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .6, ease: 'power2.out' }, 8.6)
      .to({}, { duration: .9 });
  }
})();
