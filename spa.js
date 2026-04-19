// spa.js

// ── Data ──
const REELS = [
  {
    id: 1,
    src: 'videos/vertical-1.mp4',
    tag: 'Nature',
    title: 'Big Buck Bunny Returns to the Forest',
    excerpt: 'A gentle giant navigates the woodland politics of theft, mischief, and surprising revenge in this classic open-source film.',
    byline: 'By Staff Reporter · Apr 19, 2026',
    body: [
      'In the sun-dappled clearing at the heart of the forest, Big Buck Bunny has established an unlikely détente with the woodland creatures who once tormented him. The butterflies still flutter past his nose. The squirrels still eye him with suspicion. But something has changed — a kind of earned peace that comes only from surviving what should have broken you.',
      'The Blender Foundation\'s 2008 open-source film set a template that has since influenced countless indie animators: the gentle giant premise, the slapstick revenge arc, the lush natural palette. What\'s less discussed is how formally rigorous the film is — every gag timed to the second, every background element doing double duty as foreshadowing.',
      'Revisiting it now, what strikes you most is the sound design. The forest breathes. Branches creak under invisible weight. The bunny\'s footfalls have a satisfying heaviness that anchors the comedy. It is, in short, a masterclass disguised as a children\'s short.',
      'The film remains freely available under Creative Commons, a fact that feels increasingly remarkable in an era of aggressive IP protection. That it continues to be used — as a test file, as a learning resource, as a demo — is a small daily victory for open culture.'
    ]
  },
  {
    id: 2,
    src: 'videos/vertical-2.mp4',
    tag: 'Sci-Fi',
    title: 'Elephants Dream: A Vision of Surreal Machinery',
    excerpt: 'Two inhabitants of a strange mechanical world explore their environment — with very different ideas about what it means.',
    byline: 'By A. Correspondent · Apr 19, 2026',
    body: [
      'Somewhere between a fever dream and a philosophical treatise, Elephants Dream asks what happens when two people inhabit the same space but experience entirely different realities. Proog sees a living machine full of purpose and meaning. Emo sees chaos and danger. Neither is wholly wrong.',
      'The Blender Foundation\'s second open movie, released in 2006, remains one of the most formally ambitious short films made entirely with open-source tools. The character designs are strange and elongated, the environments impossible and yet internally consistent — there\'s a logic to the machinery, even if that logic is never explained.',
      'What has aged best is the film\'s refusal to resolve its central tension. Proog and Emo\'s argument about the nature of their world ends not in reconciliation but in rupture. The machine continues. The world indifferent to the argument of the men inside it.',
      'For a film made to showcase 3D software, it carries an unusual weight — a reminder that technical demonstrations can also be works of genuine artistic intent.'
    ]
  },
  {
    id: 3,
    src: 'videos/vertical-3.mp4',
    tag: 'Action',
    title: 'For Bigger Blazes: How Far Is Too Far?',
    excerpt: 'A high-octane short that asks the eternal question: when explosions are this beautiful, does narrative even matter?',
    byline: 'By Senior Editor · Apr 19, 2026',
    body: [
      'There is a certain kind of spectacle that requires no justification. For Bigger Blazes announces its intentions in the first two seconds and never deviates from them: this is a film about fire, speed, and the particular pleasure of watching something very loud happen in slow motion.',
      'Shot as a test clip for Google\'s adaptive streaming infrastructure, it has nonetheless developed a cult following among video engineers who have watched it loop thousands of times during codec tests and buffer experiments. There\'s something almost meditative about it at low playback speeds.',
      'The colour palette — oranges and blacks and that specific shade of scorched chrome — has aged remarkably well. What felt like peak early-2010s action aesthetic now reads as a kind of timeless severity.',
      'One does not watch For Bigger Blazes so much as survive it. Running time: approximately 15 seconds. Impression: lasting.'
    ]
  },
  {
    id: 4,
    src: 'videos/vertical-4.mp4',
    tag: 'Adventure',
    title: 'For Bigger Escapes: The Open Road Awaits',
    excerpt: 'Speed, freedom, and the open horizon — a kinetic meditation on going fast and never looking back.',
    byline: 'By Travel Desk · Apr 19, 2026',
    body: [
      'Speed is, at its most philosophical, a way of being somewhere else faster. For Bigger Escapes understands this. It is less a narrative than an argument — a kinetic case for motion as a form of freedom, made in the language of aerodynamics and blurred tarmac.',
      'Like its companion piece For Bigger Blazes, the clip was produced as a streaming test asset. But where Blazes is confrontational, Escapes is aspirational. The camera stays low and wide. The horizon is always ahead of you. The feeling is of perpetual arrival.',
      'Watch it on a large screen if you can. The depth of field work — shallow at the edges, razor sharp along the line of the vehicle — rewards the pixels. This is a clip that knows exactly what it is and maximises every second of its runtime.',
      'It has been playing on developer laptops and codec test benches since approximately 2012. In aggregate, it may be the most-watched piece of video content never intended to be watched. There\'s something beautiful about that.'
    ]
  }
];

