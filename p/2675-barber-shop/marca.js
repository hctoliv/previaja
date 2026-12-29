/* Página antiga guardada em cache: passa sozinha para o site novo. */
if (!document.getElementById('molduras') && !/anterior-/.test(location.pathname) && !/[?&]atual=/.test(location.search)) location.replace(location.pathname + '?atual=' + Date.now());
/* Dados públicos vistos em 29/12/2026 no Instagram e no Google. */
window.MARCA = {
  titulo_pagina: "2675 Barber Shop",
  demonstracao: false,
  aviso: "Proposta de site, feita sem vínculo com a barbearia. Este não é o site oficial da 2675 Barber Shop. Serviços a confirmar.",
  nome: "2675", tipo: "Barber Shop",
  frase: "A 2675 Barber Shop junta corte, barba, cor e tatuagem no mesmo espaço, em Odivelas. Aberta todos os dias.",
  cores: { fundo: "#0d0d0d", claro: "#f3efe6", destaque: "#dcb450", campo: "#1b1a18" },
  letras: { titulo: "Graduate", peso: 400, texto: "Figtree" },
  whatsapp: "351964779557", telefone: "+351 964 779 557", instagram: "2675barbershop",
  morada: "Av. Miguel Torga 14, Odivelas",
  mapa: "https://www.google.com/maps/search/?api=1&query=2675+Barber+Shop+Odivelas",
  horario: { 1:["09:00","20:00"],2:["09:00","20:00"],3:["09:00","20:00"],4:["09:00","20:00"],5:["09:00","20:00"],6:["09:00","19:00"],0:["09:00","13:00"] },
  servicos: [
    { nome: "Corte", texto: "Do clássico ao degradê.", minutos: 0, preco: "" },
    { nome: "Barba", texto: "Contorno e acabamento na cadeira.", minutos: 0, preco: "" },
    { nome: "Corte e barba", texto: "Os dois na mesma visita.", minutos: 0, preco: "" },
    { nome: "Coloração", texto: "", minutos: 0, preco: "" },
    { nome: "Tatuagem", texto: "Com @bacc.ink.", minutos: 0, preco: "" },
    { nome: "Laser de díodo", texto: "", minutos: 0, preco: "" }
  ],
  notaServicos: "Os preços entram aqui assim que os confirmarem.",
  equipa: [],
  logo: "logo.svg", larguraLogo: "300px",
  titulo: "Casa nova. O mesmo legado.",
  entrada: { foto: "fotos/entrada.webp", alta: "fotos/entrada-alta.webp", foco: "45% 60%", texto: "Cadeiras pretas e douradas e espelhos de luz na 2675 Barber Shop" },
  fotoServicos: ["fotos/cadeira.webp", "Barbeiro a cortar o cabelo de um cliente na cadeira dourada"],
  galeria: { titulo: "O trabalho da casa", fotos: [
    ["fotos/sala.webp", "Sala da 2675 com molduras de luz no teto e chão preto espelhado", "l"],
    ["fotos/nuca.webp", "Nuca esbatida depois do corte", ""],
    ["fotos/degrade.webp", "Degradê com barba, de perfil", ""],
    ["fotos/barba.webp", "Contorno da barba junto à montra com o número 2675", ""],
    ["fotos/costas.webp", "Barbeiro a trabalhar em frente ao espelho iluminado", ""] ] },
  casa: { titulo: "Preto, dourado e luz", foto: "fotos/montra.webp", proporcao: "5/6", alt: "Montra da 2675 com o logótipo dourado no vidro",
    texto: ["Na Avenida Miguel Torga, em Odivelas. Cadeiras à antiga com o 2675 gravado no apoio dos pés, espelhos de corpo inteiro e um sofá ao centro para quem espera.",
            "Além do cabelo e da barba, há coloração, tatuagem e laser de díodo."] },
  opinioes: { nota: "4,8", total: 491, frases: [["Profissionalismo, atenção aos detalhes e um ambiente super acolhedor.","Maiko Barreto Barboza"],["Já corto o cabelo aqui há alguns anos e saio sempre satisfeito com o resultado.","Tiago Lopes"],["Sempre 5 estrelas.","Bruno Ginja"]] },
  mapaEmbutido: "Avenida Miguel Torga 14, Odivelas",
  creditos: "Logótipo e fotografias da 2675 Barber Shop e dos seus barbeiros, vistos no Instagram."
};
