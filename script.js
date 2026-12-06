// ========================================
//             ENTRE NÓS DOIS ❤️
// ========================================

let tela = "inicio";

let fotos = [null, null, null, null];
let fotosCarregadas = [false, false, false, false];

let rodada = 0;
let pontuacao = [0, 0, 0, 0];

let perguntaAtual = 0;
let acertos = 0;

let coracoesToque = [];
let coracoesFundo = [];
let estrelas = [];

// VARIÁVEIS DO FINAL SECRETO
let estadoFinal = "pergunta";
let progressoDedo = 0;


// ========================================
// RODADAS
// ========================================

let rodadas = [
  [0, 1],
  [2, 3],
  [0, 2],
  [1, 3],
  [0, 3],
  [1, 2]
];


// ========================================
// PERGUNTAS
// ========================================

let perguntas = [
  {
    pergunta: "Onde nossa história começou?",
    opcoes: ["Na escola", "Na internet", "Numa festa"],
    correta: 0
  },
  {
    pergunta: "Quando tivemos nossa primeira conversa?",
    opcoes: ["29/07/2025", "06/08/2025", "27/07/2025"],
    correta: 0
  },
  {
    pergunta: "O que mais combina com a gente?",
    opcoes: ["Distância", "Companheirismo", "Brigas"],
    correta: 1
  }
];


// ========================================
// FRASES
// ========================================

let frases = [
  "Cada foto guarda um pedacinho da nossa história.",
  "Entre tantas possibilidades, eu escolheria você.",
  "Meu lugar favorito continua sendo ao seu lado.",
  "Obrigada por fazer parte da minha história."
];


// ========================================
// SETUP E CARREGAMENTO DAS FOTOS
// ========================================

function setup() {

  createCanvas(800, 600);
  textFont("Georgia");

  let nomesFotos = [
    "Fotos/PNG.1.png",
    "Fotos/PNG.2.png",
    "Fotos/PNG.3.png",
    "Fotos/PNG.4.png"
  ];

  for (let i = 0; i < nomesFotos.length; i++) {

    let indice = i;

    loadImage(
      nomesFotos[i],

      function(imagem) {
        fotos[indice] = imagem;
        fotosCarregadas[indice] = true;
        console.log("Foto " + (indice + 1) + " carregada!");
      },

      function(erro) {
        console.error("Não consegui carregar: " + nomesFotos[indice], erro);
      }
    );

  }

  for (let i = 0; i < 35; i++) {

    coracoesFundo.push({
      x: random(width),
      y: random(height),
      tamanho: random(8, 20),
      velocidade: random(0.3, 1)
    });

  }

  for (let i = 0; i < 55; i++) {

    estrelas.push({
      x: random(width),
      y: random(height),
      brilho: random(100, 255)
    });

  }

}


// ========================================
// DESENHAR
// ========================================

function draw() {

  background(12, 10, 14);

  desenharEstrelas();
  desenharCoracoesFundo();
  animarCoracoes();

  if (tela === "inicio") {
    telaInicio();
  }

  else if (tela === "escolhas") {
    telaEscolhas();
  }

  else if (tela === "quiz") {
    telaQuiz();
  }

  else if (tela === "resultado") {
    telaResultado();
  }

  else if (tela === "final") {
    telaFinal();
  }

}


// ========================================
// FUNDO
// ========================================

function desenharEstrelas() {

  noStroke();

  for (let e of estrelas) {

    fill(255, 255, 255, e.brilho);
    circle(e.x, e.y, 2);

    e.brilho = random(100, 255);

  }

}


function desenharCoracoesFundo() {

  for (let c of coracoesFundo) {

    fill(180, 25, 55, 90);
    textSize(c.tamanho);
    text("♥", c.x, c.y);

    c.y -= c.velocidade;

    if (c.y < -20) {
      c.y = height + 20;
      c.x = random(width);
    }

  }

}


// ========================================
// CORAÇÕES DOS TOQUES
// ========================================

function criarCoracao(x, y) {

  for (let i = 0; i < 5; i++) {

    coracoesToque.push({
      x: x + random(-15, 15),
      y: y + random(-15, 15),
      tamanho: random(12, 24),
      velocidade: random(1, 3),
      transparencia: 255
    });

  }

}


function animarCoracoes() {

  for (let i = coracoesToque.length - 1; i >= 0; i--) {

    let c = coracoesToque[i];

    fill(255, 40, 85, c.transparencia);
    noStroke();

    textSize(c.tamanho);
    text("♥", c.x, c.y);

    c.y -= c.velocidade;
    c.transparencia -= 4;
    c.tamanho += 0.1;

    if (c.transparencia <= 0) {
      coracoesToque.splice(i, 1);
    }

  }

}


// ========================================
// BOTÕES
// ========================================

