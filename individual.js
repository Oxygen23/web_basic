let form = document.getElementById('myform');
let username = document.getElementById('username').value;
let password = document.getElementById('password').value;
let nameError = document.getElementById('nameError');
let passError = document.getElementById('passError');


function validateData(e){
    let isvalid = true;
    let uname = document.getElementById('username').value;
    let upass = document.getElementById('password').value;
    let nameErr = document.getElementById('nameError');
    let passErr = document.getElementById('passError');

    nameError.style.display = "none";
    passErr.style.display = "none";

    if(uname.length < 5){
        nameErr.style.display ="inline";
       nameError.textContent = "please username should contain at least 5 digit";
        isvalid = false;
    }
    if(uname == ""){
        nameErr.style.display ="inline";
       nameError.textContent = "please username can not be empty";
        isvalid = false;
    }
    if(upass == ""){
        passErr.style.display ="inline";
        passError.textContent = "password can not be empty";
        isvalid = false;
    }
    if(isvalid == false){
        e.preventDefault();
      console.log("validation failed");
    }else{
        console.log("successfully submition");
    }
}
form.addEventListener("submit",validateData);







