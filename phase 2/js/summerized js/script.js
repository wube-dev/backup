
const h1 = document.querySelector('h1'); // Select the first h1
const firstCard = h1.nextElementSibling; // Get the next sibling element
if (firstCard) {
  firstCard.style.border = '2px solid green'; // Add border
  firstCard.className = 'yellow-bg'; // Update class name (per your original question)
}


// Syntax: parent.prepend(newElement);

const parent = document.getElementById("fruits"); // parent element
const newElem = document.createElement("div");
newElem.textContent = "First child here from  js";
parent.appendChild(newElem); // inserts at the beginning of parent
newElem.style.border = "2px solid green";
newElem.style.className = 'red-bg';

newElem.setAttribute(
  "style",
  "background-color: yellow; color: black; font-size: 16px;"
);




// static selector vs live
// const stavsliv = document.querySelectorAll(".red-bg");
const stavsliv = document.getElementsByClassName("red-bg");

for (let i = 0; i < stavsliv.length; i++) {
  stavsliv[i].className = "blue-bg";
}


// Asynchronous form is
// setTimeout(function () {
//   console.log("This waits 2 seconds");
// }, 2000);

// setTimeout(functionToRun, timeInMilliseconds);