function botao(x, y, w, h, textoBotao) {

  let sobre =
    mouseX > x &&
    mouseX < x + w &&
    mouseY > y &&
    mouseY < y + h;

  stroke(190, 35, 65);
  strokeWeight(1.5);

  if (sobre) {
    fill(120, 20, 45);
  } else {
    fill(35, 15, 25);
  }

  rect(x, y, w, h, 12);

  noStroke();
  fill(255);

  textAlign(CENTER, CENTER);
  textSize(18);

  text(textoBotao, x + w / 2, y + h / 2);

}


// ========================================
// TELA INICIAL
// ========================================

function telaInicio() {

  textAlign(CENTER);

  fill(230, 35, 70);
  textSize(48);

  text("Entre Nós Dois", width / 2, 190);

  fill(255);
  textSize(19);

  text(
    "Uma pequena viagem pela nossa história.",
    width / 2,
    245
  );

  fill(190);
  textSize(15);

  text(
    "Feito com carinho, especialmente para você.",
    width / 2,
    280
  );

  textSize(35);
  fill(230, 35, 70);

  text("♥", width / 2, 350);

  botao(275, 420, 250, 60, "Começar nossa história ♥");

}


// ========================================
// TELA DAS FOTOS
// ========================================

function telaEscolhas() {

  textAlign(CENTER);

  fill(255);
  textSize(28);

  text("Qual dessas você prefere?", width / 2, 65);

  fill(180);
  textSize(15);

  text(
    "Escolha a foto que mais gosta.",
    width / 2,
    95
  );

  fill(220, 40, 75);
  textSize(16);

  text(
    "RODADA " + (rodada + 1) + " / 6",
    width / 2,
    135
  );

  let par = rodadas[rodada];

  desenharFoto(155, 175, 220, 280, par[0]);
  desenharFoto(425, 175, 220, 280, par[1]);

  fill(255);
  textSize(17);

  text("ESCOLHA A SUA FAVORITA ♥", width / 2, 490);

}


function desenharFoto(x, y, w, h, indice) {

  stroke(180, 30, 65);
  strokeWeight(2);

  fill(30, 20, 25);
  rect(x, y, w, h, 12);

  if (fotosCarregadas[indice]) {

    desenharImagem(
      fotos[indice],
      x + 7,
      y + 7,
      w - 14,
      h - 14
    );

  } else {

    noStroke();
    fill(255);
    textSize(16);

    text(
      "Carregando foto...",
      x + w / 2,
      y + h / 2
    );

  }

}


// ========================================
// AJUSTAR IMAGENS
// ========================================

function desenharImagem(img, x, y, w, h) {

  let proporcao = min(
    w / img.width,
    h / img.height
  );

  let novoW = img.width * proporcao;
  let novoH = img.height * proporcao;

  let posX = x + (w - novoW) / 2;
  let posY = y + (h - novoH) / 2;

  image(img, posX, posY, novoW, novoH);

}


// ========================================
// QUIZ
// ========================================

function telaQuiz() {

  textAlign(CENTER);

  fill(220, 35, 70);
  textSize(32);

  text("Hora do nosso quiz!", width / 2, 100);

  fill(170);
  textSize(16);

  text(
    "Vamos ver quanto você lembra...",
    width / 2,
    135
  );

  fill(255);
  textSize(21);

  text(
    perguntas[perguntaAtual].pergunta,
    width / 2,
    220
  );

  for (let i = 0; i < 3; i++) {

    botao(
      220,
      270 + i * 75,
      360,
      55,
      perguntas[perguntaAtual].opcoes[i]
    );

  }

  fill(160);
  textSize(14);

  text(
    "PERGUNTA " + (perguntaAtual + 1) + " / 3",
    width / 2,
    540
  );

}


// ========================================
// RESULTADO
// ========================================

function telaResultado() {

  textAlign(CENTER);

  fill(230, 40, 75);
  textSize(38);

  text("Nossa história ♥", width / 2, 100);

  let maior = max(pontuacao);
  let favorita = pontuacao.indexOf(maior);

  fill(255);
  textSize(19);

  text(
    "Sua foto favorita foi a número " + (favorita + 1) + "!",
    width / 2,
    175
  );

  if (fotosCarregadas[favorita]) {

    desenharImagem(
      fotos[favorita],
      285,
      210,
      230,
      230
    );

  }

  fill(255);
  textSize(17);

  text(
    frases[favorita],
    width / 2,
    475
  );

  fill(220, 40, 75);
  textSize(18);

  text(
    "Você acertou " + acertos + " de 3 perguntas!",
    width / 2,
    515
  );

  botao(290, 545, 220, 45, "Continuar ♥");

}


// ========================================
// CLIQUES
// ========================================

