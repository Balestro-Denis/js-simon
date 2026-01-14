// INSERISCO ELEMENTI
const countdown = document.getElementById("countdown");
const list = document.getElementById("numbers-list");
const form = document.getElementById("answers-form");
const inputs = document.querySelectorAll("#input-group input");
const message = document.getElementById("message");

// INSERISCO LE VARIABILI
const numbers = [];
let time = 5;

// FACCIO GENERARE DEI NUMERI CASUALI
for (let i = 0; i < 5; i++) {
  const num = Math.floor(Math.random() * 50) + 1;
  numbers.push(num);
}

// STAMPO I NUMERI
for (let i = 0; i < numbers.length; i++) {
  const li = document.createElement("li");
  li.innerText = numbers[i];
  li.className = "fs-1 fw-bold";
  list.appendChild(li);
}
