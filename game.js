/* 遊戲入口。遊戲和加密檔都在旁邊的 3d-view，這裡只負責直接進選單；離開遊戲就回到 3d-view */
(() => {
  const h = location.hash;
  if (!h) location.replace(location.pathname + location.search + '#/play');
  else if (!h.startsWith('#/play')) location.replace(new URL('../3d-view/' + h, location.origin + location.pathname).href);
})();
