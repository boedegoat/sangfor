function onApply(e) {
  if (e && e.preventDefault) {
    e.preventDefault();
  }
  var str;
  if (document.getElementById("passwd")) {
    str = document.getElementById("passwd").value;
    str = str.replace(/ /g, "%20");
    document.getElementById("pwd").value = str;
  }
  if (document.getElementById("une")) {
    str = document.getElementById("une").value;
    str = str.replace(/ /g, "%20");
    document.getElementById("username").value = str;
  }
  showPopup();
  return false;
}

function showPopup() {
  var popup = document.getElementById("popupModal");
  if (popup) {
    popup.style.display = "flex";
  }
}

function closePopup() {
  var popup = document.getElementById("popupModal");
  if (popup) {
    popup.style.display = "none";
  }
}

function handleLoginSubmit(e) {
  if (e && e.preventDefault) {
    e.preventDefault();
  }
  return onApply(e);
}

function init() {
  var r = window.location.search;
  if (r.length > 0) {
    var msg = r.indexOf("&authresult=");
    if (msg > 0) {
      msg = r.substring(msg + 12);
      msg = msg.replace("%40", "@");
      //fix bug 20279
      var msgTmp = decodeURIComponent(msg);
      if (msgTmp.indexOf("<") != -1 || msgTmp.indexOf(">") != -1)
        msgTmp = "The authresult include an XSS attack";
      //
      if (document.all) {
        document.getElementById("err_info").innerText = msgTmp;
      } else document.getElementById("err_info").textContent = msgTmp;
      res = msgTmp;
      start = res.indexOf("(");
      end = res.indexOf(")");
      if (start >= 0 && end > start)
        document.getElementById("une").value = res.slice(start + 1, end); //fix bug 13208
    }
  }
  document.getElementById("une").focus(); //fix bug 20496 by zzw
}

