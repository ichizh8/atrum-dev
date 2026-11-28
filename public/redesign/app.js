/* Atrum home. The pile: notes land on the promise, get ticked off one at a time, and the visitor can add their own. */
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
    ['fix the checkout', 'yellow', 3, 6, -7], ['new photos for the site', 'pink', 23, -4, 5],
    ['Instagram ad for Saturday', 'blue', 43, 10, -4], ['why did sales drop??', 'yellow', 64, -2, 8],
    ['what is GA4', 'pink', 11, 52, 6], ['update opening hours', 'yellow', 31, 46, -9],
    ['answer the reviews', 'blue', 52, 56, 4], ['try that AI thing', 'yellow', 73, 44, -6],
    ['newsletter (late)', 'pink', 60, 90, 3],
  ];
  const PHONE = [
    ['fix the checkout', 'yellow', 1, 2, -7], ['why did sales drop??', 'pink', 52, 9, 6],
    ['Instagram ad for Saturday', 'blue', 22, 33, -4], ['what is GA4', 'yellow', 60, 44, 8],
    ['update opening hours', 'pink', 4, 62, 5], ['try that AI thing', 'yellow', 46, 74, -6],
  ];
  const ORDER = phone ? [0, 3, 1, 4, 2, 5] : [0, 3, 5, 1, 7, 2, 4, 6, 8];
  const COLORS = ['yellow', 'pink', 'blue'];
  let done = 0, userTurn = 0;

  function makeNote(text, color) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'note';
    b.setAttribute('aria-label', 'Tick off: ' + text);
    b.innerHTML = `<img src="${BASE}assets/note-${color}.webp" alt="" width="520" height="512"><span class="txt"></span>` +
      `<svg viewBox="0 0 130 130" aria-hidden="true"><path d="M14 70 L50 108 L118 20" pathLength="1"/></svg><span class="tag">working on this one</span>`;
    b.querySelector('.txt').textContent = text;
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
      .to(tag, { opacity: 0, duration: .1 }, .34)
      .add(() => {
        const a = note.getBoundingClientRect(), s = stack.getBoundingClientRect();
        gsap.to(note, {
          x: '+=' + (s.left + s.width / 2 - (a.left + a.width / 2)),
          y: '+=' + (s.top + s.height / 2 - (a.top + a.height / 2)),
          scale: .6, rotation: done % 2 ? 5 : -6, duration: .55, ease: 'power3.inOut',
          onComplete: () => settle(note),
        });
      }, .36);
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

  // one at a time
  if (!reduce) {
    let k = 0;
    const next = () => {
      if (document.hidden) return gsap.delayedCall(1, next);
      while (k < ORDER.length && pile[ORDER[k]].dataset.state) k++;
      if (k >= ORDER.length) return;
      clear(pile[ORDER[k++]]);
      gsap.delayedCall(Math.max(.55, 1.05 - k * .06), next);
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
      if (r.ok) { contact.classList.add('sent'); status.textContent = 'Got it. We will write back to set up the call.'; return; }
      if (r.status === 422) { const d = await r.json(); status.textContent = Object.values(d.errors || {}).flat()[0] || 'Please check the form.'; }
      else status.textContent = 'That did not go through. Write to hello@atrum.dev.';
    } catch (err) { status.textContent = 'That did not go through. Write to hello@atrum.dev.'; }
    btn.disabled = false;
  });

  if (reduce) return;

  /* the rest of the page: each section moves the way its object would */
  gsap.to('.hero .cup', { yPercent: 40, rotation: 24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // reveals: a class flips when the thing scrolls in, CSS does the motion (styles.css, "reveals")
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -16% 0px' });
  document.querySelectorAll('.chip, .desk, .stamp, .who .list, .sheets').forEach(el => io.observe(el));
})();
