$(function () {
  // 헤더
  $("nav > ul >li").mouseenter(function () {
    $(this).children(".sub").stop().fadeIn();
  });
  $("nav>ul>li").mouseleave(function () {
    $(".sub").stop().fadeOut();
  });

  // 팝업
  $(".pop").click(function () {
    $(".popup").show();
    return false;
  });
  $(".popup button").click(function () {
    $(".popup").hide();
  });

  // 슬라이드
  let i = 0;
  function slide() {
    if (i < 2) {
      i++;
    } else {
      i = 0;
    }
    $(".slide ul").animate({ marginTop: -700 * i }, 1000);
  }

  setInterval(slide, 3000);
});
