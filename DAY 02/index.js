console.log(`Day 02`);

// Variables: Variables used to store data in JavaScript

// - `var` : Function-scoped, can be redeclared (not recommended)
// - `let` : Block-scoped, can be reassingned
// - `const` Block-scoped, **cannot** be reassingned

let address = 'Bangalore';

console.log(address);

address = 'USA';

console.log(address);

/*
- **Primitive Data Types:**
    - `String` - Text values ("Hello")
    - `Number` - Numeric values (25, 3.14)
    - `Boolean` - True/False (true, false)
    - `Undefined` - A variable declared but not assigned (let x;)
    - `Null` - Represents "nothing" (let y = null;)
    - `BigInt` - Large numbers (BigInt(12345678901234567890))
    - `Symbol` - Unique identifiers (Symbol("id"))
- **Non-Primitive (Reference) Data Types:**
    - `Object` - Collection of key-value pairs
    - `Array` - Ordered list of values
    - `Function` - Code that can be executed
  */

const name = 'Mateus';
let age = 31;
let isStudent = true;
let programmingLanguage = 'JavaScript';

age = 18;

console.log(
  `my name is ${name} I'm ${age}. Yes it's ${isStudent} that I'm an student and my favorite programming language `,
);
