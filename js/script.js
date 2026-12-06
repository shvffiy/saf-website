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


// ===== SEARCH MY WEBSITE =====
// every searchable part of the website: [title, link, keywords]
var searchData = [
  ["Home", "index.html", "home welcome diary digital reader"],
  ["About me", "index.html#about", "about me saffiyah student uitm segamat introduction adore music movies rainy cafe"],
  ["Explore my room", "index.html#room", "room interactive bedroom image map pink"],
  ["Digital clock", "index.html#time", "clock time greeting"],
  ["Now playing: Angel Bite", "index.html#song", "music song audio angel bite txt play"],
  ["Find me on social media", "index.html#social", "instagram tiktok telegram social media contact follow"],
  ["Biodata", "biodata.html", "biodata personal details"],
  ["My details and contact", "biodata.html#details", "name full name birth date born kluang age university contact instagram tiktok telegram achievement dean list"],
  ["Fun facts about me", "biodata.html#funfacts", "fun facts middle child siblings pink blue music characters cute"],
  ["My favourite treats", "biodata.html#treats", "food dessert drink nasi ayam penyet brownie cookies apple juice favourite treats"],
  ["My hobbies", "biodata.html#hobbies", "hobbies reading books music movies tv shows anime drama popup"],
  ["Experience", "experience.html", "experience journey"],
  ["Internship", "experience.html#intern", "internship ppd kluang sektor perancangan power bi looker studio documents"],
  ["SULAM project", "experience.html#sulam", "sulam think before you post privacy doxxing digital safety booth"],
  ["This website project", "experience.html#website", "website project imd318 html css javascript notepad"],
  ["My skills", "experience.html#skills", "skills listening teamwork communication microsoft office"],
  ["Things I want to try next", "experience.html#next", "goals future counsellor study"],
  ["Pep talk button", "experience.html#pep", "pep talk motivation button random"],
  ["Education", "education.html", "education school scrapbook"],
  ["Memories", "education.html#pages", "memories primary secondary university school sk smk uitm"],
  ["Report card", "education.html#report", "report card upsr spm results dean list information management"],
  ["Favourite subjects", "education.html#subjects", "subjects english history"],
  ["Dream path", "education.html#dream", "dream counsellor psychiatrist psychology career"],
  ["Family", "family.html", "family era"],
  ["Our family photo", "family.html#photo", "family photo image map people"],
  ["The binder (photocards)", "family.html#binder", "binder photocards family members"],
  ["Ibu", "family.html#ibu", "ibu mom mother"],
  ["Ayah", "family.html#ayah", "ayah dad father"],
  ["Aliff", "family.html#bigbro", "aliff brother big bro"],
  ["Saffiyah (me)", "family.html#me", "saffiyah me middle child"],
  ["Athirah", "family.html#littlesis", "athirah sister little sis"],
  ["My cats", "family.html#cats", "cats kucing ren yen pets sayang"],
  ["Gallery", "gallery.html", "gallery photobook"],
  ["Photobooth strips", "gallery.html#strips", "photobooth strips photos siblings parents"],
  ["Favourite moments", "gallery.html#moments", "favourite moments photos"],
  ["Cat photos", "gallery.html#cat-photos", "cats photos ren yen kucing"],
  ["The people who saved me (video)", "gallery.html#video", "video txt people saved me"],
  ["The end", "gallery.html#end", "end back home"],
  ["Site map", "sitemap.html", "site map pages links"],
  ["Accessibility help", "sitemap.html#accessibility", "accessibility help screen reader nvda narrator zoom text size contrast disability"]
];

// runs when the Search button is pressed
function siteSearch() {
  var q = document.getElementById("searchbox").value.toLowerCase().trim();
  var out = document.getElementById("search-results");

  if (q === "") {
    out.innerHTML = "";
    return false;
  }

  var words = q.split(" ");
  var list = "";
  var found = 0;

  for (var i = 0; i < searchData.length; i++) {
    // the space in front means we only match the START of a word ("cat" finds "cats", not "education")
    var text = " " + (searchData[i][0] + " " + searchData[i][2]).toLowerCase();
    var allMatch = true;

    for (var w = 0; w < words.length; w++) {
      if (text.indexOf(" " + words[w]) === -1) {
        allMatch = false;
      }
    }

    if (allMatch) {
      list += '<li><a href="' + searchData[i][1] + '">' + searchData[i][0] + '</a></li>';
      found = found + 1;
    }
  }

  var safeQ = q.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  if (found === 0) {
    out.innerHTML = "<p>No results for \"" + safeQ + "\". Try another word, like cat, family or video.</p>";
  } else {
    out.innerHTML = "<p>" + found + " result(s) for \"" + safeQ + "\":</p><ul>" + list + "</ul>";
  }

  return false;   // stops the page from reloading
}

// optional: search the same words on Google, limited to this website
function googleSearch() {
  var q = document.getElementById("searchbox").value;
  window.open("https://www.google.com/search?q=" + encodeURIComponent(q + " site:shvffiy.github.io/saf-website"), "_blank");
}