// ── Video pool ──
// Each video element is created once and reused — DOM reparenting keeps playback alive
const videoEls = {};

function initVideoPool() {
  REELS.forEach(reel => {
    const video = document.createElement('video');
    video.src = reel.src;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute('aria-hidden', 'true');
    video.dataset.id = reel.id;
    videoEls[reel.id] = video;
  });
}

// ── Transition helper ──
function withTransition(callback) {
  if (!document.startViewTransition) { callback(); return; }
  return document.startViewTransition(callback);
}

// ── Feed view ──
function renderFeed(preserveTransitionId = null) {
  const app = document.getElementById('app');
  const activeVideo = document.querySelector('#article-container video');
  if (activeVideo) activeVideo.remove();
  app.innerHTML = '';

  const feed = document.createElement('div');
  feed.className = 'feed';

  REELS.forEach(reel => {
    const video = videoEls[reel.id];
    if (reel.id !== preserveTransitionId) video.style.viewTransitionName = '';

    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.id = reel.id;

    const overlay = document.createElement('div');
    overlay.className = 'card-overlay';
    if (reel.id === preserveTransitionId) overlay.style.viewTransitionName = 'hero-gradient';


    const tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = reel.tag;
    if (reel.id === preserveTransitionId) tag.style.viewTransitionName = 'hero-tag';

    const bottom = document.createElement('div');
    bottom.className = 'card-bottom';

    const title = document.createElement('h2');
    title.className = 'card-title';
    title.textContent = reel.title;
    if (reel.id === preserveTransitionId) title.style.viewTransitionName = 'hero-title';

    const divider = document.createElement('hr');
    divider.className = 'card-divider';

    const excerpt = document.createElement('p');
    excerpt.className = 'card-excerpt';
    excerpt.textContent = reel.excerpt;

    const byline = document.createElement('p');
    byline.className = 'card-byline';
    byline.textContent = reel.byline;

    const progress = document.createElement('div');
    progress.className = 'card-progress';

    const progressTime = document.createElement('span');
    progressTime.className = 'card-progress-time';

    const progressTrack = document.createElement('div');
    progressTrack.className = 'card-progress-track';

    const progressFill = document.createElement('div');
    progressFill.className = 'card-progress-fill';

    const updateProgress = () => {
      if (!video.duration) return;
      progressFill.style.width = (video.currentTime / video.duration * 100) + '%';
      const s = Math.floor(video.currentTime);
      progressTime.textContent = `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
    };

    if (video._progressHandler) video.removeEventListener('timeupdate', video._progressHandler);
    video._progressHandler = updateProgress;
    video.addEventListener('timeupdate', updateProgress);
    updateProgress();

    if (reel.id === preserveTransitionId) progress.style.viewTransitionName = 'hero-progress';
    progressTrack.appendChild(progressFill);
    progress.append(progressTime, progressTrack);
    bottom.append(title, divider, excerpt, byline);
    overlay.append(tag, bottom);
    card.append(video, overlay, progress);
    card.addEventListener('click', () => openArticle(reel.id));
    feed.appendChild(card);
  });

  app.appendChild(feed);
}

// ── Article view ──
function renderArticle(reel, video) {
  const app = document.getElementById('app');
  video.remove();
  app.innerHTML = '';

  const backdrop = document.createElement('div');
  backdrop.id = 'article-backdrop';

  const container = document.createElement('div');
  container.id = 'article-container';

  const gradient = document.createElement('div');
  gradient.className = 'article-gradient';
  gradient.style.viewTransitionName = 'hero-gradient';

  const gradientBg = document.createElement('div');
  gradientBg.className = 'article-gradient-bg';

  const tag = document.createElement('span');
  tag.className = 'article-tag';
  tag.textContent = reel.tag;
  tag.style.viewTransitionName = 'hero-tag';

  const back = document.createElement('button');
  back.className = 'panel-back';
  back.textContent = '✕';
  back.addEventListener('click', closeArticle);

  const panel = document.createElement('div');
  panel.id = 'article-panel';
  panel.addEventListener('click', () => {
    panel.classList.toggle('expanded');
    gradientBg.classList.toggle('expanded');
  });

  const handle = document.createElement('div');
  handle.className = 'panel-handle';
  const handleBar = document.createElement('div');
  handleBar.className = 'panel-handle-bar';
  handle.appendChild(handleBar);

  const inner = document.createElement('div');
  inner.className = 'panel-inner';

  const title = document.createElement('h1');
  title.className = 'article-title';
  title.textContent = reel.title;
  title.style.viewTransitionName = 'hero-title';

  const byline = document.createElement('p');
  byline.className = 'article-byline';
  byline.textContent = reel.byline;

  const excerpt = document.createElement('p');
  excerpt.className = 'article-excerpt';
  excerpt.textContent = reel.excerpt;

  const body = document.createElement('div');
  body.className = 'article-body';
  reel.body.forEach(para => {
    const p = document.createElement('p');
    p.textContent = para;
    body.appendChild(p);
  });

  const progress = document.createElement('div');
  progress.className = 'card-progress';
  const progressTime = document.createElement('span');
  progressTime.className = 'card-progress-time';
  const progressTrack = document.createElement('div');
  progressTrack.className = 'card-progress-track';
  const progressFill = document.createElement('div');
  progressFill.className = 'card-progress-fill';

  const updateProgress = () => {
    if (!video.duration) return;
    progressFill.style.width = (video.currentTime / video.duration * 100) + '%';
    const s = Math.floor(video.currentTime);
    progressTime.textContent = `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  };
  if (video._progressHandler) video.removeEventListener('timeupdate', video._progressHandler);
  video._progressHandler = updateProgress;
  video.addEventListener('timeupdate', updateProgress);
  updateProgress();

  progress.style.viewTransitionName = 'hero-progress';
  progressTrack.appendChild(progressFill);
  progress.append(progressTime, progressTrack);

  inner.append(title, byline, excerpt, body);
  panel.append(handle, inner);
  container.append(video, gradient, gradientBg, tag, progress, panel);
  app.append(backdrop, container, back);
}

function openArticle(id) {
  const reel = REELS.find(r => r.id === id);
  const card = document.querySelector(`.card[data-id="${id}"]`);
  const video = videoEls[id];
  const tag = card.querySelector('.card-tag');
  const title = card.querySelector('.card-title');
  const overlay = card.querySelector('.card-overlay');
  const cardProgress = card.querySelector('.card-progress');

  video.style.viewTransitionName = 'hero-video';
  tag.style.viewTransitionName = 'hero-tag';
  title.style.viewTransitionName = 'hero-title';
  overlay.style.viewTransitionName = 'hero-gradient';
  cardProgress.style.viewTransitionName = 'hero-progress';

  const t = withTransition(() => {
    Object.entries(videoEls).forEach(([vid_id, v]) => {
      if (parseInt(vid_id) !== id) v.pause();
    });
    renderArticle(reel, video);
  });
  if (t && t.finished) t.finished.then(() => {
    video.style.viewTransitionName = '';
    const g = document.querySelector('.article-gradient');
    if (g) g.style.viewTransitionName = '';
    const p = document.querySelector('#article-container .card-progress');
    if (p) p.style.viewTransitionName = '';
  });
}

function closeArticle() {
  const video = document.querySelector('#article-container video');
  const id = parseInt(video.dataset.id);
  const tag = document.querySelector('.article-tag');
  const title = document.querySelector('.article-title');
  const gradient = document.querySelector('.article-gradient');
  const articleProgress = document.querySelector('#article-container .card-progress');

  video.style.viewTransitionName = 'hero-video';
  tag.style.viewTransitionName = 'hero-tag';
  title.style.viewTransitionName = 'hero-title';
  gradient.style.viewTransitionName = 'hero-gradient';
  articleProgress.style.viewTransitionName = 'hero-progress';

  const t = withTransition(() => {
    renderFeed(id);
    Object.values(videoEls).forEach(v => v.play());
  });
  if (t && t.finished) t.finished.then(() => {
    video.style.viewTransitionName = '';
    const card = document.querySelector(`.card[data-id="${id}"]`);
    if (card) {
      card.querySelector('.card-tag').style.viewTransitionName = '';
      card.querySelector('.card-title').style.viewTransitionName = '';
      card.querySelector('.card-overlay').style.viewTransitionName = '';
      card.querySelector('.card-progress').style.viewTransitionName = '';
    }
  });
}

// ── Init ──
initVideoPool();
document.addEventListener('DOMContentLoaded', renderFeed);
