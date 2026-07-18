

function rollButton(){
    const number = document.getElementById("myInput").value
    const  output = document.getElementById("output")
    const diceImage = document.getElementById("diceImage")
    const values = []
    const images = []

    for(let i = 0; i < number; i++){
        const value = Math.floor( Math.random() * 6) + 1
        values.push(value)
        images .push('<img src="picha/${value}.png">') 
    }
    output.textContent = 'dice '+values.join(',')
    diceImage.innerHTML = images.join('')

}