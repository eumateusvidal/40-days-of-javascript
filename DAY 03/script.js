console.log('Day 03');

let a = 10;
let b = 20;

let f_name = 'Matt';
let l_name = 'Vidal';

console.log(f_name + ' ' + l_name);

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a + b);
console.log(a + b);

let count = 5;
console.log(count++); //count = count + 1
console.log(count);

// Assignment Operators
console.log('*** Assignment Operators ***');

let x = 10;
x += 5; // x = x + 5 (15)
console.log(x);
x -= 3; // x = x - 3 (12)
console.log(x);
x *= 2; // x = x - 3 (24)
console.log(x);
x /= 4; // x = x - 3 (12)
console.log(x);

// Comparison Operators
console.log('*** Comparison Operators ***');

console.log(0 === false);
console.log(3 === '3');

console.log(null === null);
console.log(undefined === undefined);

// NaN = Not a Number

let obj1 = { name: 'tapaScript' };
let obj2 = { name: 'tapaScript' };

console.log(obj1 === obj2);
console.log(obj1 !== obj2);

4 > 3;
2 > 2;
1 > 7;
2 >= 2;

4 < 3;
2 < 7;

3 <= 9;

console.log('*** Logical Operators ***');

// &&  || ?? !

console.log(false && false); //false
console.log(true && false); //false
console.log(true && true); //true
console.log(false && true); //false

console.log('Cow' && 'Horse');

console.log(false || false); // false
console.log(true || false); // true
console.log(true || true); // true
console.log(false || true); // true

console.log('Cow' || 'Horse'); //Cow

console.log(!false);

let a1 = null ?? 1; // 1
let a2 = undefined ?? 3; // 1
const a3 = false ?? 'tapaScript'; // 1
const a4 = 0 ?? 'tapas';

console.log('*** Conditional (ternary) operators ***');

// condition ? val1 : val2;

let age = 23;
age >= 60 ? 'Senior Citizen' : 'Non Senior Citizen';

console.log(age);

// Bitwise Operators - hard to understand
console.log('*** Conditional (ternary) operators ***');

//Grouping operators - hard to understand

// typeof

// instanceof
