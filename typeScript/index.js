"use strict";
//static typing  means you need  to define the type of the variable when defining it 
let age = 29;
let course = "TypeScript";
let lessonCompleted = true;
// you can set this variable to any type 
let x = "Lol";
//only accept strings 
let courses = ["HTML", "CSS"];
let arr = [true, '123', 123];
//arr of string arrays
let stringArr = [['a'], ['b']];
//Tuple 
// as we specified only 2 ellements you can not 
//assign more than 2
//the values should be in the same order
let person = ["jhon", 25];
//Tuple of arrays 
let people = [
    ['Alex', 18],
    ['Adam', 15]
];
//objects 
let student = {
    name: "Ahemd",
    age: 14,
    isPassing: true
};
let student1 = {
    name: "Ahemd",
    age: 14,
    isPassing: true
};
let student2 = {
    name: "mhmd",
    age: 20,
    isPassing: true
};
//Union
let result = "Ahmed";
let ahmedIsPassing = "passing";
//Type Assertion 
//change the type from any to another type 
let y = "Hello";
y = 22;
//Function 
// you should specify the type of the parameter 
// and the type of what function returns 
function sum(num1, num2) {
    return num1 + num2;
}
//return nothing 
function greet() {
    console.log("hello");
}
// Generics
function getFirstElement(arr) {
    return arr[0];
}
getFirstElement([1, 2, 3]);
getFirstElement(['a', 'b', 'c']);
//Enums
var Grade;
(function (Grade) {
    Grade["freshman"] = "first year student";
    Grade["sophomore"] = "second year student";
    Grade["jonior"] = "third year student";
    Grade["senoir"] = "fourth year student";
})(Grade || (Grade = {}));
function display(student) {
    const studentInfo = student.name + "\n" + student.age + "\n" + student.grade;
    document.body.innerHTML = studentInfo;
}
display({
    name: "ahmed",
    age: 20,
    grade: Grade.freshman
});
