$(document).ready(function () {
  $('#navbar').click(function () {
    $("nav").toggleClass('mobile');
  });

















  /*
  
    // Set Basic variables
    let slides = $('.slide');
    let slideIndex = 0;
  
    // Show the first slide
    $(slides[slideIndex]).show();
  
    // Set interval to change slides
    setInterval(function () {
      // Hide the current slide
      $(slides[slideIndex]).fadeOut();
  
      // Increment index or reset to 0
      slideIndex = (slideIndex + 1) % slides.length;
  
      console.log(slideIndex);
  
      // Show the next slide
      $(slides[slideIndex]).fadeIn();
    }, 10000);
  
  });
  
  */

  let slides = $('.slide');
  let slideIndex = 0;
  showSlides(slideIndex);

  // Set interval to change slides
  setInterval(function () {
    // Hide the current slide
    $(slides[slideIndex]).fadeOut();

    // Increment index or reset to 0
    slideIndex = (slideIndex + 1) % slides.length;

    console.log(slideIndex);

    // Show the next slide
    $(slides[slideIndex]).fadeIn();
  }, 10000);

  function plusSlides(n) {
    showSlides(slideIndex += n);
  }

  function showSlides(n) {
    // let i;
    // let slides = $(".slide");
    if (n > slides.length - 1) { slideIndex = 0 }
    if (n < 0) { slideIndex = slides.length - 1 }
    slides.hide();
    slides.eq(slideIndex).show();
  }

  $(".prev").click(function () {
    plusSlides(-1);
  });

  $(".next").click(function () {
    plusSlides(1);
  });


});