// ============================================================
// app.js — pega os dados (dados.js) e coloca na página
// ============================================================

// ---------- FUNÇÕES AJUDANTES ----------

// Monta o link do WhatsApp já com a mensagem pronta
function wa(mensagem) {
  // encodeURIComponent troca espaços e acentos por códigos que a URL entende
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
}

// Formata número no padrão brasileiro: 1290 -> "1.290"
function brl(valor) {
  return valor.toLocaleString("pt-BR");
}

// Formata dinheiro com centavos: 0 -> "0,00" | 1290 -> "1.290,00"
function reais(valor) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
}

// Coloca um HTML dentro do elemento com esse id
function preencher(id, html) {
  document.getElementById(id).innerHTML = html;
}

// ---------- CARDÁPIO ----------

// Transforma uma lista de textos em vários <li>
// e coloca "e outras criações" no final (com estilo diferente: classe "extra")
function montarLista(id, itens) {
  const html = itens.map((item) => `<li>${item}</li>`).join(""); // map = faz algo com cada item
  preencher(id, html + `<li class="extra">e outras criações</li>`);
}

// ---------- PREÇOS ----------

// JANTAR: seletor com barrinha (range). Cada posição da barrinha = um pacote.
function montarSeletorJantar() {
  const range = document.getElementById("jantar-range");
  range.max = JANTAR.length - 1; // 6 pacotes = posições 0 a 5

  // marcas embaixo da barrinha (6 · 8 · 10 ...)
  preencher("jantar-marcas", JANTAR.map((p) => `<span>${p.pessoas}</span>`).join(""));

  // roda sempre que a barrinha mexe
  function atualizar() {
    const pacote = JANTAR[range.value]; // pega o pacote da posição atual
    document.getElementById("jantar-num").textContent = pacote.pessoas;
    document.getElementById("jantar-preco").textContent = "R$ " + reais(pacote.preco);

    const btn = document.getElementById("jantar-btn");
    btn.textContent = `Reservar para ${pacote.pessoas} →`;
    btn.href = wa("Oi, Dalma! Quero o Jantar em Casa para " + pacote.pessoas + " pessoas.");

    // pinta a parte já percorrida da barrinha (o CSS usa essa variável)
    range.style.setProperty("--progresso", (range.value / range.max) * 100 + "%");
  }

  range.addEventListener("input", atualizar); // "input" = enquanto arrasta
  atualizar(); // primeira vez, ao abrir a página
}

// FESTAS: linhas de cardápio -> quantidade ...... pessoas ...... preço
function montarPrecosEventos() {
  const html = EVENTOS.map((p) => `
    <li class="revelar">
      <a target="_blank" data-msg="Oi, Dalma! Quero orçar uma festa com ${p.pecas} peças (até ${p.ate} pessoas)">
        <span class="mp__qtd">${p.pecas}<small>peças</small></span>
        <span class="mp__pontos"></span>  <!-- os pontinhos ....... -->
        <span class="mp__info">até ${p.ate} pessoas</span>
        <strong>R$ ${reais(p.preco)}</strong>
      </a>
    </li>`).join("");
  preencher("precos-eventos", html);
}

// CASAMENTOS: placas "ema" (furinho + cordão vermelho feitos no CSS)
function montarPrecosCasamentos() {
  const html = CASAMENTOS.map((p) => `
    <a class="ema revelar" target="_blank" data-msg="Oi, Dalma! Quero orçar o casamento com ${p.pecas} peças">
      <span class="ema__qtd">${brl(p.pecas)}</span>
      <span class="ema__rotulo">peças</span>
      <strong>R$ ${reais(p.preco)}</strong>
      <span class="ema__pedir">pedir →</span>
    </a>`).join("");
  preencher("precos-casamentos", html);
}

// ---------- GALERIA E FAQ ----------

// Monta as fotos de um carrossel: nome-1.jpeg, nome-2.jpeg ... até a quantidade
// ex: montarCarrossel("fotos-eventos", "evento", 6) -> evento-1.jpeg até evento-6.jpeg
function montarCarrossel(id, nome, quantidade) {
  let html = "";
  for (let n = 1; n <= quantidade; n++) {
    html += `<div class="foto"><img src="img/${nome}-${n}.jpeg" alt="Foto ${n}"></div>`;
  }
  preencher(id, html);
}

// Perguntas que abrem/fecham (o <details> faz isso sozinho)
// i = posição na lista (0, 1, 2...) -> vira o número 01, 02, 03 do cartão
function montarFaq() {
  const html = FAQ.map((f, i) => `
    <details class="faq brilho revelar">
      <summary>
        <span class="faq__selo">P</span>
        <span class="faq__pergunta">${f.pergunta}</span>
        <span class="faq__num">${String(i + 1).padStart(2, "0")}</span>
      </summary>
      <p><span class="faq__selo faq__selo--resposta">R</span>${f.resposta}</p>
    </details>`).join("");
  preencher("faq", html);
}

// ---------- LINKS ----------

// Todo <a> com data-msg="..." vira link do WhatsApp com essa mensagem.
// Vale também para os cards de Festas e Casamentos criados pelo JS
// (por isso esta função roda DEPOIS deles, lá no final do arquivo).
function montarLinksWhatsapp() {
  document.querySelectorAll("a[data-msg]").forEach((link) => {
    link.href = wa(link.dataset.msg); // dataset.msg = valor do atributo data-msg
  });
}

// Instagram, preço do Omakase, e-book e WhatsApp com ícone
function montarOutrosLinks() {
  // ícones desenhados em SVG (currentColor = pega a cor do texto)
  const ICONE_INSTA = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
  const ICONE_ZAP = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M3 21l1.6-4.6a8.5 8.5 0 1 1 3 3z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-1-.5-1.7-1.2-2.2-2.2l.7-1-1-2z" stroke-width="1.4"/></svg>`;

  // todo <a data-insta> vira link do Instagram: ícone + @chef.dalma
  document.querySelectorAll("a[data-insta]").forEach((insta) => {
    insta.href = "https://instagram.com/" + INSTAGRAM;
    insta.innerHTML = ICONE_INSTA + "<span>@" + INSTAGRAM + "</span>";
    insta.setAttribute("aria-label", "Instagram @" + INSTAGRAM);
  });

  // preço do Omakase
  document.getElementById("omakase-preco").textContent = "R$ " + reais(OMAKASE_PRECO);

  document.getElementById("link-ebook").href = LINK_EBOOK;
  // WhatsApp com ícone: no rodapé (com o número) e no mini card do topo
  // (o link já foi feito pelo data-msg)
  document.getElementById("whatsapp-texto").innerHTML = ICONE_ZAP + "<span>" + WHATSAPP_TEXTO + "</span>";
  document.getElementById("contato-zap").innerHTML = ICONE_ZAP + "<span>WhatsApp</span>";
}

// ---------- COMEÇA AQUI ----------
// Chama todas as funções acima (o "defer" no HTML garante que a página já carregou)
montarLista("lista-entradas", ENTRADAS);
montarLista("lista-sushis", SUSHIS);
montarSeletorJantar();
montarPrecosEventos();
montarPrecosCasamentos();
montarCarrossel("fotos-eventos", "evento", 6);        // Festas: 6 fotos
montarCarrossel("fotos-casamentos", "casamento", 4);  // Casamentos: 4 fotos
montarFaq();
montarLinksWhatsapp();
montarOutrosLinks();
