const colors = ["green","blue","yellow", "orange", "red", "rgba(133,122,200)", "#f15025"];
// Variable for btn
const btn = document.getElementById("btn");
// Variable for color span
const color = document.querySelector(".color");

// Event Listerner for btn. When the btn is clicked, it should change the background color of the body
btn.addEventListener("click", function () {
    // get random numbers between 0 - 3. Our arrays are zero based indexed  so we count from 0.

    const randomNumber = getRandomNumber();
    console.log(randomNumber);
    document.body.style.backgroundColor = colors[randomNumber];
    color.textContent = colors[randomNumber];
});


function getRandomNumber() {
    // MAth.random() gives a random number between 0 and 1.
    //  We multiply it by the length of the array to get a number between 0 and the length of the array.
    return Math.floor(Math.random() * colors.length);
};