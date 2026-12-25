'use strict';
const langButton = document.getElementById('language');
const params = new URLSearchParams(location.search);
function updateLanguage(code) {
  document.documentElement.lang = code;
  document.title = code === 'en' ? 'Jiangyong Hu | 胡江勇' : '胡江勇 | Jiangyong Hu';
}
updateLanguage(params.get('lang') === 'zh' ? 'zh-CN' : 'en');
langButton.hidden = false;
langButton.addEventListener('click', () => {
  const code = document.documentElement.lang === 'en' ? 'zh-CN' : 'en';
  updateLanguage(code);
  if (/^https?:$/.test(location.protocol)) {
    const u = new URL(location.href);
    u.searchParams.set('lang', code === 'en' ? 'en' : 'zh');
    history.replaceState(null, '', u);
  }
});

const go2Video = document.getElementById('go2-video');
const videoSlot = go2Video.parentElement;
const experiments = document.getElementById('experiments');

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
    if (dialog === experiments) {
      experiments.querySelector('.chapters').before(go2Video);
    } else {
      go2Video.pause();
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
    dialog.querySelector('video')?.pause();
    if (dialog === experiments) videoSlot.append(go2Video);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});
