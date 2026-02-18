// ============================================
// CONFIGURAÇÃO AIRTABLE
// ============================================
// ⚠️ ATENÇÃO: Este arquivo VAI para o GitHub!
// NÃO coloque suas credenciais reais aqui!
//
// Para desenvolvimento local:
// 1. Copie config.local.example.js para config.local.js
// 2. Cole suas credenciais em config.local.js
// 3. Importe de config.local.js nos módulos
//
// Este arquivo serve apenas como referência da estrutura
// ============================================

export const AIRTABLE = {
  token:   'COLE_SEU_TOKEN_AQUI',      // Personal Access Token
  baseId:  'COLE_SEU_BASE_ID_AQUI',    // ID da base (app...)
  menuId:  'COLE_SEU_MENU_ID_AQUI',    // ID da tabela Cardápio (tbl...)
  contId:  'COLE_SEU_CONT_ID_AQUI',    // ID da tabela Contatos (tbl...)
  url:     'https://api.airtable.com/v0/'
};

// ============================================
// HORÁRIOS DE FUNCIONAMENTO
// ============================================
export const HORARIOS = [
  { dia:'Segunda-feira', abr:'Seg', abre:'06:00', fecha:'18:00', js:1 },
  { dia:'Terça-feira',   abr:'Ter', abre:'06:00', fecha:'18:00', js:2 },
  { dia:'Quarta-feira',  abr:'Qua', abre:'06:00', fecha:'18:00', js:3 },
  { dia:'Quinta-feira',  abr:'Qui', abre:'06:00', fecha:'18:00', js:4 },
  { dia:'Sexta-feira',   abr:'Sex', abre:'06:00', fecha:'19:00', js:5 },
  { dia:'Sábado',        abr:'Sáb', abre:'06:00', fecha:'14:00', js:6 },
  { dia:'Domingo',       abr:'Dom', abre:'07:00', fecha:'12:00', js:0 },
];

// ============================================
// PRODUTOS FALLBACK
// ============================================
export const PRODUTOS_FALLBACK = [
  { id:1, nome:'Pão de Fermentação Natural', cat:'salgado',    emoji:'🥖', tag:'Artesanal', preco:'R$ 18,90', desc:'Fermentado por 12h. Crocante por fora, macio por dentro.' },
  { id:2, nome:'Baguete Tradicional',         cat:'salgado',    emoji:'🥐', tag:'Clássico',  preco:'R$ 8,50',  desc:'Crocante e dourada, assada toda manhã.' },
  { id:3, nome:'Pão de Queijo Mineiro',        cat:'salgado',    emoji:'🧀', tag:'Especial',  preco:'R$ 5,00',  desc:'Com polvilho e queijo curado. Seis unidades.' },
  { id:4, nome:'Sonhada de Creme',             cat:'doce',   emoji:'🍩', tag:'Favorita',  preco:'R$ 7,50',  desc:'Recheio cremoso e cobertura de açúcar.' },
  { id:5, nome:'Bolo de Cenoura com Ganache',  cat:'doce',   emoji:'🎂', tag:'Dia a dia', preco:'R$ 12,00', desc:'Receita original da vovó Lúcia.' },
  { id:6, nome:'Cinnamon Roll',                cat:'doce',   emoji:'🌀', tag:'Novidade',  preco:'R$ 11,00', desc:'Com cobertura de cream cheese. Limitado ao sábado.' },
  { id:7, nome:'Café Coado Especial',          cat:'bebida', emoji:'☕', tag:'Bebida',    preco:'R$ 6,00',  desc:'Grão especial de Minas Gerais, coado na hora.' },
{ id:8, nome:'Suco de Laranja Natural',      cat:'bebida', emoji:'🍊', tag:'Natural',   preco:'R$ 9,00',  desc:'Três laranjas na prensa. Sem adição de açúcar.' },
]
