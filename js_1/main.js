const FIRST_NAME = "Иван";
const LAST_NAME = "Иванов";
const IS_STUDENT = true;

const AGE = 20;
const CURRENT_YEAR = 2026;
const BIRTH_YEAR = CURRENT_YEAR - AGE;

// console.log(`Меня зовут ${FIRST_NAME} ${LAST_NAME}, мне ${AGE} лет. Я ученик курса: ${IS_STUDENT}.`);

let a = '123';
let b = +'456';
let c = Number('789');
let d = Boolean(0);
let e = Boolean(' ');
let result = a + b + c + d + e;
console.log(result);
// 123456789falsetrue
