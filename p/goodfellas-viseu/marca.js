if (!document.getElementById('lampada') && !/anterior-/.test(location.pathname) && !/[?&]atual=/.test(location.search)) location.replace(location.pathname + '?atual=' + Date.now());
/* Dados públicos vistos em 29/12/2026 no Instagram e no Google. */
window.MARCA = {
  titulo_pagina: "Goodfellas Barber Shop, Viseu",
  demonstracao: false,
  aviso: "Proposta de site, feita sem vínculo com a barbearia. Este não é o site oficial da Goodfellas. Serviços a confirmar.",
  nome: "Goodfellas Barber Shop", tipo: "Barber Shop",
  frase: "Cortes clássicos e barbear à navalha, de terça a sábado.",
  cores: { fundo: "#14110d", claro: "#f4eee1", destaque: "#d3ae65", campo: "#1f4a2c" },
  letras: { titulo: "Oranienbaum", peso: 400, texto: "Figtree" },
  whatsapp: "351934879718", telefone: "+351 934 879 718", instagram: "goodfellasviseu",
  morada: "Praça de Goa, lote 14, r/c, 3510-069 Viseu",
  mapa: "https://www.google.com/maps/search/?api=1&query=Goodfellas+BarberShop+Viseu",
  horario: { 1:null,2:["09:00","13:00","14:30","20:00"],3:["09:00","13:00","14:30","20:00"],4:["09:00","13:00","14:30","20:00"],5:["09:00","13:00","14:30","20:00"],6:["09:00","13:00","14:30","18:00"],0:null },
  servicos: [
    { nome: "Corte clássico", texto: "À tesoura ou à máquina.", minutos: 0, preco: "" },
    { nome: "Barbear à navalha", texto: "O barbear tradicional.", minutos: 0, preco: "" },
    { nome: "Barba e cabelo", texto: "Os dois na mesma visita.", minutos: 0, preco: "" }
  ],
  notaServicos: "Os preços entram aqui assim que os confirmarem.",
  equipa: [],
  logo: "logo.svg", larguraLogo: "440px",
  titulo: "Barbearia à antiga em Viseu, desde 2017.",
  entrada: { foto: "fotos/entrada.webp", foco: "40% 60%", texto: "Sala da Goodfellas com chão em xadrez, cadeiras antigas, arco verde e mesa de snooker ao fundo" },
  fotoServicos: ["fotos/oficio.webp", "Barbeiro da Goodfellas a trabalhar na barba de um cliente"],
  galeria: { titulo: "Dentro da Goodfellas", fotos: [
    ["fotos/preto-e-branco.webp", "A sala da Goodfellas a preto e branco, com a mesa de snooker", "q f"],
    ["fotos/nuca.webp", "Corte clássico visto de trás", "q"],
    ["fotos/cao.webp", "Cachorro castanho sentado na cadeira de barbeiro", "q"] ] },
  casa: { titulo: "Quadros na parede, xadrez no chão", foto: "fotos/equipa.webp", proporcao: "1/1", alt: "Três barbeiros da Goodfellas de bata branca, com um cachorro na cadeira",
    texto: ["Espelhos trabalhados, cadeiras de outros tempos, um gramofone e uma mesa de snooker para quem espera. É assim a sala da Praça de Goa.",
            "Aqui faz-se o corte clássico e a barba à navalha."] },
  opinioes: { nota: "4,8", total: 115, frases: [["Simpatia e profissionalismo num ambiente muito agradável em estilo retro.","Eduardo Vaz Paulo"],["Ambiente super agradável, atendimento muito profissional.","Nedashkivska Tetiana"],["O staff e corte 5 estrelas.","Joel Pinto"]] },
  mapaEmbutido: "Goodfellas BarberShop, Praça de Goa lote 14, 3510-069 Viseu",
  creditos: "Logótipo e fotografias da Goodfellas, vistos no Instagram."
};
