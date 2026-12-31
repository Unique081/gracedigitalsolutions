(function () {
  var C = window.SUPABASE_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  if (!C.url || C.url.indexOf("YOUR-") === 0) {
    $("login").innerHTML = '<div class="card"><h2>Set up Supabase first</h2><p>Open js/supabase-config.js and paste your project URL and anon key. See SETUP.txt.</p></div>';
    return;
  }
  var db = window.supabase.createClient(C.url, C.anonKey);
  var SOCIALS = ["Instagram", "Facebook", "TikTok", "GitHub", "LinkedIn", "YouTube", "X"];
  var FIELDS = [
    ["Business and contact", [["name", "Business name"], ["tagline", "Tagline"], ["phone", "Phone (international, e.g. +2348138093266)"], ["whatsapp", "WhatsApp number (digits only, e.g. 2348138093266)"], ["schoolUrl", "School website link"]]],
    ["Header", [["logoUrl", "Logo", "image"]]],
    ["Home page banner", [["heroTitle", "Banner headline"], ["heroSub", "Banner text", "area"], ["heroImage", "Banner image", "image"]]],
    ["Footer", [["footerText", "Footer description", "area"]]],
    ["Social media links", SOCIALS.map(function (s) { return ["social_" + s, s + " link"]; })]
  ];
  var form = $("settings");
  function say(t) { var m = $("msg"); m.textContent = t; m.hidden = false; }

  // Resize big photos before upload so the free storage lasts
  function upload(file) {
    return new Promise(function (res, rej) {
      var type = file.type === "image/png" ? "image/png" : "image/jpeg";
      var img = new Image();
      img.onload = function () {
        var s = Math.min(1, 1600 / Math.max(img.width, img.height));
        var c = document.createElement("canvas"); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(function (blob) {
          var path = "site/" + Date.now() + (type === "image/png" ? ".png" : ".jpg");
          db.storage.from("media").upload(path, blob, { contentType: type, cacheControl: "31536000" }).then(function (r) {
            if (r.error) return rej(r.error);
            res(db.storage.from("media").getPublicUrl(path).data.publicUrl);
          });
        }, type, 0.82);
      };
      img.onerror = function () { rej(new Error("That file is not a supported image (use JPG, PNG or WebP).")); };
      img.src = URL.createObjectURL(file);
    });
  }

  FIELDS.forEach(function (g) {
    var fs = document.createElement("fieldset"); fs.innerHTML = "<legend>" + g[0] + "</legend>";
    g[1].forEach(function (f) {
      var l = document.createElement("label"); l.textContent = f[1];
      var i = document.createElement(f[2] === "area" ? "textarea" : "input"); i.name = f[0];
      if (f[2] === "area") i.rows = 3;
      l.appendChild(i);
      if (f[2] === "image") {
        i.placeholder = "Upload a file below, or paste an image link";
        var up = document.createElement("input"); up.type = "file"; up.accept = "image/png,image/jpeg,image/webp";
        up.addEventListener("change", function () {
          if (!up.files[0]) return;
          say("Uploading...");
          upload(up.files[0]).then(function (u) { i.value = u; say("Uploaded. Press Save changes to publish it."); }, function (e) { say("Upload failed: " + e.message); });
        });
        l.appendChild(up);
      }
      fs.appendChild(l);
    });
    form.insertBefore(fs, $("save"));
  });

  function fill() {
    db.from("site_settings").select("data").eq("id", 1).single().then(function (r) {
      var v = (r.data && r.data.data) || {};
      Object.keys(v).forEach(function (k) { if (form.elements[k] && typeof v[k] === "string") form.elements[k].value = v[k]; });
      (v.socials || []).forEach(function (s) { if (form.elements["social_" + s.name]) form.elements["social_" + s.name].value = s.url; });
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = {};
    FIELDS.forEach(function (g) { g[1].forEach(function (f) { if (f[0].indexOf("social_") !== 0) d[f[0]] = form.elements[f[0]].value.trim(); }); });
    d.whatsapp = d.whatsapp.replace(/\D/g, "");
    d.phoneLink = d.phone ? "+" + d.phone.replace(/\D/g, "") : "";
    d.socials = SOCIALS.map(function (s) { return { name: s, url: form.elements["social_" + s].value.trim() }; });
    db.from("site_settings").upsert({ id: 1, data: d }).then(function (r) { say(r.error ? "Could not save: " + r.error.message : "Saved. Your website is updated."); });
  });

  function show(on) { $("login").hidden = on; $("app").hidden = !on; if (on) fill(); }
  db.auth.getSession().then(function (r) { show(!!r.data.session); });
  $("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    db.auth.signInWithPassword({ email: $("email").value, password: $("password").value }).then(function (r) {
      if (r.error) $("login-msg").textContent = r.error.message; else show(true);
    });
  });
  $("logout").addEventListener("click", function () { db.auth.signOut().then(function () { show(false); }); });
})();