function mousePressed() {

  criarCoracao(mouseX, mouseY);


  // INÍCIO
  if (tela === "inicio") {

    if (
      mouseX > 275 &&
      mouseX < 525 &&
      mouseY > 420 &&
      mouseY < 480
    ) {

      tela = "escolhas";

    }

  }


  // ESCOLHAS
  else if (tela === "escolhas") {

    let par = rodadas[rodada];

    if (
      mouseX > 155 &&
      mouseX < 375 &&
      mouseY > 175 &&
      mouseY < 455
    ) {

      pontuacao[par[0]]++;
      proximaRodada();

    }

    else if (
      mouseX > 425 &&
      mouseX < 645 &&
      mouseY > 175 &&
      mouseY < 455
    ) {

      pontuacao[par[1]]++;
      proximaRodada();

    }

  }


  // QUIZ
  else if (tela === "quiz") {

    for (let i = 0; i < 3; i++) {

      if (
        mouseX > 220 &&
        mouseX < 580 &&
        mouseY > 270 + i * 75 &&
        mouseY < 325 + i * 75
      ) {

        if (i === perguntas[perguntaAtual].correta) {
          acertos++;
        }

        perguntaAtual++;

        if (perguntaAtual >= perguntas.length) {
          tela = "resultado";
        }

        break;

      }

    }

  }


  // RESULTADO
  else if (tela === "resultado") {

    if (
      mouseX > 290 &&
      mouseX < 510 &&
      mouseY > 545 &&
      mouseY < 590
    ) {

      tela = "final";
      estadoFinal = "pergunta";

    }

  }


  // FINAL SECRETO
  else if (tela === "final") {

    if (estadoFinal === "pergunta") {

      // SIM
      if (
        mouseX > 200 &&
        mouseX < 600 &&
        mouseY > 360 &&
        mouseY < 415
      ) {

        estadoFinal = "sim";

      }


      // NÃO
      else if (
        mouseX > 200 &&
        mouseX < 600 &&
        mouseY > 440 &&
        mouseY < 495
      ) {

        estadoFinal = "dedo";
        progressoDedo = 0;

      }

    }

  }

}


// ========================================
// PRÓXIMA RODADA
// ========================================

function proximaRodada() {

  rodada++;

  if (rodada >= rodadas.length) {
    tela = "quiz";
  }

}


// ========================================
// REINICIAR
// ========================================

function reiniciar() {

  tela = "inicio";

  rodada = 0;
  pontuacao = [0, 0, 0, 0];

  perguntaAtual = 0;
  acertos = 0;

  coracoesToque = [];

  estadoFinal = "pergunta";
  progressoDedo = 0;

}


// ========================================
// TELA FINAL SECRETA ❤️
// ========================================

function telaFinal() {

  background(12, 10, 14);

  textAlign(CENTER, CENTER);


  // PERGUNTA
  if (estadoFinal === "pergunta") {

    fill(230, 35, 70);
    textSize(38);

    text(
      "Mas antes de terminar...",
      width / 2,
      130
    );

    fill(255);
    textSize(19);

    text(
      "Se pudesse voltar ao começo de tudo,",
      width / 2,
      210
    );

    text(
      "sabendo de tudo que viveríamos,",
      width / 2,
      245
    );

    text(
      "faria a mesma escolha?",
      width / 2,
      280
    );

    botao(200, 360, 400, 55, "SIM, ESCOLHERIA VOCÊ ❤️");

    botao(200, 440, 400, 55, "NÃO.");

  }


  // RESPOSTA SIM
  else if (estadoFinal === "sim") {

    fill(230, 35, 70);
    textSize(42);

    text(
      "EU SABIA! ❤️",
      width / 2,
      180
    );

    fill(255);
    textSize(22);

    text(
      "Ainda escolheria você.",
      width / 2,
      260
    );

    text(
      "Em todas as versões da minha vida.",
      width / 2,
      305
    );

    textSize(35);
    fill(230, 35, 70);

    text("♥", width / 2, 390);

  }


  // RESPOSTA NÃO
  else if (estadoFinal === "dedo") {

    fill(255);
    textSize(28);

    text(
      "Tem certeza dessa resposta?",
      width / 2,
      95
    );

    desenharDedo();

    fill(230, 35, 70);
    textSize(45);

    text(
      "QUER SIM.",
      width / 2,
      535
    );

  }

}


// ========================================
// DESENHAR O DEDO DO MEIO 🖕
// ========================================

function desenharDedo() {

  let x = width / 2;
  let y = 390;

  // O desenho cresce sozinho
  progressoDedo = min(progressoDedo + 0.015, 1);

  stroke(255);
  strokeWeight(3);

  fill(230, 160, 120);

  // PALMA DA MÃO
  rect(
    x - 65,
    y - 50,
    130,
    125,
    25
  );

  // DEDOS DOBRADOS
  rect(
    x - 55,
    y - 85,
    32,
    75,
    15
  );

  rect(
    x - 19,
    y - 85,
    32,
    75,
    15
  );

  rect(
    x + 17,
    y - 85,
    32,
    75,
    15
  );

  // DEDO DO MEIO CRESCENDO
  let altura = 180 * progressoDedo;

  rect(
    x - 17,
    y - altura,
    34,
    altura + 15,
    16
  );

  // POLEGAR
  push();

  translate(x + 55, y + 20);
  rotate(-0.8);

  rect(
    -12,
    -35,
    30,
    70,
    15
  );

  pop();

  noStroke();

}
