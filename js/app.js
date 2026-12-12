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

// ---------- PREÇOS ----------

// JANTAR E FESTAS: régua de peças (100 a 1000). Preço = peças × preço de uma peça.
function montarReguaPecas() {
  const range = document.getElementById("pecas-range");
  range.min = PECAS.min;
  range.max = PECAS.max;
  range.step = PECAS.passo;
  range.value = PECAS.inicial;

  // marcas embaixo da régua: 7 marcas com a mesma distância (100 · 250 · 400 ... 1000)
  const marcas = [];
  for (let i = 0; i <= 6; i++) marcas.push(PECAS.min + ((PECAS.max - PECAS.min) / 6) * i);
  preencher("pecas-marcas", marcas.map((m) => `<span>${brl(m)}</span>`).join(""));

  // roda sempre que a régua mexe
  function atualizar() {
    const pecas = Number(range.value); // o valor do range vem como texto: Number transforma em número
    document.getElementById("pecas-num").textContent = brl(pecas);
    document.getElementById("pecas-preco").textContent = "R$ " + reais(pecas * PRECO_PECA);
    document.getElementById("pecas-pessoas").textContent =
      "Serve cerca de " + Math.round(pecas / PECAS_POR_PESSOA) + " pessoas";

    const btn = document.getElementById("pecas-btn");
    btn.textContent = `Pedir ${brl(pecas)} peças →`;
    btn.href = wa("Oi, Dalma! Quero orçar um jantar/festa com " + pecas + " peças.");

    // pinta a parte já percorrida da régua (o CSS usa essa variável)
    range.style.setProperty("--progresso", ((pecas - PECAS.min) / (PECAS.max - PECAS.min)) * 100 + "%");
  }

  range.addEventListener("input", atualizar); // "input" = enquanto arrasta
  atualizar(); // primeira vez, ao abrir a página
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
// Vale também para os cards de Casamentos criados pelo JS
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
montarReguaPecas();
montarPrecosCasamentos();
montarCarrossel("fotos-eventos", "evento", 6);        // Jantar e Festas: 6 fotos
montarFaq();
montarLinksWhatsapp();
montarOutrosLinks();
