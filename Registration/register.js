let form = document.querySelector('form');
form.addEventListener('submit', (e) => {

    e.preventDefault();
    let user = document.getElementById('user').value.trim();
    let pass = document.getElementById('pass').value.trim();
    let cpass = document.getElementById('cpass').value.trim();
    let mail = document.getElementById('mail').value.trim();
    let num = document.getElementById('num').value.trim();

    let usererror = document.getElementById('uError');
    let perror = document.getElementById('perror');
    let merror = document.getElementById('merror');
    let cperror = document.getElementById('cperror');
    let nerror = document.getElementById('nerror');

    usererror.textContent = "";
    perror.textContent = "";
    merror.textContent = "";
    cperror.textContent = "";
    nerror.textContent = "";

    let valid = true;

    let usernamePattern = /^[A-Z][a-zA-Z0-9]{8,15}$/;
    if (!user) {
        usererror.textContent = "can not be empty space";
        valid = false;
    }
    else if (!usernamePattern.test(user)) {
        usererror.textContent = "characters must be Uppercase numbers";
        valid = false;
    }


    let passwordPatters = /^(?=.[A-Z])(?=.[a-z])(?=.\d)(?=.[&%$#@])(A-Za-z\d&%$#@){8,15}$/
    if (!pass) {
        perror.textContent = "password  can not be empty";
        valid = false;
    }
    else if (passwordPatters.test(pass)) {
        perror.textContent = "password must be capital letter,number,special chracter";
        valid = false;

    }

    let cpassword = cpass.trim();
    if (!cpassword) {
        cperror.textContent = "can not be empty";
        valid = false;

    }
    else if (cpass !== pass) {
        cperror.textContent = "password is not matching";
        valid = false;
    }
    let numberPatter = /^[0-9]{10}$/;
    if (!num) {
        nerror.textContent = "can not be empty";
        valid = false;
    }
    else if (!numberPatter.test(num)) {
        nerror.textContent = "number should be 10 digit";
        valid = false;
    }

    let mailPattern = /^[^\@s]+@[^\@s]+\.[^\@s]+$/
    if (!mail) {
        merror.textContent = "can not be empty";
        valid = false;
    }
    else if (!mailPattern.test(mail)) {
        merror.textContent = "inavlid email";
        valid = false;
    }


    if (valid) {
        const register = {
            username: user,
            password: pass,
            mail: mail,
            cpassword: cpass,
            num: num
        }
        localStorage.setItem('register', JSON.stringify(register));
        location.href="../Login/login.html"
        alert('registeration is successful');
        

    }





})
