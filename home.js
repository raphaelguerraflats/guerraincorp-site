(function () {
  'use strict';
  var p = location.pathname;

  /* ---------- SEO: dados que o Google le, sem mudar o visual ---------- */
  (function () {
    var O = 'https://www.guerraincorp.com.br', D = document;
    if (window.__giSeo) return;
    window.__giSeo = 1;
    function tx(e) { return e ? e.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '') : ''; }
    function all(s) { return [].slice.call(D.querySelectorAll(s)); }
    function num(s) { return parseFloat(String(s).replace(/\./g, '').replace(',', '.')) || 0; }
    function rs(n) { return 'R$ ' + n.toLocaleString('pt-BR', { maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 }); }
    function meta(attr, nome, val) {
      var m = D.querySelector('meta[' + attr + '="' + nome + '"]');
      if (!m) { m = D.createElement('meta'); m.setAttribute(attr, nome); D.head.appendChild(m); }
      m.setAttribute('content', val);
    }
    function canon(u) {
      var l = D.querySelector('link[rel="canonical"]');
      if (!l) { l = D.createElement('link'); l.rel = 'canonical'; D.head.appendChild(l); }
      l.href = u;
    }
    function ld(obj) {
      var s = D.createElement('script');
      s.type = 'application/ld+json';
      s.className = 'gi-ld';
      s.text = JSON.stringify(obj);
      D.head.appendChild(s);
    }
    function crumbs(l) {
      return { '@type': 'BreadcrumbList', itemListElement: l.map(function (c, i) {
        return { '@type': 'ListItem', position: i + 1, name: c[0], item: O + c[1] };
      }) };
    }
    function descrever(t, d) {
      if (t) { D.title = t; meta('property', 'og:title', t); meta('name', 'twitter:title', t); }
      if (d) { meta('name', 'description', d); meta('property', 'og:description', d); meta('name', 'twitter:description', d); }
    }

    function anuncio() {
      var ref = (/\/([A-Z]{2}\d+)\/?$/.exec(location.pathname) || [])[1];
      var mt = /^(.+?) em (.+?) \(([A-Z]{2})\)/.exec(D.title);
      if (!ref || !mt) return;
      var tipo = mt[1], bairro = mt[2], uf = mt[3];
      var loc = /-locacao-/.test(location.pathname);
      var cidade = /-sao-paulo-/.test(location.pathname) ? 'S\u00e3o Paulo' : '';
      var valor = 0, cond = 0, iptu = 0, area = 0, dorm = 0, suite = 0, vaga = 0;
      all('h1 span').some(function (s) { var m = /R\$\s*([\d.,]+)/.exec(s.textContent); if (m) valor = num(m[1]); return !!m; });
      all('li span').forEach(function (s) {
        var a = tx(s), m;
        if ((m = /^([\d.,]+) Condom/i.exec(a))) cond = cond || num(m[1]);
        else if ((m = /^([\d.,]+) IPTU/i.exec(a))) iptu = iptu || num(m[1]);
        else if ((m = /^([\d.,]+)\s*m\u00b2 \u00c1rea \u00datil/i.exec(a))) area = area || num(m[1]);
        else if ((m = /^(\d+) Dorm/i.exec(a))) dorm = dorm || +m[1];
        else if ((m = /^(\d+) Suite/i.exec(a))) suite = suite || +m[1];
        else if ((m = /^(\d+) Vaga/i.exec(a))) vaga = vaga || +m[1];
      });
      var onde = bairro + (cidade ? ', ' + cidade : '');
      var acao = loc ? 'para alugar' : '\u00e0 venda';
      var total = loc && valor && cond && iptu ? valor + cond + iptu : 0;
      var url = O + location.pathname.replace(/\/$/, '');
      var titulo = tipo + ' ' + acao + ' em ' + onde + (area ? ' - ' + area + ' m\u00b2' : '') + ' | Ref. ' + ref + ' | Guerra Incorp';
      var carac = [];
      if (area) carac.push(area + ' m\u00b2');
      if (dorm) carac.push(dorm + (dorm > 1 ? ' dormit\u00f3rios' : ' dormit\u00f3rio'));
      if (vaga) carac.push(vaga + (vaga > 1 ? ' vagas' : ' vaga'));
      var desc = tipo + ' ' + acao + ' em ' + onde + (carac.length ? ': ' + carac.join(', ') : '') + '.';
      if (valor) desc += loc ? ' Aluguel ' + rs(valor) : ' Valor ' + rs(valor);
      if (total) desc += ', pacote mensal ' + rs(total) + ' com condom\u00ednio e IPTU';
      desc += (valor ? '.' : '') + ' Ref. ' + ref + '.';
      var nome = titulo.replace(/ \| Ref.*$/, '');
      descrever(titulo, desc);
      canon(url);

      var fotos = [], n = 0;
      all('img').forEach(function (i) {
        var src = i.getAttribute('src') || '';
        if (src.indexOf('/' + ref + '/') < 0) return;
        var abs = i.src;
        if (fotos.indexOf(abs) < 0) fotos.push(abs);
        n = fotos.indexOf(abs) + 1;
        i.alt = tipo + ' ' + acao + ' em ' + bairro + (area ? ', ' + area + ' m\u00b2' : '') + ' - foto ' + n + ' (Ref. ' + ref + ')';
      });

      var com = [], visto = {};
      all('.list-det').forEach(function (e) {
        var v = tx(e);
        if (v && !visto[v]) { visto[v] = 1; com.push({ '@type': 'LocationFeatureSpecification', name: v, value: true }); }
      });
      var ap = { '@type': /casa/i.test(tipo) ? 'House' : 'Apartment', name: nome,
        address: { '@type': 'PostalAddress', addressLocality: cidade || bairro, addressRegion: uf, addressCountry: 'BR' },
        containedInPlace: { '@type': 'Place', name: bairro } };
      if (area) ap.floorSize = { '@type': 'QuantitativeValue', value: area, unitCode: 'MTK' };
      if (dorm) ap.numberOfBedrooms = dorm;
      if (suite) ap.numberOfBathroomsTotal = suite;
      if (com.length) ap.amenityFeature = com;
      var pag = { '@type': 'RealEstateListing', url: url, name: nome, description: desc, inLanguage: 'pt-BR', about: ap,
        provider: { '@type': 'RealEstateAgent', name: 'Guerra Incorp', url: O + '/', telephone: '+55 11 97403-1721' } };
      if (fotos.length) pag.image = fotos;
      if (valor) {
        pag.offers = { '@type': 'Offer', price: valor, priceCurrency: 'BRL', availability: 'https://schema.org/InStock', url: url,
          businessFunction: 'http://purl.org/goodrelations/v1#' + (loc ? 'LeaseOut' : 'Sell') };
        if (loc) pag.offers.priceSpecification = { '@type': 'UnitPriceSpecification', price: valor, priceCurrency: 'BRL', unitCode: 'MON' };
      }
      ld({ '@context': 'https://schema.org', '@graph': [pag, crumbs([
        ['In\u00edcio', '/'],
        [loc ? 'Flats para alugar em S\u00e3o Paulo' : 'Im\u00f3veis \u00e0 venda', loc ? '/flats/locacao/sp/sao-paulo' : '/imoveis'],
        [tipo + ' em ' + bairro + ' - ' + ref, location.pathname]
      ])] });
    }

    function lista() {
      var itens = [], visto = {};
      all('.property-box-7 a[href*="/imovel/"]').forEach(function (a) {
        var u = a.href.split('?')[0];
        if (!visto[u]) { visto[u] = 1; itens.push({ '@type': 'ListItem', position: itens.length + 1, url: u }); }
      });
      var h = D.title.replace(/\s*\|\s*Guerra Incorp.*$/i, '');
      canon(O + location.pathname.replace(/\/$/, ''));
      if (!D.querySelector('meta[name="description"]')) meta('name', 'description', h + '. Veja fotos, valores e detalhes na Guerra Incorp.');
      if (itens.length) ld({ '@context': 'https://schema.org', '@graph': [
        { '@type': 'ItemList', name: h, numberOfItems: itens.length, itemListElement: itens },
        crumbs([['In\u00edcio', '/'], [h, location.pathname]])
      ] });
    }

    function pagina() {
      var h = D.title.replace(/\s*\|\s*Guerra Incorp.*$/i, '');
      canon(O + location.pathname.replace(/\/$/, ''));
      var d = D.querySelector('meta[name="description"]');
      if (!d || !d.getAttribute('content')) {
        var par = all('p').map(tx).filter(function (s) { return s.length > 90 && !/cookie/i.test(s); })[0];
        if (par) descrever('', par.length > 158 ? par.slice(0, 155).replace(/\s+\S*$/, '') + '...' : par);
      }
      ld({ '@context': 'https://schema.org', '@graph': [crumbs([['In\u00edcio', '/'], [h, location.pathname]])] });
    }

    function rodar() {
      try {
        var q = location.pathname;
        if (/^\/imovel\//.test(q)) anuncio();
        else if (q === '/' || /^\/index\./.test(q)) {
          canon(O + '/');
          descrever('Aluguel de Flats e Studios em S\u00e3o Paulo | Guerra Incorp',
            'Flats e studios para alugar em S\u00e3o Paulo: Jardins, Itaim Bibi, Vila Ol\u00edmpia, Moema, Brooklin, Pinheiros, Vila Mariana e Bela Vista.');
        } else if (/^\/(flats|imoveis|apartamentos)(\/|$)/.test(q)) lista();
        else if (/^\/(extra|empresa|contato|cadastrar)(\/|$)/.test(q)) pagina();
      } catch (e) { if (window.console) console.warn('gi-seo', e); }
    }
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', rodar);
    else rodar();
  })();


  /* fonte unica do site: Roboto (a mesma da Flat & Flats); icones (i, .fa, flaticon) ficam de fora */
  (function () {
    var hd = document.head || document.documentElement, l = document.createElement('link'), s = document.createElement('style');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap';
    hd.appendChild(l);
    s.id = 'gi-roboto';
    s.appendChild(document.createTextNode(
      'html body :not(i):not(.fa):not([class*="flaticon"]):not([class*="fa-"]),' +
      'html body #main-header-2 .nav-link,html body #BuscaRapida input:not([type="hidden"]),html body #BuscaRapida button{font-family:Roboto,Arial,sans-serif !important}'));
    hd.appendChild(s);
  })();

  /* Pr\u00e9dios com an\u00fancios ativos no site: nome, apelido e c\u00f3digos (REF) dos flats publicados.
     Ao ativar ou desativar flats no Nido, atualizar esta lista. */
  var PREDIOS = [
    { n: 'Atrium Augusta', a: 'residencial atrium augusta', u: '/flats/locacao/sp/sao-paulo/',
      r: ['GI32', 'GI33', 'GI34', 'GI35', 'GI36', 'GI37', 'GI38', 'GI44'] },
    { n: 'La Defense', a: 'la defense', u: '/flats/locacao/sp/sao-paulo/',
      r: ['GI825', 'GI827', 'GI828', 'GI829'] }
  ];

  function nz(s) {
    s = String(s || '');
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    return s.toLowerCase().replace(/^\s+|\s+$/g, '');
  }
  function slug(s) { return nz(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* ---------- p\u00e1gina de lista: filtra pelo pr\u00e9dio escolhido ---------- */
  var qm = /[?&]predio=([^&#]+)/.exec(location.search);
  if (qm && /^\/(flats|imoveis)\//.test(p)) {
    var want = slug(decodeURIComponent(qm[1].replace(/\+/g, ' ')));
    var pred = null, i0;
    for (i0 = 0; i0 < PREDIOS.length; i0++) if (slug(PREDIOS[i0].n) === want) pred = PREDIOS[i0];
    if (!pred) return;
    ready(function () {
      var cards = [].slice.call(document.querySelectorAll('.property-box-7')).map(function (b) {
        var c = b; while (c.parentElement && !/(^|\s)col-/.test(c.className)) c = c.parentElement;
        return c;
      });
      if (!cards.length) return;
      var n = 0, i;
      for (i = 0; i < cards.length; i++) {
        var m = /\bGI\d+\b/.exec(cards[i].textContent);
        var ok = m && pred.r.indexOf(m[0]) > -1;
        cards[i].style.display = ok ? '' : 'none';
        if (ok) n++;
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) {
        if (/\d+\s+im[o\u00f3]ve\w*\s+encontrad/i.test(t.nodeValue)) {
          t.nodeValue = t.nodeValue.replace(/\d+\s+im[o\u00f3]ve\w*\s+encontrad\w*/i,
            n + (n === 1 ? ' im\u00f3vel encontrado' : ' im\u00f3veis encontrados'));
          break;
        }
      }
      var pg = document.querySelectorAll('.pagination-box'), k;
      for (k = 0; k < pg.length; k++) pg[k].style.display = 'none';
      var row = cards[0].parentElement;
      var bar = document.createElement('div');
      bar.setAttribute('style', 'margin:0 0 18px;padding:14px 18px;border-left:4px solid #b8860b;background:#faf7f0;font:600 16px/1.4 Montserrat,Mulish,Arial,sans-serif;color:#0b1020;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between');
      bar.innerHTML = '<span>Flats do <b></b></span><a href="' + p + '" style="font-weight:600;font-size:14px;color:#0b1020;text-decoration:underline">Ver todos os flats</a>';
      bar.querySelector('b').textContent = pred.n;
      row.parentNode.insertBefore(bar, row);
    });
    return;
  }

  /* ---------- pagina de lista: Studio e Duplex (filtra pelo tipo que vem no anuncio) ---------- */
  var tq = /[?&]tp=(studio|duplex)(?:&|#|$)/.exec(location.search);
  if (tq && /^\/(flats|imoveis|apartamentos)\//.test(p)) {
    if (!/[?&]porpag=/.test(location.search)) { location.replace(location.href + '&porpag=100'); return; }
    ready(function () {
      var want = tq[1], nome = want === 'duplex' ? 'Duplex' : 'Studios';
      var cards = [].slice.call(document.querySelectorAll('.property-box-7')).map(function (b) {
        var c = b; while (c.parentElement && !/(^|\s)col-/.test(c.className)) c = c.parentElement;
        return c;
      });
      if (!cards.length) { vazio('Nenhum ' + want + ' dispon\u00edvel no momento'); return; }
      var n = 0, i;
      for (i = 0; i < cards.length; i++) {
        var im = cards[i].querySelector('img');
        var ok = !!im && nz(im.alt).indexOf(want) === 0;
        cards[i].style.display = ok ? '' : 'none';
        if (ok) n++;
      }
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) {
        if (/\d+\s+im[o\u00f3]ve\w*\s+encontrad/i.test(t.nodeValue)) {
          t.nodeValue = t.nodeValue.replace(/\d+\s+im[o\u00f3]ve\w*\s+encontrad\w*/i,
            n + (n === 1 ? ' im\u00f3vel encontrado' : ' im\u00f3veis encontrados'));
          break;
        }
      }
      var pg = document.querySelectorAll('.pagination-box'), k;
      for (k = 0; k < pg.length; k++) pg[k].style.display = 'none';
      var row = cards[0].parentElement;
      var bar = document.createElement('div');
      bar.setAttribute('style', 'margin:0 0 18px;padding:14px 18px;border-left:4px solid #b8860b;background:#faf7f0;font:600 16px/1.4 Montserrat,Mulish,Arial,sans-serif;color:#0b1020;display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between');
      bar.innerHTML = '<span><b></b></span><a href="/imoveis" style="font-weight:600;font-size:14px;color:#0b1020;text-decoration:underline">Ver todos os im\u00f3veis</a>';
      bar.querySelector('b').textContent = n ? nome + ' dispon\u00edveis' : 'Nenhum ' + want + ' dispon\u00edvel no momento';
      row.parentNode.insertBefore(bar, row);
    });
    return;
  }

  /* ---------- lista sem resultado: explica e mostra o que existe ---------- */
  function vazio(rotulo) {
    ready(function () {
      var vo = document.getElementById('verOutros');
      if (!vo || document.getElementById('gi-vazio')) return;
      var stg = vo.querySelector('strong');
      var busca = stg ? stg.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').replace(/\bAREA\b/g, '\u00c1REA') : '';
      var seg = p.replace(/^\/|\/$/g, '').split('/');
      var tipo = seg[0], neg = seg[1], uf = seg[2] || 'sp', cid = seg[3];
      var outro = neg === 'venda' ? 'locacao' : 'venda';
      var cand = [];
      if (seg.length > 4) cand.push('/' + [tipo, neg, uf, cid].join('/'));
      cand.push('/' + [tipo, outro].concat(seg.slice(2)).join('/'));
      if (tipo !== 'imoveis') cand.push('/imoveis/' + neg + '/' + uf + '/todas-as-cidades');
      cand.push('/imoveis/' + outro + '/' + uf + '/todas-as-cidades');
      var vistos = {}, lista = [];
      cand.forEach(function (u) { if (u !== p.replace(/\/$/, '') && !vistos[u]) { vistos[u] = 1; lista.push(u); } });

      var box = document.createElement('div');
      box.id = 'gi-vazio';
      box.setAttribute('style', 'margin:0 0 22px;padding:20px 22px;border-left:4px solid #b8860b;background:#faf7f0;color:#0b1020;font-family:Montserrat,Mulish,Arial,sans-serif');
      var h = document.createElement('div');
      h.setAttribute('style', 'font-weight:700;font-size:18px;line-height:1.35;margin:0 0 6px');
      var mr = /[?&]ref=([^&]+)/.exec(location.search), cod = '';
      try { cod = mr ? decodeURIComponent(mr[1].replace(/\+/g, ' ')).replace(/\s+/g, ' ').slice(0, 30).toUpperCase() : ''; } catch (e) {}
      h.textContent = rotulo ? rotulo + '.' : (cod ? 'Nenhum im\u00f3vel encontrado com o c\u00f3digo ' + cod + '.' : (busca ? 'Nenhum im\u00f3vel encontrado para: ' + busca + '.' : 'Nenhum im\u00f3vel encontrado nesta busca.'));
      var sub = document.createElement('div');
      sub.setAttribute('style', 'font-size:14px;line-height:1.4;color:#4a4f5e;margin:0 0 14px');
      sub.textContent = 'Estamos verificando o que temos dispon\u00edvel...';
      var bt = document.createElement('div');
      bt.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:10px');
      box.appendChild(h); box.appendChild(sub); box.appendChild(bt);
      vo.style.display = 'none';
      vo.parentNode.insertBefore(box, vo);

      var achou = [], pend = lista.length;
      function mostrar() {
        var it = achou.filter(Boolean).slice(0, 3), i;
        sub.textContent = it.length ? 'Veja o que temos dispon\u00edvel:' : 'Veja nossas op\u00e7\u00f5es na p\u00e1gina inicial.';
        if (!it.length) it = [{ u: '/', t: 'Voltar \u00e0 p\u00e1gina inicial', n: 0 }];
        for (i = 0; i < it.length; i++) {
          var a = document.createElement('a');
          a.href = it[i].u + (it[i].n ? '?porpag=100' : '');
          a.textContent = it[i].t + (it[i].n ? ' (' + it[i].n + ')' : '');
          a.setAttribute('style', 'display:inline-block;padding:12px 18px;border-radius:8px;background:#0b1020;color:#fff;text-decoration:none;font:700 14px/1.25 Montserrat,Mulish,Arial,sans-serif');
          bt.appendChild(a);
        }
      }
      lista.forEach(function (u, idx) {
        fetch(u + '?porpag=100', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
          if (!html) return;
          var d = new DOMParser().parseFromString(html, 'text/html');
          var m = /(\d+)\s+im[o\u00f3]ve(?:l|is)\s+encontrad/i.exec(d.body ? d.body.textContent : '');
          if (m && +m[1] > 0) achou[idx] = { u: u, n: +m[1], t: (d.title || '').replace(/\s*[-|]?\s*Guerra Incorp.*$/i, '').replace(/\bAREA\b/g, '\u00c1REA') || 'Ver im\u00f3veis' };
        }).catch(function () {}).then(function () { if (--pend === 0) mostrar(); });
      });
      if (!lista.length) mostrar();
    });
  }
  if (/^\/[a-z]+\/(venda|locacao)\//.test(p) && !/[?&](predio|tp)=/.test(location.search)) { vazio(); return; }

  /* ---------- ficha do imovel: valor em caixa vermelha com texto pulsante (como no flateflats) ---------- */
  if (/^\/imovel\//.test(p)) {
    var stp = document.createElement('style');
    stp.appendChild(document.createTextNode(
      '@keyframes giPulso{25%{transform:scale(1.1)}75%{transform:scale(.8)}}' +
      '.gi-preco{display:inline-block;padding:10px 26px;border-radius:8px;background:linear-gradient(#e10000,#b00000);box-shadow:0 6px 16px rgba(201,0,0,.30);color:#fff !important;font-size:22px;text-align:center;line-height:1.2}' +
      '.gi-preco .gi-pulso{display:inline-block;color:#fff !important;font-weight:700;text-transform:uppercase;animation:giPulso 1s linear infinite}' +
      '@media(max-width:767px){.gi-preco{display:block;float:none !important;width:100%;box-sizing:border-box;margin:12px 0 0;font-size:19px}}' +
      '@media(prefers-reduced-motion:reduce){.gi-preco .gi-pulso{animation:none}}' +
      '.gi-pk{max-width:820px;margin:18px auto 26px;padding:18px 22px;box-sizing:border-box;background:#fff;border-radius:6px;box-shadow:0 2px 14px rgba(0,0,0,.13);text-align:center;font-family:Roboto,Arial,sans-serif;clear:both}' +
      '.gi-pkl{font-size:15px;color:#555;line-height:1.6;margin-bottom:14px}' +
      '.gi-pkl b{color:#2e3092;font-weight:500;text-transform:uppercase}' +
      '.gi-pkr{display:flex;align-items:center;justify-content:space-around;gap:20px;flex-wrap:wrap}' +
      '.gi-pki{display:flex;gap:24px;flex-wrap:wrap;justify-content:center}' +
      '.gi-pki span{display:block;text-align:center;font-size:13px;color:#777;line-height:1.2}' +
      '.gi-pki i{display:block;font-size:26px;color:#aaa;margin-bottom:6px}' +
      '.gi-pkb{flex:0 1 360px;max-width:100%;box-sizing:border-box;margin:0;padding:10px 16px 11px;border-radius:5px;background:#c00000;box-shadow:0 3px 0 #800000;color:#fff;line-height:1.2}' +
      '@media(max-width:767px){.gi-pkb{flex:1 1 100%}}' +
      '.gi-limpo{position:absolute !important;width:1px !important;height:1px !important;margin:-1px !important;padding:0 !important;overflow:hidden !important;clip:rect(0,0,0,0) !important;border:0 !important;white-space:nowrap !important}' +
      '.gi-pkb .gi-pulso{display:inline-block;font-size:21px;font-weight:500;text-transform:uppercase;animation:giPulso 1s linear infinite}' +
      '.gi-pkb big{font-size:30px;font-weight:500;line-height:1.15}' +
      '.gi-pkb small{display:block;margin-top:2px;font-size:12px;font-weight:400}' +
      '@media(prefers-reduced-motion:reduce){.gi-pkb .gi-pulso{animation:none}}'));
    (document.head || document.documentElement).appendChild(stp);
    function nu(s) { return parseFloat(String(s).replace(/\./g, '').replace(',', '.')); }
    function br(n) { return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    ready(function () {
      var ss = document.querySelectorAll('h1 span'), alvo = null, k;
      for (k = 0; k < ss.length; k++) if (/R\$\s*\d/.test(ss[k].textContent)) { alvo = ss[k]; break; }
      if (!alvo || alvo.className.indexOf('gi-preco') > -1) return;
      var t = alvo.textContent.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
      t = t.replace(/^Loca\u00e7\u00e3o:?\s*/i, 'Valor de loca\u00e7\u00e3o: ').replace(/^Venda:?\s*/i, 'Valor de venda: ');
      alvo.className += ' gi-preco';
      alvo.innerHTML = '<span class="gi-pulso"></span>';
      alvo.firstChild.textContent = t;

      /* pacote mensal (locacao + condominio + IPTU), como no flateflats; so se os tres valores existirem */
      var mm = /^Valor de loca/i.test(t) && t.match(/R\$\s*([\d.,]+)/);
      if (!mm) return;
      var sp = document.querySelectorAll('li span'), cd = 0, ip = 0, q, a;
      for (q = 0; q < sp.length; q++) {
        a = sp[q].textContent.replace(/\s+/g, ' ');
        if (!cd && /^\s*[\d.,]+ Condom/i.test(a)) cd = nu(a);
        if (!ip && /^\s*[\d.,]+ IPTU/i.test(a)) ip = nu(a);
      }
      var lo = nu(mm[1]);
      if (!(lo > 0 && cd > 0 && ip > 0)) return;
      var inf = alvo.closest ? alvo.closest('.informeson') : null;
      if (!inf || !inf.parentNode) return;
      var tx = inf.innerText.replace(/\s+/g, ' '), it = '', z;
      z = tx.match(/([\d.,]+)\s*m\u00b2\s*\u00c1rea\s*\u00datil/i);
      if (z) it += '<span><i class="fa fa-expand"></i>' + z[1] + 'm\u00b2 AU</span>';
      z = tx.match(/(\d+)\s*Suite/i);
      if (z) it += '<span><i class="fa fa-bath"></i>' + z[1] + ' Su\u00edte(s)</span>';
      z = tx.match(/(\d+)\s*Dorm/i);
      if (z) it += '<span><i class="fa fa-bed"></i>' + z[1] + ' Dorm(s)</span>';
      z = tx.match(/(\d+)\s*Vaga/i);
      if (z) it += '<span><i class="fa fa-car"></i>' + z[1] + ' Vaga(s)</span>';
      var bx = document.createElement('div');
      bx.className = 'gi-pk';
      bx.innerHTML = '<div class="gi-pkl"><b>Loca\u00e7\u00e3o</b> R$ ' + br(lo) + ' &nbsp;|&nbsp; <b>Condom\u00ednio</b> R$ ' + br(cd) + ' &nbsp;|&nbsp; <b>IPTU</b> R$ ' + br(ip) + '</div>' +
        '<div class="gi-pkr"><div class="gi-pki">' + it + '</div><div class="gi-pkb"><span class="gi-pulso">Valor do pacote mensal :<br><big>R$ ' + br(lo + cd + ip) + '</big></span><small>Incluso aluguel, condom\u00ednio e IPTU</small></div></div>';
      var rw = document.querySelector('.col-lg-8.slider');
      rw = rw && rw.closest ? rw.closest('.row') : null;
      if (rw && rw.parentNode) rw.parentNode.insertBefore(bx, rw);
      else inf.parentNode.insertBefore(bx, inf.nextSibling);
      alvo.style.display = 'none';
      /* a caixa ja mostra tudo: o cabecalho antigo (titulo, icones, cidade|tipo) sai da tela mas continua no HTML para o Google */
      var hd2 = inf.closest ? inf.closest('.heading-properties-2') : null;
      if (hd2) hd2.className += ' gi-limpo';
    });
    return;
  }

  /* ---------- home ---------- */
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
    P + '.gi-tab.on{background:#fff;color:#0b1020;font-size:15px;padding-top:14px;padding-bottom:12px;box-shadow:inset 0 4px 0 #987946}',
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
    P + '.gi-nome{position:relative;z-index:3;pointer-events:auto;width:84%;max-width:780px;margin:0 auto;background:#fff;border-radius:0 0 24px 24px;padding:18px 26px 22px;border:3px solid #987946;border-top:0;box-shadow:0 0 0 5px rgba(152,121,70,.35),0 18px 40px rgba(0,0,0,.35);box-sizing:border-box}',
    C + '.gi-nome{display:none}',
    P + '.gi-nome-row{display:flex;align-items:center;gap:16px}',
    P + '.gi-nome-lb{flex:none;margin:0;font:800 13px/1.25 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#212121;white-space:nowrap}',
    P + '.gi-nome-in{flex:1;min-width:0;height:56px;padding:0 20px;border:2px solid #987946;border-radius:10px;background:#fff;color:#0b1020;font:500 18px/1 Montserrat,Mulish,Arial,sans-serif;box-sizing:border-box}',
    P + '.gi-nome-in::placeholder{color:#7d8291;font-weight:400}',
    P + '.gi-nome-in:focus{outline:2px solid #0b1020;outline-offset:1px}',
    P + '.gi-nome-go{flex:none;height:56px;min-width:84px;padding:0 26px;border:0;border-radius:10px;background:linear-gradient(#e10000,#b00000);box-shadow:0 6px 16px rgba(201,0,0,.35);color:#fff;cursor:pointer;font:800 16px/1 Montserrat,Mulish,Arial,sans-serif;letter-spacing:.08em;white-space:nowrap}',
    P + '.gi-nome-go:hover{background:linear-gradient(#f20000,#c40000)}',
    P + '.gi-sug{list-style:none;margin:8px 0 0;padding:0;border:1px solid #e2e4ea;border-radius:6px;overflow:hidden}',
    P + '.gi-sug[hidden]{display:none}',
    P + '.gi-sug li{margin:0;padding:12px 14px;cursor:pointer;font:500 15px/1.3 Montserrat,Mulish,Arial,sans-serif;color:#0b1020;border-top:1px solid #eef0f4;display:flex;justify-content:space-between;gap:10px}',
    P + '.gi-sug li:first-child{border-top:0}',
    P + '.gi-sug li[aria-selected=true],' + P + '.gi-sug li:hover{background:#f1f3f8}',
    P + '.gi-sug small{color:#5b6070;font-weight:400;white-space:nowrap}',
    P + '.gi-nome-msg{margin:8px 0 0;font:400 14px/1.3 Montserrat,Mulish,Arial,sans-serif;color:#8a1f1f}',
    P + '.gi-credit{position:absolute;right:14px;bottom:10px;z-index:3;font:400 11px/1.3 Montserrat,Mulish,Arial,sans-serif;color:rgba(255,255,255,.78)}',
    P + '.gi-credit a{color:rgba(255,255,255,.9);text-decoration:underline}',
    '@keyframes giPulso{25%{transform:scale(1.1)}75%{transform:scale(.8)}}',
    P + '#BuscaRapida button[type=submit] .gi-pulso{display:inline-block;pointer-events:none;animation:giPulso 1s linear infinite}',
    '@media(prefers-reduced-motion:reduce){' + P + '#BuscaRapida button[type=submit] .gi-pulso{animation:none}}',
    '@media(max-width:767px){' +
      P + '#banner{min-height:0;padding:56px 0 64px}' +
      P + '.gi-h{font-size:23px;margin-bottom:14px}' +
      P + '.gi-tab{flex:1;padding:12px 6px;font-size:12px;letter-spacing:.06em;text-align:center}' +
      P + '#banner .search-area-inner{padding:14px !important}' +
      P + '#BuscaRapida>div,' + C + '#BuscaRapida>div{grid-template-columns:1fr;gap:10px}' +
      P + '.gi-nome{width:100%;max-width:none;padding:16px 14px 18px;border-radius:0 0 16px 16px}' +
      P + '.gi-nome-row{flex-wrap:wrap;gap:10px}' +
      P + '.gi-nome-lb{flex:1 0 100%;font-size:12px}' +
      P + '.gi-nome-in{height:54px;font-size:16px}' +
      P + '.gi-nome-go{height:54px;min-width:72px}' +
      P + '.gi-credit{right:10px;bottom:6px;font-size:10px}' +
    '}'
  ].join('');
  var st = document.createElement('style');
  st.id = 'gi-home-css';
  st.appendChild(document.createTextNode(css));
  (document.head || de).appendChild(st);

  ready(function () {
    var ban = document.getElementById('banner');
    var form = document.getElementById('BuscaRapida');
    var inner = ban && ban.querySelector('.search-area-inner');
    if (!ban || !form || !inner || !ban.contains(form)) {
      de.className = de.className.replace(' gi-home', '');
      return;
    }
    var $ = window.jQuery;
    var neg = document.getElementById('boxcodtiponegocio');
    var sels = form.querySelectorAll('#boxcodtipoimovel,#boxcidade,select[name=boxregiao]');

    /* ----- ordem das listas ----- */
    function refresh(sel) {
      if ($ && $.fn && $.fn.selectBox) { try { $(sel).selectBox('refresh'); } catch (e) {} }
    }
    function sortSel(sel, keyFn) {
      if (!sel || sel.options.length < 3) return false;
      var opts = [].slice.call(sel.options);
      var first = opts.shift();
      var cur = sel.value, i;
      for (i = 0; i < opts.length; i++) opts[i].text = opts[i].text.replace(/^\s+/, '');
      var sorted = opts.slice().sort(function (a, b) {
        var ka = keyFn(a), kb = keyFn(b);
        if (ka[0] !== kb[0]) return ka[0] - kb[0];
        return ka[1].localeCompare(kb[1], 'pt-BR');
      });
      var changed = false;
      for (i = 0; i < opts.length; i++) if (opts[i] !== sorted[i]) { changed = true; break; }
      if (!changed) return false;
      for (i = 0; i < sorted.length; i++) sel.appendChild(sorted[i]);
      sel.value = cur;
      return true;
    }
    function keyTipo(o) {
      var t = nz(o.text);
      if (/^flats?$/.test(t)) return [0, t];
      if (/^(studios?|estudios?)$/.test(t)) return [1, t];
      if (/^duplex$/.test(t)) return [2, t];
      if (/^apartamentos?$/.test(t)) return [3, t];
      return [4, t];
    }
    function keyCidade(o) {
      var t = nz(o.text);
      return [(/[,-]sao-paulo$/.test(o.value) || t === 'sao paulo') ? 0 : 1, t];
    }
    function keyRegiao(o) {
      var t = nz(o.text);
      return [/(^|\s)jardins(\s|$)/.test(t) ? 0 : 1, t];
    }
    var tipo = document.getElementById('boxcodtipoimovel');
    var cid = document.getElementById('boxcidade');
    var reg = document.getElementById('boxregiao2') || form.querySelector('select[name=boxregiao]');
    if (tipo && !/apartamento/.test([].slice.call(tipo.options).map(function (o) { return nz(o.text); }).join('|'))) tipo.appendChild(new Option('APARTAMENTO', 'apartamentos'));
    if (tipo) {
      var txtTipos = [].slice.call(tipo.options).map(function (o) { return nz(o.text); }).join('|');
      if (!/studio/.test(txtTipos)) tipo.appendChild(new Option('STUDIO', 'studios'));
      if (!/duplex/.test(txtTipos)) tipo.appendChild(new Option('DUPLEX', 'duplex'));
    }
    if (tipo) [].slice.call(tipo.options).forEach(function (o) { if (o.value === 'area') o.text = '\u00c1REA'; });
    if (sortSel(tipo, keyTipo)) refresh(tipo);
    /* DESATIVADO (rx=null abaixo): antes ocultava tipos sem anuncio em cada modo: comercial, rural e terreno so para comprar; flat so para alugar.
       Studio, Duplex e Apartamento aparecem nos dois modos. Ajustar se algum tipo passar a ter outro negocio. */
    var NO_LOC = /^(comercial|galpao|rural|sitio|fazenda|terrenos?|area)$/;
    var NO_VEN = /^flats?$/;
    var tipoAll = tipo ? [].slice.call(tipo.options) : [];
    function filtraTipos(m) {
      if (!tipo || tipoAll.length < 2) return;
      var rx = null; /* todos os tipos em todos os modos (pedido do Dr. Guerra) */
      var cur = tipo.value, keep = false, i;
      while (tipo.options.length) tipo.remove(0);
      for (i = 0; i < tipoAll.length; i++) {
        if (i > 0 && rx && rx.test(tipoAll[i].value)) continue;
        tipo.appendChild(tipoAll[i]);
        if (tipoAll[i].value === cur) keep = true;
      }
      tipo.value = keep ? cur : tipoAll[0].value;
      refresh(tipo);
    }
    if (sortSel(cid, keyCidade)) refresh(cid);
    /* Studio e Duplex nao tem pagina propria no site: a busca vai em "Todos Tipos" e a lista filtra por ?tp= */
    var tpend = null;
    function tipologia() {
      if (tpend) return;
      var v = tipo && !tipo.disabled && tipo.value, tp = form.querySelector('input[name=tp]');
      if (v !== 'studios' && v !== 'duplex') { if (tp) tp.parentNode.removeChild(tp); return; }
      if (!tp) { tp = document.createElement('input'); tp.type = 'hidden'; tp.name = 'tp'; form.appendChild(tp); }
      tp.value = v === 'duplex' ? 'duplex' : 'studio';
      tipo.value = 'imoveis';
      tpend = v;
      setTimeout(function () { tipo.value = v; tpend = null; }, 1500);
    }
    form.addEventListener('submit', tipologia, true);
    form.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button,input[type=submit]') : null;
      if (b && /procurar/i.test(b.textContent || b.value || '')) tipologia();
    }, true);
    var bsub = form.querySelector('button[type=submit]');
    if (bsub && !bsub.querySelector('.gi-pulso')) {
      var bsp = document.createElement('span'); bsp.className = 'gi-pulso';
      while (bsub.firstChild) bsp.appendChild(bsub.firstChild);
      bsub.appendChild(bsp);
    }
    if (reg && window.MutationObserver) {
      var timer;
      new MutationObserver(function () {
        clearTimeout(timer);
        timer = setTimeout(function () { if (sortSel(reg, keyRegiao)) refresh(reg); }, 80);
      }).observe(reg, { childList: true });
    }
    /* S\u00e3o Paulo j\u00e1 vem escolhida, para os bairros aparecerem logo */
    var spo = null, j;
    if (cid) for (j = 0; j < cid.options.length; j++) if (/[,-]sao-paulo$/.test(cid.options[j].value)) spo = cid.options[j];
    if (spo && cid.value !== spo.value) {
      cid.value = spo.value;
      if ($) {
        try { if ($.fn.selectBox) $(cid).selectBox('value', spo.value); } catch (e) {}
        $(cid).trigger('change');
      } else {
        var ev0 = document.createEvent('Event');
        ev0.initEvent('change', true, true);
        cid.dispatchEvent(ev0);
      }
    }

    /* ----- abas e t\u00edtulo ----- */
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
      filtraTipos(m);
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
    mk('alugar', 'Alugar');
    mk('comprar', 'Comprar');
    mk('cod', 'C\u00f3digo');
    setMode('alugar');

    /* ----- busca pelo nome do pr\u00e9dio ----- */
    var box = document.createElement('div');
    box.className = 'gi-nome';
    box.innerHTML =
      '<div class="gi-nome-row">' +
      '<label class="gi-nome-lb" for="gi-nome-in">Buscar por nome do flat</label>' +
      '<input id="gi-nome-in" class="gi-nome-in" type="text" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="gi-sug" aria-autocomplete="list" placeholder="Ex.: Atrium Augusta">' +
      '<button type="button" class="gi-nome-go" aria-label="Buscar flat pelo nome">IR</button>' +
      '</div>' +
      '<ul id="gi-sug" class="gi-sug" role="listbox" hidden></ul>' +
      '<p class="gi-nome-msg" role="status" hidden></p>';
    wrap.appendChild(box);
    var inp = box.querySelector('.gi-nome-in');
    var ul = box.querySelector('.gi-sug');
    var msg = box.querySelector('.gi-nome-msg');
    var go = box.querySelector('.gi-nome-go');
    var cur = [], idx = -1;

    function render(q) {
      var nq = nz(q), i;
      cur = [];
      for (i = 0; i < PREDIOS.length; i++) {
        if (!nq || nz(PREDIOS[i].n + ' ' + PREDIOS[i].a).indexOf(nq) > -1) cur.push(PREDIOS[i]);
      }
      ul.innerHTML = '';
      idx = -1;
      for (i = 0; i < cur.length; i++) {
        var li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', 'false');
        li.setAttribute('data-i', i);
        var a = document.createElement('span');
        a.textContent = cur[i].n;
        var s = document.createElement('small');
        s.textContent = cur[i].r.length + (cur[i].r.length === 1 ? ' flat' : ' flats');
        li.appendChild(a);
        li.appendChild(s);
        ul.appendChild(li);
      }
      ul.hidden = !cur.length;
      inp.setAttribute('aria-expanded', cur.length ? 'true' : 'false');
      msg.hidden = true;
    }
    function mark(n) {
      var lis = ul.children, i;
      for (i = 0; i < lis.length; i++) lis[i].setAttribute('aria-selected', i === n ? 'true' : 'false');
      idx = n;
    }
    function irPara(pr) {
      location.href = pr.u + '?porpag=100&predio=' + slug(pr.n);
    }
    function buscar() {
      var nq = nz(inp.value), i;
      if (idx > -1 && cur[idx]) return irPara(cur[idx]);
      for (i = 0; i < PREDIOS.length; i++) if (nz(PREDIOS[i].n) === nq) return irPara(PREDIOS[i]);
      render(inp.value);
      if (cur.length === 1) return irPara(cur[0]);
      if (!cur.length) {
        msg.textContent = 'N\u00e3o encontramos esse pr\u00e9dio entre os an\u00fancios ativos. Tente outro nome ou use a busca acima.';
        msg.hidden = false;
      }
    }
    inp.addEventListener('focus', function () { render(inp.value); });
    inp.addEventListener('input', function () { render(inp.value); });
    inp.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowDown') { e.preventDefault(); if (cur.length) mark((idx + 1) % cur.length); }
      else if (k === 'ArrowUp') { e.preventDefault(); if (cur.length) mark((idx - 1 + cur.length) % cur.length); }
      else if (k === 'Enter') { e.preventDefault(); buscar(); }
      else if (k === 'Escape') { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); }
    });
    ul.addEventListener('mousedown', function (e) {
      var t = e.target;
      while (t && t !== ul && t.tagName !== 'LI') t = t.parentNode;
      if (t && t.tagName === 'LI') { e.preventDefault(); irPara(cur[+t.getAttribute('data-i')]); }
    });
    go.addEventListener('click', buscar);
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); }
    });

    var cr = document.createElement('div');
    cr.className = 'gi-credit';
    cr.innerHTML = 'Foto: <a href="https://commons.wikimedia.org/wiki/File:Paulista_Avenue_at_night,_S%C3%A3o_Paulo,_Brazil.jpg" target="_blank" rel="noopener">Wilfredo Rodr\u00edguez</a> \u00b7 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>';
    ban.appendChild(cr);
  });
})();
