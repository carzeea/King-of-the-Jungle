/* iPhone helper - Hardy Game Studio
   Shows iPhone/iPad players how to install the game (Share -> Add to Home Screen),
   tells them to open in Safari when the link was opened inside Snapchat/Instagram/etc.,
   and offers a reload button if the page fails to load.
   Usage: <script src="ios-helper.js" data-game="Game Name"></script>
   Exposes window.showIOSInstall() so a menu button can open the install card. */
(function () {
  var me = document.currentScript;
  var GAME = (me && me.getAttribute('data-game')) || document.title || 'this game';
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var standalone = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  var inApp = /FBAN|FBAV|FB_IAB|Instagram|Snapchat|Line\/|TikTok|musical_ly|Twitter|LinkedInApp|Pinterest|GSA\/|DuckDuckGo\/7/.test(ua);
  var isChromeIOS = /CriOS|EdgiOS|FxiOS/.test(ua);
  var LS = { get: function (k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set: function (k, v) { try { localStorage.setItem(k, v) } catch (e) { } } };

  function css() {
    if (document.getElementById('hgsIosCss')) return;
    var s = document.createElement('style'); s.id = 'hgsIosCss';
    s.textContent =
      '.hgs-ios{position:fixed;left:50%;transform:translateX(-50%);z-index:2147483600;width:min(92vw,420px);max-height:86vh;overflow:auto;' +
      'background:rgba(8,14,28,.97);color:#f2f6ff;border:2px solid #ffc94a;border-radius:18px;padding:16px 16px 14px;box-shadow:0 10px 40px #000c;' +
      'font:15px/1.45 -apple-system,system-ui,Arial,sans-serif;-webkit-user-select:none;user-select:none}' +
      '.hgs-ios.bottom{bottom:calc(14px + env(safe-area-inset-bottom))}.hgs-ios.top{top:calc(12px + env(safe-area-inset-top))}' +
      '.hgs-ios h3{margin:0 30px 8px 0;font-size:17px;color:#ffd75e;letter-spacing:.3px}' +
      '.hgs-ios ol{margin:6px 0 8px;padding-left:22px}.hgs-ios li{margin:5px 0}.hgs-ios b{color:#fff}' +
      '.hgs-ios .x{position:absolute;top:8px;right:10px;width:32px;height:32px;border:0;border-radius:50%;background:#ffffff1a;color:#fff;font-size:18px;line-height:32px;padding:0;cursor:pointer}' +
      '.hgs-ios .btns{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}' +
      '.hgs-ios .btn{flex:1;min-width:120px;padding:11px 10px;border-radius:12px;border:1px solid #ffc94a;background:#9b6a00;color:#fff;font-weight:800;font-size:15px;cursor:pointer;font-family:inherit}' +
      '.hgs-ios .btn.alt{background:#173a63;border-color:#5cc8ff}' +
      '.hgs-ios .ico{display:inline-block;width:20px;height:20px;vertical-align:-4px;margin:0 2px}' +
      '.hgs-ios .small{font-size:12.5px;color:#a9b8d4;margin:6px 0 0}' +
      '.hgs-arrow{position:fixed;z-index:2147483601;font-size:34px;color:#ffc94a;text-shadow:0 0 12px #000;animation:hgsB 1s ease-in-out infinite;pointer-events:none}' +
      '.hgs-arrow.down{left:50%;margin-left:-12px;bottom:calc(2px + env(safe-area-inset-bottom))}.hgs-arrow.up{right:14px;top:calc(2px + env(safe-area-inset-top))}' +
      '@keyframes hgsB{0%,100%{transform:translateY(0)}50%{transform:translateY(7px)}}.hgs-arrow.up{animation-name:hgsU}@keyframes hgsU{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}' +
      '@media (orientation:landscape) and (max-height:500px){.hgs-ios{width:min(70vw,520px);padding:12px 14px 10px;font-size:14px}.hgs-ios ol{margin:4px 0}.hgs-ios li{margin:2px 0}}';
    (document.head || document.documentElement).appendChild(s);
  }
  var SHARE = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="#5cc8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
  var ADD = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="#5cc8ff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';

  function close() { var c = document.querySelectorAll('.hgs-ios,.hgs-arrow'); for (var i = 0; i < c.length; i++) c[i].remove() }
  function card(html, pos, arrow) {
    css(); close();
    var d = document.createElement('div'); d.className = 'hgs-ios ' + (pos || 'bottom'); d.setAttribute('role', 'dialog');
    d.innerHTML = '<button class="x" aria-label="Close">✕</button>' + html;
    d.querySelector('.x').onclick = function (e) { e.stopPropagation(); close() };
    ['touchstart', 'touchend', 'pointerdown', 'mousedown', 'click', 'keydown'].forEach(function (ev) { d.addEventListener(ev, function (e) { e.stopPropagation() }) });
    document.body.appendChild(d);
    if (arrow) { var a = document.createElement('div'); a.className = 'hgs-arrow ' + arrow; a.textContent = arrow === 'down' ? '⬇' : '⬆'; document.body.appendChild(a) }
    return d;
  }
  function copyLink(btn) {
    var url = location.origin + location.pathname;
    function ok() { btn.textContent = 'Link copied ✓' }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, function () { prompt('Copy this link:', url) });
    else prompt('Copy this link:', url);
  }

  function showInApp() {
    var d = card('<h3>Open ' + GAME + ' in Safari</h3>' +
      '<p style="margin:0">You opened this link inside another app. The game runs best in Safari, and only Safari can add it to your Home Screen.</p>' +
      '<ol><li>Tap the <b>•••</b> or <b>Share ' + SHARE + '</b> button in this app</li><li>Tap <b>Open in Safari</b> (or Open in Browser)</li></ol>' +
      '<div class="btns"><button class="btn" data-copy>Copy link</button><button class="btn alt" data-ok>Play here anyway</button></div>' +
      '<p class="small">No "Open in Safari" option? Tap Copy link, open Safari and paste it into the address bar.</p>', 'top');
    d.querySelector('[data-copy]').onclick = function () { copyLink(this) };
    d.querySelector('[data-ok]').onclick = close;
  }
  function showInstall(manual) {
    if (standalone) { if (manual) card('<h3>Already installed ✓</h3><p style="margin:0">' + GAME + ' is running from your Home Screen.</p>'); return }
    if (inApp) { showInApp(); return }
    var steps = isChromeIOS
      ? '<li>Tap <b>Share ' + SHARE + '</b> at the top right, next to the address bar</li><li>Tap <b>Add to Home Screen ' + ADD + '</b> (scroll down if you don\'t see it)</li><li>Tap <b>Add</b></li>'
      : '<li>Tap <b>Share ' + SHARE + '</b> at the bottom of Safari<br><span class="small">Don\'t see it? Tap <b>•••</b> first, then Share.</span></li><li>Scroll down and tap <b>Add to Home Screen ' + ADD + '</b></li><li>Tap <b>Add</b></li>';
    var d = card('<h3>📲 Get ' + GAME + ' on your iPhone</h3>' +
      '<p style="margin:0">iPhones install web games from the Share menu. It\'s free, and there\'s no App Store needed.</p><ol>' + steps + '</ol>' +
      '<div class="btns"><button class="btn" data-ok>Got it</button></div>' +
      '<p class="small">The game then opens full screen from your Home Screen, like an app.</p>', isChromeIOS ? 'top' : 'bottom', isChromeIOS ? 'up' : 'down');
    d.querySelector('[data-ok]').onclick = function () { LS.set('hgs_ios_seen', String(Date.now())); close() };
  }
  window.showIOSInstall = function () { showInstall(true) };
  window.HGS_IOS = { isIOS: isIOS, standalone: standalone, inApp: inApp };

  // Load watchdog: if the page never finishes loading, or a script breaks while loading, offer a reload.
  var loaded = false, early = [];
  window.addEventListener('error', function (e) { if (!loaded && e && (e.filename || '').indexOf(location.origin) === 0) early.push(e.message) }, true);
  function trouble(why) {
    if (document.querySelector('.hgs-ios')) return;
    var d = card('<h3>Having trouble loading?</h3><p style="margin:0">' + GAME + ' didn\'t finish loading' + (why ? ' (' + why + ')' : '') + '. A slow or spotty connection is the usual cause.</p>' +
      '<div class="btns"><button class="btn" data-r>Reload</button><button class="btn alt" data-ok>Keep waiting</button></div>' +
      (isIOS ? '<p class="small">Still stuck? Open the link in Safari, or check that Low Data Mode and content blockers aren\'t blocking the site.</p>' : ''), 'top');
    d.querySelector('[data-r]').onclick = function () { location.reload() };
    d.querySelector('[data-ok]').onclick = close;
  }
  window.addEventListener('load', function () {
    loaded = true;
    if (early.length) setTimeout(function () { trouble('a file failed to start') }, 600);
  });
  setTimeout(function () { if (!loaded) trouble('it\'s taking a long time') }, 25000);

  if (!isIOS || standalone) return;
  function auto() {
    if (inApp) { setTimeout(showInApp, 1200); return }
    var seen = +LS.get('hgs_ios_seen') || 0;
    if (Date.now() - seen > 3 * 864e5) setTimeout(function () { if (!document.querySelector('.hgs-ios')) showInstall(false) }, 3500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();
