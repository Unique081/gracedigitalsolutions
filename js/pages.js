(function () {
  var S = window.SITE;

  // Portfolio filter
  var chips = document.querySelectorAll(".filters button");
  chips.forEach(function (b) {
    b.addEventListener("click", function () {
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      document.querySelectorAll("article[data-cat]").forEach(function (el) {
        el.hidden = b.dataset.cat !== "all" && el.dataset.cat !== b.dataset.cat;
      });
    });
  });

  // Quote form: opens WhatsApp with the details filled in (Part 3 also saves it to the admin panel)
  var f = document.querySelector("[data-quote]");
  if (!f) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = Object.fromEntries(new FormData(f).entries());
    if (d.website) return; // spam trap
    var msg = "Hello " + S.name + ", I would like a quote.\nName: " + d.name + "\nPhone: " + d.phone +
      (d.email ? "\nEmail: " + d.email : "") + "\nService: " + d.service + "\nDetails: " + d.message;
    var done = function () {
      window.open("https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      f.reset();
      document.getElementById("form-ok").hidden = false;
    };
    if (S.saveLead) { S.saveLead(d).then(done, done); } else { done(); }
  });
})();
