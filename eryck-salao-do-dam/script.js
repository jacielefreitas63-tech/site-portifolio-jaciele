/* ===== Salão do Dam — agendamento via WhatsApp ===== */
(function () {
  'use strict';

  var WHATSAPP = '5511958048985';

  /* Serviços: ultimoInicio = último horário de início permitido (minutos desde 00:00) */
  var SERVICOS = [
    { nome: 'Corte',      ultimoInicio: 16 * 60 + 30 },
    { nome: 'Degradê',    ultimoInicio: 16 * 60 + 30 },
    { nome: 'Sobrancelha', ultimoInicio: 16 * 60 + 30 },
    { nome: 'Luzes',      ultimoInicio: 15 * 60 + 30 } // luzes demora mais
  ];
  var ABERTURA = 10 * 60 + 30; // 10h30
  var INTERVALO = 30;

  var estado = { servico: null, dia: null, hora: null };

  var elServicos = document.getElementById('opcoesServico');
  var elDias = document.getElementById('opcoesDias');
  var elHoras = document.getElementById('opcoesHoras');
  var elNome = document.getElementById('campoNome');
  var elResumo = document.getElementById('resumoTexto');
  var elBtn = document.getElementById('btnConfirmar');

  function fmtHora(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }
  function fmtData(d) {
    var dd = d.getDate(), mm = d.getMonth() + 1;
    return (dd < 10 ? '0' : '') + dd + '/' + (mm < 10 ? '0' : '') + mm;
  }
  function nomeSemana(d, longo) {
    var nomes = longo
      ? ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado']
      : ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    return nomes[d.getDay()];
  }

  /* ---------- Passo 1: serviços ---------- */
  SERVICOS.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = s.nome;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.addEventListener('click', function () { selecionarServico(s, b); });
    elServicos.appendChild(b);
  });

  function selecionarServico(servico, botao) {
    estado.servico = servico;
    estado.hora = null;
    Array.prototype.forEach.call(elServicos.children, function (c) {
      c.classList.remove('selecionado');
      c.setAttribute('aria-checked', 'false');
    });
    if (botao) {
      botao.classList.add('selecionado');
      botao.setAttribute('aria-checked', 'true');
    } else {
      Array.prototype.forEach.call(elServicos.children, function (c) {
        if (c.textContent === servico.nome) {
          c.classList.add('selecionado');
          c.setAttribute('aria-checked', 'true');
        }
      });
    }
    montarHoras();
    atualizarResumo();
  }

  /* ---------- Passo 2: dias (próximos 14 dias, sem segundas) ---------- */
  var hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  for (var i = 0; i < 14; i++) {
    var d = new Date(hoje);
    d.setDate(hoje.getDate() + i);
    if (d.getDay() === 1) continue; // segunda: fechado
    (function (data) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip chip-dia';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', 'false');
      var rotulo = i === 0 ? 'hoje' : nomeSemana(data, false);
      b.innerHTML = '<span class="semana"></span><span class="data"></span>';
      b.querySelector('.semana').textContent = rotulo;
      b.querySelector('.data').textContent = fmtData(data);
      b.addEventListener('click', function () {
        estado.dia = data;
        Array.prototype.forEach.call(elDias.children, function (c) {
          c.classList.remove('selecionado');
          c.setAttribute('aria-checked', 'false');
        });
        b.classList.add('selecionado');
        b.setAttribute('aria-checked', 'true');
        atualizarResumo();
      });
      elDias.appendChild(b);
    })(d);
  }

  /* ---------- Passo 3: horários ---------- */
  function montarHoras() {
    elHoras.innerHTML = '';
    if (!estado.servico) {
      elHoras.innerHTML = '<p class="dica">Escolha um serviço primeiro pra ver os horários. 👆</p>';
      return;
    }
    for (var t = ABERTURA; t <= estado.servico.ultimoInicio; t += INTERVALO) {
      (function (min) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip chip-hora';
        b.textContent = fmtHora(min);
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', 'false');
        b.addEventListener('click', function () {
          estado.hora = min;
          Array.prototype.forEach.call(elHoras.children, function (c) {
            c.classList.remove('selecionado');
            c.setAttribute('aria-checked', 'false');
          });
          b.classList.add('selecionado');
          b.setAttribute('aria-checked', 'true');
          atualizarResumo();
        });
        elHoras.appendChild(b);
      })(t);
    }
    if (estado.servico.nome === 'Luzes') {
      var aviso = document.createElement('p');
      aviso.className = 'dica';
      aviso.style.width = '100%';
      aviso.textContent = 'Luzes leva mais tempo, por isso o último horário pra começar é 15h30. ✨';
      elHoras.appendChild(aviso);
    }
  }

  /* ---------- Passo 4 + resumo/confirmar ---------- */
  elNome.addEventListener('input', atualizarResumo);

  function atualizarResumo() {
    var nome = elNome.value.trim();
    var completo = estado.servico && estado.dia && estado.hora !== null && nome.length > 0;
    var quaseLa = estado.servico && estado.dia && estado.hora !== null;

    if (estado.servico && estado.dia && estado.hora !== null) {
      elResumo.innerHTML = '';
      var partes = [
        ['Serviço: ', estado.servico.nome],
        ['Dia: ', nomeSemana(estado.dia, true) + ', ' + fmtData(estado.dia)],
        ['Horário: ', fmtHora(estado.hora)]
      ];
      partes.forEach(function (p, idx) {
        if (idx > 0) elResumo.appendChild(document.createTextNode(' · '));
        var rot = document.createTextNode(p[0]);
        var val = document.createElement('strong');
        val.textContent = p[1];
        elResumo.appendChild(rot);
        elResumo.appendChild(val);
      });
      if (!nome) {
        elResumo.appendChild(document.createTextNode(' — agora é só colocar seu nome. 😊'));
      }
    } else if (quaseLa) {
      elResumo.textContent = 'Quase lá! Falta só seu nome. 😊';
    } else {
      elResumo.textContent = 'Escolha o serviço, o dia e o horário pra confirmar. ✂️';
    }

    if (completo) {
      var msg = 'Olá, Eryck! Sou ' + nome + '. Quero agendar: ' +
        estado.servico.nome + ' — ' + nomeSemana(estado.dia, true) + ', ' +
        fmtData(estado.dia) + ' às ' + fmtHora(estado.hora) + '. Pode confirmar?';
      elBtn.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
      elBtn.setAttribute('aria-disabled', 'false');
    } else {
      elBtn.href = '#';
      elBtn.setAttribute('aria-disabled', 'true');
    }
  }

  elBtn.addEventListener('click', function (e) {
    if (elBtn.getAttribute('aria-disabled') === 'true') e.preventDefault();
  });

  /* ---------- Cards de serviço rolam pro agendamento já selecionado ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.card-servico'), function (card) {
    function ir() {
      var nome = card.getAttribute('data-servico');
      var servico = SERVICOS.filter(function (s) { return s.nome === nome; })[0];
      if (servico) selecionarServico(servico, null);
      document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
    }
    card.addEventListener('click', ir);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); }
    });
  });

  /* ---------- Animações de entrada ---------- */
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visivel');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      obs.observe(el);
    });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      el.classList.add('visivel');
    });
  }
})();
