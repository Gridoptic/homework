// Задание 1
for (let i = 1; i <= 20; i++) {
  if (i % 4 === 0) {
    continue;
  }

  console.log(i);
}

// Задание 2
const number = +prompt("Введите число для расчёта факториала:");
let factorial = 1;

for (let i = 1; i <= number; i++) {
  factorial = factorial * i;
}

console.log(`Факториал числа ${number} равен ${factorial}`);

// Задание 3
let board = "";

for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    board += (row + col) % 2 === 0 ? "#" : " ";
  }
  board += "\n";
}

console.log(board);
