function textSize(px) {
  document.body.style.fontSize = px + "px";
}

function toggleContrast() {
  document.body.classList.toggle("contrast");
}

function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  var box = document.getElementById(id);
  box.style.display = "none";
  var players = box.getElementsByTagName("iframe");
  for (var i = 0; i < players.length; i++) {
    var src = players[i].src;
    players[i].src = "";
    players[i].src = src;
  }
}

function pepTalk() {
  var talks = [
    "You are doing amazing, sweetie!",
    "Small steps still count!",
    "Drink some water and be proud of yourself!"
  ];
  var pick = Math.floor(Math.random() * talks.length);
  document.getElementById("peptalk").innerHTML = talks[pick];
}

function showClock() {
  var clockEl = document.getElementById("clock");
  if (!clockEl) return;

  var now = new Date();
  clockEl.innerHTML = now.toLocaleTimeString();

  var hour = now.getHours();
  var msg;
  if (hour < 12) {
    msg = "Good morning! Sending a little sunshine your way.";
  } else if (hour < 18) {
    msg = "Good afternoon! Hope your afternoon is going well!";
  } else {
    msg = "Good evening! Wishing you a peaceful evening.";
  }
  var greetEl = document.getElementById("greeting");
  if (greetEl) {
    greetEl.innerHTML = msg;
  }
}

if (document.getElementById("clock")) {
  showClock();
  setInterval(showClock, 1000);
}

var currentPage = 0;

function showPage(n) {
  var pages = document.getElementsByClassName("book-page");
  if (pages.length === 0) return;

  for (var i = 0; i < pages.length; i++) {
    pages[i].style.display = "none";
  }
  pages[n].style.display = "block";

  var pagenumEl = document.getElementById("pagenum");
  if (pagenumEl) {
    pagenumEl.innerHTML = "Page " + (n + 1) + " of " + pages.length;
  }
}

function nextPage() {
  var total = document.getElementsByClassName("book-page").length;
  if (currentPage < total - 1) {
    currentPage = currentPage + 1;
    showPage(currentPage);
  }
}

function prevPage() {
  if (currentPage > 0) {
    currentPage = currentPage - 1;
    showPage(currentPage);
  }
}

if (document.getElementsByClassName("book-page").length > 0) {
  showPage(0);
}

// open a specific photobook page when the link has #something (used by the site map)
if (window.location.hash) {
  var wanted = window.location.hash.replace("#", "");
  var allPages = document.getElementsByClassName("book-page");
  for (var p = 0; p < allPages.length; p++) {
    if (allPages[p].id === wanted) {
      currentPage = p;
      showPage(p);
      document.getElementsByClassName("book")[0].scrollIntoView();
    }
  }
}
