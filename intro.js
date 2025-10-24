let fname= "John";
const age= 30;
var isStudent= true;
console.log(age);
console.log(fname);
console.log(isStudent); 
console.log("fname"); //prints string fname

var isStudent= 10;
isStudent= "hello";
isStudent= false;
console.log(isStudent); //prints false(last value assigned to isStudent)

let a= 10;
 const b= 20;
 console.log(a);
//b= 30; //error cannot reassign value to const variable
console.log(b);

let users = ["John", "Jane", "Doe"];
console.log(users[1]); //prints Jane

let sum = 10 + 20;
console.log(sum); //prints 30

let diff = 50 - 20;
console.log(diff); //prints 30

let product = 5 * 6;
console.log(product); //prints 30

let quotient = 120 / 4;
console.log(quotient); //prints 30

let remainder = 10 % 3;
console.log(remainder); //prints 1



let personage = 19;
let canvote = (personage >= 18);
console.log(canvote); //prints true or false 


function greet(name) {
    return "hello " + name;
}
console.log(greet("Alice")); //prints hello Alice
//or
let result = greet("Alice");
console.log(result); //prints hello Alice

function Sum (a, b) {
    return a + b;
}
console.log(Sum(10, 20)); //prints 30

function Ageperson(aGe){
    if(aGe >= 18){
        return "You are eligible to vote";
    }
    else{
        return "You are not eligible to vote";
    }   

}
console.log(Ageperson(20)); //prints You are eligible to vote
console.log(Ageperson(15)); //prints You are not eligible to vote

let Users = ["John", "Jane", "Doe"];
console.log(Users[0]);
console.log(Users[1]);
console.log(Users[2]);
//or
for (let i = 0; i<3; i++){
    console.log(Users[i]);
}
for (let i = 0; i<Users.length; i++){
    console.log(Users[i]);
}

let USER = {
    name: "John",
    age: 30,
}
console.log("hello " + USER.name); //prints John
console.log(USER.age); //prints 30
//or
console.log(USER["name"]); //prints John
console.log(USER["age"]); //prints 30

function Greet(useR){
    return "hello " + useR.name;
}
let userR = {
    name: "John",
    age: 30,
}
console.log(Greet(userR)); //prints hello John

function greeT(persoN){
     return "hi " + persoN.gender + persoN.name +" your age is: "+ persoN.age + " years old ";
}
let persoN = {
    name: "Manu",
    age: 25,
    gender: "Mr.",
}
console.log(greeT(persoN));

let arr = ["Pragyansh", 24, {                  //array with mixed data types, array with an object that has array that has an object that has an array that has an object
    name: "John",
    age: 30,
    cities: ["New York", "Los Angeles", "Chicago",{
        city: "Houston",
        zip: 77001,
        colony: ["Downtown", "Midtown", "Uptown"]
    }]
    } ]
;
console.log(arr[2].cities[3].colony[0]); //prints downtown

/*
const val = arr[2]; 
//or
const val = {
    name: "John",
    age: 30,
}
*/

//EXTRAS
const A = 10;
const B = "20";
console.log(a==b, a===b); //prints false false

let x;
console.log(typeof x);//prints undefined

console.log(5 + "5"); //prints 55

let UsEr = { 
    name: "John" 
};
let Nvar = UsEr;   //Nvar references the same object as UsEr
Nvar.name = "Doe"; //modifies the original object
console.log(UsEr.name);//prints Doe

let aa = 5;
function test() {
  console.log(aa);
  var aa = 10;
}
test(); //prints undefined due to variable hoisting