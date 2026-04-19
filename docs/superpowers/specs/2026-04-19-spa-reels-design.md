# SPA Reels View Transition Demo — Design Spec

**Date:** 2026-04-19
**Stack:** Vanilla HTML/CSS/JS, no build step
**Approach:** SPA with `document.startViewTransition()`, DOM reparenting for true video continuity

---

## Goal

A new standalone SPA demo (`spa.html`) showcasing the View Transitions API with vertical (9:16) reels. A 2-column peek grid of autoplaying reels with editorial metadata overlaid. Tapping a reel triggers a view transition where the video morphs to fullscreen and the metadata elements morph into an article panel that slides up from the bottom — with the video never stopping playback.

---

## Key Principle: True Video Continuity

Unlike the MPA demo, this SPA keeps `<video>` elements alive in the DOM from first paint. When a card is tapped, the actual `<video>` DOM node is **moved** (reparented) from its card slot into the article hero container inside the `startViewTransition()` callback. Moving a video element in the DOM does not interrupt playback — the video continues running at the same timestamp with no seek required. This is the core technical advantage of the SPA approach.

---

## File Structure

```
spa.html      — standalone SPA page
spa.css       — all styles for the SPA (feed, article, transitions)
spa.js        — all logic (data, rendering, view transitions, back navigation)
videos/       — existing local video files (unchanged)
```

No changes to any existing files (`index.html`, `styles.css`, `transition.js`, `article-*.html`).

---

## Data

4 reels defined as a JS array in `spa.js`:

```js
const REELS = [
  {
    id: 1,
    src: 'videos/vertical-1.mp4',
    tag: 'Nature',
    title: 'Big Buck Bunny Returns to the Forest',
    excerpt: 'A gentle giant navigates the woodland politics of theft, mischief, and surprising revenge in this classic open-source film.',
    byline: 'By Staff Reporter · Apr 19, 2026',
    body: [/* 4 paragraph strings */]
  },
  {
    id: 2,
    src: 'videos/vertical-2.mp4',
    tag: 'Sci-Fi',
    title: 'Elephants Dream: A Vision of Surreal Machinery',
    excerpt: 'Two inhabitants of a strange mechanical world explore their environment — with very different ideas about what it means.',
    byline: 'By A. Correspondent · Apr 19, 2026',
    body: [/* 4 paragraph strings */]
  },
  {
    id: 3,
    src: 'videos/vertical-3.mp4',
    tag: 'Action',
    title: 'For Bigger Blazes: How Far Is Too Far?',
    excerpt: 'A high-octane short that asks the eternal question: when explosions are this beautiful, does narrative even matter?',
    byline: 'By Senior Editor · Apr 19, 2026',
    body: [/* 4 paragraph strings */]
  },
  {
    id: 4,
    src: 'videos/vertical-4.mp4',
    tag: 'Adventure',
    title: 'For Bigger Escapes: The Open Road Awaits',
    excerpt: 'Speed, freedom, and the open horizon — a kinetic meditation on going fast and never looking back.',
    byline: 'By Travel Desk · Apr 19, 2026',
    body: [/* 4 paragraph strings */]
  }
];
```

Body paragraphs are the same lorem-style content used in the MPA demo article pages.

---

## Feed View

### Layout

- Viewport-height app container (`height: 100dvh`, `overflow-y: scroll`)
- 2-column CSS grid, full-width, no outer padding
- Each card: `aspect-ratio: 9/16`, `overflow: hidden`, `border-radius: 12px`, `position: relative`

### Card structure

```html
<div class="card" data-id="1">
  <video src="videos/bunny-trailer.mp4" autoplay muted loop playsinline aria-hidden="true"></video>
  <div class="card-overlay">
    <span class="card-tag">Nature</span>
    <div class="card-bottom">
      <h2 class="card-title">Big Buck Bunny Returns to the Forest</h2>
      <hr class="card-divider">
      <p class="card-excerpt">A gentle giant navigates…</p>
      <p class="card-byline">By Staff Reporter · Apr 19, 2026</p>
    </div>
  </div>
</div>
```

### Overlay styling

- Dark gradient: `linear-gradient(to bottom, transparent 0%, transparent 30%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0.65) 62%, rgba(0,0,0,0.85) 78%, rgba(0,0,0,0.92) 100%)`
- Category pill: `position: absolute; top: 12px; left: 12px` — pill shape, frosted glass (`background: rgba(255,255,255,0.15); backdrop-filter: blur(8px)`)
- Bottom block: `position: absolute; bottom: 0; left: 0; right: 0; padding: 16px`
- Title: `font-size: 1rem; font-weight: 800; color: #fff; margin-bottom: 8px`
- Divider: `1px solid rgba(255,255,255,0.2); margin: 8px 0`
- Excerpt: 2-line clamp (`display: -webkit-box; -webkit-line-clamp: 2; overflow: hidden`), `font-size: 0.8rem; color: rgba(255,255,255,0.75)`
- Byline: `font-size: 0.7rem; color: rgba(255,255,255,0.5); margin-top: 6px`

