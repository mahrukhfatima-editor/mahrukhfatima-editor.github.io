/* Add-on for the portfolio template. Runs after app.js and does not change it.
   1) Shows a project's video inside its popup when the project has a "video" value.
   2) Renames a few labels so they fit a video editor. */
(() => {
  'use strict';
  const c = window.PORTFOLIO;
  if (!c) return;
  const dialog = document.getElementById('project-dialog');
  const safeVideo = v => (typeof v === 'string' && /^(assets\/videos\/|https:\/\/)/.test(v)) ? v : '';

  function removeVideo() {
    const old = dialog.querySelector('.project-video');
    if (old) { old.pause(); old.remove(); }
  }
  dialog.addEventListener('close', removeVideo);

  document.querySelectorAll('#project-rail .project-card').forEach((card, i) => {
    const project = (c.projects || [])[i];
    const original = card.onclick;
    const hint = card.querySelector('small');
    if (hint) hint.textContent = '▶ Watch project';
    card.onclick = () => {
      if (original) original();
      removeVideo();
      const src = safeVideo(project && project.video);
      if (!src) return;
      const video = document.createElement('video');
      video.className = 'project-video';
      video.src = src + '#t=0.1';
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', 'Video: ' + project.title);
      Object.assign(video.style, {
        display: 'block', width: '100%', maxHeight: '60vh', margin: '1rem 0',
        borderRadius: '12px', background: '#000'
      });
      document.getElementById('project-description').after(video);
    };
  });

  const chapterNames = { about: 'About Me', journey: 'Experience' };
  document.querySelectorAll('#chapter-links a').forEach(a => {
    const name = chapterNames[a.dataset.section];
    const label = a.querySelector('b');
    if (name && label) label.textContent = name;
  });
  document.querySelectorAll('#toolkit-grid .eyebrow').forEach(e => { e.textContent = 'SKILL'; });
})();
