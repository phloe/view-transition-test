# View Transition Newsfeed Demo — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a vanilla HTML/CSS/JS newsfeed demo with 4 autoplaying video cards that transition into full-width article heroes using the MPA View Transitions API.

**Architecture:** Multi-page app — `index.html` (feed) + 4 article pages, connected by a shared stylesheet and a 30-line `transition.js`. The browser's native `@view-transition { navigation: auto }` handles the morph animation; JS only stores/restores `video.currentTime` to fake continuity across page loads.

**Tech Stack:** Vanilla HTML5, CSS3 (View Transitions API), vanilla JS (ES2020) — no build step, no dependencies.

---

## File Map

| File | Responsibility |
|------|----------------|
| `styles.css` | All styles — reset, layout, feed grid, cards, article layout, view transition rules |
| `transition.js` | Two behaviours in one file: (1) on feed page, stores `video.currentTime` on card click; (2) on article page, seeks hero video to stored time on load |
| `index.html` | Feed page — 2-column grid of 4 video cards |
| `article-1.html` | Article for BigBuckBunny |
| `article-2.html` | Article for ElephantsDream |
| `article-3.html` | Article for ForBiggerBlazes |
| `article-4.html` | Article for ForBiggerEscapes |

---

## Task 1: Shared stylesheet (`styles.css`)

**Files:**
- Create: `styles.css`

- [ ] **Step 1: Write the full stylesheet**

```css
/* styles.css */

@view-transition {
  navigation: auto;
}

::view-transition-group(video-1),
::view-transition-group(video-2),
::view-transition-group(video-3),
::view-transition-group(video-4) {
  animation-duration: 0.45s;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f5f5f0;
  color: #1a1a1a;
  min-height: 100vh;
}

/* ── Site header ── */
.site-header {
  padding: 2rem;
  border-bottom: 1px solid #e0e0da;
  margin-bottom: 2rem;
}

.site-title {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

/* ── Feed grid ── */
.feed {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem 4rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

/* ── Feed card ── */
.card-link {
  display: block;
  text-decoration: none;
  color: inherit;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04);
  overflow: hidden;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.card-link:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.08);
  transform: translateY(-2px);
}

.card-video-wrap {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #111;
}

.card-video-wrap video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-body {
  padding: 1.25rem 1.5rem 1.5rem;
}

.card-tag {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 0.5rem;
}

.card-headline {
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  margin-bottom: 0.5rem;
}

.card-excerpt {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #555;
  margin-bottom: 0.75rem;
}

.card-byline {
  font-size: 0.75rem;
  color: #999;
}

/* ── Article page ── */
.article-hero {
  width: 100%;
  aspect-ratio: 16 / 9;
  display: block;
  background: #111;
}

.article-hero video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.article-body {
  max-width: 800px;
  margin: 0 auto;
  padding: 2.5rem 2rem 4rem;
}

.article-back {
  display: inline-block;
  font-size: 0.85rem;
  color: #888;
  text-decoration: none;
  margin-bottom: 1.5rem;
}

.article-back:hover {
  color: #1a1a1a;
}

.article-tag {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 0.75rem;
}

.article-headline {
  font-size: 2rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin-bottom: 0.75rem;
}

.article-byline {
  font-size: 0.8rem;
  color: #999;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e0e0da;
}

.article-content p {
  font-size: 1rem;
  line-height: 1.75;
  color: #333;
  margin-bottom: 1.25rem;
}
```

- [ ] **Step 2: Verify file exists**

```bash
ls -la styles.css
```

Expected: file listed with non-zero size.

- [ ] **Step 3: Commit**

```bash
git init
git add styles.css
git commit -m "feat: add shared stylesheet with view transition rules"
```

---

## Task 2: Shared transition script (`transition.js`)

**Files:**
- Create: `transition.js`

- [ ] **Step 1: Write transition.js**

