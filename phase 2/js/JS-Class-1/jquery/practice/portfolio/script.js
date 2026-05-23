let m = $(".nav-link");
m.css({ "background-color": "rgba(51, 118, 61, 1)", color: "#671616ff" });
// menu
const list = $("#list"); // this is list reference
const menubtn = $(".menu"); //this menu button
menubtn.on("click", ab);
function ab(ew) {
  list.toggle();

  ew.preventDefaulte()  ;
}
// Select all h4 elements select with pure js
const serviceContent = document.querySelectorAll("h4");

// Loop through each h4 and apply styles
serviceContent.forEach(function (el) {
  el.style.color = "red";
  el.style.backgroundColor = "#e2d3d3ff";
  el.style.fontSize = "16px";
  el.style.marginTop = "10px";
   el.style.border = "5px solid #4c31a4ff";
});



$("input").css({
  border: "5px solid rgba(48, 188, 45, 1)",
  backgroundColor: "rgba(184, 130, 152, 1)",
});

$("div").find("#contact").css({
  backgroundColor: "rgba(123, 18, 18, 1)",
  border: "5px solid rgba(167, 116, 21, 1)",
});
$("div")
  .find("#services")
  .css({
    backgroundColor: "rgba(45, 23, 25, 1)",
    border: "5px solid rgba(31, 162, 45, 1)",
  });

// adres sibiling colred like sidddama inframe
$(".servbg")
  .children()
  .children()
  .css({ backgroundColor: "rgba(39, 77, 44, 1)" });
$(".servbg").children().css({ backgroundColor: "rgba(218, 63, 20, 1)" });

// // image animation
// $("#home").animate({width:"100%"},1000,).animate({high:"x"},1000,);

$("textarea").before("<div>i add clue with jq u can show ur entered value</div>");

// form value 
// When the form is submitted
$("#formin").on("submit", function (e) {
  e.preventDefault(); // Stop form from refreshing the page

  // Get input values
  let name = $("input[placeholder='Your Name']").val();
  let email = $("input[placeholder='Your Email']").val();
  let subject = $("input[placeholder='Subject']").val();
  let messageText = $("textarea[placeholder='Message']").val();

  // Check if any field is empty
  if (name === "" || email === "" || subject === "" || messageText === "") {
    // If any field empty, show error message
    $(".col-12.text-center").before(
      `<p id="formMessage" style="color:red;">❌ All fields are required!</p>`
    );
  } else {
    // If all fields filled, show success message before Send button
    $(".col-12.text-center").before(`
      <div id="formMessage" style="color:green;">
        ✅ Thank you, ${name}!<br>
        Your email: ${email}<br>
        Subject: ${subject}<br>
        Message received successfully!
      </div>
    `);
  }

  // Fade the message in and out smoothly
  $("#formMessage").hide().fadeIn(800).delay(3000).fadeOut(800);
});
$("#resume").css({
  color:"rgba(225, 223, 234, 1)",
  backgroundColor: "rgba(38, 27, 78, 1)",
  border: "5px solid rgba(228, 152, 11, 1)"
});
// coloring with jq
$("#portfolio").css({
  color: "rgba(234, 223, 223, 1)",
  backgroundColor: "rgba(168, 168, 29, 1)",
  border: "5px solid rgba(34, 5, 140, 1)",
});
$("#portfolio").children().css({
  color: "rgba(247, 247, 247, 1)",
  backgroundColor: "rgba(63, 4, 4, 1)",
  border: "5px solid rgba(27, 199, 38, 1)",
});
$("#portfolio").children().children().children().css({
  color: "rgba(224, 231, 221, 0.72)",
  backgroundColor: "rgba(124, 126, 0, 0.7)",
  border: "5px solid rgba(7, 192, 224, 1)",
});

// const typingText = document.querySelector(".typing-text");
// typingText.addEventListener("mouseover", function () {
//   this.style.animation = "none";
//   setTimeout(() => {
//     this.style.animation = "typing 3s steps(20) forwards, blink 1s infinite";
//   }, 50);
// });
