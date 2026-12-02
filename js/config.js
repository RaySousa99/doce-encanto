/* ==================================================
   ✏️  CONFIGURAÇÃO DA LOJA — EDITE AQUI
   Troque o WhatsApp, nome, cidade, bolos e preços.
   ================================================== */
const CONFIG = {
  whatsapp: "5511999999999",      // DDI + DDD + número, só números (ex: 5585988887777)
  nomeLoja: "Doce Encanto",
  cidade:   "Sua Cidade - UF",
  instagram:"@doceencanto",
  horario:  "Ter a Sáb · 9h às 18h",
  antecedenciaDias: 2,               // encomendas com pelo menos X dias de antecedência

  // números do topo (troque pelos da sua loja)
  destaques: [
    { valor:"+500", texto:"bolos entregues" },
    { valor:"100%", texto:"artesanal" },
    { valor:"5★",   texto:"clientes felizes" }
  ]
};

/* Cores do desenho de cada bolo:
   massa = cor das camadas, cobertura = calda de cima, enfeite = morango | cereja | flor | chocolate | confete */
const NOVIDADES = [
  { nome:"Pistache com Frutas Vermelhas", desc:"Massa leve de pistache, creme de pistache e geleia artesanal de frutas vermelhas.", preco:"R$ 135,00", tamanho:"1,5 kg", massa:"#c8d9a4", cobertura:"#f4f1e4", enfeite:"morango", fundo:"#eef5e3" },
  { nome:"Bolo Lavanda & Mel",            desc:"Massa de baunilha com infusão de lavanda, creme de mel e flores comestíveis.",       preco:"R$ 128,00", tamanho:"1,5 kg", massa:"#d8c7ea", cobertura:"#f7f0fb", enfeite:"flor",    fundo:"#f3ecfa" }
];

const BOLOS = [
  { cat:"Tradicionais", nome:"Brigadeiro Belga",     desc:"Massa de chocolate fofinha com brigadeiro cremoso de chocolate belga.",  preco:"R$ 95,00",  tamanho:"1,5 kg", massa:"#6b3e2e", cobertura:"#4a2a1f", enfeite:"chocolate", fundo:"#f6ebe6" },
  { cat:"Tradicionais", nome:"Ninho com Morango",    desc:"Massa branca, creme de leite Ninho e morangos frescos.",                  preco:"R$ 105,00", tamanho:"1,5 kg", massa:"#fbefe0", cobertura:"#ffffff", enfeite:"morango",   fundo:"#fdeef0" },
  { cat:"Tradicionais", nome:"Cenoura com Chocolate",desc:"O clássico da vovó com cobertura generosa de chocolate.",                 preco:"R$ 70,00",  tamanho:"1 kg",   massa:"#f0a05a", cobertura:"#5a3323", enfeite:"confete",   fundo:"#fdf1e6" },
  { cat:"Especiais",    nome:"Red Velvet",           desc:"Massa aveludada vermelha com cream cheese suave.",                        preco:"R$ 120,00", tamanho:"1,5 kg", massa:"#b3283f", cobertura:"#fff8f4", enfeite:"cereja",    fundo:"#fbe7ea" },
  { cat:"Especiais",    nome:"Prestígio Cremoso",    desc:"Chocolate intenso com recheio de coco cremoso.",                          preco:"R$ 110,00", tamanho:"1,5 kg", massa:"#5c3424", cobertura:"#fbf7ef", enfeite:"chocolate", fundo:"#f3ece6" },
  { cat:"Especiais",    nome:"Doce de Leite com Nozes", desc:"Massa amanteigada, doce de leite artesanal e nozes crocantes.",         preco:"R$ 118,00", tamanho:"1,5 kg", massa:"#e8c08a", cobertura:"#c98a4b", enfeite:"confete",   fundo:"#fbf2e4" },
  { cat:"Festa",        nome:"Naked Cake Floral",    desc:"Camadas aparentes, chantininho e flores naturais. Perfeito pra festas.", preco:"R$ 165,00", tamanho:"2 kg",   massa:"#f3d9b5", cobertura:"#fffdf8", enfeite:"flor",      fundo:"#fdf0f2" },
  { cat:"Festa",        nome:"Chantilly Rosa",       desc:"Massa de baunilha, recheio de morango e cobertura rosa delicada.",       preco:"R$ 150,00", tamanho:"2 kg",   massa:"#fbe6d4", cobertura:"#f7b9c6", enfeite:"cereja",    fundo:"#fde8ec" },
  { cat:"Caseiros",     nome:"Bolo de Fubá Cremoso", desc:"Aquele bolo de tarde, com café quentinho.",                                preco:"R$ 45,00",  tamanho:"1 kg",   massa:"#f4d27a", cobertura:"#f9e7b0", enfeite:"confete",   fundo:"#fdf6e1" },
  { cat:"Caseiros",     nome:"Limão Siciliano",      desc:"Massa leve e úmida com glacê de limão siciliano.",                         preco:"R$ 55,00",  tamanho:"1 kg",   massa:"#f7e89a", cobertura:"#ffffff", enfeite:"flor",      fundo:"#fbf8e3" }
];
