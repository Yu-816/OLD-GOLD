// 穴埋め形式です。空いている箇所を埋めて実装してください

$(function () {
  /*=================================================
  ハンバーガ―メニュー
  ===================================================*/
  // ハンバーガーメニューをクリックした時
// 穴埋め形式です。空いている箇所を埋めて実装してください

  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  $(".toggle_btn").on("click", function () {
    // headerにopenクラスがあるか判定する
    if ($("header").hasClass("open")) {
      // headerにopenクラスが存在する場合、openクラスを削除する
      $("header").removeClass("open");
    } else {
      // headerにopenクラスが存在しない場合、openクラスを加える
      $("header").addClass("open");
    }
  });

  // メニューが表示されている時に画面をクリックした場合
  $(".mask").on("click", function () {

    $("header").removeClass("open");
  });



  /*=================================================
  Inview（画面に表示されたタイミングで処理を実行）
  ===================================================*/
  // $(window).scroll(function () {
  //   $(".inview-slide-left").each(function () {

  //     var scroll = $(window).scrollTop();

  //     var target = $(this).offset().top;

  //     var windowHeight = $(window).height();

  //     if (scroll > target - windowHeight + $(this).outerHeight()) {
  //       // outerHeight()はpaddingを含めた高さを取得する
  //       $(this).addClass("slide-left");
  //     }
  //   });
  // });
  // // これを複数使う

  //  $(window).scroll(function () {
  //   $(".inview-slide-right").each(function () {

  //     var scroll = $(window).scrollTop();

  //     var target = $(this).offset().top;

  //     var windowHeight = $(window).height();

  //     if (scroll > target - windowHeight + $(this).outerHeight()) {
  //       // outerHeight()はpaddingを含めた高さを取得する
  //       $(this).addClass("slide-right");
  //     }
  //   });
  // });

  // $(window).scroll(function () {
  //   $(".inview-balloon").each(function () {

  //     var scroll = $(window).scrollTop();

  //     var target = $(this).offset().top;

  //     var windowHeight = $(window).height();

  //     if (scroll > target - windowHeight + $(this).outerHeight()) {
  //       // outerHeight()はpaddingを含めた高さを取得する
  //       $(this).addClass("balloon");
  //     }
  //   });
  // });
});






