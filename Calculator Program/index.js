const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}
function clearDisplay(){
    display.value = "";    //empty string clears any value on the display//
}
function calculate(){
    try{
        display.value = eval(display.value); //executing javascript from a string is an enormous security risk //
    }
    catch(error){
        display.value = "Error"
    }
}