```javascript
// transition.js

// ── Feed page: store currentTime before navigating ──
document.querySelectorAll('.card-link[data-video-id]').forEach(link => {
  link.addEventListener('click', () => {
    const id = link.dataset.videoId;
    const video = link.querySelector('video');
    if (video) {
      sessionStorage.setItem(`vt-time-${id}`, video.currentTime);
    }
  });
});

// ── Article page: seek hero video to stored time ──
const heroVideo = document.getElementById('hero-video');
if (heroVideo) {
  const id = heroVideo.dataset.videoId;
  const stored = sessionStorage.getItem(`vt-time-${id}`);
  if (stored !== null) {
    heroVideo.currentTime = parseFloat(stored);
    sessionStorage.removeItem(`vt-time-${id}`);
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add transition.js
git commit -m "feat: add transition.js for video timestamp continuity"
```

---

## Task 3: Feed page (`index.html`)

**Files:**
- Create: `index.html`

- [ ] **Step 1: Write index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Brief</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <header class="site-header">
    <div class="site-title">The Brief</div>
  </header>

  <main class="feed">

    <article class="card">
      <a href="article-1.html" class="card-link" data-video-id="1">
        <div class="card-video-wrap">
          <video
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            style="view-transition-name: video-1"
            autoplay muted loop playsinline>
          </video>
        </div>
        <div class="card-body">
          <span class="card-tag">Nature</span>
          <h2 class="card-headline">Big Buck Bunny Returns to the Forest</h2>
          <p class="card-excerpt">A gentle giant navigates the woodland politics of theft, mischief, and surprising revenge in this classic open-source film.</p>
          <span class="card-byline">By Staff Reporter · Apr 18, 2026</span>
        </div>
      </a>
    </article>

    <article class="card">
      <a href="article-2.html" class="card-link" data-video-id="2">
        <div class="card-video-wrap">
          <video
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            style="view-transition-name: video-2"
            autoplay muted loop playsinline>
          </video>
        </div>
        <div class="card-body">
          <span class="card-tag">Sci-Fi</span>
          <h2 class="card-headline">Elephants Dream: A Vision of Surreal Machinery</h2>
          <p class="card-excerpt">Two inhabitants of a strange mechanical world explore their environment — with very different ideas about what it means.</p>
          <span class="card-byline">By A. Correspondent · Apr 18, 2026</span>
        </div>
      </a>
    </article>

    <article class="card">
      <a href="article-3.html" class="card-link" data-video-id="3">
        <div class="card-video-wrap">
          <video
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            style="view-transition-name: video-3"
            autoplay muted loop playsinline>
          </video>
        </div>
        <div class="card-body">
          <span class="card-tag">Action</span>
          <h2 class="card-headline">For Bigger Blazes: How Far Is Too Far?</h2>
          <p class="card-excerpt">A high-octane short that asks the eternal question: when explosions are this beautiful, does narrative even matter?</p>
          <span class="card-byline">By Senior Editor · Apr 18, 2026</span>
        </div>
      </a>
    </article>

    <article class="card">
      <a href="article-4.html" class="card-link" data-video-id="4">
        <div class="card-video-wrap">
          <video
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            style="view-transition-name: video-4"
            autoplay muted loop playsinline>
          </video>
        </div>
        <div class="card-body">
          <span class="card-tag">Adventure</span>
          <h2 class="card-headline">For Bigger Escapes: The Open Road Awaits</h2>
          <p class="card-excerpt">Speed, freedom, and the open horizon — a kinetic meditation on going fast and never looking back.</p>
          <span class="card-byline">By Travel Desk · Apr 18, 2026</span>
        </div>
      </a>
    </article>

  </main>

  <script src="transition.js"></script>
</body>
</html>
```

- [ ] **Step 2: Open in browser and verify**

Open `index.html` in Chrome 126+. Check:
- 2-column grid renders
- All 4 videos autoplay (muted)
- Card hover lifts the card slightly
- No console errors

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add feed page with 4 video cards"
```

---

## Task 4: First article page + verify transition (`article-1.html`)

**Files:**
- Create: `article-1.html`

This task proves the full loop works before building the remaining articles.

