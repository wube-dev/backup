const display = document.getElementById("display");

function appendToDisplay(value) {
  display.value += value;
}
function clearDisplay(value) {
  display.value = "";
}

function calculate(value) {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}
