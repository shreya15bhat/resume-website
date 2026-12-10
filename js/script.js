$(function () {
  // Fade in each page
  $("body").hide().fadeIn(500);

  // Typing effect on the home page
  var $typed = $("#typed");
  if ($typed.length) {
    var text = $typed.text(), i = 0;
    $typed.text("");
    var timer = setInterval(function () {
      $typed.text(text.slice(0, ++i));
      if (i >= text.length) clearInterval(timer);
    }, 60);
  }

  // Contact form check
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var name = $("#name").val().trim();
    var email = $("#email").val().trim();
    var message = $("#message").val().trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
      $("#status").text("Please enter your name, a valid email and a message.");
      return;
    }
    $("#status").text("Opening your email app...");
    window.location.href = "mailto:shreyadbbhat2006@gmail.com?subject=" +
      encodeURIComponent("Message from " + name) +
      "&body=" + encodeURIComponent(message + "\n\nReply to: " + email);
  });
});
