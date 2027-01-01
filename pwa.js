/* VenkySpace PWA helper + Install Counter (Microsoft Clarity)
   Root page (index.html):        <script src="pwa.js" defer></script>
   academic-resources page:       <script src="../pwa.js" defer></script>
   Counter: Clarity mein custom event jata hai, koi backend/server nahi chahiye.
   Events: pwa_install_shown, pwa_install_click, pwa_install_accepted,
           pwa_install_dismissed, pwa_installed, pwa_ios_guide_shown */
(function () {
  var scriptUrl = document.currentScript && document.currentScript.src;
  var base = scriptUrl ? scriptUrl.replace(/pwa\.js.*$/, '') : './';

  /* Clarity ko event bhejo — Clarity load na ho toh chup-chaap skip */
  function track(name) {
    try {
      if (typeof window.clarity === 'function') window.clarity('event', name);
    } catch (e) {}
  }

  /* Asli install ho gaya (Android/Chrome) — sabse pakka count yahi hai */
  window.addEventListener('appinstalled', function () {
    track('pwa_installed');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(base + 'sw.js').catch(function () {});
    });
  }

  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (standalone) {
    track('pwa_opened_as_app'); // app se khola = install kiya hua student
    return;
  }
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
    track('pwa_install_shown');
    var bar = showBar(
      '<span style="flex:1"><b>VenkySpace app</b> home screen par lagao — ek tap mein khulega.</span>' +
      '<button id="vs-install" style="background:#fff;color:#0F151C;border:0;border-radius:10px;' +
      'padding:8px 14px;font-weight:600;cursor:pointer">Install</button>'
    );
    bar.querySelector('#vs-install').onclick = function () {
      track('pwa_install_click');
      bar.remove();
      deferred.prompt();
      deferred.userChoice.then(function (choice) {
        track(choice && choice.outcome === 'accepted'
          ? 'pwa_install_accepted'
          : 'pwa_install_dismissed');
      }).catch(function () {});
      deferred = null;
    };
  });

  /* iPhone / Safari: install button kaam nahi karta, guide dikhao.
     Note: iPhone par asli install ka count Apple deta hi nahi,
     isliye yahan sirf guide dikhne ka event gin sakte hain. */
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) {
    setTimeout(function () {
      track('pwa_ios_guide_shown');
      showBar('<span style="flex:1"><b>VenkySpace app</b> lagane ke liye neeche <b>Share</b> dabao, phir <b>Add to Home Screen</b> chuno.</span>');
    }, 2500);
  }
})();
