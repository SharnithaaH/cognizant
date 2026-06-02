// jQuery click – register button
$('#registerBtn').click(function() {
  $('#message').fadeIn(500);
  setTimeout(function() {
    $('#message').fadeOut(500);
  }, 3000);
});

// fadeIn – show event cards one by one
function showCards() {
  $('.eventCard').each(function(index) {
    $(this).delay(index * 200).fadeIn(400);
  });
}

// fadeOut – hide all event cards
function hideCards() {
  $('.eventCard').fadeOut(400);
}