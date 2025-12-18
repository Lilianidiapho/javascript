
// let name = "sam";
// let age = 20;
// let isTall = true;
// let accBal= 586n;
// let run= undefined;

// let car = {
//     name:"audi",
//     miles: 4000,
//     brand: "R8",
//     sport: true ,
//     drive: function(){
//         console.log("car moving at full speed")
//     }
// }
// car.name ="BMW"

// console.log( car.name);
// car.drive();

// function greet(name) {
//     console.log("Your name is " + name);
// }

// greet("jenny")


// // arithmetic operators
// addition: +
// subtraction: -
// multiplication: *
// division: /
// remainder: %
// exponential: **


// // logical operators
// and: &&
// or: ||
// not: or inverse: !

// //comparism operators
// equal to: ==
// strictly equal to: ===
// not equal to: !=
// strictly not equal to: !==
// greater than: >
// lesser than: <
// greater than or equal to: >=
// lesser than or equal to: <=

// let a = 2
// a += 6
// console.log(a)

// a -= 2
// console.log(a)

// a *= 2
// console.log(a)

// a /= 2
// console.log(a)

// a %= 4
// console.log(a)

// a **= 2
// console.log(a)




// function compare (a , b){
//     console.log(a != b);
// }
// compare (5 , "5")

// let hasAccount =false;
// let correctPassword = true;

// if (hasAccount && correctPassword){
//     console.log("You can now log in")
// }else if(!hasAccount){
//     console.log("Please create an account or reset password")
// }else{
//     console.log("Incorrect password")
// }

// let wifi = false;
// let ethernet = false;

// if (wifi || ethernet){
//     console.log("You`re connected to the internet")
// }else{
//     console.log("You`re not connected to the internet")
// }

// let connection = true
// if(!connection){
//     console.log("You`re connected")
// }else{
//     console.log("You`re not connected")
// } 



// for(let i = 1; i <= 10; i++){
//     console.log(i)
// }

// let number=1;
// while(number <= 10){
//     console.log(number);
//     number++;
// }
// let number =0;
// do{
//     console.log(number);
//     number++;
// }while(number < 10)

// const numbers =[1,2,3,4,5]
// for(number of numbers){
//     console.log( color)
// }

// let car = {
//     name:"audi",
//     miles: 4000,
//     brand: "R8",
//     sport: true 
// }
// for(key in car){
//     console.log(key + ": " +car[key])
// }


// let day=6;

// switch(day){
//     case 1: 
//     console.log("Monday");
//     break;
//     case 2:
//     console.log("Tuesday");
//     break;
//     case 3:         
//     console.log("Wednesday");
//     break;
//     case 4:
//     console.log("Thursday");
//     break;
//     case 5:
//     console.log("Friday");
//     break;
//     case 6: 
//     console.log("Saturday");
//     break;
//     default:
//         console.log("unknown day")
// }




// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
//  for (let i=0; i< numbers.length; i++){
//     const num = numbers[i];
//    if(num % 2 == 0){
//     console.log(num + " is even");
//    }else{
//     console.log(num + " is odd");
//    }
// }





// function add(){
//     console.log("sam")
// }

// add()



// loops in javascript
// for loop


// for(let number =0; number<=10; number++){
//     console.log(number)
// }


// while loop

// let number =0
// while(number<20){
//     console.log(number);
//     number++
// }


// do while loop


// let number = 0
// do{
//     console.log(number);
//     number++
// }while(number <= 10)


// for of loop

// const students =["Gift", "Emmanuel", "Kamal", "Kola", "Segun", "Eliana", 20, true]
// for(student of students){
//     console.log(student)
// }


// for in loop


// var car ={
//     name:"Rolls Roys",
//     model:"Phantom",
//     mfd:2025,
//     transmission: "automatic"
// }

// for(data in car){
//     console.log(data+ ":", car[data])
// }



// function AddNumbers(x, y){
//     return x+y 
// }

// console.log(AddNumbers(4,6))



// const header = document.getElementById("header");
// const firstInput = document.getElementById("first-input");
// const secondInput = document.getElementById("second-input");

// function Add() {
//   const x = firstInput.value.trim();
//   const y = secondInput.value.trim();

//   const result = parseInt(x) + parseInt(y);
//   header.textContent = result.toString();
// }







let students = ["Linus" ,  "Solomon" ,"Kenneth" , "Seth"]



// students.forEach((gegerg)=>{
//     console.log("name: " + gegerg)
// })



function categorizeAge(age){
    switch (true) {
        case age < 18 && age >= 0:
             console.log("child")
            break;
        case age > 13 && age <= 19:
             console.log("teenage")
            break;
        case age > 19:
            console.log("adult")
            break;
        default:
            console.log("invalid")
            break;
    }
}

// categorizeAge()

let name ="Raymond"

if (name === "Sam") {
    console.log("Instructor")
} else if(name === "Clive") {
    console.log("Manager")
}else{
    console.log("Student")
}


class Person{
    constructor(name, sex, age){
       this.name = name
       this.sex =sex;
       this.age =age;
    }
    getData(){
        console.log(this.name, this.sex, this.age)
    }
}

const student = new Person('solomon', 'male', 300,);
student.getData();

const list = documemt.getElememt("list");
const students = ["victor", "elijah" ,"daniel" , "fola" ,  "khalid" ,"lilian" ];

students.map (student => {
    const listItem = document.createElement("li");
    listItem.textContent = student;
    list.appendChild(listItem)
})

const isAvailable = students.includes ("Daniel")
console.log(isAvailable)