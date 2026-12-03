(function () {
  "use strict";

  var body = document.body;
  var langBtn = document.getElementById("langBtn");
  var asLang = document.getElementById("asLang");
  var asPanel = document.getElementById("asPanel");
  var asLaunch = document.getElementById("asLaunch");
  var asBody = document.getElementById("asBody");
  var asFoot = document.getElementById("asFoot");
  var asClose = document.getElementById("asClose");

  document.getElementById("yr").textContent = new Date().getFullYear();

  var T = {
    en: {
      greet: "Welcome to AFAQ International, opposite Gate 14 of Alexandria Port. Three quick answers and I will prepare your trade request.",
      step1: "1. Which product or division?",
      step2: "2. How much do you need?",
      step3: "3. Which destination port?",
      placeholderQty: "e.g. 2 x 40ft containers, or 5 tons",
      placeholderProd: "Or type the product you need",
      placeholderPort: "e.g. Jeddah, Rotterdam, Alexandria",
      next: "Next",
      summary: "Your request",
      product: "Product",
      qty: "Quantity",
      port: "Destination",
      wa: "Send on WhatsApp",
      mail: "Email the trade desk",
      note: "A human from our trade desk replies within one business day.",
      restart: "Start again",
      opts: ["Agro exports (citrus, potatoes, onions)", "IQF frozen produce", "Textiles from China", "Industrial equipment"],
      me: "You",
      missing: "Please type an answer to continue."
    },
    ar: {
      greet: "أهلاً بك في آفاق الدولية، أمام بوابة 14 بميناء الإسكندرية. ثلاثة أسئلة سريعة وأجهّز لك طلب العرض.",
      step1: "1. ما المنتج أو القسم المطلوب؟",
      step2: "2. ما الكمية المطلوبة؟",
      step3: "3. ما ميناء الوصول؟",
      placeholderQty: "مثال: حاويتان 40 قدم أو 5 أطنان",
      placeholderProd: "أو اكتب المنتج المطلوب",
      placeholderPort: "مثال: جدة، روتردام، الإسكندرية",
      next: "التالي",
      summary: "طلبك",
      product: "المنتج",
      qty: "الكمية",
      port: "ميناء الوصول",
      wa: "أرسل على واتساب",
      mail: "أرسل بالبريد الإلكتروني",
      note: "يرد عليك أحد فريق مكتب التصدير خلال يوم عمل واحد.",
      restart: "ابدأ من جديد",
      opts: ["صادرات زراعية (موالح، بطاطس، بصل)", "خضار وفواكه مجمدة IQF", "أقمشة من الصين", "معدات صناعية"],
      me: "أنت",
      missing: "اكتب إجابة للمتابعة."
    }
  };

  function lang() { return body.getAttribute("data-lang") || "en"; }
  function t() { return T[lang()]; }

  function setLang(l) {
    body.setAttribute("data-lang", l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("afaq-lang", l); } catch (e) {}
    if (asPanel.classList.contains("open")) render();
  }

  var qLang = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
  if (qLang) setLang(qLang);
  try {
    var saved = localStorage.getItem("afaq-lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  } catch (e) {}

  if (langBtn) langBtn.addEventListener("click", function () { setLang(lang() === "en" ? "ar" : "en"); });
  if (asLang) asLang.addEventListener("click", function () { setLang(lang() === "en" ? "ar" : "en"); });

  /* ---------- assistant ---------- */
  var state = { step: 0, product: "", qty: "", port: "" };

  function openWidget() {
    asPanel.classList.add("open");
    asLaunch.style.display = "none";
    render();
  }
  function closeWidget() {
    asPanel.classList.remove("open");
    asLaunch.style.display = "";
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-open-widget]"), function (b) {
    b.addEventListener("click", openWidget);
  });
  if (asLaunch) asLaunch.addEventListener("click", openWidget);
  if (asClose) asClose.addEventListener("click", closeWidget);
  if (/[?&]widget=1/.test(location.search)) openWidget();
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeWidget(); });

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function render() {
    var L = t();
    var html = "";
    html += '<div class="as-msg">' + esc(L.greet) + "</div>";

    if (state.product) html += '<div class="as-msg me"><b>' + esc(L.me) + ":</b> " + esc(state.product) + "</div>";
    if (state.qty) html += '<div class="as-msg me"><b>' + esc(L.me) + ":</b> " + esc(state.qty) + "</div>";
    if (state.port) html += '<div class="as-msg me"><b>' + esc(L.me) + ":</b> " + esc(state.port) + "</div>";

    html += '<div class="as-progress"><i style="width:' + Math.round(((state.step + 1) / 3) * 100) + '%"></i></div>';

    if (state.step === 0) {
      html += '<p class="as-q">' + esc(L.step1) + "</p><div class=\"as-chips\">";
      L.opts.forEach(function (o, i) {
        html += '<button type="button" data-opt="' + i + '">' + esc(o) + "</button>";
      });
      html += "</div>";
      html += '<div class="as-input"><input id="asText" type="text" placeholder="' + esc(L.placeholderProd) + '"><button type="button" id="asNext">' + esc(L.next) + "</button></div>";
    } else if (state.step === 1) {
      html += '<p class="as-q">' + esc(L.step2) + "</p>";
      html += '<div class="as-input"><input id="asText" type="text" placeholder="' + esc(L.placeholderQty) + '"><button type="button" id="asNext">' + esc(L.next) + "</button></div>";
    } else if (state.step === 2) {
      html += '<p class="as-q">' + esc(L.step3) + "</p>";
      html += '<div class="as-input"><input id="asText" type="text" placeholder="' + esc(L.placeholderPort) + '"><button type="button" id="asNext">' + esc(L.next) + "</button></div>";
    } else {
      var lines = L.summary + "\n" + L.product + ": " + state.product + "\n" + L.qty + ": " + state.qty + "\n" + L.port + ": " + state.port;
      var waText = encodeURIComponent(lines);
      var mailBody = encodeURIComponent(lines);
      html += '<div class="as-summary"><b>' + esc(L.summary) + "</b>" +
        "<span>" + esc(L.product) + ": " + esc(state.product) + "</span>" +
        "<span>" + esc(L.qty) + ": " + esc(state.qty) + "</span>" +
        "<span>" + esc(L.port) + ": " + esc(state.port) + "</span></div>";
      html += '<div class="as-actions">' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/201050037420?text=' + waText + '">' + esc(L.wa) + "</a>" +
        '<a class="btn btn-ghost" href="mailto:info@afaq-egypt.com?subject=' + encodeURIComponent("Trade request") + "&body=" + mailBody + '">' + esc(L.mail) + "</a>" +
        '<button class="btn btn-ghost" type="button" id="asRestart">' + esc(L.restart) + "</button>" +
        "</div>";
      html += '<p class="as-note">' + esc(L.note) + "</p>";
    }

    asBody.innerHTML = html;

    var next = document.getElementById("asNext");
    if (next) next.addEventListener("click", advance);
    var input = document.getElementById("asText");
    if (input) input.addEventListener("keydown", function (e) { if (e.key === "Enter") advance(); });
    Array.prototype.forEach.call(asBody.querySelectorAll("[data-opt]"), function (b) {
      b.addEventListener("click", function () {
        state.product = L.opts[Number(b.getAttribute("data-opt"))];
        state.step = 1;
        render();
      });
    });
    var restart = document.getElementById("asRestart");
    if (restart) restart.addEventListener("click", function () {
      state = { step: 0, product: "", qty: "", port: "" };
      render();
    });
  }

  function advance() {
    var input = document.getElementById("asText");
    var v = input ? input.value.trim() : "";
    if (!v) { if (input) input.focus(); return; }
    if (state.step === 0) state.product = v;
    else if (state.step === 1) state.qty = v;
    else state.port = v;
    state.step = Math.min(state.step + 1, 3);
    render();
  }
})();
