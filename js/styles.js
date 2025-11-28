// Basic interactivity using jQuery
$(function(){
  // Set year in footer
  const year = new Date().getFullYear();
  $('#year, #year2, #year3, #year4').text(year);

  // Nav toggle for mobile
  $('#navToggle').on('click', function(){
    $('.nav').toggleClass('open');
    $(this).toggleClass('open');
  });

  // Smooth scrolling for same-page anchors
  $('a[href^="#"]').on('click', function(e){
    const target = $(this.getAttribute('href'));
    if(target.length){
      e.preventDefault();
      $('html, body').stop().animate({ scrollTop: target.offset().top - 60 }, 500);
    }
  });

  // Simple contact form behavior (no backend)
  $('#contactForm').on('submit', function(e){
    e.preventDefault();
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const msg = $('#message').val().trim();

    if(!name || !email || !msg){
      $('#formMsg').text('Please fill out all fields.');
      return;
    }
    // Fake send — in real site you'd use an API or form backend
    $('#formMsg').text('Thanks! Your message was received (demo).');
    $('#contactForm')[0].reset();
  });
});
