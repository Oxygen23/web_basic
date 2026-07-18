
const myInput = document.getElementById("myInput")

const myRadio1 = document.getElementById("myRadio1")

const myRadio2 = document.getElementById("myRadio2")

const myRadio3 = document.getElementById("myRadio3")
const myButton = document.getElementById("myButton")
const myP = document.getElementById("myP")
const myp = document.getElementById("myp")

myButton.onclick = function(){

    if(myInput.checked){
        myP.textContent = "subscribed!"
    }else{
        myP.textContent = "unsubscribed"
    }
    if(myRadio1.checked){
        myp.textContent = "you paying by visa"
    }
    else if(myRadio2.checked){
        myp.textContent = " you paying by mastercard"
    }
     else if(myRadio3.checked){
        myp.textContent = " you paying by payPal"
    }
    else[
        myp.textContent = "you must select paying method"
    ]

}






