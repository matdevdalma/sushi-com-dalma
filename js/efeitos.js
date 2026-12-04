// ============================================================
// efeitos.js — animações e interações do site
// (roda depois do app.js, então as listas e preços já existem)
// ============================================================

// Se a pessoa pediu "menos movimento" no sistema, respeitamos
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 1. TEMA CLARO / ESCURO ----------
const temaBtn = document.getElementById("tema-btn");

// avisa leitores de tela se o modo escuro está ligado (aria-checked = "ligado?")
function marcarTema() {
  temaBtn.setAttribute("aria-checked", document.documentElement.dataset.tema === "escuro");
}

temaBtn.addEventListener("click", () => {
  const html = document.documentElement;                        // a tag <html>
  const novo = html.dataset.tema === "escuro" ? "claro" : "escuro"; // inverte
  html.dataset.tema = novo;                                      // o CSS muda as cores sozinho
  localStorage.setItem("tema", novo);                            // lembra na próxima visita
  marcarTema();
  enviarTemaPrevia();                                            // a prévia de celular troca junto
});
marcarTema();

// ---------- 1b. MODO CELULAR (prévia dentro de um "celular") ----------
const mobileBtn = document.getElementById("mobile-btn");
const previa = document.getElementById("previa-celular");
const previaIframe = document.getElementById("previa-iframe");

// manda o tema atual para dentro da prévia (postMessage funciona até abrindo o arquivo direto, sem servidor)
function enviarTemaPrevia() {
  if (!previa.hidden) previaIframe.contentWindow.postMessage({ tema: document.documentElement.dataset.tema }, "*");
}
previaIframe.addEventListener("load", enviarTemaPrevia);

function modoCelular(ligar) {
  previa.hidden = !ligar;
  mobileBtn.setAttribute("aria-pressed", ligar);
  document.body.style.overflow = ligar ? "hidden" : ""; // trava a rolagem da página de trás
  if (ligar && !previaIframe.src) previaIframe.src = location.href.split("#")[0]; // carrega só na 1ª vez
}
mobileBtn.addEventListener("click", () => modoCelular(previa.hidden));
previa.addEventListener("click", (e) => { if (e.target === previa) modoCelular(false); }); // clicar fora fecha
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !previa.hidden) modoCelular(false); });

// dentro da prévia: recebe o tema enviado pela página de fora
window.addEventListener("message", (e) => {
  if (e.data && (e.data.tema === "claro" || e.data.tema === "escuro")) {
    document.documentElement.dataset.tema = e.data.tema;
    marcarTema();
  }
});

// ---------- 2. MENU NO CELULAR ----------
const menu = document.getElementById("menu");
document.getElementById("menu-btn").addEventListener("click", () => {
  menu.classList.toggle("aberto"); // toggle = coloca a classe se não tem, tira se tem
});
// fecha o menu quando clica em um link
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => menu.classList.remove("aberto"));
});

// ---------- 3. AO ROLAR: cabeçalho + barra de progresso ----------
const topo = document.getElementById("topo");
const progresso = document.getElementById("progresso");
window.addEventListener("scroll", () => {
  topo.classList.toggle("rolou", window.scrollY > 40); // depois de 40px, muda o visual
  const total = document.body.scrollHeight - window.innerHeight; // quanto dá pra rolar
  progresso.style.width = (window.scrollY / total) * 100 + "%";  // porcentagem rolada
});

// ---------- 4. FOTOS QUE NÃO EXISTEM ----------
// Se a imagem falhar, removemos ela e fica só o bloco escuro do .foto (sem ícone de "imagem quebrada")
document.querySelectorAll(".foto img").forEach((img) => {
  if (img.complete && img.naturalWidth === 0) img.remove(); // já falhou antes do script
  img.addEventListener("error", () => img.remove());        // falhar depois
});

// ---------- 5. APARECER AO ROLAR (revelar) ----------
// IntersectionObserver = "avisa quando um elemento entra na tela"
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      const el = entrada.target;
      el.classList.add("visivel");                          // o CSS faz a animação
      setTimeout(() => (el.style.transitionDelay = ""), 1200); // depois tira o atraso (hover fica rápido)
      observador.unobserve(el);                             // anima só uma vez
    }
  });
}, { threshold: 0.15 }); // 15% do elemento visível já conta

