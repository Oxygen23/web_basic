
/*let timeoutId

function startTimer(){
    timeoutId = setTimeout(() => window.alert("hwllow",38892))
    console.log("STARTER")
}
function clearTimer(){
    clearTimeout(timeoutId)
    console.log("CLEANED")
}
*/
try{
    const number1 =Number( window.prompt("enter first number"))
    const number2 = Number(window.prompt("enter second number"))

    if(number2 == 0){
        throw new error("you can`t divide")
    }
    if(isNaN(number1) || isNaN(numbe2)){
        throw new error("value must be number")
    }
    const result = number1/number2

    console.log(result)
}
catch(error){
    console.error(error)
}
console.log("final option")






