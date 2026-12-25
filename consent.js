/* Družina Moravy, z. s. — cookie consent (CMP), 2026-12-25.
   Default consent is denied in each page head before GTM loads.
   This banner stores the choice in localStorage 'dm-consent' and
   sends a Google consent update + dataLayer event. */
(function () {
  var KEY = 'dm-consent';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(choice) {
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    if (choice === 'granted') {
      gtag('consent', 'update', {
        'analytics_storage': 'granted',
        'ad_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'denied'
      });
    } else {
      gtag('consent', 'update', {
        'analytics_storage': 'denied',
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied'
      });
    }
    window.dataLayer.push({ 'event': 'consent_update', 'consent_choice': choice });
  }
  var existing = stored();
  if (existing === 'granted' || existing === 'denied') { apply(existing); return; }

  function show() {
    if (!document.body) return;
    var bar = document.createElement('div');
    bar.id = 'dm-consent-banner';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Souhlas s cookies');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;' +
      'background:#0b2340;color:#fff;border:2px solid #e8c33a;border-radius:14px;' +
      'padding:14px 16px;font:15px/1.45 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.45);' +
      'display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between';
    var text = document.createElement('p');
    text.style.cssText = 'margin:0;flex:1 1 260px';
    text.innerHTML = 'Používáme cookies pro měření návštěvnosti a účinnosti propagace spolku. ' +
      'Souhlas můžete kdykoli odvolat. <a href="ochrana-udaju.html" style="color:#e8c33a">Ochrana údajů</a>';
    var btns = document.createElement('div');
    btns.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap';
    function button(label, choice) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'cursor:pointer;border-radius:10px;padding:10px 18px;font:600 15px system-ui,sans-serif;' +
        (choice === 'granted'
          ? 'background:#e8c33a;color:#0b2340;border:2px solid #e8c33a'
          : 'background:transparent;color:#fff;border:2px solid #fff');
      b.addEventListener('click', function () {
        try { localStorage.setItem(KEY, choice); } catch (e) {}
        apply(choice);
        bar.remove();
      });
      return b;
    }
    btns.appendChild(button('Přijmout', 'granted'));
    btns.appendChild(button('Odmítnout', 'denied'));
    bar.appendChild(text);
    bar.appendChild(btns);
    document.body.appendChild(bar);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', show);
  } else { show(); }
})();
/* Hardening 2026-12-25: cache-busted include on every page; banner is
   appended to body and choice persists in localStorage dm-consent. */