document.querySelectorAll(".revelar").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms"; // pequeno atraso: um depois do outro
  observador.observe(el);
});

// ---------- 6. CONTADOR DOS NÚMEROS (0 → +5) ----------
function contar(el) {
  const fim = Number(el.dataset.ate);
  if (menosMovimento) { el.textContent = "+" + fim; return; } // sem animação: mostra direto
  const inicio = performance.now();
  function passo(agora) {
    const t = Math.min((agora - inicio) / 1500, 1);         // vai de 0 a 1 em 1,5s
    el.textContent = (t === 1 ? "+" : "") + Math.round(fim * t); // no final vira "+5"
    if (t < 1) requestAnimationFrame(passo);                // repete no próximo quadro
  }
  requestAnimationFrame(passo);
}
const obsNumeros = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) { contar(e.target); obsNumeros.unobserve(e.target); }
  });
});
document.querySelectorAll("[data-ate]").forEach((el) => obsNumeros.observe(el));

// ---------- 7. PLACAS "EMA" INCLINAM COM O MOUSE (efeito 3D) ----------
if (!menosMovimento) {
  document.querySelectorAll(".ema").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;  // -0.5 (esquerda) até 0.5 (direita)
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = "")); // volta ao normal
  });
}

// ---------- 8. DRAGÃO SEGUE O MOUSE (de leve) ----------
const dragao = document.getElementById("dragao");
if (!menosMovimento) {
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;  // move até 15px pra cada lado
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    dragao.style.translate = `${x}px ${y}px`;
  });
}

// ---------- 9. PÉTALAS DE SAKURA CAINDO ----------
const canvas = document.getElementById("petalas");
const ctx = canvas.getContext("2d"); // ctx = o "pincel" do canvas
let petalas = [];

function ajustarTamanho() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// Cria uma pétala com posição, tamanho e velocidade aleatórios
function novaPetala(noTopo) {
  return {
    x: Math.random() * canvas.width,
    y: noTopo ? -20 : Math.random() * canvas.height,
    tamanho: 4 + Math.random() * 6,
    velY: 0.4 + Math.random() * 0.8,   // velocidade pra baixo
    velX: -0.3 + Math.random() * 0.6,  // vento pros lados
    giro: Math.random() * Math.PI,
    velGiro: -0.02 + Math.random() * 0.04,
  };
}

function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); // limpa o quadro anterior
  // cor da pétala = cor do texto do tema (preta no claro, branca no escuro)
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--tinta");

  petalas.forEach((p, i) => {
    p.y += p.velY;
    p.x += p.velX + Math.sin(p.y / 40) * 0.4; // balança enquanto cai
    p.giro += p.velGiro;
    if (p.y > canvas.height + 20) petalas[i] = novaPetala(true); // saiu da tela? volta pro topo

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.giro);
    ctx.globalAlpha = 0.18;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.tamanho, p.tamanho / 2, 0, 0, Math.PI * 2); // elipse = formato de pétala
    ctx.fill();
    ctx.restore();
  });
  requestAnimationFrame(desenhar); // chama de novo (~60x por segundo)
}

if (!menosMovimento) {
  ajustarTamanho();
  window.addEventListener("resize", ajustarTamanho);
  for (let i = 0; i < 28; i++) petalas.push(novaPetala(false)); // 28 pétalas
  desenhar();
}

// ---------- 10. ÁRVORE DE SAKURA NO FUNDO (lado esquerdo) ----------
// Quer tirar a árvore? Troque para false.
const MOSTRAR_SAKURA = true;

// Gerador de número "aleatório" com semente fixa:
// sempre sai a mesma sequência, então a árvore fica igual em toda visita.
let semente = 42;
function aleatorio() {
  semente = (semente * 9301 + 49297) % 233280;
  return semente / 233280; // número entre 0 e 1
}

