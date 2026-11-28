{{-- Home, redesign 2026-11. Static assets live in public/redesign. Previous version: home-legacy.blade.php --}}
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Atrum. The digital team for small businesses that don't have one</title>
<meta name="description" content="Website, marketing and AI tools for a flat monthly fee. Every month we tell you what the numbers say and what to do next.">
<meta name="theme-color" content="#1F36F0">
<meta name="csrf-token" content="{{ csrf_token() }}">
<meta property="og:title" content="Atrum. The digital team for small businesses that don't have one">
<meta property="og:description" content="Website, marketing and AI tools for a flat monthly fee. Every month we tell you what the numbers say and what to do next.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://atrum.dev/">
<link rel="canonical" href="https://atrum.dev/">
<link rel="icon" href="/favicon.ico?v=2026-05-05" sizes="any">
<link rel="icon" href="/favicon.svg?v=2026-05-05" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2026-05-05">
<link rel="preload" href="{{ asset('redesign/fonts/fraunces.woff2') }}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{{ asset('redesign/styles.css') }}?v=20261128c">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<header class="nav">
  <a class="brand" href="#top" aria-label="Atrum, home"><span class="mark" aria-hidden="true"></span>atrum</a>
  <nav aria-label="Main">
    <a href="#get">What you get</a>
    <a href="#letter">The monthly letter</a>
    <a href="#pricing">Pricing</a>
  </nav>
  <a class="btn btn-small" href="#book">Book a call</a>
</header>

<main id="main">

<section class="hero" id="top">
  <div class="hero-type">
    <h1>The digital team for small businesses that <em>don&rsquo;t have one.</em></h1>
    <div class="notes" id="notes"></div>
  </div>

  <div class="hero-foot">
    <div class="pitch">
      <p class="sub">Website, marketing and AI tools for a flat monthly fee. Every month we tell you what the numbers say and what to do next.</p>
      <a class="btn" href="#book">Book a 20-minute call</a>
    </div>

    <form class="add" id="add" autocomplete="off">
      <label for="task">What is on your list?</label>
      <div class="add-row">
        <input id="task" name="task" type="text" maxlength="34" placeholder="fix the contact form" enterkeyhint="done">
        <button class="btn btn-ink" type="submit">Stick it on</button>
      </div>
      <p class="fine">Stays in your browser. Bring it to the call.</p>
    </form>

    <div class="tray" aria-live="polite">
      <div class="stack" id="stack"></div>
      <p><output id="count">0</output><span>off the list.<br>One at a time, checked by a person.</span></p>
    </div>
  </div>
  <img class="prop cup" src="{{ asset('redesign/assets/cup.webp') }}" alt="" width="506" height="524" loading="lazy">
</section>

<section class="get" id="get">
  <h2>What you get each month</h2>
  <ul class="rows">
    <li>
      <p>Your website. Built, kept running, and new things added when you need them.</p>
      <span class="chip yellow" style="--r:-6deg">the site</span>
    </li>
    <li>
      <p>The things around it. Design, social ads, analytics.</p>
      <span class="chip pink" style="--r:5deg">the small stuff</span>
    </li>
    <li>
      <p>Someone to ask. We explain how things work and which tools are worth paying for.</p>
      <span class="chip blue" style="--r:-4deg">someone to ask</span>
    </li>
    <li>
      <p>A monthly letter: what the numbers say, what to decide, what we already fixed.</p>
      <span class="chip yellow" style="--r:4deg">one page</span>
    </li>
  </ul>
  <p class="rule">One task at a time. Queue as many as you like.</p>
</section>

<section class="letter-sec" id="letter">
  <div class="letter-copy">
    <h2>The monthly letter</h2>
    <p class="lead">Every month you get one page. What the numbers say, what to decide and what we already fixed.</p>
    <p class="fine ink">This one is a sample. The business and the numbers are made up.</p>
  </div>
  <div class="desk">
    <img class="envelope" src="{{ asset('redesign/assets/envelope.webp') }}" alt="" width="803" height="602" loading="lazy">
    <article class="sheet" aria-label="Sample monthly letter">
      <div class="sheet-body">
        <p class="meta"><span>Monthly letter, November</span><span>Sample</span></p>
        <p>Good morning. Here is your month.</p>
        <h3>What the numbers say</h3>
        <p><span class="big">41<svg class="ink-mark" viewBox="0 0 126 96" aria-hidden="true"><path pathLength="1" d="M92 14C62 2 18 9 10 42c-7 31 30 48 64 43 31-5 48-26 41-50C108 14 72 7 48 14"/></svg></span> enquiries. Last month: 29. Most came from the Saturday ad.</p>
        <h3>What to decide</h3>
        <p>Keep the ad through December? <span class="rel">We say yes.<svg class="ink-mark under" viewBox="0 0 108 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 8c20-5 44-5 62-2 14 2 28 0 40-3"/></svg></span></p>
        <h3>What we already fixed</h3>
        <p class="ticked"><svg class="ink-mark tick" viewBox="0 0 26 26" aria-hidden="true"><path pathLength="1" d="M3 14l7 8L23 3"/></svg>Booking form on phones</p>
        <p class="ticked"><svg class="ink-mark tick" viewBox="0 0 26 26" aria-hidden="true"><path pathLength="1" d="M3 14l7 8L23 3"/></svg>Opening hours on Google</p>
        <p class="sig">Your team at Atrum</p>
      </div>
    </article>
    <img class="pencil" src="{{ asset('redesign/assets/pencil.webp') }}" alt="" width="411" height="809" loading="lazy">
  </div>
