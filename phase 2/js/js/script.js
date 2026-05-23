// // for (i = 0; i <= 4; i++) {
// //   console.log("wube");
// //   console.log("ela");
// // }

// function sumNUM(n)
// {
//   if (isNaN(n))
//     return "pls enter number"
//   else if (n < 0)
//   {
//     return " pls enter +ve number"
//   }
//   else
//   {
//     let sum = 0;
//     for (let i = 1; i <= n; i++)
//     {
//       sum = sum + i;
//     }
  
//     return sum;
//   }
// }
// let result=sumNUM(4);
// console.log(result);




// Function to calculate sum of all numbers from 1 to n
function sumNUM(n) {
  if (isNaN(n))
    return "⚠️ Please enter a number";
  else if (n < 0)
    return "❌ Please enter a positive number";
  else {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
      sum = sum + i;
    }
    return "✅ Sum = " + sum;
  }
}

// DOM elements
const input = document.getElementById("numInput");
const button = document.getElementById("calcBtn");
const resultDiv = document.getElementById("result");

// Event listener for button click
button.addEventListener("click", function() {
  const value = input.value;
  const result = sumNUM(Number(value)); // convert input to number
  resultDiv.textContent = result; // display result on webpage
});
