const display = document.getElementById('display');

// Adds numbers or operators to the screen
function appendToDisplay(input) {
    display.value += input;
}

// Clears the entire screen
function clearDisplay() {
    display.value = "";
}

// Deletes just the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Evaluates the string in the display
function calculate() {
    try {
        // eval() takes the string (e.g. "2+2") and runs it as math
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        // Reset display after 1.5 seconds if there's an error
        setTimeout(clearDisplay, 1500);
    }
}