// ============================================================
// dados.js — DADOS DO NEGÓCIO (mude aqui e o site inteiro atualiza)
// ============================================================

// ---------- CONTATOS ----------
const WHATSAPP = "********";          // número com DDI+DDD, só números (ex: 5515999999999)
const WHATSAPP_TEXTO = "(00) 00000-0000"; // número do jeito que aparece no rodapé
const INSTAGRAM = "chef.dalma";       // usuário do Instagram (sem @)
const LINK_EBOOK = "************";    // link de pagamento do e-book

// Omakase em casa: preço por pessoa (0 por enquanto)
const OMAKASE_PRECO = 0;

// ---------- PREÇOS ----------
// (todos em 0 por enquanto — coloque o valor real no lugar do 0, sem ponto: 1290 = R$ 1.290,00)
// Jantar e Festas: régua de peças
const PECAS = { min: 100, max: 1000, passo: 50, inicial: 300 };
const PRECO_PECA = 0;        // preço de UMA peça em reais (ex: 4.5 = R$ 4,50)
const PECAS_POR_PESSOA = 22; // média para calcular "serve cerca de X pessoas"

// Casamentos: quantidade de peças + preço (só de 1000 peças em diante)
const CASAMENTOS = [
  { pecas: 1000, preco: 0 },
  { pecas: 1500, preco: 0 },
  { pecas: 2000, preco: 0 },
  { pecas: 2500, preco: 0 },
  { pecas: 3000, preco: 0 },
];

// ---------- PERGUNTAS FREQUENTES ----------
const FAQ = [
  { pergunta: "Até onde vocês vão?", resposta: "Atendemos o Rio de Janeiro e arredores. Para lugares mais longe, chama no WhatsApp que a gente calcula a viagem." },
  { pergunta: "Com quanto tempo preciso pedir?", resposta: "Para pedidos comuns, avise com 2 dias de antecedência, no mínimo." },
  { pergunta: "E para festas e jantares em casa?", resposta: "O ideal é fechar a data com umas 2 semanas de folga." },
  { pergunta: "Como funciona a barca?", resposta: "Peça com 8 horas de antecedência, retire aqui e devolva a barca em até 1 dia." },
  { pergunta: "Preciso ter pratos, hashis e molhos?", resposta: "Não. Levamos tudo: louça, hashi, shoyu, wasabi, gengibre, tarê e a montagem da mesa." },
  { pergunta: "Dá para mudar o cardápio?", resposta: "Dá sim! Montamos o menu junto com você, do jeito que preferir." },
];
