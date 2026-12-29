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
    campo:    "#5a1c2a"        // faixa da secção "A casa"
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


  // preço a "" e minutos a 0 ficam escondidos
  servicos: [
    { nome: "Corte",               texto: "Tesoura ou máquina, lavagem incluída.",      minutos: 40, preco: "18 €" },
    { nome: "Corte e barba",       texto: "O serviço completo, com toalha quente.",     minutos: 60, preco: "28 €" },
    { nome: "Barba",               texto: "Desenho, navalha e óleo no fim.",            minutos: 30, preco: "14 €" },
    { nome: "Corte de criança",    texto: "Até aos 12 anos, com toda a calma.",         minutos: 30, preco: "13 €" }
  ],
  notaServicos: "",
  equipa: ["Duarte", "Ivo", "Salvador"],

  // LOGÓTIPO, FOTOGRAFIAS E TEXTOS: sempre os reais da barbearia (Instagram, site, Google). Sem fonte pública, não entra.
  logoPequeno: "",             // versão curta para o cabeçalho; vazio: usa o logo
  larguraLogo: "380px",
  titulo: "O corte certo, sem pressa.",
  entrada: { foto: "marcador.svg", alta: "", foco: "50% 50%", texto: "Fotografia da sala" },   // alta: versão vertical para telemóvel; larga: true põe a foto a toda a largura
  fotoServicos: ["marcador.svg", "Barbeiro a trabalhar"],
  // cada foto: [ficheiro, descrição, formato]. "" vertical, "l" larga, "m" meia largura, "q" quadrada, "f" ocupa a linha no telemóvel
  galeria: { titulo: "O trabalho da casa", fotos: [["marcador.svg","Corte",""],["marcador.svg","Barba","l"]] },
  casa: { titulo: "A casa", foto: "marcador.svg", alt: "Interior da barbearia", proporcao: "4/5", texto: ["Duas ou três frases sobre o espaço, só com o que se vê nas fotografias."], equipa: [["Duarte","Barbeiro"],["Ivo","Barbeiro"],["Salvador","Barbeiro"]] },
  opinioes: null,              // { nota: "4,8", total: 491, frases: [["Frase curta do Google","Nome"]] }
  mapaEmbutido: "",            // nome e morada para o mapa do Google
  creditos: "Marca fictícia, com imagens de marcação."
};
