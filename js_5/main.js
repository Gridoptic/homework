// Задание 1
const person = {
  name: 'Иван',
  age: 25,
  city: 'Москва'
};

console.log(person.name);
console.log(person.age);
console.log(person.city);

// Задание 2
function isEmpty(obj) {
  for (let key in obj) {
    return false;
  }
  return true;
}

// Задание 3
const task = {
  title: 'Учёба',
  description: 'Сделать домашнее задание',
  isCompleted: false
};

function cloneAndModify(object, modifications) {
  return { ...object, ...modifications };
}

const newTask = cloneAndModify(task, { isCompleted: true });

for (let key in newTask) {
  console.log(key, newTask[key]);
}

// Задание 4
function callAllMethods(obj) {
  for (let key in obj) {
    if (typeof obj[key] === 'function') {
      obj[key]();
    }
  }
}

callAllMethods(myObject);

