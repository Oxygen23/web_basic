let radius;
let pi = 3.14;
let circumference;
document.getElementById("myButton").onclick = function(){
  
    radius = document.getElementById("myInput").value
    radius = Number(radius);
    circumference = 2 * pi * radius;
    document.getElementById("myH2").textContent = circumference+'cm'

}









