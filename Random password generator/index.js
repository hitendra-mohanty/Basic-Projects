const passwordGen = document.getElementById("passwordGen")
const SubButton = document.getElementById("SubButton")

SubButton.onclick =function(){
    passwordGen.textContent = `Your Password is ${password}`;
}


function generatePassword(passwordLength,includeLowerCase,includeUpperCase,includeNumbers,includeSymbols){

    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^%&*";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowerCase ? lowercaseChars : "";
    allowedChars += includeUpperCase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

   for(i = 0;i < passwordLength;i++){
    const randomIndex = Math.floor(Math.random()* allowedChars.length);
    password += allowedChars[randomIndex];
   }

    return password;
}


const passwordLength= 12;
const includeLowerCase = true;
const includeUpperCase = true;
const includeNumbers = true;
const includeSymbols = true;

const password= generatePassword(passwordLength,includeLowerCase,includeUpperCase,includeNumbers,includeSymbols)


