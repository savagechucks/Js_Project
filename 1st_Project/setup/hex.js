const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
// The hex color consists of a hastag(#), and then we have six values
// #f15025
// We will setup a loop that will generate this hex color on a fly, and then target the body, change the background color of the body and then add a value within the color span

// Variable for the btn 
const btn = document.getElementById("btn");

// Variable for the span color
const color = document.querySelector(".color");

btn.addEventListener('click', function () {
    let hexColor = "#";
    for (let i = 0; i < 6; i++) {
        // Adding += generates a string that will consist of the hastag and six values
        hexColor += hex[getRandomNumber()]
    }
    color.textContent = hexColor;
    document.body.style.backgroundColor = hexColor;
});

function getRandomNumber() {
    return Math.floor(Math.random() *hex.length);
};