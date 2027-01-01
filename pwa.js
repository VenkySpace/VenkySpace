/* VenkySpace PWA helper — har page mein sirf ye ek line lagani hai:
   Root page (index.html):        <script src="pwa.js" defer></script>
   academic-resources page:       <script src="../pwa.js" defer></script>
   Ye file khud: (1) service worker register karti hai,
   (2) Android par "Install VenkySpace" button dikhati hai,
   (3) iPhone par Add to Home Screen ki chhoti guide dikhati hai. */
(function () {
  var scriptUrl = document.currentScript && document.currentScript.src;
  var base = scriptUrl ? scriptUrl.replace(/pwa\.js.*$/, '') : './';

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js').catch(function () {});
    });
  }

  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (standalone) return; // pehle se app ki tarah khula hai, button nahi chahiye
  try { if (localStorage.getItem('vs-pwa-dismissed')) return; } catch (e) {}

  function showBar(html, onClick) {
    var bar = document.createElement('div');
    bar.setAttribute('style',
      'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9999;' +
      'background:#0F151C;color:#fff;border-radius:16px;padding:12px 14px;display:flex;gap:10px;' +
      'align-items:center;font:14px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)');
    bar.innerHTML = html;
    var close = document.createElement('button');
    close.textContent = '✕';
    close.setAttribute('style', 'background:none;border:0;color:#fff;font-size:16px;cursor:pointer;padding:4px');
    close.onclick = function () {
      bar.remove();
      try { localStorage.setItem('vs-pwa-dismissed', '1'); } catch (e) {}
    };
    bar.appendChild(close);
    document.body.appendChild(bar);
    return bar;
  }

  /* Android / Chrome: asli install button */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    var bar = showBar(
      '<span style="flex:1"><b>VenkySpace app</b> home screen par lagao — ek tap mein khulega.</span>' +
      '<button id="vs-install" style="background:#fff;color:#0F151C;border:0;border-radius:10px;' +
      'padding:8px 14px;font-weight:600;cursor:pointer">Install</button>'
    );
    bar.querySelector('#vs-install').onclick = function () {
      bar.remove();
      deferred.prompt();
      deferred = null;
    };
  });

  /* iPhone / Safari: install button kaam nahi karta, guide dikhao */
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) {
    setTimeout(function () {
      showBar('<span style="flex:1"><b>VenkySpace app</b> lagane ke liye neeche <b>Share</b> dabao, phir <b>Add to Home Screen</b> chuno.</span>');
    }, 2500);
  }
})();
