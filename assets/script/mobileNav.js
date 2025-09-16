$(document).ready(function () {
  $(".nav-title").each(function () {
    let desc = this.nextElementSibling;
    $(desc).slideUp(0); 
  });

  $(".menu").click(() => {
    $(".nav-mobile").slideToggle();
  });

  $(".nav-title").click(function () {
    let desc = this.nextElementSibling;
    $(desc).slideToggle(500);
    $(this).children().last().toggleClass("active");
  });
});