- [ ] **Step 1: Write article-1.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Big Buck Bunny Returns to the Forest — The Brief</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <div class="article-hero">
    <video
      id="hero-video"
      data-video-id="1"
      src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      style="view-transition-name: video-1"
      autoplay muted loop playsinline>
    </video>
  </div>

  <div class="article-body">
    <a href="index.html" class="article-back">← Back to feed</a>
    <span class="article-tag">Nature</span>
    <h1 class="article-headline">Big Buck Bunny Returns to the Forest</h1>
    <p class="article-byline">By Staff Reporter · Apr 18, 2026</p>
    <div class="article-content">
      <p>In the sun-dappled clearing at the heart of the forest, Big Buck Bunny has established an unlikely détente with the woodland creatures who once tormented him. The butterflies still flutter past his nose. The squirrels still eye him with suspicion. But something has changed — a kind of earned peace that comes only from surviving what should have broken you.</p>
      <p>The Blender Foundation's 2008 open-source film set a template that has since influenced countless indie animators: the gentle giant premise, the slapstick revenge arc, the lush natural palette. What's less discussed is how formally rigorous the film is — every gag timed to the second, every background element doing double duty as foreshadowing.</p>
      <p>Revisiting it now, what strikes you most is the sound design. The forest breathes. Branches creak under invisible weight. The bunny's footfalls have a satisfying heaviness that anchors the comedy. It is, in short, a masterclass disguised as a children's short.</p>
      <p>The film remains freely available under Creative Commons, a fact that feels increasingly remarkable in an era of aggressive IP protection. That it continues to be used — as a test file, as a learning resource, as a demo — is a small daily victory for open culture.</p>
    </div>
  </div>

  <script src="transition.js"></script>
</body>
</html>
```

- [ ] **Step 2: Verify the view transition end-to-end**

1. Open `index.html` in Chrome 126+
2. Let BigBuckBunny video play for several seconds (so `currentTime > 0`)
3. Click the BigBuckBunny card
4. Observe: the video box morphs from the card position to full-width hero
5. Observe: video continues from approximately the same point in the clip (may be 1–2 seconds off — acceptable)
6. Click "← Back to feed"
7. Verify feed reloads normally

If the video morph doesn't animate at all: confirm you're in Chrome 126+ and the `view-transition-name` values match exactly (`video-1` on both elements).

- [ ] **Step 3: Commit**

```bash
git add article-1.html
git commit -m "feat: add article-1 and verify view transition end-to-end"
```

---

## Task 5: Remaining article pages (`article-2.html` through `article-4.html`)

**Files:**
- Create: `article-2.html`
- Create: `article-3.html`
- Create: `article-4.html`

- [ ] **Step 1: Write article-2.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Elephants Dream: A Vision of Surreal Machinery — The Brief</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <div class="article-hero">
    <video
      id="hero-video"
      data-video-id="2"
      src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
      style="view-transition-name: video-2"
      autoplay muted loop playsinline>
    </video>
  </div>

  <div class="article-body">
    <a href="index.html" class="article-back">← Back to feed</a>
    <span class="article-tag">Sci-Fi</span>
    <h1 class="article-headline">Elephants Dream: A Vision of Surreal Machinery</h1>
    <p class="article-byline">By A. Correspondent · Apr 18, 2026</p>
    <div class="article-content">
      <p>Somewhere between a fever dream and a philosophical treatise, Elephants Dream asks what happens when two people inhabit the same space but experience entirely different realities. Proog sees a living machine full of purpose and meaning. Emo sees chaos and danger. Neither is wholly wrong.</p>
      <p>The Blender Foundation's second open movie, released in 2006, remains one of the most formally ambitious short films made entirely with open-source tools. The character designs are strange and elongated, the environments impossible and yet internally consistent — there's a logic to the machinery, even if that logic is never explained.</p>
      <p>What has aged best is the film's refusal to resolve its central tension. Proog and Emo's argument about the nature of their world ends not in reconciliation but in rupture. The machine continues. The world indifferent to the argument of the men inside it.</p>
      <p>For a film made to showcase 3D software, it carries an unusual weight — a reminder that technical demonstrations can also be works of genuine artistic intent.</p>
    </div>
  </div>

  <script src="transition.js"></script>
</body>
</html>
```

