let loginForm=document.querySelector('form');
loginForm.addEventListener('submit',(e)=>{

e.preventDefault();

let loginUser=document.getElementById('user').value.trim();
let loginPass=document.getElementById('pass').value.trim();

let userError=document.getElementById('uerror');
let passError=document.getElementById('perror');

userError.textContent=passError.textContent="";


let usernamePattern = /^[A-Z][a-zA-Z0-9]{8,15}$/;
    if (!loginUser) {
        userError.textContent = "can not be empty space";
        valid = false;
    }
    else if (!usernamePattern.test(loginUser)) {
        userError.textContent = "characters must be Uppercase numbers";
        valid = false;
    }


    let passwordPatters = /^(?=.[A-Z])(?=.[a-z])(?=.\d)(?=.[&%$#@])(A-Za-z\d&%$#@){8,15}$/
    if (!loginPass) {
        passError.textContent = "password  can not be empty";
        valid = false;
    }
    else if (passwordPatters.test(loginPass)) {
        passError.textContent = "password must be capital letter,number,special chracter";
        valid = false;

    }

    let stored=JSON.parse(localStorage.getItem('register'))
    if(!stored)
    {
        alert("user not exist")
    }
    if(loginUser!==stored.username)
    {
      alert("invalid username")
    }
     if(loginPass!==stored.password)
    {
      alert("invalid password")
    }
    location.href='../Homepage/homepage.html';


})