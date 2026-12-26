/* CraftsBorG - order form -> WhatsApp */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "201224652817"; // +20 122 465 2817
  var form = document.getElementById("order-form");
  var nameEl = document.getElementById("name");
  var phoneEl = document.getElementById("phone");
  var areaEl = document.getElementById("area");
  var tradeEl = document.getElementById("trade");
  var detailsEl = document.getElementById("details");
  var errorBox = document.getElementById("form-error");
  var statusBox = document.getElementById("form-status");
  var tradeCards = Array.prototype.slice.call(document.querySelectorAll(".trade"));

  /* --- picking a trade from the grid fills the form --- */
  tradeCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var value = card.getAttribute("data-trade");
      tradeEl.value = value;
      syncCards(value);
      clearError(tradeEl);
      document.getElementById("order").scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(function () {
        if (!nameEl.value.trim()) {
          nameEl.focus({ preventScroll: true });
        } else {
          detailsEl.focus({ preventScroll: true });
        }
      }, 420);
    });
  });

  function syncCards(value) {
    tradeCards.forEach(function (card) {
      card.classList.toggle("is-selected", card.getAttribute("data-trade") === value);
    });
  }

  tradeEl.addEventListener("change", function () {
    syncCards(tradeEl.value);
    clearError(tradeEl);
  });

  /* --- helpers --- */
  function normalizePhone(raw) {
    var digits = String(raw || "").replace(/[^\d]/g, "");
    if (digits.indexOf("0020") === 0) digits = digits.slice(4);
    else if (digits.indexOf("20") === 0 && digits.length === 12) digits = digits.slice(2);
    if (digits.length === 10 && digits.charAt(0) === "1") digits = "0" + digits;
    return digits;
  }

  function isValidPhone(digits) {
    if (/^01[0125]\d{8}$/.test(digits)) return true;   // Egyptian mobile
    return /^\d{10,15}$/.test(digits);                 // anything international-looking
  }

  function fieldOf(el) {
    return el.closest(".field");
  }

  function markError(el) {
    var field = fieldOf(el);
    if (field) field.classList.add("has-error");
  }

  function clearError(el) {
    var field = fieldOf(el);
    if (field) field.classList.remove("has-error");
  }

  function showError(message, el) {
    errorBox.textContent = message;
    errorBox.hidden = false;
    statusBox.hidden = true;
    if (el) {
      markError(el);
      el.focus({ preventScroll: false });
    }
  }

  function hideError() {
    errorBox.hidden = true;
    errorBox.textContent = "";
  }

  [nameEl, phoneEl, areaEl, tradeEl, detailsEl].forEach(function (el) {
    el.addEventListener("input", function () {
      clearError(el);
      hideError();
    });
  });

  /* --- build the WhatsApp message --- */
  function buildMessage(data) {
    var lines = [
      "طلب جديد من موقع CraftsBorG",
      "",
      "الاسم: " + data.name,
      "الموبايل: " + data.phone,
      "العنوان: " + data.area,
      "الحرفة: " + data.trade
    ];
    if (data.details) {
      lines.push("التفاصيل: " + data.details);
    }
    return lines.join("\n");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = nameEl.value.trim();
    var phoneRaw = phoneEl.value.trim();
    var area = areaEl.value.trim();
    var trade = tradeEl.value;
    var details = detailsEl.value.trim();
    var phone = normalizePhone(phoneRaw);

    if (name.length < 2) {
      showError("اكتب اسمك الأول.", nameEl);
      return;
    }
    if (!phoneRaw || !isValidPhone(phone)) {
      showError("رقم الموبايل مش مظبوط. اكتب 11 رقم يبدأ بـ 01.", phoneEl);
      return;
    }
    if (area.length < 3) {
      showError("اكتب منطقتك أو عنوانك عشان نعرف نوصلك.", areaEl);
      return;
    }
    if (!trade) {
      showError("اختار الحرفة اللي محتاجها.", tradeEl);
      return;
    }

    hideError();

    var message = buildMessage({
      name: name,
      phone: phone,
      area: area,
      trade: trade,
      details: details
    });

    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
    var opened = window.open(url, "_blank", "noopener");

    statusBox.innerHTML = "";
    if (opened) {
      statusBox.appendChild(document.createTextNode("اتفتح واتساب في تاب جديد. لو مش ظاهر، "));
    } else {
      statusBox.appendChild(document.createTextNode("المتصفح منع فتح واتساب لوحده، "));
    }
    var link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "اضغط هنا لفتح الرسالة";
    statusBox.appendChild(link);
    statusBox.appendChild(document.createTextNode("."));
    statusBox.hidden = false;
  });

  /* --- keep the grid in sync if the page is restored with a value --- */
  if (tradeEl.value) syncCards(tradeEl.value);
})();
