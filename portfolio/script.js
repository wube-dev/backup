let m = $(".nav-link");
m.css({ "background-color": "rgba(51, 118, 61, 1)", color: "#671616ff" });
// menu
const list = $("#list"); // this is list reference
const menubtn = $(".menu"); //this menu button
menubtn.on("click", ab);
function ab(ew) {
  
  list.toggle();
  
  ew.preventDefaulte();
}
$("input").css({
  border: "5px solid rgba(48, 188, 45, 1)",
  backgroundColor: "rgba(184, 130, 152, 1)",
});


$("div").find("#contact").css({ border: "5px solid yellow" })
$("div").find("#services").css({ backgroundColor: "rgba(52, 84, 58, 1)", border: "5px solid blue" });

// adres sibiling colred like sidddama inframe
$("h5:contains('Address')").siblings().css({ backgroundColor: "rgba(129, 101, 115, 1)", border: "5px solid rgba(76, 87, 16, 1)" });
// $("input:first").append("<input type="text" placeholder="your last name">
// );
// selection 
$("li").first().css("backgroundColor", "pink");
$("li").last().css("backgroundColor", "pink");
$('ul li:nth-child(3)').css("backgroundColor", "green");
$(".k").css("width:100");