- [ ] **Step 2: Write article-3.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>For Bigger Blazes: How Far Is Too Far? — The Brief</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <div class="article-hero">
    <video
      id="hero-video"
      data-video-id="3"
      src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
      style="view-transition-name: video-3"
      autoplay muted loop playsinline>
    </video>
  </div>

  <div class="article-body">
    <a href="index.html" class="article-back">← Back to feed</a>
    <span class="article-tag">Action</span>
    <h1 class="article-headline">For Bigger Blazes: How Far Is Too Far?</h1>
    <p class="article-byline">By Senior Editor · Apr 18, 2026</p>
    <div class="article-content">
      <p>There is a certain kind of spectacle that requires no justification. For Bigger Blazes announces its intentions in the first two seconds and never deviates from them: this is a film about fire, speed, and the particular pleasure of watching something very loud happen in slow motion.</p>
      <p>Shot as a test clip for Google's adaptive streaming infrastructure, it has nonetheless developed a cult following among video engineers who have watched it loop thousands of times during codec tests and buffer experiments. There's something almost meditative about it at low playback speeds.</p>
      <p>The colour palette — oranges and blacks and that specific shade of scorched chrome — has aged remarkably well. What felt like peak early-2010s action aesthetic now reads as a kind of timeless severity.</p>
      <p>One does not watch For Bigger Blazes so much as survive it. Running time: approximately 15 seconds. Impression: lasting.</p>
    </div>
  </div>

  <script src="transition.js"></script>
</body>
</html>
```

- [ ] **Step 3: Write article-4.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>For Bigger Escapes: The Open Road Awaits — The Brief</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <div class="article-hero">
    <video
      id="hero-video"
      data-video-id="4"
      src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
      style="view-transition-name: video-4"
      autoplay muted loop playsinline>
    </video>
  </div>

  <div class="article-body">
    <a href="index.html" class="article-back">← Back to feed</a>
    <span class="article-tag">Adventure</span>
    <h1 class="article-headline">For Bigger Escapes: The Open Road Awaits</h1>
    <p class="article-byline">By Travel Desk · Apr 18, 2026</p>
    <div class="article-content">
      <p>Speed is, at its most philosophical, a way of being somewhere else faster. For Bigger Escapes understands this. It is less a narrative than an argument — a kinetic case for motion as a form of freedom, made in the language of aerodynamics and blurred tarmac.</p>
      <p>Like its companion piece For Bigger Blazes, the clip was produced as a streaming test asset. But where Blazes is confrontational, Escapes is aspirational. The camera stays low and wide. The horizon is always ahead of you. The feeling is of perpetual arrival.</p>
      <p>Watch it on a large screen if you can. The depth of field work — shallow at the edges, razor sharp along the line of the vehicle — rewards the pixels. This is a clip that knows exactly what it is and maximises every second of its runtime.</p>
      <p>It has been playing on developer laptops and codec test benches since approximately 2012. In aggregate, it may be the most-watched piece of video content never intended to be watched. There's something beautiful about that.</p>
    </div>
  </div>

  <script src="transition.js"></script>
</body>
</html>
```

- [ ] **Step 4: Verify all 4 transitions work**

Open `index.html` in Chrome 126+. For each card:
1. Let the video play a few seconds
2. Click the card
3. Confirm: video morphs from card to hero position
4. Confirm: video resumes from approximately the same timestamp
5. Click "← Back to feed"
6. Confirm: feed loads normally, all videos still playing

- [ ] **Step 5: Commit**

```bash
git add article-2.html article-3.html article-4.html
git commit -m "feat: add remaining article pages, demo complete"
```

---

## Self-Review

**Spec coverage check:**
- ✅ 4 autoplaying video cards in 2-column grid — Task 3
- ✅ `view-transition-name` matching between feed and article — Tasks 3 & 4/5
- ✅ `@view-transition { navigation: auto }` — Task 1
- ✅ `animation-duration: 0.45s` with easing — Task 1
- ✅ Video timestamp stored before navigation — Task 2
- ✅ Hero video seeks to stored timestamp on load — Task 2
- ✅ Light/clean aesthetic — Task 1
- ✅ Article body: headline, byline, 3–4 paragraphs, back link — Tasks 4/5
- ✅ Videos from Google's public CDN — Tasks 3, 4, 5
- ✅ No build step, opens as local files — all tasks
- ✅ Graceful degradation (transitions are CSS-only, page nav works without them) — inherent in approach

**Placeholder scan:** No TBDs, no "implement later", all code blocks complete, all file paths exact.

**Type consistency:** `data-video-id` attribute used consistently across index.html, all article pages, and transition.js. `view-transition-name: video-{n}` matches exactly across feed and article elements. `sessionStorage` key `vt-time-${id}` used identically in both write (transition.js click handler) and read (transition.js hero seek).
