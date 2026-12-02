const FIRST_NAME = "Кирилл";
const LAST_NAME = "Вихрев";
const IS_STUDENT = true;

const AGE = 28;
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
