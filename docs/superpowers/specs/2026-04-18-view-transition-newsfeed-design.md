# View Transition Newsfeed Demo — Design Spec

**Date:** 2026-04-18  
**Stack:** Vanilla HTML/CSS/JS, no build step  
**Approach:** Multi-page (MPA) with CSS `@view-transition`

---

## Goal

A demo showcasing the View Transitions API. A newsfeed-style front page with 4 autoplaying video cards. Clicking a card navigates to its article page, with a smooth view transition where the video morphs from its card position into a full-width hero — appearing to continue playing seamlessly.

---

## File Structure

```
index.html
article-1.html
article-2.html
article-3.html
article-4.html
styles.css
transition.js
```

No server required — opens directly in browser as local files (or via a simple static server).

---

## Videos

4 public MP4s from Google's sample video bucket:

| ID | File |
|----|------|
| 1  | `BigBuckBunny.mp4` |
| 2  | `ElephantsDream.mp4` |
| 3  | `ForBiggerBlazes.mp4` |
| 4  | `ForBiggerEscapes.mp4` |

Base URL: `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/`

---

## Visual Design

**Aesthetic:** Light / clean  
- Background: `#f5f5f0`  
- Text: `#1a1a1a`  
- Font: system sans-serif  
- Card border-radius: `8px`, subtle `box-shadow`  
- No aggressive color accents — let the video be the visual focus

---

## Feed Page (`index.html`)

### Layout

2-column CSS grid, centered, max-width `1100px`, padding `2rem`.

### Card structure

Each card:
- 16:9 `<video>` — `autoplay muted loop playsinline`
- `view-transition-name: video-{n}` set inline on the `<video>` element
- Headline (`h2`)
- Short excerpt (1–2 sentences, lorem)
- Byline / category tag
- Entire card is an `<a>` wrapping to `article-{n}.html`

### Navigation handler (`transition.js`, shared)

On click of any card link:
1. Read `video.currentTime` for that card's video
2. Store it to `sessionStorage` under key `vt-time-{n}`
3. Allow navigation to proceed (no `preventDefault`)

---

## Article Pages (`article-{n}.html`)

### Layout

Single column, max-width `800px`, centered.

### Hero

Full-width `<video>` at top — `autoplay muted loop playsinline`  
- `view-transition-name: video-{n}` matching the feed card  
- `width: 100%`, `aspect-ratio: 16/9`

On `DOMContentLoaded` (before first paint):
1. Read `sessionStorage.getItem('vt-time-{n}')`
2. If present, set `video.currentTime = storedTime` immediately
3. Clear the key from sessionStorage

### Body

Below the hero:
- Headline (`h1`)
- Byline / date
- 3–4 paragraphs of lorem body text
- "← Back to feed" link to `index.html`

---

## View Transition CSS

In `styles.css`:

```css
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
```

The browser automatically captures the old and new positions of each named element and interpolates between them. The video `view-transition-name` values must match exactly between the feed card and the article hero.

---

## Video Continuity Mechanic

MPA navigation destroys and recreates the video element. The illusion of continuity works as follows:

1. On the feed page, `currentTime` is stored before navigation
2. On the article page, the video seeks to that time before the transition paints
3. The view transition crossfade (0.45s) masks the brief moment of seek/decode

This works best when the video is already in the browser's media cache (i.e. it was playing on the feed). On first load of the article it may show a brief black frame — acceptable for a demo.

---

## Browser Support

View Transitions (MPA) require Chrome 126+ / Edge 126+. Not yet supported in Firefox or Safari. The demo should degrade gracefully (navigation works, just no transition animation) — no polyfill needed.

---

## Out of Scope

- Audio (videos are muted throughout)
- Mobile/responsive layout (desktop demo only)
- Real article content
- Back-transition (feed → article only)
