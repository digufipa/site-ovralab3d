/* Ovralab3D — interações do site */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var WA_NUMBER = '5519971245393';
  var WA_BASE = 'https://wa.me/' + WA_NUMBER;
  function waLink(msg) { return WA_BASE + '?text=' + encodeURIComponent(msg); }

  /* ---------- Mensagens de WhatsApp por contexto ---------- */
  var MESSAGES = {
    hero: 'Olá! Conheci a Ovralab3D pelo site e gostaria de solicitar um orçamento para uma peça em impressão 3D.',
    contato: 'Olá! Vim pelo site da Ovralab3D e gostaria de conversar sobre um projeto em impressão 3D.',
    flutuante: 'Olá! Estou no site da Ovralab3D e gostaria de tirar uma dúvida sobre impressão 3D.',
    servico: function (s) { return 'Olá! Conheci a Ovralab3D pelo site e gostaria de um orçamento para ' + s + '.'; },
    projeto: function (p) { return 'Olá! Vi no site da Ovralab3D o projeto "' + p + '" e gostaria de um orçamento para algo parecido.'; }
  };

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var key = a.getAttribute('data-wa');
    var msg = key === 'servico' ? MESSAGES.servico(a.getAttribute('data-servico')) : MESSAGES[key];
    if (msg) a.href = waLink(msg);
  });

  /* ---------- Header e menu mobile ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !e.target.closest('.site-header')) setMenu(false);
  });

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Animação de "impressão" da foto principal ---------- */
  var heroImg = document.querySelector('.print-img');
  var frame = document.querySelector('.print-frame');
  function startPrint() { frame.classList.add('is-printing'); }
  if (heroImg.complete && heroImg.naturalWidth) startPrint();
  else { heroImg.addEventListener('load', startPrint); heroImg.addEventListener('error', startPrint); }

  /* ---------- Portfólio ---------- */
  var PROJECTS = [
    { img: 'porta-pinceis', w: [480, 960], cat: 'organizacao', title: 'Porta-pincéis coração', desc: 'Três compartimentos para pincéis, lápis e batons. Disponível em rosa, branco, preto e dourado.', alt: 'Porta-pincéis rosa em formato de coração sobre um muro, com árvores ao fundo', feature: true },
    { img: 'rena-trico', w: [400, 640], cat: 'decoracao', title: 'Rena tricô', desc: 'Enfeite de Natal com textura que imita tricô, impressa camada por camada.', alt: 'Mão segurando uma rena branca com textura de tricô em frente a uma árvore de Natal' },
    { img: 'organizador-joias', w: [400, 640], cat: 'organizacao', title: 'Organizador de joias', desc: 'Anéis, brincos, colares e pulseiras reunidos em uma única peça.', alt: 'Organizador de joias preto com colares, brincos, pulseiras e anéis' },
    { img: 'estatueta-obaluae', w: [480, 960], cat: 'estatuetas', title: 'Estatueta de Obaluaê', desc: 'Produzida sob encomenda, no tamanho escolhido pelo cliente.', alt: 'Estatueta branca de Obaluaê sobre um muro, com prédios e céu azul ao fundo' },
    { img: 'porta-medalhas', w: [480, 960], cat: 'utilidades', title: 'Porta-medalhas personalizado', desc: 'Feito com o seu nome e no tamanho que você precisar.', alt: 'Porta-medalhas preto fixado na parede com várias medalhas penduradas', ratio: '4 / 5' },
    { img: 'porta-relogio', w: [400, 640], cat: 'organizacao', title: 'Porta-relógio', desc: 'Suporte para organizar e expor relógios.', alt: 'Relógio com pulseira preta apoiado em um suporte amarelo impresso em 3D' },
    { img: 'ovelha-trico', w: [400, 540], cat: 'decoracao', title: 'Ovelha com textura de tricô', desc: 'Peça decorativa com "lã" em relevo, impressa camada por camada.', alt: 'Mão segurando uma ovelha branca com textura de tricô' },
    { img: 'porta-aneis', w: [400, 640], cat: 'utilidades', title: 'Porta-anéis com mosquetão', desc: 'Guarda a aliança durante o treino e prende na garrafa ou no kettlebell.', alt: 'Porta-anéis amarelo com mosquetão preso a uma garrafa preta' },
    { img: 'estatueta-exu', w: [400, 640], cat: 'estatuetas', title: 'Estatueta de Exu', desc: 'Peça rica em detalhes. Sob encomenda, em preto, branco ou dourado, no tamanho escolhido.', alt: 'Estatueta cinza de Exu segurando um tridente, fotografada ao ar livre' },
    { img: 'porta-batom', w: [400, 640], cat: 'organizacao', title: 'Porta-batom', desc: 'Peça decorativa para organizar batons e maquiagem na penteadeira.', alt: 'Porta-batom rosa com textura acolchoada cheio de batons' },
    { img: 'marcadores-pagina', w: [400, 640], cat: 'utilidades', title: 'Kit de marcadores de página', desc: 'Cruz, coração, JESUS e Cristo. Disponível em preto, branco e dourado.', alt: 'Quatro marcadores de página amarelos com símbolos cristãos sobre um livro' },
    { img: 'dinossauro', w: [400, 640], cat: 'decoracao', title: 'Dinossauro', desc: 'Pequeno no tamanho e cheio de detalhes. Para colecionar, decorar ou presentear.', alt: 'Dinossauro amarelo impresso em 3D na palma de uma mão' },
    { img: 'caixa-medicamentos', w: [400, 640], cat: 'organizacao', title: 'Caixa organizadora de medicamentos', desc: 'Caixa com fechos para guardar e transportar medicamentos.', alt: 'Caixa cinza com fechos amarelos sobre uma mesa de madeira' },
    { img: 'acessorio-pet', w: [400, 640], cat: 'utilidades', title: 'Acessório para ração', desc: 'Peça funcional para facilitar a hora de servir a ração do pet.', alt: 'Mão segurando um acessório amarelo para servir ração de pet' },
    { img: 'marcador-biblia', w: [480, 960], cat: 'utilidades', title: 'Marcador para Bíblia', desc: 'Leve, vazado e feito para não danificar as páginas.', alt: 'Marcador de página branco com cruz e coração preso em uma Bíblia aberta' }
  ];
  var CAT_LABEL = { organizacao: 'Organização', decoracao: 'Decoração', estatuetas: 'Estatuetas', utilidades: 'Utilidades' };

  var gallery = document.getElementById('gallery');
  gallery.innerHTML = PROJECTS.map(function (p, i) {
    var small = 'assets/img/' + p.img + '-' + p.w[0] + '.webp';
    var large = 'assets/img/' + p.img + '-' + p.w[1] + '.webp';
    var sizes = p.feature ? '(min-width: 1080px) 50vw, (min-width: 760px) 66vw, 100vw' : '(min-width: 1080px) 25vw, (min-width: 760px) 33vw, 50vw';
    return '<li data-cat="' + p.cat + '"' + (p.feature ? ' class="is-feature"' : '') + '>' +
      '<button type="button" class="g-item" data-index="' + i + '" aria-label="Ampliar foto: ' + p.title + '">' +
      '<img src="' + small + '" srcset="' + small + ' ' + p.w[0] + 'w, ' + large + ' ' + p.w[1] + 'w" sizes="' + sizes + '" ' +
      'width="' + p.w[1] + '" height="' + Math.round(p.w[1] * 4 / 3) + '" loading="lazy" decoding="async" alt="' + p.alt + '">' +
      '<span class="g-caption"><strong>' + p.title + '</strong><span>' + CAT_LABEL[p.cat] + '</span></span>' +
      '</button></li>';
  }).join('');

  /* Filtros */
  var chips = document.querySelectorAll('.chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      gallery.querySelectorAll('li').forEach(function (li) {
        var show = f === 'todos' || li.getAttribute('data-cat') === f;
        li.hidden = !show;
        li.classList.toggle('is-feature', f === 'todos' && PROJECTS[+li.querySelector('.g-item').dataset.index].feature === true);
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('.lb-img');
  var lbTitle = lb.querySelector('.lb-title');
  var lbCat = lb.querySelector('.lb-cat');
  var lbDesc = lb.querySelector('.lb-desc');
  var lbCta = lb.querySelector('.lb-cta');
  var lbCount = lb.querySelector('.lb-count');
  var current = 0;
  var lastFocus = null;

  function visibleIndexes() {
    return Array.prototype.filter.call(gallery.querySelectorAll('li'), function (li) { return !li.hidden; })
      .map(function (li) { return +li.querySelector('.g-item').dataset.index; });
  }

  function show(i) {
    var p = PROJECTS[i];
    current = i;
    lbImg.src = 'assets/img/' + p.img + '-' + p.w[1] + '.webp';
    lbImg.alt = p.alt;
    lbImg.width = p.w[1];
    lbImg.height = Math.round(p.w[1] * (p.ratio === '4 / 5' ? 5 / 4 : 4 / 3));
    lbTitle.textContent = p.title;
    lbCat.textContent = CAT_LABEL[p.cat];
    lbDesc.textContent = p.desc;
    lbCta.href = waLink(MESSAGES.projeto(p.title));
    var vis = visibleIndexes();
    lbCount.textContent = (vis.indexOf(i) + 1) + ' de ' + vis.length;
  }

  function step(dir) {
    var vis = visibleIndexes();
    var pos = vis.indexOf(current);
    show(vis[(pos + dir + vis.length) % vis.length]);
  }

  function openLb(i) {
    lastFocus = document.activeElement;
    show(i);
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() { if (lb.open) lb.close(); }

  lb.addEventListener('close', function () {
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  });

  gallery.addEventListener('click', function (e) {
    var btn = e.target.closest('.g-item');
    if (btn) openLb(+btn.dataset.index);
  });
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  /* Gesto de deslizar no celular */
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------- Cores de filamento (lidas de js/cores.js) ---------- */
  var HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
  var data = window.OVRALAB_CORES || {};
  var cores = (Array.isArray(data.cores) ? data.cores : []).filter(function (c) {
    return c && c.disponivel !== false && typeof c.nome === 'string' && c.nome.trim() && HEX.test(String(c.hex || '').trim());
  }).map(function (c) { return { nome: c.nome.trim().slice(0, 40), hex: String(c.hex).trim() }; });

  var palette = document.getElementById('cores');
  var colorField = document.getElementById('color-field');
  var colorOptions = document.getElementById('color-options');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  if (cores.length) {
    var sw = document.getElementById('swatches');
    cores.forEach(function (c, i) {
      var li = el('li');
      var b = el('button', 'swatch');
      b.type = 'button';
      b.setAttribute('aria-label', 'Usar a cor ' + c.nome + ' no pedido de orçamento');
      var chip = el('span', 'swatch-chip');
      chip.style.setProperty('--c', c.hex);
      b.appendChild(chip);
      b.appendChild(el('span', '', c.nome));
      b.addEventListener('click', function () {
        var r = document.getElementById('cor-' + i);
        r.checked = true;
        document.getElementById('orcamento').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        setTimeout(function () { r.focus({ preventScroll: true }); }, 450);
      });
      li.appendChild(b);
      sw.appendChild(li);
    });

    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(data.atualizadoEm || ''));
    if (m) palette.querySelector('.palette-date').textContent = 'Lista atualizada em ' + m[3] + '/' + m[2] + '/' + m[1] + '. A disponibilidade é confirmada no orçamento.';
    else palette.querySelector('.palette-date').textContent = 'A disponibilidade é confirmada no orçamento.';
    palette.hidden = false;

    function addOption(id, value, label, hex, extraClass) {
      var wrap = el('div', 'copt' + (extraClass ? ' ' + extraClass : ''));
      var input = el('input');
      input.type = 'radio'; input.name = 'cor'; input.id = id; input.value = value;
      var lab = el('label');
      lab.htmlFor = id;
      if (hex) { var ch = el('span', 'copt-chip'); ch.style.setProperty('--c', hex); lab.appendChild(ch); }
      lab.appendChild(document.createTextNode(label));
      wrap.appendChild(input); wrap.appendChild(lab);
      colorOptions.appendChild(wrap);
    }
    cores.forEach(function (c, i) { addOption('cor-' + i, c.nome, c.nome, c.hex); });
    addOption('cor-indef', '', 'Ainda não sei', null, 'copt-none');
    colorField.hidden = false;
  } else {
    /* sem cores cadastradas: remove o link para a seção que ficou escondida */
    var corLink = document.querySelector('.tips a[href="#cores"]');
    if (corLink) corLink.parentNode.textContent = 'Cor desejada';
  }

  /* ---------- Formulário de orçamento -> WhatsApp ---------- */
  var form = document.getElementById('quote-form');
  var fNome = document.getElementById('f-nome');
  var fWhats = document.getElementById('f-whats');
  var fDesc = document.getElementById('f-desc');
  var fExtra = document.getElementById('f-extra');

  function maskPhone(v) {
    var d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? '(' + d : '';
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }
  fWhats.addEventListener('input', function () { fWhats.value = maskPhone(fWhats.value); });

  function setError(input, msg) {
    var el = document.getElementById(input.getAttribute('aria-describedby'));
    el.textContent = msg || '';
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    return !msg;
  }

  [fNome, fWhats, fDesc].forEach(function (inp) {
    inp.addEventListener('input', function () { if (inp.getAttribute('aria-invalid')) setError(inp, ''); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = fNome.value.trim();
    var whats = fWhats.value.trim();
    var digits = whats.replace(/\D/g, '');
    var desc = fDesc.value.trim();
    var extra = fExtra.value.trim();
    var corSel = form.querySelector('input[name="cor"]:checked');
    var cor = corSel && corSel.value ? corSel.value : '';

    var ok = true;
    ok = setError(fNome, nome.length < 2 ? 'Informe seu nome.' : '') && ok;
    ok = setError(fWhats, (digits.length < 10 || digits.length > 11) ? 'Informe um WhatsApp com DDD, ex.: (19) 90000-0000.' : '') && ok;
    ok = setError(fDesc, desc.length < 5 ? 'Descreva a peça ou o projeto que você quer imprimir.' : '') && ok;
    if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }

    var msg = 'Olá! Conheci a Ovralab3D pelo site e gostaria de solicitar um orçamento personalizado.\n\n' +
      '*Nome:* ' + nome + '\n' +
      '*WhatsApp:* ' + whats + '\n\n' +
      '*O que quero imprimir:*\n' + desc +
      (cor ? '\n\n*Cor desejada:* ' + cor : '') +
      (extra ? '\n\n*Informações adicionais:*\n' + extra : '');

    var url = waLink(msg);
    var win = window.open(url, '_blank');
    if (win) { try { win.opener = null; } catch (err) { /* ignora */ } }
    else { window.location.href = url; } /* bloqueador de pop-up: abre na mesma aba */
  });

  /* ---------- Botão flutuante: some sobre o formulário e o contato ---------- */
  var floatBtn = document.querySelector('.wa-float');
  var hideZones = [document.getElementById('orcamento'), document.getElementById('contato')];
  function updateFloat() {
    var limit = window.innerHeight * 0.9;
    var over = hideZones.some(function (z) { var r = z.getBoundingClientRect(); return r.top < limit && r.bottom > 0; });
    floatBtn.classList.toggle('is-hidden', over);
  }
  var floatTick = false;
  window.addEventListener('scroll', function () {
    if (floatTick) return;
    floatTick = true;
    requestAnimationFrame(function () { floatTick = false; updateFloat(); });
  }, { passive: true });
  window.addEventListener('resize', updateFloat);
  updateFloat();

  /* ---------- Link ativo no menu ---------- */
  if ('IntersectionObserver' in window) {
    var links = {};
    nav.querySelectorAll('ul a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (a && en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          a.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
