// Задача 1
const NUMBER = 10;

if (NUMBER % 2 === 0) {
  console.log("Число чётное");
} else {
  console.log("Число нечётное");
}


// Задача 2
const AGE = 30;

const DISCOUNT = AGE < 18 ? 10 : (AGE <= 65 ? 20 : 30);

console.log(`Ваша скидка: ${DISCOUNT}%`);

// Задача 2.1
const age = 70;
let discount;

switch (true) {
  case age < 18:
    discount = 10;
    break;
  case age >= 18 && age <= 65:
    discount = 20;
    break;
  default:
    discount = 30;
}

console.log(`Ваша скидка: ${discount}%`);

// Задача 3
const username = prompt("Введите имя пользователя:");
const password = prompt("Введите пароль:");

if ((username === "admin" || username === "user") && password === "123456") {
  console.log("Доступ разрешен");
} else {
  console.log("Доступ запрещен");
}