// ======================================
// AOS Animation
// ======================================
AOS.init({
  duration: 800,
  easing: "slide",
});

// ======================================
// jQuery Functions
// ======================================
(function ($) {
  "use strict";

  // Parallax
  $(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: "scroll",
  });

  // Full Height
  var fullHeight = function () {
    $(".js-fullheight").css("height", $(window).height());
    $(window).resize(function () {
      $(".js-fullheight").css("height", $(window).height());
    });
  };
  fullHeight();

  // Navbar Scroll
  var scrollWindow = function () {
    $(window).scroll(function () {
      var $w = $(this),
        st = $w.scrollTop(),
        navbar = $(".ftco_navbar"),
        sd = $(".js-scroll-wrap");

      if (st > 150) {
        if (!navbar.hasClass("scrolled")) navbar.addClass("scrolled");
      }
      if (st < 150) {
        navbar.removeClass("scrolled sleep");
      }
      if (st > 350) {
        navbar.addClass("awake");
        if (sd.length > 0) sd.addClass("sleep");
      }
      if (st < 350) {
        navbar.removeClass("awake").addClass("sleep");
        if (sd.length > 0) sd.removeClass("sleep");
      }
    });
  };
  scrollWindow();

  $.Scrollax();

  // Owl Carousel
  var carousel = function () {
    $(".home-slider").owlCarousel({
      loop: true,
      autoplay: true,
      animateOut: "fadeOut",
      animateIn: "fadeIn",
      nav: true,
      dots: false,
      items: 1,
      navText: [
        "<span class='ion-ios-arrow-back'></span>",
        "<span class='ion-ios-arrow-forward'></span>",
      ],
    });

    $(".carousel-testimony").owlCarousel({
      loop: true,
      autoplay: true,
      center: true,
      margin: 30,
      nav: false,
      items: 1,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 3 },
      },
    });
  };
  carousel();

  // Counter Animation
  var counter = function () {
    $("#section-counter").waypoint(
      function (direction) {
        if (direction === "down" && !$(this.element).hasClass("ftco-animated")) {
          var sep = $.animateNumber.numberStepFactories.separator(",");
          $(".number").each(function () {
            var num = $(this).data("number");
            $(this).animateNumber({ number: num, numberStep: sep }, 7000);
          });
        }
      },
      { offset: "95%" }
    );
  };
  counter();

  // Content Animation
  var contentWayPoint = function () {
    var i = 0;
    $(".ftco-animate").waypoint(
      function (direction) {
        if (direction === "down" && !$(this.element).hasClass("ftco-animated")) {
          i++;
          $(this.element).addClass("item-animate");
          setTimeout(function () {
            $("body .ftco-animate.item-animate").each(function (k) {
              var el = $(this);
              setTimeout(function () {
                var effect = el.data("animate-effect");
                if (effect === "fadeIn") el.addClass("fadeIn ftco-animated");
                else if (effect === "fadeInLeft")
                  el.addClass("fadeInLeft ftco-animated");
                else if (effect === "fadeInRight")
                  el.addClass("fadeInRight ftco-animated");
                else el.addClass("fadeInUp ftco-animated");

                el.removeClass("item-animate");
              }, k * 50);
            });
          }, 100);
        }
      },
      { offset: "95%" }
    );
  };
  contentWayPoint();

  $("#book_date").datepicker({
    format: "m/d/yyyy",
    autoclose: true,
  });

  $("#book_time").timepicker();
})(jQuery);

window.location.href = "../index.html";