function desenharSakura() {
  semente = 42; // recomeça a sequência = mesma árvore
  const antiga = document.getElementById("sakura");
  if (antiga) antiga.style.height = "0"; // zera a árvore antiga para medir só a página
  const altura = document.body.scrollHeight;               // altura da página inteira
  // a árvore desenhada ocupa uns 490px de largura (galhos de -40 até 450)
  const celular = window.innerWidth < 900;
  // largura = margem esquerda da página + um pouquinho (assim quase não passa por cima do texto)
  // no celular: a tela inteira, senão os galhos ficam cortados no meio da tela
  const largura = celular ? document.documentElement.clientWidth : Math.max(220, (window.innerWidth - 1120) / 2 + 150);
  // no celular a árvore encolhe para caber inteira; e empurra 40px/20px para não cortar na esquerda/topo
  const escala = celular ? Math.min(1, largura / 490) : 1;
  const [dx, dy] = celular ? [40, 20] : [0, 0];
  const coresFlor = ["#f7c6d4", "#f4a7bd", "#fbd9e3", "#f2b8c9"]; // tons de rosa
  let galhos = "";
  let flores = "";

  // Desenha UM galho e, no fim dele, chama a si mesma para criar galhos menores.
  // (função que chama a si mesma = "recursão")
  function galho(x, y, angulo, comprimento, grossura, nivel) {
    const x2 = x + Math.cos(angulo) * comprimento; // ponta do galho
    const y2 = y + Math.sin(angulo) * comprimento;
    // ponto de controle torto = galho curvado, mais natural
    const cx = (x + x2) / 2 + (aleatorio() - 0.5) * comprimento * 0.5;
    const cy = (y + y2) / 2 + (aleatorio() - 0.5) * comprimento * 0.5;
    galhos += `<path d="M${x} ${y} Q${cx} ${cy} ${x2} ${y2}" stroke-width="${grossura}"/>`;

    if (nivel === 0) { // último nível: em vez de galho, nasce um cachinho de flores
      const quantas = 3 + Math.floor(aleatorio() * 5);
      for (let i = 0; i < quantas; i++) {
        const fx = x2 + (aleatorio() - 0.5) * 26;
        const fy = y2 + (aleatorio() - 0.5) * 26;
        const cor = coresFlor[Math.floor(aleatorio() * coresFlor.length)];
        flores += `<circle cx="${fx}" cy="${fy}" r="${3 + aleatorio() * 5}" fill="${cor}"/>`;
      }
      return;
    }
    const filhos = aleatorio() < 0.35 ? 3 : 2; // 2 ou 3 galhos menores
    for (let i = 0; i < filhos; i++) {
      const novoAngulo = angulo + (aleatorio() - 0.5) * 1.3;
      galho(x2, y2, novoAngulo, comprimento * (0.62 + aleatorio() * 0.15), grossura * 0.62, nivel - 1);
    }
  }

  // TRONCO: sobe do fim da página até perto do topo, ondulando pela esquerda
  let x = 50, y = altura / escala; // dividido pela escala = depois de encolher, ainda vai até o fim da página
  let grossura = 38;   // começa grosso embaixo
  let passo = 0;
  while (y > 300) {
    const nx = 50 + Math.sin(passo * 0.6) * 35;  // ondula pros lados
    const ny = y - 130;
    galhos += `<path d="M${x} ${y} L${nx} ${ny}" stroke-width="${grossura}"/>`;
    // a cada 2 pedaços de tronco, sai um galho grande para a direita
    if (passo % 2 === 1) {
      const angulo = -0.9 + aleatorio() * 1.0; // entre "para cima-direita" e "direita"
      galho(nx, ny, angulo, 80 + aleatorio() * 60, grossura * 0.55, 4);
    }
    x = nx; y = ny; passo++;
    grossura = Math.max(10, grossura - 0.5); // vai afinando até em cima
  }
  // copa no topo do tronco
  galho(x, y, -1.2, 110, grossura * 0.7, 4);
  galho(x, y, -0.4, 120, grossura * 0.6, 4);

  // monta o SVG e coloca na página
  let caixa = document.getElementById("sakura");
  if (!caixa) {
    caixa = document.createElement("div");
    caixa.id = "sakura";
    caixa.setAttribute("aria-hidden", "true");
    document.body.appendChild(caixa);
  }
  caixa.style.height = altura + "px";
  caixa.style.width = largura + "px";
  caixa.innerHTML = `
    <svg width="${largura}" height="${altura}">
      <g transform="scale(${escala}) translate(${dx} ${dy})">
        <g class="sakura__galhos" fill="none" stroke-linecap="round">${galhos}</g>
        <g class="sakura__flores">${flores}</g>
      </g>
    </svg>`;
}

