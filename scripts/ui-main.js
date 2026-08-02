// JavaScript Document
$(document).ready(function () {
  init_tips();
  login_operate();
  btn();
  $("#passwd").keypress(detectCapsLock);
  $(".login_btn").bind("click", submitForm);
});

function hide_all_tips() {
  $(".erroInfo, .emptyName, .shiftKey").slideUp();
}
function init_tips() {
  var r = window.location.search,
    res,
    start,
    end;
  if (r.length > 0) {
    var msg = r.indexOf("&authresult=");
    if (msg > 0) {
      msg = r.substring(msg + 12);
      msg = msg.replace("%40", "@");
      res = decodeURIComponent(msg);
      //fix bug 20279
      if (res.indexOf("<") != -1 || res.indexOf(">") != -1)
        res = "The authresult include an XSS attack";
      //
      $("#err_info").html(res);
      $(".erroInfo").slideDown();
      start = res.indexOf("(");
      end = res.indexOf(")");
      if (start >= 0 && end > start) {
        $("#une").val(res.slice(start + 1, end));
      }
    } else {
      $(".erroInfo").slideUp();
    }
  }
}

function trim(str) {
  return str.replace(/^\s+|\s+$/g, "");
}

function submitForm() {
  var __R = function (str) {
    return typeof str == "string" ? str.replace(/\s/g, "%20") : str;
  };
  hide_all_tips();
  var nm = trim($("#une").val());
  if (nm == "") {
    $(".emptyName").slideDown();
  } else {
    $(".emptyName").slideUp();
  }

  $("#pwd").val(__R($("#passwd").val()));
  $("#username").val(__R($("#une").val()));
}
//输入框
function login_operate() {
  var li = $(".login_operate ul li");
  var input = $(".login_operate ul li input");
  var li_hover = "li_hover";
  var li_press = "li_press";
  var username_input = $(".username input");
  var password_input = $(".password input");
  /*聚焦*/
  $(".focus").focus();
  /*选中*/
  $(input).click(function () {
    $(this).select();
  });

  //提示
  $(".input")
    .bind("focus", function () {
      $(this)
        .siblings("label")
        .css("opacity", $.trim(this.value) == "" ? 0.5 : 0);
    })
    .bind("keydown", function () {
      $(this).siblings("label").css("opacity", 0);
    })
    .bind("blur", function () {
      $(this)
        .siblings("label")
        .css("opacity", $.trim(this.value) == "" ? 1 : 0);
    });

  /*悬停与聚焦后效果*/
  $(li).hover(
    function () {
      $(this).addClass(li_hover);
    },
    function () {
      $(this).removeClass(li_hover);
    },
  );

  $(username_input).focus(function () {
    $(".username").addClass(li_press);
  });
  $(username_input).blur(function () {
    $(".username").removeClass(li_press);
  });

  $(password_input).focus(function () {
    $(".password").addClass(li_press);
  });
  $(password_input).blur(function () {
    $(".password").removeClass(li_press);
  });
}

//按钮
function btn() {
  var btn = $(".login_btn");
  $(btn).hover(
    function () {
      $(this).addClass("login_btn_hover");
    },
    function () {
      $(this).removeClass("login_btn_hover");
    },
  );
  $(btn).mousedown(function () {
    $(this).addClass("login_btn_press");
  });
  $(btn).mouseup(function () {
    $(this).removeClass("login_btn_press");
  });
}
/*检测大写锁定*/
function detectCapsLock(ae) {
  var uO = ae.keyCode || ae.charCode,
    Uc = ae.shiftKey;
  if ((uO >= 65 && uO <= 90 && !Uc) || (uO >= 97 && uO <= 122 && Uc)) {
    $(".shiftKey").slideDown();
  } else if ((uO >= 97 && uO <= 122 && !Uc) || (uO >= 65 && uO <= 90 && Uc)) {
    $(".shiftKey").slideUp();
  } else {
    $(".shiftKey").slideUp();
  }
}
