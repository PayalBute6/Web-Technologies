/* 
Q. Write a JavaScript program to store student information and marks in variables 
and generate a formatted student report using template literals.
*/

const name = "Alice";
const rollNo = 101;
const subject1 = 85;
const subject2 = 90;
const subject3 = 78;

const total = subject1 + subject2 + subject3;

const report = `
--- Student Report ---
Name: ${name}
Roll No: ${rollNo}

Marks:
Subject 1: ${subject1}
Subject 2: ${subject2}
Subject 3: ${subject3}

Total Marks: ${total}
----------------------
`;

console.log(report);