if (MOSTRAR_SAKURA) {
  desenharSakura();
  window.addEventListener("load", desenharSakura);   // de novo quando fontes/fotos terminam (altura muda)
  let espera;
  window.addEventListener("resize", () => {           // redesenha ao mudar o tamanho da janela
    clearTimeout(espera);
    espera = setTimeout(desenharSakura, 300);         // espera parar de redimensionar
  });
}

// ---------- 11. ABAS DOS SERVIÇOS (Omakase | Jantar | Festas | Casamentos) ----------
const NOMES_ABAS = ["omakase", "jantar", "eventos", "casamentos"];
const abas = document.querySelectorAll(".aba");

// Mostra só o painel escolhido e marca a aba como ativa
function abrirAba(nome) {
  abas.forEach((aba) => {
    const ativa = aba.dataset.aba === nome;  // true só para a aba clicada
    aba.classList.toggle("ativa", ativa);    // toggle com 2º valor: põe se true, tira se false
    aba.setAttribute("aria-selected", ativa);
  });
  document.querySelectorAll(".aba-painel").forEach((painel) => {
    painel.hidden = painel.id !== nome;      // esconde todos, menos o escolhido
  });
  if (MOSTRAR_SAKURA) desenharSakura();      // a altura da página mudou: refaz a árvore
}

abas.forEach((aba) => aba.addEventListener("click", () => abrirAba(aba.dataset.aba)));

// Links do menu e do topo (href="#casamentos" etc.): abrem a aba certa e descem até ela
// map monta a lista de seletores: 'a[href="#omakase"], a[href="#jantar"], ...'
document.querySelectorAll(NOMES_ABAS.map((n) => `a[href="#${n}"]`).join(", ")).forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();                          // não deixa o navegador pular sozinho
    const nome = link.getAttribute("href").slice(1); // "#casamentos" -> "casamentos"
    abrirAba(nome);
    document.getElementById(nome).scrollIntoView({ behavior: "smooth" });
  });
});

// Se alguém abrir o site já com #festas no endereço, abre a aba certa
const nomeNoEndereco = location.hash.slice(1);
if (NOMES_ABAS.includes(nomeNoEndereco)) abrirAba(nomeNoEndereco);

// ---------- 12. CARROSSEL DE FOTOS (setas ← →) ----------
document.querySelectorAll(".carrossel").forEach((carrossel) => {
  const trilho = carrossel.querySelector(".carrossel__trilho");
  carrossel.querySelectorAll(".carrossel__seta").forEach((seta) => {
    seta.addEventListener("click", () => {
      // anda 1 foto para o lado (data-dir = -1 esquerda, 1 direita)
      const passo = trilho.querySelector(".foto").offsetWidth + 10; // largura de 1 foto + o espaço (gap) entre elas
      trilho.scrollBy({ left: Number(seta.dataset.dir) * passo, behavior: "smooth" });
    });
  });
});

// ---------- 13. BRILHO QUE SEGUE O MOUSE NOS CARDS ----------
// Um único "ouvinte" na página inteira: descobre em qual card .brilho o mouse está
// e passa a posição para o CSS (--mx e --my). O CSS desenha uma luz suave ali.
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".brilho"); // closest = sobe até achar um pai com .brilho
  if (!card) return;
  const caixa = card.getBoundingClientRect(); // posição e tamanho do card na tela
  card.style.setProperty("--mx", e.clientX - caixa.left + "px");
  card.style.setProperty("--my", e.clientY - caixa.top + "px");
});