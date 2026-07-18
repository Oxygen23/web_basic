const myInput =document.getElementById("myInput")
const toFahrenhait =document.getElementById("toFahrenhait")
const toCelsius =document.getElementById("toCelsius")
const myP =document.getElementById("myP")
const myButton =document.getElementById("myButton")
let temp

myButton.onclick=function convert(){
    if(toFahrenhait.checked){
        temp = Number(myInput.value)
        temp = temp * (9/5) + 32
         myP.textContent = temp.toFixed(1) + "F"
    }
    else if(toCelsius.checked){
          temp = Number(myInput.value)
        temp = (temp - 32) * (5/9)
         myP.textContent = temp.toFixed(1) + "C"
    }
    else{
        myP.textContent = "select unit"
    }

}