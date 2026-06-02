/* ============================================================
   SentinelaSul — JavaScript principal
   FIAP / Global Solution 2026
   JavaScript puro, sem frameworks.
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // 1. THEME SWITCHER (Web Development: 3 themes)
  // ============================================================

  const themeButtons = document.querySelectorAll('.theme-btn');
  const STORAGE_THEME = 'sentinelasul-theme';

  function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    themeButtons.forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.themeSet === theme);
    });
    try { localStorage.setItem(STORAGE_THEME, theme); } catch (e) { /* private mode */ }
  }

  // Carrega tema salvo (se houver)
  try {
    const savedTheme = localStorage.getItem(STORAGE_THEME);
    if (savedTheme && ['telemetria', 'reentrada', 'aurora'].includes(savedTheme)) {
      applyTheme(savedTheme);
    } else {
      applyTheme('telemetria');
    }
  } catch (e) {
    applyTheme('telemetria');
  }

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.themeSet);
    });
  });

  // ============================================================
  // 2. MOBILE NAV TOGGLE
  // ============================================================

  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Fecha menu ao clicar em link
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ============================================================
  // 3. SCROLL SPY — destaca seção atual no menu
  // ============================================================

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let current = '';
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === '#' + current);
    });
  }

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) return;
    scrollTimeout = setTimeout(() => {
      updateActiveNav();
      scrollTimeout = null;
    }, 100);
  }, { passive: true });

  updateActiveNav();


  // ============================================================
  // 4. SLIDESHOW (Web Development: 3 images)
  // ============================================================

  const slideshow = document.getElementById('slideshow');
  if (slideshow) {
    const slides = slideshow.querySelectorAll('.slide');
    const dots = slideshow.querySelectorAll('.slide-dot');
    const prevBtn = slideshow.querySelector('.slide-arrow--prev');
    const nextBtn = slideshow.querySelector('.slide-arrow--next');
    let current = 0;
    let autoplayTimer = null;
    const AUTOPLAY_INTERVAL = 6000;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === current));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(next, AUTOPLAY_INTERVAL);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    nextBtn?.addEventListener('click', () => { next(); startAutoplay(); });
    prevBtn?.addEventListener('click', () => { prev(); startAutoplay(); });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goTo(parseInt(dot.dataset.go, 10));
        startAutoplay();
      });
    });

    // Pausa autoplay ao hover
    slideshow.addEventListener('mouseenter', stopAutoplay);
    slideshow.addEventListener('mouseleave', startAutoplay);

    // Pausa se aba não estiver visível
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });

    // Suporte a setas do teclado quando o slideshow está focado
    slideshow.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { prev(); startAutoplay(); }
      if (e.key === 'ArrowRight') { next(); startAutoplay(); }
    });

    startAutoplay();
  }

    // ============================================================
  // 5. QUIZ (Web Development: 10 questions + result)
  //
  // Pool com 40 perguntas. A cada tentativa, o sistema sorteia 10
  // e embaralha também a ordem das alternativas pra que o usuário
  // não memorize posições. Mesma curadoria, jogabilidade variável.
  // ============================================================

  const QUIZ_LENGTH = 10;

  const QUIZ_POOL = [
    {
      q: 'Aproximadamente quantos objetos de detritos espaciais maiores que 10 cm são rastreados em órbita hoje?',
      options: ['Cerca de 3 mil', 'Mais de 30 mil', 'Mais de 300 mil', 'Cerca de 500'],
      correct: 1,
      explanation: 'Mais de 30 mil objetos maiores que 10 cm são rastreados oficialmente, e estima-se mais de 1 milhão de fragmentos menores.'
    },
    {
      q: 'Qual a velocidade média de um detrito em órbita baixa terrestre?',
      options: ['1.000 km/h', '5.000 km/h', '28.000 km/h', '120.000 km/h'],
      correct: 2,
      explanation: 'Detritos em órbita baixa viajam a cerca de 28.000 km/h. Um parafuso a essa velocidade tem energia equivalente à de uma granada.'
    },
    {
      q: 'O que é a "Síndrome de Kessler"?',
      options: [
        'Doença causada por radiação espacial',
        'Reação em cascata de colisões orbitais',
        'Síndrome psicológica de astronautas',
        'Falha de comunicação com satélites'
      ],
      correct: 1,
      explanation: 'Síndrome de Kessler é o cenário em que colisões geram fragmentos que causam mais colisões, podendo inutilizar órbitas por décadas.'
    },
    {
      q: 'Qual destes foguetes teve reentradas descontroladas próximas a áreas habitadas?',
      options: ['Falcon 9 da SpaceX', 'Saturn V da NASA', 'CZ-5B (Long March) chinês', 'Ariane 5 europeu'],
      correct: 2,
      explanation: 'O foguete chinês Long March 5B (CZ-5B) teve reentradas descontroladas em 2020, 2021 e 2022, gerando alerta global.'
    },
    {
      q: 'Quem opera o principal sistema mundial de rastreamento de detritos hoje?',
      options: ['ONU', 'Brasil (INPE)', 'EUA (U.S. Space Command)', 'União Europeia apenas'],
      correct: 2,
      explanation: 'O Space-Track é operado pelo U.S. Space Command. Por isso a soberania de dados orbitais é hoje um problema estratégico para o Sul Global.'
    },
    {
      q: 'Quantos satélites ativos existem atualmente em órbita terrestre?',
      options: ['Cerca de 500', 'Cerca de 1.500', 'Mais de 6.000', 'Mais de 50.000'],
      correct: 2,
      explanation: 'Existem mais de 6.000 satélites ativos hoje. Projeções indicam mais de 100.000 até 2030 com as megaconstelações.'
    },
    {
      q: 'Qual ODS da ONU está MAIS diretamente ligado à sustentabilidade orbital?',
      options: ['ODS 4 (Educação)', 'ODS 9 (Inovação e Infraestrutura)', 'ODS 14 (Vida na Água)', 'ODS 5 (Igualdade de Gênero)'],
      correct: 1,
      explanation: 'O ODS 9 cobre infraestrutura resiliente e inovação, incluindo espacial. Os ODS 11 e 13 também se conectam ao tema.'
    },
    {
      q: 'Por que pequenos detritos (1 a 10 cm) são tão perigosos?',
      options: [
        'São radioativos',
        'Não podem ser rastreados e viajam em alta velocidade',
        'Geram interferência em rádio',
        'Atraem outros objetos por gravidade'
      ],
      correct: 1,
      explanation: 'Existem mais de 1 milhão de fragmentos pequenos demais para rastreamento, e a velocidade orbital os torna projéteis letais para satélites.'
    },
    {
      q: 'O que a estação física do SentinelaSul faz quando detecta risco crítico?',
      options: [
        'Envia e-mail automático',
        'Acende LED vermelho e dispara buzzer',
        'Liga para a polícia',
        'Calcula trajetória de manobra'
      ],
      correct: 1,
      explanation: 'A estação Arduino acende LED vermelho, dispara o buzzer e exibe o objeto no display LCD, alertando a Defesa Civil em tempo real.'
    },
    {
      q: 'Por que conscientizar o cidadão sobre detritos espaciais é importante?',
      options: [
        'Para vender mais satélites',
        'Para ninguém olhar para o céu',
        'Porque sustentabilidade orbital afeta GPS, clima e comunicação',
        'Não é importante'
      ],
      correct: 2,
      explanation: 'A perda de órbitas comprometeria GPS, monitoramento climático, comunicação e internet. É um problema que afeta a vida cotidiana de todos.'
    },
    {
      q: 'Em que ano o cientista Donald Kessler propôs a teoria da reação em cascata orbital?',
      options: ['1957', '1978', '1995', '2010'],
      correct: 1,
      explanation: 'Donald Kessler publicou o estudo na NASA em 1978, alertando que colisões poderiam gerar cascata e inutilizar órbitas inteiras.'
    },
    {
      q: 'Qual evento de 2007 criou cerca de 3 mil novos detritos rastreáveis de uma só vez?',
      options: [
        'Lançamento da ISS',
        'Teste antissatélite chinês contra o Fengyun-1C',
        'Primeiro pouso na Lua',
        'Reentrada de um Falcon 9'
      ],
      correct: 1,
      explanation: 'A China destruiu o satélite Fengyun-1C em teste antissatélite (ASAT) em 2007, gerando um dos maiores eventos de poluição orbital da história.'
    },
    {
      q: 'Em que ano ocorreu a famosa colisão entre os satélites Iridium-33 e Cosmos-2251?',
      options: ['1999', '2005', '2009', '2015'],
      correct: 2,
      explanation: 'A colisão acidental de 2009 entre Iridium e Cosmos foi a primeira entre satélites intactos e gerou mais de 2 mil fragmentos rastreáveis.'
    },
    {
      q: 'A Linha de Kármán, fronteira oficial entre atmosfera e espaço, fica a quantos km de altitude?',
      options: ['50 km', '100 km', '500 km', '1.000 km'],
      correct: 1,
      explanation: 'A Linha de Kármán está a 100 km do nível do mar, sendo o limite reconhecido pela FAI entre atmosfera terrestre e espaço.'
    },
    {
      q: 'Com que frequência a Estação Espacial Internacional realiza manobras evasivas para escapar de detritos?',
      options: ['Nunca', 'Apenas uma vez na história', 'Várias vezes por ano', 'A cada cinco anos'],
      correct: 2,
      explanation: 'A ISS executa manobras evasivas várias vezes por ano, mostrando que o risco orbital é operacional e cotidiano, não teórico.'
    },
    {
      q: 'Qual agência coordena oficialmente a política espacial nacional do Brasil?',
      options: ['INPE', 'AEB (Agência Espacial Brasileira)', 'IAE', 'Ministério da Defesa'],
      correct: 1,
      explanation: 'A AEB coordena a política espacial brasileira. O INPE atua em pesquisa aplicada e o IAE em desenvolvimento de veículos lançadores.'
    },
    {
      q: 'Onde fica o principal centro de lançamento de foguetes do Brasil?',
      options: ['Cabo Frio (RJ)', 'São José dos Campos (SP)', 'Alcântara (MA)', 'Natal (RN)'],
      correct: 2,
      explanation: 'O Centro de Lançamento de Alcântara, no Maranhão, é estratégico pela proximidade com a linha do Equador, que reduz custo de lançamento.'
    },
    {
      q: 'Em qual faixa de altitude detritos demoram mais tempo para reentrar naturalmente na atmosfera?',
      options: ['200 km', '400 km', '600 km', '800 km ou mais'],
      correct: 3,
      explanation: 'Acima de 600–800 km, detritos podem permanecer em órbita por décadas ou séculos, sem decaimento atmosférico significativo.'
    },
    {
      q: 'O que significa a sigla TLE, usada em rastreamento orbital?',
      options: ['Total Launch Estimation', 'Two-Line Elements', 'Tracking Limit Error', 'Trans-Lunar Ejection'],
      correct: 1,
      explanation: 'TLE (Two-Line Elements) é o formato padrão de dados orbitais distribuído por NASA, CelesTrak e Space-Track para rastreio público.'
    },
    {
      q: 'Qual destes é um catálogo público de dados orbitais usado por plataformas como o SentinelaSul?',
      options: ['Twitter API', 'CelesTrak', 'Wikipedia', 'Google Maps'],
      correct: 1,
      explanation: 'O CelesTrak distribui catálogos TLE abertos. Junto com NASA e Space-Track, é base para qualquer sistema sério de rastreamento.'
    },
    {
      q: 'Por que satélites em órbita baixa precisam ser monitorados continuamente?',
      options: [
        'Eles flutuam aleatoriamente',
        'Sofrem arrasto atmosférico residual que altera a órbita',
        'Não precisam ser monitorados',
        'Caem em poucas horas'
      ],
      correct: 1,
      explanation: 'Mesmo a 400 km há atmosfera residual que freia satélites, mudando órbita ao longo do tempo e exigindo atualização constante dos dados.'
    },
    {
      q: 'O microcontrolador ATmega328P, usado nas placas Arduino UNO, opera tipicamente em qual frequência?',
      options: ['1 MHz', '16 MHz', '1 GHz', '100 Hz'],
      correct: 1,
      explanation: 'O ATmega328P opera a 16 MHz no Arduino UNO, frequência suficiente para receber alertas e disparar atuadores em tempo real.'
    },
    {
      q: 'Qual módulo dá conectividade WiFi à estação Arduino do SentinelaSul?',
      options: ['Bluetooth HC-05', 'ESP8266', 'RFID RC522', 'GPS NEO-6M'],
      correct: 1,
      explanation: 'O ESP8266 fornece WiFi de baixíssimo custo, conectando a estação ao servidor central que distribui os alertas em tempo real.'
    },
    {
      q: 'O que é "ciência cidadã", citada entre os benefícios do SentinelaSul?',
      options: [
        'Pesquisa restrita a cientistas',
        'Participação ativa do público em pesquisa e dados abertos',
        'Estudo do espaço apenas por crianças',
        'Cursos pagos sobre ciência'
      ],
      correct: 1,
      explanation: 'Ciência cidadã é a participação ativa do público em coleta, análise e debate de dados científicos abertos, ampliando o alcance da ciência.'
    },
    {
      q: 'Quantos fragmentos menores que 1 cm estima-se existirem em órbita baixa?',
      options: ['Algumas centenas', 'Cerca de mil', 'Mais de 100 milhões', 'Não existem fragmentos pequenos'],
      correct: 2,
      explanation: 'Estima-se mais de 100 milhões de fragmentos pequenos demais para rastreamento, ainda assim letais por causa da velocidade orbital.'
    },
    {
      q: 'Qual constelação privada tem hoje a maior quantidade de satélites em órbita baixa?',
      options: ['Iridium', 'Starlink (SpaceX)', 'Globalstar', 'GPS'],
      correct: 1,
      explanation: 'A Starlink, da SpaceX, já lançou mais de 6 mil satélites e simboliza o problema da congestão orbital pelas megaconstelações.'
    },
    {
      q: 'O que é a plataforma Wokwi, usada no projeto SentinelaSul?',
      options: [
        'Rede social espacial',
        'Simulador online de Arduino',
        'Banco de dados orbitais',
        'IDE de Python'
      ],
      correct: 1,
      explanation: 'Wokwi simula placas Arduino, sensores e atuadores diretamente no navegador, sendo ideal para prototipagem rápida sem hardware físico.'
    },
    {
      q: 'Por que a região equatorial é vantajosa para lançamentos espaciais?',
      options: [
        'O lançamento sai mais barato',
        'A rotação da Terra impulsiona o foguete',
        'Não existe atmosfera ali',
        'Há menos vento'
      ],
      correct: 1,
      explanation: 'Próximo ao equador a velocidade tangencial da rotação terrestre é máxima, exigindo menos combustível para atingir órbita.'
    },
    {
      q: 'Detritos espaciais reentrando na atmosfera geram que fenômeno visível?',
      options: ['Aurora boreal', 'Bola de fogo (fireball)', 'Tempestade solar', 'Eclipse parcial'],
      correct: 1,
      explanation: 'A reentrada gera intenso aquecimento por compressão atmosférica, criando o fenômeno visível conhecido como bola de fogo ou fireball.'
    },
    {
      q: 'Qual destes NÃO é um benefício direto da plataforma SentinelaSul?',
      options: [
        'Soberania de dados orbitais',
        'Acesso gratuito em português',
        'Comunicação interestelar',
        'Alerta físico via Arduino'
      ],
      correct: 2,
      explanation: 'O SentinelaSul foca em órbita baixa terrestre, sustentabilidade e alerta civil — não trata de comunicação interestelar.'
    },
    {
      q: 'Que porcentagem dos satélites operacionais hoje está em órbita baixa (LEO)?',
      options: ['Menos de 10%', 'Cerca de 30%', 'Mais de 80%', 'Exatamente 50%'],
      correct: 2,
      explanation: 'Mais de 80% dos satélites operacionais estão em LEO, justamente a região onde a congestão e o risco de colisões são críticos.'
    },
    {
      q: 'Em 2022, fragmentos do foguete chinês CZ-5B caíram próximos a qual região do planeta?',
      options: [
        'Polo Norte',
        'Sudeste asiático (região indo-malaia)',
        'Antártida',
        'Centro dos Estados Unidos'
      ],
      correct: 1,
      explanation: 'Em 2022, fragmentos do CZ-5B caíram na região indo-malaia, próximos a áreas habitadas, sem coordenação internacional prévia.'
    },
    {
      q: 'Por que o SentinelaSul é proposto como projeto open-source?',
      options: [
        'Para gerar receita com licenças',
        'Para garantir acesso democrático e auditável',
        'Por exigência legal',
        'Por preferência estética'
      ],
      correct: 1,
      explanation: 'Open-source permite que qualquer município, universidade ou cidadão use, audite e adapte a plataforma — base da soberania de dados.'
    },
    {
      q: 'Qual a principal motivação para uma plataforma de rastreamento orbital em português?',
      options: [
        'Apenas estética visual',
        'Capacitar profissionais e cidadãos do Sul Global',
        'Exigência da ONU',
        'Tradição cultural'
      ],
      correct: 1,
      explanation: 'Plataformas em inglês excluem milhões de profissionais e cidadãos não-anglófonos, limitando ciência, conscientização e soberania.'
    },
    {
      q: 'Por que o domínio do inglês em plataformas como Space-Track é considerado uma barreira?',
      options: [
        'Não é barreira nenhuma',
        'Exclui profissionais e cidadãos não-anglófonos do Sul Global',
        'Afeta apenas crianças',
        'Os dados originais não são em inglês'
      ],
      correct: 1,
      explanation: 'A barreira linguística limita acesso, pesquisa e participação de países cuja população não tem fluência técnica em inglês.'
    },
    {
      q: 'Por que detritos espaciais são tratados como uma questão de sustentabilidade?',
      options: [
        'Porque envolvem árvores',
        'Porque o uso atual da órbita compromete o uso futuro',
        'Por ser um termo da moda',
        'Não são uma questão de sustentabilidade'
      ],
      correct: 1,
      explanation: 'Sustentabilidade orbital significa usar o espaço hoje sem inviabilizar seu uso pelas gerações futuras — análogo ao desafio ambiental terrestre.'
    },
    {
      q: 'Qual definição descreve melhor o conceito de "soberania orbital"?',
      options: [
        'Possuir um satélite militar',
        'Capacidade nacional de monitorar e decidir sobre seu próprio espaço orbital',
        'Construir foguetes pesados',
        'Treinar astronautas próprios'
      ],
      correct: 1,
      explanation: 'Soberania orbital é a autonomia tecnológica para monitorar, prever e responder a eventos orbitais sem depender de terceiros.'
    },
    {
      q: 'Por que a Defesa Civil municipal foi escolhida como público-alvo principal da estação física?',
      options: [
        'Por ser força militar',
        'Por ser o primeiro respondedor a riscos locais à população',
        'Por ter mais funcionários',
        'Por ter sede em Brasília'
      ],
      correct: 1,
      explanation: 'A Defesa Civil municipal é quem responde primeiro a riscos locais à população, incluindo eventos atípicos como reentradas de detritos.'
    },
    {
      q: 'Qual tecnologia permite ao SentinelaSul calcular trajetórias futuras de detritos?',
      options: [
        'Inteligência artificial generativa apenas',
        'Propagação orbital com modelos físicos',
        'Sorteio aleatório',
        'Astrologia'
      ],
      correct: 1,
      explanation: 'Modelos físicos de propagação orbital, baseados em mecânica celeste e dados TLE, preveem trajetórias futuras com precisão verificável.'
    },
    {
      q: 'Por que cooperação internacional é importante no tema de detritos espaciais?',
      options: [
        'É um problema apenas dos EUA',
        'O espaço não tem fronteiras e o problema é global',
        'Cada país resolve sozinho',
        'Não é um tema relevante'
      ],
      correct: 1,
      explanation: 'Detritos cruzam fronteiras orbitais a cada minuto. Soberania nacional não exclui — e na verdade exige — coordenação internacional.'
    }
  ];

  // Fisher-Yates shuffle (não muta o original)
  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  // Sorteia QUIZ_LENGTH perguntas e embaralha as alternativas de cada uma
  function buildQuizSession() {
    return shuffleArray(QUIZ_POOL).slice(0, QUIZ_LENGTH).map(item => {
      const tagged = item.options.map((text, i) => ({ text, isCorrect: i === item.correct }));
      const shuffled = shuffleArray(tagged);
      return {
        q: item.q,
        options: shuffled.map(t => t.text),
        correct: shuffled.findIndex(t => t.isCorrect),
        explanation: item.explanation
      };
    });
  }

  let quizQuestions = [];

  const quizIntro = document.getElementById('quizIntro');
  const quizStart = document.getElementById('quizStart');
  const quizGame = document.getElementById('quizGame');
  const quizResult = document.getElementById('quizResult');
  const quizCurrent = document.getElementById('quizCurrent');
  const quizBar = document.getElementById('quizBar');
  const quizQuestion = document.getElementById('quizQuestion');
  const quizOptions = document.getElementById('quizOptions');
  const quizFeedback = document.getElementById('quizFeedback');
  const quizNext = document.getElementById('quizNext');
  const resultNum = document.getElementById('resultNum');
  const resultTitle = document.getElementById('resultTitle');
  const resultText = document.getElementById('resultText');
  const quizRestart = document.getElementById('quizRestart');

  let quizIndex = 0;
  let quizScore = 0;

  function letterFor(i) {
    return String.fromCharCode(65 + i); // A, B, C, D
  }

  function renderQuestion() {
    const total = quizQuestions.length;
    const item = quizQuestions[quizIndex];

    quizCurrent.textContent = String(quizIndex + 1);
    quizBar.style.width = ((quizIndex + 1) / total * 100) + '%';
    quizQuestion.textContent = item.q;

    quizOptions.innerHTML = '';
    item.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.innerHTML = '<span class="quiz-option-letter">' + letterFor(i) + '</span><span>' + opt + '</span>';
      btn.addEventListener('click', () => handleAnswer(i, btn));
      quizOptions.appendChild(btn);
    });

    quizFeedback.hidden = true;
    quizNext.hidden = true;
  }

  function handleAnswer(chosen, button) {
    const item = quizQuestions[quizIndex];
    const buttons = quizOptions.querySelectorAll('.quiz-option');

    buttons.forEach((b, i) => {
      b.disabled = true;
      b.setAttribute('aria-checked', i === chosen ? 'true' : 'false');
      if (i === item.correct) b.classList.add('is-correct');
      if (i === chosen && chosen !== item.correct) b.classList.add('is-wrong');
    });

    if (chosen === item.correct) {
      quizScore++;
      quizFeedback.innerHTML = '<strong>Correto!</strong> ' + item.explanation;
    } else {
      quizFeedback.innerHTML = '<strong>Resposta certa: ' + letterFor(item.correct) + '.</strong> ' + item.explanation;
    }
    quizFeedback.hidden = false;
    quizNext.hidden = false;
    quizNext.textContent = (quizIndex === quizQuestions.length - 1) ? 'Ver resultado' : 'Próxima pergunta';
  }

  function showResult() {
    quizGame.hidden = true;
    quizResult.hidden = false;
    resultNum.textContent = String(quizScore);

    let title, text;
    if (quizScore >= 9) {
      title = 'Astronauta!';
      text = 'Você domina o tema. Seu conhecimento ajuda a ampliar consciência sobre sustentabilidade orbital.';
    } else if (quizScore >= 7) {
      title = 'Engenheiro de missão.';
      text = 'Você sabe bastante. Compartilhe o quiz e ajude outras pessoas a entenderem o problema dos detritos.';
    } else if (quizScore >= 4) {
      title = 'No caminho certo.';
      text = 'Você captou o essencial. Continue explorando — a sustentabilidade orbital afeta a vida de todos nós.';
    } else {
      title = 'Hora de decolar.';
      text = 'Ótima oportunidade para aprender mais. Volte para as seções acima e descubra como o SentinelaSul atua.';
    }
    resultTitle.textContent = title;
    resultText.textContent = text;
  }

  if (quizStart) {
    quizStart.addEventListener('click', () => {
      quizIntro.hidden = true;
      quizGame.hidden = false;
      quizIndex = 0;
      quizScore = 0;
      quizQuestions = buildQuizSession();
      renderQuestion();
    });
  }

  if (quizNext) {
    quizNext.addEventListener('click', () => {
      quizIndex++;
      if (quizIndex >= quizQuestions.length) {
        showResult();
      } else {
        renderQuestion();
      }
    });
  }

  if (quizRestart) {
    quizRestart.addEventListener('click', () => {
      quizResult.hidden = true;
      quizGame.hidden = false;
      quizIndex = 0;
      quizScore = 0;
      quizQuestions = buildQuizSession();
      renderQuestion();
    });
  }

  // ============================================================
  // 6. SMOOTH SCROLL (com offset para header sticky)
  // ============================================================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight + 1;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });

  // ============================================================
  // 6. CONTACT FORM (Web Development: validation)
  // ============================================================

  const form = document.getElementById('contactForm');
  if (form) {
    const nameField = document.getElementById('contactName');
    const emailField = document.getElementById('contactEmail');
    const roleField = document.getElementById('contactRole');
    const msgField = document.getElementById('contactMsg');
    const submitBtn = form.querySelector('.contact-submit');
    const successMsg = document.getElementById('contactSuccess');
    const liveStatus = document.getElementById('formStatus');

    // RFC-5322 simplificado: aceita formatos comuns, rejeita espaços, exige TLD ≥ 2.
    const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // ===== Helpers de estado por campo =====

    function setFieldState(input, state, message) {
      const wrapper = input.closest('.field');
      if (!wrapper) return;
      const err = wrapper.querySelector('.field-error');

      wrapper.classList.toggle('has-error', state === 'error');
      wrapper.classList.toggle('is-valid', state === 'valid');
      input.setAttribute('aria-invalid', state === 'error' ? 'true' : 'false');

      if (err) err.textContent = state === 'error' ? message : '';
    }

    // ===== Validadores puros (retornam { ok, message }) =====

    function validateName(value) {
      const v = value.trim();
      if (!v) return { ok: false, message: 'Informe seu nome.' };
      if (v.length < 2) return { ok: false, message: 'Nome muito curto (mínimo 2 caracteres).' };
      if (v.length > 80) return { ok: false, message: 'Nome muito longo (máximo 80 caracteres).' };
      if (!/[a-zA-ZÀ-ÿ]/.test(v)) return { ok: false, message: 'Nome deve conter letras.' };
      return { ok: true };
    }

    function validateEmail(value) {
      const v = value.trim();
      if (!v) return { ok: false, message: 'Informe seu e-mail.' };
      if (v.length > 120) return { ok: false, message: 'E-mail muito longo.' };
      if (!EMAIL_RE.test(v)) return { ok: false, message: 'Formato inválido (ex.: nome@dominio.com).' };
      return { ok: true };
    }

    function validateRole(value) {
      if (!value) return { ok: false, message: 'Selecione um perfil da lista.' };
      return { ok: true };
    }

    function runValidator(input, validator) {
      const result = validator(input.value);
      setFieldState(input, result.ok ? 'valid' : 'error', result.message);
      return result.ok;
    }

    // ===== "Touched" pattern — só valida no blur depois da primeira interação =====

    const touched = new WeakSet();

    function attachField(input, validator) {
      if (!input) return;

      input.addEventListener('blur', () => {
        touched.add(input);
        runValidator(input, validator);
      });

      // Depois de "tocado", re-valida a cada digitação para feedback ao vivo
      input.addEventListener('input', () => {
        if (touched.has(input)) runValidator(input, validator);
      });
    }

    attachField(nameField, validateName);
    attachField(emailField, validateEmail);

    // Contador de caracteres da mensagem (espelha o maxlength do textarea)
    const msgCount = document.getElementById('contactMsgCount');
    if (msgField && msgCount) {
      const max = msgField.getAttribute('maxlength') || 500;
      const updateCount = () => {
        msgCount.textContent = msgField.value.length + ' / ' + max;
      };
      msgField.addEventListener('input', updateCount);
      updateCount();
    }

    // Select usa 'change' em vez de 'input'
    if (roleField) {
      roleField.addEventListener('change', () => {
        touched.add(roleField);
        // Tira o estado de placeholder simulado
        roleField.classList.toggle('is-placeholder', !roleField.value);
        runValidator(roleField, validateRole);
      });
      roleField.addEventListener('blur', () => {
        if (touched.has(roleField)) runValidator(roleField, validateRole);
      });
    }

    // ===== Submit =====

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Marca todos como touched pra que blur futuro também valide
      [nameField, emailField, roleField].forEach(f => f && touched.add(f));

      const checks = [
        { input: nameField, ok: runValidator(nameField, validateName) },
        { input: emailField, ok: runValidator(emailField, validateEmail) },
        { input: roleField, ok: runValidator(roleField, validateRole) }
      ];

      const firstInvalid = checks.find(c => !c.ok);

      if (firstInvalid) {
        // Anuncia para leitores de tela
        const failCount = checks.filter(c => !c.ok).length;
        if (liveStatus) {
          liveStatus.textContent = failCount === 1
            ? 'Há 1 campo com erro. Corrija para continuar.'
            : 'Há ' + failCount + ' campos com erro. Corrija para continuar.';
        }
        // Foca o primeiro inválido — UX padrão de formulário profissional
        firstInvalid.input.focus({ preventScroll: false });
        return;
      }

      // ===== Sucesso (simulação) — estado "Enviando..." breve =====

      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.removeAttribute('aria-busy');
        submitBtn.disabled = false;

        form.reset();
        // Limpa estados visuais
        form.querySelectorAll('.field').forEach(f => {
          f.classList.remove('has-error', 'is-valid');
        });
        if (roleField) roleField.classList.add('is-placeholder');
        [nameField, emailField, roleField].forEach(f => {
          if (f) f.setAttribute('aria-invalid', 'false');
        });

        successMsg.hidden = false;
        if (liveStatus) liveStatus.textContent = 'Inscrição confirmada com sucesso.';

        setTimeout(() => {
          successMsg.hidden = true;
          if (liveStatus) liveStatus.textContent = '';
        }, 6000);
      }, 650);
    });
  }
})();