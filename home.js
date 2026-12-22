(function () {
  'use strict';
  var p = location.pathname;
  if (p !== '/' && p !== '/index.php' && p !== '/index.html') return;
  if (window.__giHome) return;
  window.__giHome = 1;

  var IMG = 'https://cdn.jsdelivr.net/gh/raphaelguerraflats/guerraincorp-site@daf1ea6aad3177de96a458e279a0d1e58ca82960/paulista-noite.jpg';
  var de = document.documentElement;
  de.className += ' gi-home';

  var P = 'html.gi-home ';
  var C = 'html.gi-home.gi-cod ';
  var css = [
    P + '#banner{position:relative;display:flex;align-items:center;justify-content:center;height:auto;min-height:640px;padding:70px 0;background:#0b1020 url("' + IMG + '") center 45%/cover no-repeat !important;overflow:hidden}',
    P + '#banner::before{content:"";position:absolute;left:0;right:0;top:0;bottom:0;background:linear-gradient(180deg,rgba(5,9,22,.55) 0%,rgba(5,9,22,.18) 45%,rgba(5,9,22,.62) 100%);z-index:1;pointer-events:none}',
    P + '#banner .carousel{position:absolute;left:0;right:0;top:0;bottom:0;z-index:0}',
    P + '#banner .carousel-item img{opacity:0}',
    P + '#banner .carousel-caption{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%);white-space:nowrap}',
    P + '#banner .carousel-control-prev,' + P + '#banner .carousel-control-next,' + P + '#banner .carousel-indicators{display:none !important}',
    P + '#banner .search-area{display:block !important;position:relative;z-index:2;width:100%;margin:0;padding:0;background:transparent}',
    P + '.gi-wrap{width:100%;max-width:900px;margin:0 auto;padding:0 16px;box-sizing:border-box}',
    P + '.gi-h{margin:0 0 18px;text-align:center;color:#fff;font:600 30px/1.2 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.01em;text-shadow:0 2px 14px rgba(0,0,0,.45)}',
    P + '.gi-tabs{display:flex;gap:3px}',
    P + '.gi-tab{pointer-events:auto;-webkit-appearance:none;appearance:none;border:0;cursor:pointer;padding:11px 24px;border-radius:8px 8px 0 0;background:rgba(10,16,34,.68);color:#fff;font:700 13px/1 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase}',
    P + '.gi-tab:hover{background:rgba(10,16,34,.85)}',
    P + '.gi-tab:focus-visible{outline:2px solid #fff;outline-offset:2px}',
    P + '.gi-tab.on{background:#fff;color:#0b1020}',
    P + '#banner .search-area-inner{max-width:none !important;width:100% !important;margin:0 !important;padding:18px !important;background:#fff !important;border-radius:0 8px 8px 8px;box-shadow:0 18px 50px rgba(0,0,0,.35)}',
    P + '#BuscaRapida::before{display:none !important;content:none !important}',
    P + '#BuscaRapida>div{display:grid !important;grid-template-columns:1fr 1fr 1fr auto;gap:12px;align-items:stretch;padding:0 !important;margin:0 !important;background:transparent !important;width:auto}',
    P + '#BuscaRapida>div>div{margin:0 !important;padding:0 !important;min-width:0;width:auto !important}',
    P + '#BuscaRapida>div>div:nth-child(1),' + P + '#BuscaRapida>div>div:nth-child(5),' + P + '#BuscaRapida>div>div:nth-child(6){display:none !important}',
    P + '#BuscaRapida .selectBox-dropdown,' + P + '#BuscaRapida select,' + P + '#BuscaRapida input[type=text]{width:100% !important;max-width:100%;box-sizing:border-box}',
    P + '#BuscaRapida button[type=submit]{height:100%;min-height:46px;padding:0 30px;white-space:nowrap}',
    C + '#BuscaRapida>div{grid-template-columns:1fr auto}',
    C + '#BuscaRapida>div>div:nth-child(2),' + C + '#BuscaRapida>div>div:nth-child(3),' + C + '#BuscaRapida>div>div:nth-child(4){display:none !important}',
    C + '#BuscaRapida>div>div:nth-child(6){display:block !important}',
    P + '.gi-credit{position:absolute;right:14px;bottom:10px;z-index:3;font:400 11px/1.3 Montserrat,Mulish,Arial,sans-serif;color:rgba(255,255,255,.78)}',
    P + '.gi-credit a{color:rgba(255,255,255,.9);text-decoration:underline}',
    '@media(max-width:767px){' +
      P + '#banner{min-height:0;padding:56px 0 64px}' +
      P + '.gi-h{font-size:23px;margin-bottom:14px}' +
      P + '.gi-tab{flex:1;padding:12px 6px;font-size:12px;letter-spacing:.06em;text-align:center}' +
      P + '#banner .search-area-inner{padding:14px !important}' +
      P + '#BuscaRapida>div,' + C + '#BuscaRapida>div{grid-template-columns:1fr;gap:10px}' +
      P + '.gi-credit{right:10px;bottom:6px;font-size:10px}' +
    '}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'gi-home-css';
  st.appendChild(document.createTextNode(css));
  (document.head || de).appendChild(st);

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var ban = document.getElementById('banner');
    var form = document.getElementById('BuscaRapida');
    var inner = ban && ban.querySelector('.search-area-inner');
    if (!ban || !form || !inner || !ban.contains(form)) {
      de.className = de.className.replace(' gi-home', '');
      return;
    }
    var neg = document.getElementById('boxcodtiponegocio');
    var sels = form.querySelectorAll('#boxcodtipoimovel,#boxcidade,select[name=boxregiao]');

    var wrap = document.createElement('div');
    wrap.className = 'gi-wrap';
    var h = document.createElement('h2');
    h.className = 'gi-h';
    h.textContent = 'Encontre o seu im\u00f3vel';
    var tabs = document.createElement('div');
    tabs.className = 'gi-tabs';
    tabs.setAttribute('role', 'tablist');
    inner.parentNode.insertBefore(wrap, inner);
    wrap.appendChild(h);
    wrap.appendChild(tabs);
    wrap.appendChild(inner);

    function setNeg(v) {
      if (!neg || neg.value === v) return;
      neg.value = v;
      var $ = window.jQuery;
      if ($) {
        var $s = $(neg);
        try { if ($s.selectBox) $s.selectBox('value', v); } catch (e) {}
        $s.trigger('change');
      } else {
        var ev = document.createEvent('Event');
        ev.initEvent('change', true, true);
        neg.dispatchEvent(ev);
      }
    }

    var btns = {};
    function setMode(m) {
      var cod = m === 'cod';
      de.classList.toggle('gi-cod', cod);
      for (var i = 0; i < sels.length; i++) sels[i].disabled = cod;
      if (!cod) setNeg(m === 'alugar' ? 'locacao' : 'venda');
      for (var k in btns) {
        btns[k].className = 'gi-tab' + (k === m ? ' on' : '');
        btns[k].setAttribute('aria-selected', k === m ? 'true' : 'false');
      }
    }
    function mk(m, label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'gi-tab';
      b.setAttribute('role', 'tab');
      b.textContent = label;
      b.addEventListener('click', function () { setMode(m); });
      btns[m] = b;
      tabs.appendChild(b);
    }
    mk('comprar', 'Comprar');
    mk('alugar', 'Alugar');
    mk('cod', 'C\u00f3digo');
    setMode(neg && neg.value === 'locacao' ? 'alugar' : 'comprar');

    var cr = document.createElement('div');
    cr.className = 'gi-credit';
    cr.innerHTML = 'Foto: <a href="https://commons.wikimedia.org/wiki/File:Paulista_Avenue_at_night,_S%C3%A3o_Paulo,_Brazil.jpg" target="_blank" rel="noopener">Wilfredo Rodr\u00edguez</a> \u00b7 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>';
    ban.appendChild(cr);
  });
})();
