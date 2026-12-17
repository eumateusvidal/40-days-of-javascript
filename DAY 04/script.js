console.log('Day 04');

let catchingBus = true;

if (catchingBus) {
  console.log('I will Reach home on time');
} else {
  console.log('I will be late to reach');
}

let age = 10;

if (age >= 18) {
  console.log("You're Eligible to Vote");
} else {
  console.log("You're NOT Eligible to Vote");
}

// Let's build a grading system

// if score is >= 90, Grade A
// if score is >= 80, Grade B
// if score is >= 70, Grade C
// Fail

let score = 95;

if (score >= 90) {
  console.log('Grade A');
} else if (score >= 80) {
  console.log('Grade B');
} else if (score >= 70) {
  console.log('Grade C');
} else {
  console.log('Fail');
}

// Switch

let position = 7;

switch (position) {
  case 1:
    console.log('Print 1');
    break;
  case 2:
    console.log('Print 2');
    break;
  case 3:
    console.log('Print 3');
    break;
  case 4:
    console.log('Print 4');
    break;
  case 5:
    console.log('Print 5');
    break;
  case 6:
    console.log('Print 6');
    break;
  default:
    console.log('Nothing is matched');
}

let day = 0;

switch (day) {
  case 1:
    console.log("It's Sunday!");
    break;
  case 2:
    console.log("It's Monday!");
    break;
  case 3:
    console.log("It's Tuesday!");
    break;
  case 4:
    console.log("It's Wednesday !");
    break;
  case 5:
    console.log("It's Thursday!");
    break;
  case 6:
    console.log("It's Friday!");
    break;
  case 7:
    console.log('Happy sabbath!');
    break;
  default:
    console.log("It's not a weekly day.");
}
