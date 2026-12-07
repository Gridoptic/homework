// Задача 1
const calculateFinalPrice = (price, discountPercent, taxRate) => {
  const discount = price * (discountPercent / 100);
  const discountPrice = price - discount;
  const tax = discountPrice * taxRate;
  return discountPrice + tax;
};

console.log(calculateFinalPrice(100, 10, 0.2));
console.log(calculateFinalPrice(100, 10, 0));

// Задача 2
const checkAccess = (username, password) => {
  if (username === "admin" && password === "123456") {
    return "Доступ разрешен";
  }
  return "Доступ запрещен";
};

console.log(checkAccess("admin", "123456"));
console.log(checkAccess("user", "123456"));

// Задача 3
const getTimeOfDay = (hour) => {
  if (hour >= 0 && hour <= 5) {
    return "Ночь";
  }
  if (hour >= 6 && hour <= 11) {
    return "Утро";
  }
  if (hour >= 12 && hour <= 17) {
    return "День";
  }
  if (hour >= 18 && hour <= 23) {
    return "Вечер";
  }
  return "Некорректное время";
};

console.log(getTimeOfDay(3));
console.log(getTimeOfDay(9));
console.log(getTimeOfDay(15));
console.log(getTimeOfDay(21));
console.log(getTimeOfDay(25));

// Задача 4
const findFirstEven = (start, end) => {
  for (let i = start; i <= end; i++) {
    if (i % 2 === 0) {
      return i;
    }
  }
  return "Чётных чисел нет";
};

console.log(findFirstEven(1, 10));
console.log(findFirstEven(9, 9));
