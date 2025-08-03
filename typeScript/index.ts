//static typing  means you need  to define the type of the variable when defining it 
let age: number = 29
let course :string = "TypeScript"
let lessonCompleted: boolean = true
// you can set this variable to any type 
let x: any = "Lol"

//only accept strings 
let courses : string[] = ["HTML","CSS"]

let arr: any[] =[true,'123',123]

//arr of string arrays
let stringArr: string[][] = [['a'],['b']]

//Tuple 
// as we specified only 2 ellements you can not 
//assign more than 2
//the values should be in the same order
let person: [string, number] = ["jhon",25]

//Tuple of arrays 
let people : [string, number][] =[
    ['Alex',18],
    ['Adam',15]
]

//objects 
let student: {name: string,
              age : number,
              isPassing : true
} = {
    name : "Ahemd",
    age : 14,
    isPassing : true
}

//Custom types
type Student = {
    name: string,
    age: number,
    isPassing: boolean
}

let student1: Student ={
    name : "Ahemd",
    age : 14,
    isPassing : true
}

//Interfaces 
// same purpose as Custom types
interface Student1 {
    name: string,
    age: number,
    isPassing: boolean
}

let student2: Student1 = {
    name : "mhmd",
    age : 20,
    isPassing : true
}

//Union
let result: string | number = "Ahmed"
// the variable of type isPassing can hold only 
//these two values  and if you tried to assing any
//other value to it you will get an error 
type isPassing = "passing" | "failed"
let ahmedIsPassing: isPassing = "passing"

//Type Assertion 
//change the type from any to another type 
let y:any = "Hello"
y = <number> 22

//Function 
// you should specify the type of the parameter 
// and the type of what function returns 
function sum(num1: number, num2: number):number {
    return num1+num2
}

//return nothing 
function greet():void {
    console.log("hello");
}

// Generics
function getFirstElement<ArrType>(arr :ArrType[]){
    return arr[0]
}

getFirstElement<number>([1,2,3])
getFirstElement<string>(['a','b','c'])


//Enums

enum Grade  {
    freshman ="first year student",
    sophomore = "second year student",
    jonior = "third year student",
    senoir = "fourth year student",
}

// if you want to make any variable optional  just add question mark 
interface StudentObject {
    name: string,
    age: number,
    grade?: Grade
}

function display(student: StudentObject): void{
    const studentInfo: string = student.name +"\n"+ student.age +"\n" + student.grade

    document.body.innerHTML = studentInfo
}

display({
    name:"ahmed",
    age:20,
    grade:Grade.freshman
}
)