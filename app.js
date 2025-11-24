let cards = [];
let index = 0;
let mostrandoResposta = false;

async function carregarCards() {
  const resposta = await fetch("flashcards.json");
  cards = await resposta.json();
  mostrarCard();
}

function mostrarCard() {
  const card = document.getElementById("card");
  mostrandoResposta = false;
  card.textContent = cards[index].pergunta;
}

function virarCard() {
  const card = document.getElementById("card");
  if (mostrandoResposta) {
    card.textContent = cards[index].pergunta;
  } else {
    card.textContent = cards[index].resposta;
  }
  mostrandoResposta = !mostrandoResposta;
}

function nextCard() {
  index = (index + 1) % cards.length;
  mostrarCard();
}

function prevCard() {
  index = (index - 1 + cards.length) % cards.length;
  mostrarCard();
}

document.getElementById("card").addEventListener("click", virarCard);

carregarCards();
