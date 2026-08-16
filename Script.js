
// task-1. Salary Calculator

let salary = 30000;
let bonus = 5000;
let tax = 2000;

let finalSalary = salary + bonus - tax;

console.log("Final Salary:", finalSalary); 

// task-2. Predict the Output

let a = 10;
let b = a++;
let c = ++a;

console.log(a); // 12

console.log(b); // 10

console.log(c); // 12


// task-3. Logical Operators

console.log(10 > 5 && 20 < 10 || 5 === "5"); // (true && false || false) false

console.log(10 < 5 || 20 >= 20 && 5 == "5");  // (false || true && true) true

console.log(!(10 > 5));                       // (!true) false


// task-4. ATM Withdrawal

let balance = 10000;
let withdrawal = 2500;

if (withdrawal <= 0) {

  console.log("Error: Withdrawal must be greater than 0");

} else if (withdrawal > balance) {

  console.log("Error: Insufficient balance");

} else if (withdrawal % 100 !== 0) {

  console.log("Error: Withdrawal must be a multiple of 100");

} else {

  balance -= withdrawal;

  console.log("Withdrawal successful! Remaining balance:", balance);

}


// task-5. Student Grade

let mark = 78;

if (mark >= 90 && mark <= 100) {

  console.log("Grade: A");

} else if (mark >= 80 && mark < 90) {

  console.log("Grade: B");

} else if (mark >= 70 && mark < 80) {

  console.log("Grade: C");

} else if (mark >= 60 && mark < 70) {

  console.log("Grade: D");

} else if (mark >= 0 && mark < 60) {

  console.log("Grade: Fail");

} else {

  console.log("Invalid Mark");

}


// task-6. Nested Login

let username = "admin";
let password = "1234";
let otp = 5555;

if (username === "admin") {

  if (password === "1234") {

    if (otp === 5555) {

      console.log("Login successful");

    } else {

      console.log("Invalid OTP");

    }

  } else {

    console.log("Invalid Password");

  }

} else {

  console.log("Invalid Username");

}


// task-7. Number Pattern

for (let i = 1; i <= 10; i++) {

  console.log(i);

}


// task-8. Multiplication Table

let num = 7;

for (let i = 1; i <= 10; i++) {

  console.log(`${num} x ${i} = ${num * i}`);

}


// task-9. Reverse Countdown

let countdown = 10;

while (countdown >= 0) {

  console.log(countdown);

  countdown--;

}


// task-10. OTP System

let correctOTP = 1234;
let enteredOTPs = [1111, 2222, 1234];
let attempts = 0;
let maxAttempts = 3;
let isVerified = false;

while (attempts < maxAttempts) {

  let input = enteredOTPs[attempts];

  if (input === correctOTP) {

    console.log("OTP verified");

    isVerified = true;

    break;

  }

  attempts++;

}

if (!isVerified) {

  console.log("Account blocked");

}


// task-11. Array Search

let fruits = ["apple", "banana", "orange", "grapes", "mango"];

for (let i = 0; i < fruits.length; i++) {

  console.log(fruits[i]);

}

console.log("First fruit:", fruits[0]);

console.log("Last fruit:", fruits[fruits.length - 1]);


// task-12. Object Details

let employeeObj = {

  name: "Arun",

  empId: "STK-101",

  role: "Developer",

  salary: 45000

};

for (let key in employeeObj) {

  console.log(`${key}: ${employeeObj[key]}`);

}


// task-13. Calculator Function

function calculator(a, b, operator) {

  switch (operator) {

    case "+": return a + b;

    case "-": return a - b;

    case "*": return a * b;

    case "/": return a / b;

    case "%": return a % b;

    default: return "Invalid Operator";

  }
}

console.log(calculator(20, 5, "+")); 

console.log(calculator(20, 5, "*")); 


// task-14. Employee Salary

function salaryDetails(salary, bonus) {

  return salary + bonus;

}

console.log(salaryDetails(40000, 5000)); 


// task-15. Function With Default Parameter

function employee(name, role = "Trainee") {

  console.log(`Name: ${name}, Role: ${role}`);

}

employee("Arun");              

employee("Kamal", "Developer"); 


// task-16. Callback Task

function add(x, y) { return x + y; }
function sub(x, y) { return x - y; }
function mul(x, y) { return x * y; }

function calculate(a, b, callback) {

  return callback(a, b);

}


console.log(calculate(10, 5, add)); 

console.log(calculate(10, 5, sub)); 

console.log(calculate(10, 5, mul)); 


// task-17. Generator Task

function* rewardGenerator() {

  yield "₹100 Cashback";

  yield "10% Discount";

  yield "₹500 Cashback";

  yield "20% Discount";

  yield "Better Luck Next Time";

}

const reward = rewardGenerator();

console.log(reward.next().value); 

console.log(reward.next().value); 

console.log(reward.next().value); 

console.log(reward.next().value); 

console.log(reward.next().value); 


// task-18. Spread Operator

let frontend = ["HTML", "CSS", "JavaScript"];
let backend = ["Node", "Express", "MongoDB"];
let fullStack = [...frontend, ...backend];

console.log(fullStack); 


// task-19. Array Destructuring

let student = ["Arun", "ECE", 8.5, "Developer"];
let [name, department, cgpa, role] = student;

console.log(name, department, cgpa, role); 


// task-20. Nested Object Destructuring

let company = {

  name: "Stackly",

  employee: {

    name: "Arun",

    role: "Developer",

    salary: 50000

  }
};

let { employee: { name: employeeName, role: empRole, salary: empSalary } } = company;

console.log(employeeName, empRole, empSalary); 
