const myLabel = document.getElementById("myLabel")
const myInput = document.getElementById("myInput")
const myP = document.getElementById("myP")

let age = 0
myButton.onclick = function(){
    age = myInput.value
    age = Number(age)
    if(age>=100){
         
        myP.textContent = "old man"
    }
    else if(age == 0){
    myP.textContent = "unknown"
    }
     else if(age >=18){
       myP.textContent = "adult"
    }
     else if(age <0){
        myP.textContent = "impossible"
    } else {
      myP.textContent = "child"
    }
}