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
// Almoço/Jantar: cada item = quantas pessoas + preço em reais
const JANTAR = [
  { pessoas: 6, preco: 0 },
  { pessoas: 8, preco: 0 },
  { pessoas: 10, preco: 0 },
  { pessoas: 12, preco: 0 },
  { pessoas: 15, preco: 0 },
  { pessoas: 20, preco: 0 },
];

// Eventos: quantidade de peças + "até X pessoas" + preço
const EVENTOS = [
  { pecas: 300, ate: 12, preco: 0 },
  { pecas: 400, ate: 18, preco: 0 },
  { pecas: 500, ate: 22, preco: 0 },
  { pecas: 600, ate: 26, preco: 0 },
  { pecas: 700, ate: 30, preco: 0 },
  { pecas: 800, ate: 35, preco: 0 },
  { pecas: 900, ate: 40, preco: 0 },
];

// Casamentos: quantidade de peças + preço
const CASAMENTOS = [
  { pecas: 600, preco: 0 },
  { pecas: 800, preco: 0 },
  { pecas: 1000, preco: 0 },
  { pecas: 1500, preco: 0 },
  { pecas: 2000, preco: 0 },
  { pecas: 2500, preco: 0 },
  { pecas: 3000, preco: 0 },
];

// ---------- CARDÁPIO ----------
const ENTRADAS = ["Ceviche", "Tataki", "Carpaccio", "Yakisoba"];
const SUSHIS = ["Sashimi", "Niguiri", "Jow", "Uramaki", "Hossomaki", "Temaki"]; // só os clássicos, nessa ordem

// ---------- PERGUNTAS FREQUENTES ----------
const FAQ = [
  { pergunta: "Até onde vocês vão?", resposta: "Atendemos o Rio de Janeiro e arredores. Para lugares mais longe, chama no WhatsApp que a gente calcula a viagem." },
  { pergunta: "Com quanto tempo preciso pedir?", resposta: "Para pedidos comuns, avise com 2 dias de antecedência, no mínimo." },
  { pergunta: "E para festas e jantares em casa?", resposta: "O ideal é fechar a data com umas 2 semanas de folga." },
  { pergunta: "Como funciona a barca?", resposta: "Peça com 8 horas de antecedência, retire aqui e devolva a barca em até 1 dia." },
  { pergunta: "Preciso ter pratos, hashis e molhos?", resposta: "Não. Levamos tudo: louça, hashi, shoyu, wasabi, gengibre, tarê e a montagem da mesa." },
  { pergunta: "Dá para mudar o cardápio?", resposta: "Dá sim! Montamos o menu junto com você, do jeito que preferir." },
];
