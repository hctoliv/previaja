if (!document.getElementById('riscas') && !/anterior-/.test(location.pathname) && !/[?&]atual=/.test(location.search)) location.replace(location.pathname + '?atual=' + Date.now());
/* Dados públicos vistos em 29/12/2026 no Instagram e na planilha de prospecção. */
window.MARCA = {
  titulo_pagina: "Barbearia Infante, Lisboa",
  demonstracao: false,
  aviso: "Proposta de site, feita sem vínculo com a barbearia. Este não é o site oficial da Barbearia Infante. Serviços a confirmar.",
  nome: "Barbearia Infante", tipo: "Barbearia",
  frase: "Degradê, tesoura e barba à navalha, de segunda a sábado.",
  cores: { fundo: "#120f0d", claro: "#f6f1ea", destaque: "#d9531e", campo: "#6d2410" },
  letras: { titulo: "Bebas Neue", peso: 400, texto: "Figtree" },
  whatsapp: "351926326847", telefone: "+351 926 326 847", instagram: "barbearia_infante",
  morada: "Av. Infante Santo 360, 1350-181 Lisboa",
  mapa: "https://www.google.com/maps/search/?api=1&query=Barbearia+Infante+Lisboa",
  horario: { 1:["09:00","19:30"],2:["09:00","19:30"],3:["09:00","19:30"],4:["09:00","19:30"],5:["09:00","19:30"],6:["09:00","14:00"],0:null },
  servicos: [
    { nome: "Corte", texto: "À tesoura ou à máquina.", minutos: 0, preco: "" },
    { nome: "Barba à navalha", texto: "Com espuma e acabamento à mão.", minutos: 0, preco: "" },
    { nome: "Corte e barba", texto: "Os dois na mesma visita.", minutos: 0, preco: "" }
  ],
  notaServicos: "Os preços entram aqui assim que os confirmarem.",
  equipa: [],
  logo: "logo.svg", larguraLogo: "420px",
  titulo: "Cabelo e barba na Infante Santo, desde 2015.",
  entrada: { foto: "fotos/entrada.webp", foco: "48% 50%", texto: "Barbeiro da Infante a finalizar um corte com degradê, sob o teto de madeira iluminado" },
  fotoServicos: ["fotos/navalha.webp", "Barba feita à navalha, em grande plano"],
  galeria: { titulo: "O trabalho da casa", fotos: [
    ["fotos/espuma.webp", "Cliente com espuma de barbear, pronto para a navalha", "l"],
    ["fotos/mota.webp", "Mota estacionada à porta da Barbearia Infante", "f"],
    ["fotos/maquina.webp", "Barbeiro a aparar a barba à máquina", "m"],
    ["fotos/letreiro.webp", "Letreiro da Barbearia Infante às riscas vermelhas e azuis, no número 360", "m"] ] },
  casa: { titulo: "Tijolo, madeira e matrículas do mundo", foto: "fotos/sala.webp", proporcao: "4/3", alt: "Barbeiro a pentear um cliente entre a parede de tijolo e as notas e matrículas de vários países",
    texto: ["Parede de tijolo, vigas à vista e notas e matrículas de vários países por cima das cadeiras. À porta, o letreiro às riscas no número 360.",
            "Entre, sente-se e diga como quer o corte."] },
  opinioes: { nota: "4,9", total: 189, frases: [["Um trabalho minucioso, com uma grande atenção ao detalhe.","Lau A-K"],["Pessoal gente boa. Gostei do resultado, recomendo.","Yagoptto MetaFire"],["Preços excelentes tal como o atendimento e o ambiente.","Cliente no Google"]] },
  mapaEmbutido: "Barbearia Infante, Avenida Infante Santo 360, 1350-181 Lisboa",
  creditos: "Logótipo e fotografias da Barbearia Infante, vistos no Instagram."
};