</section>

<section class="ai" id="ai">
  <h2 class="sr">How we use AI</h2>
  <p class="quote">We use AI in everything we do. <span class="nowrap-lg">A person checks every result</span> before it reaches you.</p>
  <div class="stamp" aria-hidden="true">checked<br>by a person</div>
  <ul class="ai-list">
    <li><h3>AI for your own team</h3><p>We pick the tools that fit your business, set them up and show your people how to use them.</p></li>
    <li><h3>Your numbers, every month</h3><p>AI gathers the data. A person reads it and writes your letter.</p></li>
    <li><h3>What AI says about you</h3><p>Every quarter we ask ChatGPT and other assistants about your business. Where they get it wrong, we fix your site.</p></li>
    <li><h3>An assistant on your site</h3><p>It answers parents asking about enrolment, or helps a customer find the right frames. Paid add-on.</p></li>
  </ul>
</section>

<section class="who" id="who">
  <h2>Who we work with</h2>
  <p class="lead">Small businesses in the United States and Switzerland with no marketer and no IT person on staff.</p>
  <p class="list">
    Stores <img src="{{ asset('redesign/assets/glasses.webp') }}" alt="" class="in g" loading="lazy" width="700" height="241">
    schools <img src="{{ asset('redesign/assets/blocks.webp') }}" alt="" class="in b" loading="lazy" width="387" height="412">
    studios <img src="{{ asset('redesign/assets/shoe.webp') }}" alt="" class="in s" loading="lazy" width="318" height="825">
    cafes <img src="{{ asset('redesign/assets/cup.webp') }}" alt="" class="in c" loading="lazy" width="506" height="524">
    service companies <img src="{{ asset('redesign/assets/leaf.webp') }}" alt="" class="in l" loading="lazy" width="600" height="682">
  </p>
  <p class="team">Five people. Marketing, brand and product. Working with AI since 2021. A person answers for every result.</p>
</section>

<section class="pricing" id="pricing">
  <h2>Pricing</h2>
  <p class="lead">A flat monthly fee. The price is fixed for the month and does not depend on hours.</p>
  <ul class="included">
    <li>One active task at a time. No limit on the queue.</li>
    <li>Your site looked after, small jobs included.</li>
    <li>The monthly letter with findings and next steps.</li>
    <li>AI tools chosen, set up and taught to your team.</li>
    <li>A quarterly check of what AI assistants say about your business.</li>
    <li>The assistant on your site is a paid add-on.</li>
  </ul>
  <p class="team">Two plans. Ask for the prices on the call.</p>
</section>

<section class="book" id="book">
  <h2>Bring your list.</h2>
  <p class="lead">Twenty minutes. Tell us what is on it and we will say what we would do first.</p>
  <form class="contact @if (session('contact_sent')) sent @endif" id="contact" method="post" action="{{ route('contact.store') }}">
    @csrf
    <label>Your name<input name="client_name" type="text" required minlength="2" maxlength="255" autocomplete="name"></label>
    <label>Email<input name="client_email" type="email" required maxlength="255" autocomplete="email"></label>
    <label class="wide">What is on your list?<textarea name="client_message" id="list" rows="4" maxlength="3000"></textarea></label>
    <input class="hp" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn btn-big" type="submit">Ask for a call</button>
    <p class="fine">By sending this you agree to our <a href="{{ route('privacy-policy') }}">privacy policy</a>.</p>
    <p class="form-status" role="status" aria-live="polite">@if (session('contact_sent'))Got it. We will write back to set up the call.@endif @error('client_name'){{ $message }}@enderror @error('client_email'){{ $message }}@enderror</p>
  </form>
  <img class="prop glasses" src="{{ asset('redesign/assets/glasses.webp') }}" alt="" width="700" height="241" loading="lazy">
</section>

</main>

<footer>
  <span>&copy; 2026 Atrum LLC</span>
  <a href="{{ route('privacy-policy') }}">Privacy policy</a>
</footer>

<script src="{{ asset('redesign/vendor/gsap.min.js') }}" defer></script>
<script src="{{ asset('redesign/vendor/ScrollTrigger.min.js') }}" defer></script>
<script src="{{ asset('redesign/app.js') }}?v=20261128c" defer></script>
</body>
</html>
