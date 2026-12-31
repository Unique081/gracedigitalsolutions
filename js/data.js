(function () {
  var C = window.SUPABASE_CONFIG || {};
  if (!C.url || C.url.indexOf("YOUR-") === 0 || !window.supabase) return; // site works without a database
  var db = window.supabase.createClient(C.url, C.anonKey);
  var S = window.SITE;

  // Quote requests are saved for the admin inbox
  S.saveLead = function (d) {
    return db.from("leads").insert({ name: d.name, phone: d.phone, email: d.email || null, service: d.service, message: d.message });
  };

  // Admin-edited settings
  db.from("site_settings").select("data").eq("id", 1).single().then(function (r) {
    var v = r.data && r.data.data;
    if (!v) return;
    Object.keys(v).forEach(function (k) { if (v[k] !== "" && v[k] != null) S[k] = v[k]; });
    if (window.SITE_RENDER) window.SITE_RENDER();
    document.querySelectorAll("[data-text]").forEach(function (el) { if (v[el.dataset.text]) el.textContent = v[el.dataset.text]; });
    document.querySelectorAll("[data-call]").forEach(function (a) { a.textContent = "Call " + S.phone; });
    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) { a.href = "tel:" + S.phoneLink; });
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) { a.href = a.href.replace(/wa\.me\/\d+/, "wa.me/" + S.whatsapp); });
    var hero = document.querySelector(".hero");
    if (hero && v.heroImage) hero.style.background = 'linear-gradient(135deg, rgba(38,16,77,.93), rgba(109,40,217,.82)), url("' + v.heroImage + '") center / cover, #4c1d95';
  });

  // Portfolio projects
  var grid = document.getElementById("work-grid");
  if (grid) {
    var q = db.from("projects").select("*").eq("published", true).order("sort").order("created_at", { ascending: false });
    if (grid.dataset.limit) q = q.limit(Number(grid.dataset.limit));
    q.then(function (r) {
      if (!r.data || !r.data.length) return;
      grid.innerHTML = "";
      r.data.forEach(function (p) {
        var a = document.createElement("article"); a.className = "card"; a.dataset.cat = p.category || "";
        var t = document.createElement("div"); t.className = "thumb";
        if (p.image_url) { var i = document.createElement("img"); i.src = p.image_url; i.alt = p.title; i.loading = "lazy"; t.appendChild(i); }
        var h = document.createElement("h3"); h.textContent = p.title;
        var d = document.createElement("p"); d.textContent = p.description || "";
        a.append(t, h, d);
        if (/^https?:\/\//.test(p.link_url || "")) {
          var l = document.createElement("a"); l.className = "more"; l.href = p.link_url; l.target = "_blank"; l.rel = "noopener"; l.textContent = "View project \u2192"; a.appendChild(l);
        }
        grid.appendChild(a);
      });
    });
  }
})();
