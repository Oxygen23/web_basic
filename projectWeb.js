function testKey(e){
    console.log(e.key + " pressed");
    alert("welcome to css 221 "+e.key);

    if(e.key == "escape"){
        closeModelWindow();
    }
}
document.addEventListener("keydown",testKey);




