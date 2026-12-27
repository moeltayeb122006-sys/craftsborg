// CraftsBorG - order.js
// مراجعة فورم الطلب قبل الإرسال

var form = document.getElementById("orderForm");

if (form) {
  var nameInput = document.getElementById("name");
  var phoneInput = document.getElementById("phone");
  var emailInput = document.getElementById("email");
  var areaInput = document.getElementById("area");
  var tradeInput = document.getElementById("trade");
  var detailsInput = document.getElementById("details");
  var successBox = document.getElementById("successBox");
  var whatsappLink = document.getElementById("whatsappLink");

  // لو جاي من صفحة الحرف، بنختار الحرفة على طول
  var params = new URLSearchParams(window.location.search);
  var chosen = params.get("trade");

  if (chosen === "plumbing") { tradeInput.value = "سباكة"; }
  if (chosen === "electric") { tradeInput.value = "كهرباء"; }
  if (chosen === "carpentry") { tradeInput.value = "نجارة"; }
  if (chosen === "ac") { tradeInput.value = "تكييف"; }
  if (chosen === "aluminium") { tradeInput.value = "ألوميتال"; }
  if (chosen === "paint") { tradeInput.value = "دهانات"; }

  function setError(fieldId, errorId, text) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);

    if (text === "") {
      field.classList.remove("bad");
      error.textContent = "";
    } else {
      field.classList.add("bad");
      error.textContent = text;
    }
  }

  function checkName() {
    var value = nameInput.value.trim();

    if (value === "") {
      setError("field-name", "error-name", "اكتب اسمك");
      return false;
    }
    if (value.length < 3) {
      setError("field-name", "error-name", "الاسم قصير، اكتب الاسم كامل");
      return false;
    }
    setError("field-name", "error-name", "");
    return true;
  }

  function checkPhone() {
    var value = phoneInput.value.trim();
    value = value.replace(/\s/g, "").replace(/-/g, "");

    if (value === "") {
      setError("field-phone", "error-phone", "اكتب رقم الموبايل");
      return false;
    }
    if (!/^01[0125][0-9]{8}$/.test(value)) {
      setError("field-phone", "error-phone", "رقم الموبايل لازم يبدأ بـ 010 أو 011 أو 012 أو 015 ويكون 11 رقم");
      return false;
    }
    setError("field-phone", "error-phone", "");
    return true;
  }

  function checkEmail() {
    var value = emailInput.value.trim();

    // الإيميل اختياري، بس لو اتكتب لازم يكون صح
    if (value === "") {
      setError("field-email", "error-email", "");
      return true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(value)) {
      setError("field-email", "error-email", "اكتب إيميل صح، مثال: name@example.com");
      return false;
    }
    setError("field-email", "error-email", "");
    return true;
  }

  function checkArea() {
    var value = areaInput.value.trim();

    if (value === "") {
      setError("field-area", "error-area", "اكتب منطقتك في برج العرب الجديدة");
      return false;
    }
    if (value.length < 4) {
      setError("field-area", "error-area", "اكتب المنطقة أو الشارع بشكل أوضح");
      return false;
    }
    setError("field-area", "error-area", "");
    return true;
  }

  function checkTrade() {
    if (tradeInput.value === "") {
      setError("field-trade", "error-trade", "اختار الحرفة من القائمة");
      return false;
    }
    setError("field-trade", "error-trade", "");
    return true;
  }

  function checkDetails() {
    var value = detailsInput.value.trim();

    if (value === "") {
      setError("field-details", "error-details", "اكتب تفاصيل الطلب");
      return false;
    }
    if (value.length < 10) {
      setError("field-details", "error-details", "اكتب التفاصيل شوية أوضح، 10 حروف على الأقل");
      return false;
    }
    setError("field-details", "error-details", "");
    return true;
  }

  nameInput.addEventListener("blur", checkName);
  emailInput.addEventListener("blur", checkEmail);
  phoneInput.addEventListener("blur", checkPhone);
  areaInput.addEventListener("blur", checkArea);
  tradeInput.addEventListener("change", checkTrade);
  detailsInput.addEventListener("blur", checkDetails);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var okName = checkName();
    var okEmail = checkEmail();
    var okPhone = checkPhone();
    var okArea = checkArea();
    var okTrade = checkTrade();
    var okDetails = checkDetails();

    if (okName && okEmail && okPhone && okArea && okTrade && okDetails) {
      var message = "طلب جديد من CraftsBorG" + "\n";
      message = message + "الاسم: " + nameInput.value.trim() + "\n";
      message = message + "الموبايل: " + phoneInput.value.trim() + "\n";
      if (emailInput.value.trim() !== "") {
        message = message + "الإيميل: " + emailInput.value.trim() + "\n";
      }
      message = message + "المنطقة: " + areaInput.value.trim() + "\n";
      message = message + "الحرفة: " + tradeInput.value + "\n";
      message = message + "التفاصيل: " + detailsInput.value.trim();

      whatsappLink.href = "https://wa.me/201224652817?text=" + encodeURIComponent(message);

      successBox.classList.add("show");
      successBox.scrollIntoView({ behavior: "smooth", block: "center" });

      form.reset();
    } else {
      successBox.classList.remove("show");
    }
  });
}
