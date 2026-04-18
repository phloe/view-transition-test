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
