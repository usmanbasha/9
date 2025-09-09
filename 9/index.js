const passwordBox = document.getElementById('password');
const length = 12;

const upperCase = "ABCDEFGHIJKLMOPQRSTUWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = '0123456789';
const symbol = '!@#$%^&*()_+<>{}[]';

const allChrs = upperCase+lowerCase+number+symbol

function createPassword() {
    let password = '';
    password += upperCase[Math.floor(Math.random()*upperCase.length)];
    password += lowerCase[Math.floor(Math.random()*lowerCase.length)];
    password += symbol[Math.floor(Math.random()*symbol.length)];
    password += number[Math.floor(Math.random()*number.length)];

    while (length > password.length) {
        password += allChrs[Math.floor(Math.random()*allChrs.length)];
    }
    passwordBox.value = password
}

function copyPassword() {
    passwordBox.select();
    document.execCommand('copy')
}