// get the dark mode button
const darB = document.getElementById("darM");

// get the pink mode button
const WBG = document.getElementById("pink");

// get the div that wraps the buttons
const bwrapper = document.querySelector(".modewrap");

// when dark mode button is clicked
darB.addEventListener("click", () => {
  document.body.style.backgroundColor = "black";
  document.body.style.color = "white";
  darB.style.backgroundColor = "yellow";
  bwrapper.style.display = "flex";
  bwrapper.style.justifyContent = "right";
});
darB.addEventListener("mouseout", () => {
  document.body.style.backgroundColor = "Cornsilk";
  document.body.style.color = "white";
  darB.style.backgroundColor = "yellow";
  bwrapper.style.display = "flex";
  bwrapper.style.justifyContent = "right";
});

// when mouse hovers over pink mode button
WBG.addEventListener("mouseover", () => {
  document.body.style.backgroundColor = "red";
  document.body.style.color = "white";
  WBG.style.backgroundColor = "blue";
});

// When mouse leaves the button
WBG.addEventListener("mouseout", () => {
  document.body.style.backgroundColor = "white";
  document.body.style.color = "black";
  WBG.style.backgroundColor = "pink";
});




// sign up form
const form = document.getElementById("signupForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");
const inputs = document.getElementsByTagName("input");

//  add for listner instruction in one function
form.addEventListener("submit",function (e) {
    e.preventDefault(); // stop page refresh
    if (
      username.value.trim() === "" ||
      email.value.trim() === "" ||
      password.value.trim() === ""

    ) {
      message.textContent = "❌ All fields are required!";
      message.style.color = "red";
      for (let i = 0; i < inputs.length; i++) {
        inputs[i].style.backgroundColor = "red";
      }

      return;
    }
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value.match(emailPattern)) {
      message.textContent = "❌ Please enter a valid email!"; // tell user email format is wrong
      message.style.color = "red";
      return;
    }
    // passward checker based on char length
    if (password.value.length < 6) {
      message.textContent = "❌ Password must be at least 6 characters!"; // show error
      message.style.color = "red";
      return; // stop further validation
    }
    message.textContent = "✅ Signup successful!"; // success message
    message.style.color = "green";
  });
  






  // const form = document.getElementById("signupForm");
  // const username = document.getElementById("username");
  // const email = document.getElementById("email");
  // const password = document.getElementById("password");
  // const message = document.getElementById("message");
  // const inputs = document.getElementsByTagName("input");

  // form.addEventListener("submit", function (e) {
  //   e.preventDefault(); // stop page refresh

  //   // Reset input backgrounds
  //   for (let i = 0; i < inputs.length; i++) {
  //     inputs[i].style.backgroundColor = "white";
  //   }

  //   // Check if all fields are filled
  //   if (
  //     username.value.trim() === "" ||
  //     email.value.trim() === "" ||
  //     password.value.trim() === ""
  //   ) {
  //     message.textContent = "❌ All fields are required!";
  //     message.style.color = "red";
  //     for (let i = 0; i < inputs.length; i++) {
  //       if (inputs[i].value.trim() === "") {
  //         inputs[i].style.backgroundColor = "red";
  //       }
  //     }
  //     return;
  //   }

  //   // Email validation
  //   const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
  //   if (!email.value.match(emailPattern)) {
  //     message.textContent = "❌ Please enter a valid email!";
  //     message.style.color = "red";
  //     email.style.backgroundColor = "red";
  //     return;
  //   }

  //   // Password length check
  //   if (password.value.length < 6) {
  //     message.textContent = "❌ Password must be at least 6 characters!";
  //     message.style.color = "red";
  //     password.style.backgroundColor = "red";
  //     return;
  //   }

  //   // Success
  //   message.textContent = "✅ Signup successful!";
  //   message.style.color = "green";
  // });






  
