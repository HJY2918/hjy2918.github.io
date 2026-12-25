'use strict';
const langButton = document.getElementById('language');
const pageUrl = new URL(location.href);
function updateLanguage(code) {
  document.documentElement.lang = code;
  document.title = code === 'en' ? 'Jiangyong Hu | 胡江勇' : '胡江勇 | Jiangyong Hu';
  if (/^https?:$/.test(pageUrl.protocol)) {
    pageUrl.searchParams.delete('v');
    if (code === 'en') pageUrl.searchParams.delete('lang');
    else pageUrl.searchParams.set('lang', 'zh');
    if (pageUrl.search !== location.search) {
      pageUrl.hash = location.hash;
      history.replaceState(null, '', pageUrl);
    }
  }
}
updateLanguage(pageUrl.searchParams.get('lang') === 'zh' ? 'zh-CN' : 'en');
langButton.hidden = false;
langButton.addEventListener('click', () => {
  updateLanguage(document.documentElement.lang === 'en' ? 'zh-CN' : 'en');
});

const go2Video = document.getElementById('go2-video');
const experiments = document.getElementById('experiments');

document.querySelectorAll('.video-slot').forEach(slot => {
  const video = slot.querySelector('video');
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => {
      if (other !== video) other.pause();
    });
  });
});

function playExperiment(video) {
  video.play().catch(error => {
    if (error.name === 'NotSupportedError') location.href = video.src;
  });
}

document.querySelectorAll('[data-dialog]').forEach(link => {
  const dialog = document.getElementById(link.dataset.dialog);
  if (!dialog.showModal) return;
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.querySelectorAll('video').forEach(video => video.pause());
    const inlineVideo = dialog.closest('article').querySelector('.video-slot video');
    if (inlineVideo && !dialog.classList.contains('figure-dialog')) {
      dialog.querySelector('header').after(inlineVideo);
    }
    dialog.showModal();
    const video = dialog.querySelector('video');
    if (video) {
      if (link.hasAttribute('data-start')) video.currentTime = Number(link.dataset.start);
      playExperiment(video);
    }
  });
});

experiments.querySelectorAll('[data-start]').forEach(button => {
  button.addEventListener('click', () => {
    go2Video.currentTime = Number(button.dataset.start);
    playExperiment(go2Video);
  });
});
document.querySelectorAll('.featured dialog').forEach(dialog => {
  dialog.addEventListener('close', () => {
    const video = dialog.querySelector('video');
    if (!video) return;
    video.pause();
    dialog.closest('article').querySelector('.video-slot')?.append(video);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
