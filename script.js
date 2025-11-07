let form = document.querySelector("signupForm");
let email = document.querySelector("#email");
let password = document.querySelector("#password");


form.addEventListener("submit" , function(dets){
    dets.preventDefault();


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{10,}$/;


let emailans = emailRegex.test(email.value);
let passwordans = passwordRegex.test(password.value);

let isValid = true;

if(!emailans){
    document.querySelector("#emailHelp").textContent = "We'll only use this for login. Use a valid email format (you@domain.com).";
    document.querySelector("#emailHelp").style.display = "initial";
    isValid = false;
}

if(!passwordans){
    document.querySelector("#passwordHelp").textContent = "Password must meet the rules shown on the right.";
    document.querySelector("#passwordHelp").style.display = "initial";
    isValid = false;
}

if(isValid){
    document.querySelector("#footer").textContent = "everthing is fine";
}

const ruleLength = document.querySelector("#rule-length .dot");
const ruleUpper = document.querySelector("#rule-upper .dot");
const ruleLower = document.querySelector("#rule-lower .dot");
const ruleNumber = document.querySelector("#rule-number .dot");
const ruleSpecial = document.querySelector("#rule-special .dot");


const hasUpperCase = /[A-Z]/;
const hasLowerCase = /[a-z]/;
const hasNumber = /\d/;
const hasSpecialChar = /[@$!%*?&]/;
const hasMinLength = /.{10,}/;


function checkPassword(pwd){
    
}




});