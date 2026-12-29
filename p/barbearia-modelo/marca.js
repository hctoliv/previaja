/* TROCA DE MARCA: este é o único ficheiro a mudar para cada barbearia.
   Tudo o que está aqui agora é fictício. */
window.MARCA = {
  demonstracao: true,          // true: mostra o painel "Experimentar outra marca" e não abre o WhatsApp
  aviso: "Site modelo. A marca, a equipa, os preços e os contactos são de exemplo.",

  nome: "Brumário",
  tipo: "Barbearia",
  frase: "O corte certo, sem pressa e com hora marcada.",
  logo: "",                    // opcional: "logo.svg" ou "logo.png". Vazio: usa o nome escrito

  cores: {
    fundo:    "#35101a",       // cor dominante, escura
    claro:    "#f4e4df",       // secções claras e texto sobre o fundo
    destaque: "#ff5f42",       // botões e riscas do poste
    metal:    "#d8b7a4",       // cadeiras e detalhes da cena 3D
    parede:   ""              // opcional: cor das paredes da cena
  },
  letras: { titulo: "Big Shoulders Display", peso: 800, texto: "Figtree" },   // qualquer Google Font

  whatsapp: "351900000000",    // só algarismos, com indicativo
  telefone: "+351 900 000 000",
  instagram: "",               // só o nome da conta, sem @
  morada: "Rua do Exemplo 12, Lisboa",
  agenda: "",                  // link de marcações que a barbearia já use
  mapa: "",                    // link do Google Maps

  // 0 = domingo. null = fechado. [abre, fecha] ou, com pausa, [abre, fecha, abre, fecha]. Texto, como "A confirmar", aparece tal e qual
  horario: { 1: null, 2: ["10:00","20:00"], 3: ["10:00","20:00"], 4: ["10:00","20:00"],
             5: ["10:00","20:00"], 6: ["09:00","19:00"], 0: null },

  avaliacao: "",               // só se for pública e verdadeira, por exemplo "4,8 no Google, 100 críticas"

  // preço a "" e minutos a 0 ficam escondidos
  servicos: [
    { nome: "Corte",               texto: "Tesoura ou máquina, lavagem incluída.",      minutos: 40, preco: "18 €" },
    { nome: "Corte e barba",       texto: "O serviço completo, com toalha quente.",     minutos: 60, preco: "28 €" },
    { nome: "Barba",               texto: "Desenho, navalha e óleo no fim.",            minutos: 30, preco: "14 €" },
    { nome: "Corte de criança",    texto: "Até aos 12 anos, com toda a calma.",         minutos: 30, preco: "13 €" }
  ],
  notaServicos: "",
  equipa: ["Duarte", "Ivo", "Salvador"],

  // fotografias autorizadas: [{ ficheiro: "fotos/1.jpg", texto: "Descrição" }]. Vazio: usa imagens da cena 3D
  notaFotos: "",
  cena: { espelhos: "redondos", parede: "ripas", chao: "liso", tecto: "linhas" },   // ou "rectangulares", "azulejo", "xadrez", "molduras"
  fotos: []
};
