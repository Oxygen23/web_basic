//console.log("hello")
//console.log("i like ugali")

//window.alert('this is alert')
//window.alert('i like mango')
//document.getElementById("myHi").textContent = 'Hellow'
//document.getElementById("myP").textContent = 'upendo unauma mno'
 
//let age = 25;
//let price = 10.99;
//let gpa = 3.9;

//console.log('you are '+ age +' years old');
//console.log('the price is '+ price +' years old');
//console.log('you gpa '+ gpa );
/*
let firstName = " bro ommy"
let favoriteFood = "wali "
console.log(typeof firstName)
console.log('your name is '+firstName)
console.log('you like '+favoriteFood)
*

let online = true
let forSale = false
console.log("ommy do u love me "+online)
console.log("this car for sale "+forSale)
*

let fullName = "ommy"
let age = 22
let marriageStatus = false
document.getElementById("p1").textContent = fullName
document.getElementById("p2").textContent = age
document.getElementById("p3").textContent = marriageStatus

*
let username

username = window.prompt("what is your username? ")
console.log(username)

*/
let username
document.getElementById("mySubmit").onclick = function(){
  username = document.getElementById("myText").value
  document.getElementById("myH2").textContent = 'hellow '+username
 // console.log(username)
}
/*
let age = window.prompt("how old are you")
age = Number(age)
age += 1
console.log(age)

*/



let Pi = 3.14;
let radius;
let circumference;
//radius = window.prompt("enter radius")
//radius = Number(radius)
//circumference = 2 * Pi * radius
//console.log(circumference)

document.getElementById("myBtb").onclick = function(){
   radius = document.getElementById("myT").value;
   radius = Number(radius);
   circumference = 2*(Pi * radius);
   document.getElementById("myH1").textContent = circumference;

}



































