---

## Article View

### Video hero

- `<video>` element moved from card slot into `#article-hero` (`position: fixed; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0`)
- Other 3 videos are paused on article enter, resumed on article exit

### Article panel

- `position: fixed; bottom: 0; left: 0; right: 0; height: 58vh; z-index: 1`
- `background: rgba(10, 10, 10, 0.88); backdrop-filter: blur(20px)`
- `border-radius: 20px 20px 0 0`
- `overflow-y: scroll`
- Panel animates in via `@keyframes slideUp` (translateY 100% → 0, duration 0.35s, ease-out), running inside the view transition

Panel contents (top to bottom):
1. Back button (`←`) — `position: sticky; top: 0`
2. Category pill (`.article-tag`) — matches `view-transition-name: hero-tag`
3. Headline (`h1.article-title`) — matches `view-transition-name: hero-title`
4. Byline
5. Full excerpt + 4 body paragraphs (fade in, no morph)

---

## View Transition Mechanics

### Named elements (assigned dynamically, removed after transition)

| Element | `view-transition-name` | Old position | New position |
|---|---|---|---|
| `<video>` of tapped card | `hero-video` | Card slot in grid | Fixed fullscreen |
| Category pill of tapped card | `hero-tag` | Top-left of card | Top of article panel |
| Headline of tapped card | `hero-title` | Bottom of card overlay | Large h1 in article panel |

### Transition CSS

```css
::view-transition-group(hero-video) {
  animation-duration: 0.4s;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
::view-transition-group(hero-tag),
::view-transition-group(hero-title) {
  animation-duration: 0.35s;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Feed → Article sequence (in JS)

```js
function openArticle(id) {
  const reel = REELS.find(r => r.id === id);
  const card = document.querySelector(`.card[data-id="${id}"]`);
  const video = card.querySelector('video');
  const tag = card.querySelector('.card-tag');
  const title = card.querySelector('.card-title');

  // Assign transition names
  video.style.viewTransitionName = 'hero-video';
  tag.style.viewTransitionName = 'hero-tag';
  title.style.viewTransitionName = 'hero-title';

  document.startViewTransition(() => {
    // Pause non-active videos
    document.querySelectorAll('.card video').forEach(v => {
      if (v !== video) v.pause();
    });

    // Render article view (replaces feed in #app)
    renderArticle(reel, video);

    // Remove transition names (now on new elements)
    video.style.viewTransitionName = '';
  });
}
```

`renderArticle(reel, video)`:
- Clears `#app`
- Creates `#article-hero` div, appends the `video` element into it (reparenting)
- Creates `#article-panel` with back button, tag (with `view-transition-name: hero-tag`), title (with `view-transition-name: hero-title`), byline, body
- Appends both to `#app`

### Article → Feed sequence

```js
function closeArticle() {
  const video = document.querySelector('#article-hero video');
  const id = parseInt(video.dataset.id); // data-id set on render
  const tag = document.querySelector('.article-tag');
  const title = document.querySelector('.article-title');

  video.style.viewTransitionName = 'hero-video';
  tag.style.viewTransitionName = 'hero-tag';
  title.style.viewTransitionName = 'hero-title';

  document.startViewTransition(() => {
    renderFeed(); // re-renders all 4 cards with videos in slots
    // video is moved back to its card slot inside renderFeed
    video.style.viewTransitionName = '';

    // Resume all videos
    document.querySelectorAll('.card video').forEach(v => v.play());
  });
}
```

`renderFeed()` must place the previously-active video back into its card slot (by matching `data-id`).

---

## Video Pool Strategy

To keep videos alive across renders, `spa.js` maintains a module-level map:

```js
const videoEls = {}; // { id: HTMLVideoElement }
```

On first load, all 4 video elements are created once and stored in `videoEls`. `renderFeed()` and `renderArticle()` pull from this map rather than creating new elements. This guarantees the same DOM node is reused every time — no playback interruption on any navigation.

---

## Browser Support

`document.startViewTransition()` requires Chrome 111+ / Edge 111+. Not supported in Firefox or Safari. Degrades gracefully: if `startViewTransition` is unavailable, fall back to direct DOM swap with no animation.

```js
function withTransition(callback) {
  if (!document.startViewTransition) return callback();
  return document.startViewTransition(callback);
}
```

---

## Aesthetic

Same light/clean base as the existing demo (body `#f5f5f0`) for the page chrome, but the feed itself is full-bleed dark (videos fill cells edge-to-edge). Article panel is dark (`rgba(10,10,10,0.88)`) with white text — consistent with the fullscreen video backdrop.

---

## Out of Scope

- Swipe gestures (click/tap only)
- Keyboard navigation
- Video sound toggle
- Mobile touch events (desktop demo)
- Routing / URL state
