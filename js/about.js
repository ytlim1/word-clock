'use strict';
(() => {
  const button = document.querySelector('#info');
  const dialog = document.querySelector('#about');
  const links = dialog.querySelectorAll('a');
  const labels = {
    en: ['About Word Clock','Preview based on v1.0.0','Developed by Why Tee Lim','GitHub repository','Release notes','Close'],
    'zh-Hant': ['關於文字時鐘','以 v1.0.0 為基礎的預覽版','開發者：Why Tee Lim','GitHub 程式碼庫','版本說明','關閉'],
    'zh-Hans': ['关于文字时钟','基于 v1.0.0 的预览版','开发者：Why Tee Lim','GitHub 代码库','版本说明','关闭']
  };
  function translate() {
    const [name,version,credit,repo,notes,close] = labels[document.documentElement.lang];
    button.setAttribute('aria-label',name);
    dialog.querySelector('h1').textContent = document.title;
    dialog.querySelector('#version').textContent = version;
    dialog.querySelector('#credit').textContent = credit;
    links[0].textContent = repo;
    links[1].textContent = notes;
    dialog.querySelector('button').textContent = close;
  }
  translate();
  document.querySelector('nav').addEventListener('click',translate);
  button.onclick = () => dialog.showModal();
})();
