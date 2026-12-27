// CraftsBorG - main.js
// القائمة على الموبايل، الوضع الليلي، أسئلة الصفحة، وفلتر الحرف

// ---------- قائمة الموبايل ----------
var menuBtn = document.getElementById("menuBtn");
var mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open");
    if (mainNav.classList.contains("open")) {
      menuBtn.setAttribute("aria-expanded", "true");
      menuBtn.textContent = "إغلاق";
    } else {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "القائمة";
    }
  });
}

// ---------- الوضع الليلي ----------
var themeBtn = document.getElementById("themeBtn");

function showThemeButton() {
  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "الوضع العادي";
  } else {
    themeBtn.textContent = "الوضع الليلي";
  }
}

if (localStorage.getItem("craftsborg-theme") === "dark") {
  document.body.classList.add("dark");
}

if (themeBtn) {
  showThemeButton();

  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("craftsborg-theme", "dark");
    } else {
      localStorage.setItem("craftsborg-theme", "light");
    }

    showThemeButton();
  });
}

// ---------- أسئلة الصفحة ----------
var questions = document.querySelectorAll(".faq-q");

for (var i = 0; i < questions.length; i++) {
  questions[i].addEventListener("click", function () {
    var item = this.parentElement;
    item.classList.toggle("open");
  });
}

// ---------- فلتر الحرف ----------
var searchInput = document.getElementById("searchInput");
var filterButtons = document.querySelectorAll(".filter-btn");
var cards = document.querySelectorAll(".trade-card");
var noResults = document.getElementById("noResults");
var currentCat = "all";

function filterTrades() {
  var word = "";
  if (searchInput) {
    word = searchInput.value.trim();
  }

  var shown = 0;

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var name = card.getAttribute("data-name");
    var cat = card.getAttribute("data-cat");
    var okCat = currentCat === "all" || cat === currentCat;
    var okWord = word === "" || name.indexOf(word) !== -1;

    if (okCat && okWord) {
      card.style.display = "block";
      shown = shown + 1;
    } else {
      card.style.display = "none";
    }
  }

  if (noResults) {
    if (shown === 0) {
      noResults.classList.add("show");
    } else {
      noResults.classList.remove("show");
    }
  }
}

if (searchInput) {
  searchInput.addEventListener("input", filterTrades);
}

for (var j = 0; j < filterButtons.length; j++) {
  filterButtons[j].addEventListener("click", function () {
    for (var k = 0; k < filterButtons.length; k++) {
      filterButtons[k].classList.remove("on");
    }
    this.classList.add("on");
    currentCat = this.getAttribute("data-cat");
    filterTrades();
  });
}
