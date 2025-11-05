const makeIdFunc = () => {
  let id = 0;

  const idMaker = () => {
    return id += 1;
  }
  return idMaker;
};

// const getId1= makeIdFunc();
// const getId2 = makeIdFunc();

// console.log(getId1());
// console.log(getId1());
// console.log(getId1());

// console.log(getId2());
// console.log(getId2());
// console.log(getId2());

const makePasswordChecker = (correctPassword) => {
  let guesses = 0;

  const passCheck = (guess) => {
    guesses++;
    if (guesses > 3) {
      return "Account locked"
    } else if (guess === correctPassword) {
      return true;
    } else {
      return false;
    }
  }
  return passCheck;

};

// const checkPassword = makePasswordChecker("secret123");

// console.log(checkPassword("wrong")); // false
// console.log(checkPassword("incorrect")); // false
// console.log(checkPassword("secret123")); // true

// const anotherChecker = makePasswordChecker("pass456");
// console.log(anotherChecker("wrong1")); // false
// console.log(anotherChecker("wrong2")); // false
// console.log(anotherChecker("wrong3")); // false
// console.log(anotherChecker("pass456")); // "Account locked"

const makeMultiplier = (multiplier) => {
  const newArr = (numbers) => {
    return numbers.map((num) => num * multiplier);
  }
  return newArr;
};

// const double = makeMultiplier(2);
// const triple = makeMultiplier(3);

// console.log(double([1, 2, 3, 4])); // [2, 4, 6, 8]
// console.log(triple([1, 2, 3, 4])); // [3, 6, 9, 12]
// console.log(double([5, 10, 15])); // [10, 20, 30]

const makeFilterByLength = (maxLength) => {
  const newArr = (words) => {
    return words.filter((word) => word.length <= maxLength );
  }
  return newArr;
};

// const getShorterThan4 = makeFilterByLength(4);
// const getShorterThan6 = makeFilterByLength(6);

// const animals = ['cat', 'dog', 'elephant', 'bird', 'llama'];
// console.log(getShorterThan4(animals)); // ['cat', 'dog', 'bird']
// console.log(getShorterThan6(animals)); // ['cat', 'dog', 'bird', 'llama']

const makeGradeTracker = () => {
  const grades = [];

  return {
    addGrade(newGrade) {
      if (newGrade < 0 || newGrade > 100) {
        return false;
      } else {
        grades.push(newGrade);
        return true;
      }
    }, 
    getAverage(){
      if (grades.length === 0){
        return 0;
      } else {
      return (grades.reduce((acc, grade) => (acc + grade))) / grades.length;
      }
    },
  }
};

// const studentGrades = makeGradeTracker();

// console.log(studentGrades.addGrade(90)); // true
// console.log(studentGrades.addGrade(85)); // true
// console.log(studentGrades.addGrade(80)); // true

// console.log(studentGrades.getAverage()); // 85

// console.log(studentGrades.addGrade(150)); // false
// console.log(studentGrades.getAverage()); // 85 (still the same)

// console.log(studentGrades.grades); // undefined

const makeShoppingList = () => {
  const items = [];

  return {
    getItems() {
      return items.map((item) => item);
    },
    addItem (newItem) {
      if (typeof newItem === "string") {
      items.push(newItem);
      console.log(`${newItem} successfully added! Now you have ${items.length} item(s).`);
      }
      return items.length;
    },
    removeItem(rmItem) {
      if(items.includes(rmItem)) {
      items.splice(items.indexOf(rmItem), 1);
      console.log(`${rmItem} successfully removed. You now have ${items.length} item(s).`);
      return true;
      } else {
        console.log(`${rmItem} not found.`);
      }
      return false;
    }
  }
};

const myList = makeShoppingList();

console.log(myList.getItems()); // []

myList.addItem('apples'); // prints "eggs successfully added! Now you have 1 item(s)."
myList.addItem('milk'); // prints "milk successfully added! Now you have 2 item(s)."
myList.addItem('bread'); // prints "bread successfully added! Now you have 3 item(s)."

console.log(myList.getItems()); // ['eggs', 'milk', 'bread']

myList.removeItem('milk'); // prints "milk successfully removed. You now have 2 item(s).
console.log(myList.getItems()); // ['eggs', 'bread']

const wasRemoved = myList.removeItem('apples'); // prints "apples not found."
console.log(wasRemoved); // false

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
