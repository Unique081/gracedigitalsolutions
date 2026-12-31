(function () {
  var S = window.SITE;
  var page = location.pathname.split("/").pop() || "index.html";
  var link = function (n) {
    return '<a href="' + n[1] + '"' + (n[1] === page ? ' aria-current="page"' : "") + ">" + n[0] + "</a>";
  };


  var ICONS = {
    Instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    Facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    TikTok: '<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',
    GitHub: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    LinkedIn: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    YouTube: '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><path d="M9.75 15.02l5.75-3.27-5.75-3.27z"/>',
    X: '<path d="M4 4l16 16M20 4L4 20"/>',
    WhatsApp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>'
  };
  var social = function () {
    var list = (S.socials || []).filter(function (x) { return x.url; });
    if (S.whatsapp) list.push({ name: "WhatsApp", url: "https://wa.me/" + S.whatsapp });
    return '<div class="social">' + list.map(function (x) {
      return '<a href="' + x.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + x.name + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[x.name] || "") + "</svg></a>";
    }).join("") + "</div>";
  };

  function renderChrome() {
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="topbar"><div class="wrap"><a href="tel:' + S.phoneLink + '">Call us: ' + S.phone + '</a>' + social() + '</div></div>' +
      '<div class="bar wrap">' +
      '<a class="brand" href="index.html"><img src="' + (S.logoUrl || "images/logo/logo.svg") + '" alt="" width="40" height="40"><span>' + S.name + "</span></a>" +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span></button>' +
      '<nav id="nav" class="nav">' + S.nav.map(link).join("") +
      '<a class="btn btn-sm" href="' + S.quoteUrl + '">Get a Quote</a></nav></div>';

    var btn = header.querySelector(".menu-btn");
    btn.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<div class="wrap foot">' +
      '<div><a class="brand" href="index.html"><img src="' + (S.logoUrl || "images/logo/logo.svg") + '" alt="" width="40" height="40"><span>' + S.name + "</span></a>" +
      "<p>" + (S.footerText || (S.tagline + ". Websites, apps, design, video and automation for businesses, schools and organisations.")) + "</p></div>" +
      "<div><h3>Explore</h3>" + S.nav.map(link).join("") + "</div>" +
      "<div><h3>Get in touch</h3>" +
      '<a href="tel:' + S.phoneLink + '">' + S.phone + "</a>" +
      '<a href="https://wa.me/' + S.whatsapp + '">WhatsApp us</a>' +
      '<a href="' + S.quoteUrl + '">Request a quote</a>' +
      '<a href="' + S.schoolUrl + '">' + S.schoolName + "</a>" +
      '<h3 style="margin-top:1rem">Follow us</h3>' + social() + "</div></div>" +
      '<p class="copy wrap">&copy; ' + new Date().getFullYear() + " " + S.name + ". All rights reserved.</p>";
  }

  // Sticky call-to-action bar for phones
  var old = document.querySelector(".mobile-cta"); if (old) old.remove();
  var bar = document.createElement("div");
  bar.className = "mobile-cta";
  bar.innerHTML =
    '<a href="tel:' + S.phoneLink + '">Call</a>' +
    '<a href="https://wa.me/' + S.whatsapp + '">WhatsApp</a>' +
    '<a class="hot" href="' + S.quoteUrl + '">Get a Quote</a>';
  document.body.appendChild(bar);

  }
  renderChrome();
  window.SITE_RENDER = renderChrome;

  // Fade-in on scroll
  var items = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Hook for the school link in the page body
  document.querySelectorAll("[data-school-link]").forEach(function (a) { a.href = S.schoolUrl; });
})();
