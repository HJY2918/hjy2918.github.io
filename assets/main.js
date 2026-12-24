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
