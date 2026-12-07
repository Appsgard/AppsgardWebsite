/* SquadMaster — lien direct vers le binaire de la dernière release GitHub.
   Sans réponse de l'API, le bouton pointe vers /releases/latest (comportement historique). */
(function () {
  "use strict";
  var btn = document.getElementById("btn-download");
  var tagEl = document.getElementById("release-tag");
  if (!btn || !window.fetch) return;
  var label = btn.getAttribute("data-label") || "Télécharger";
  fetch("https://api.github.com/repos/Leidvor/SquadMaster/releases/latest", {
    headers: { Accept: "application/vnd.github+json" },
    referrerPolicy: "no-referrer",
  })
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (data) {
      if (!data) return;
      if (data.tag_name && tagEl) tagEl.textContent = "(" + data.tag_name + ")";
      var assets = data.assets || [];
      var pick =
        assets.find(function (a) {
          return /\.(exe|zip)$/i.test(a.name) && /win|windows|x64|portable/i.test(a.name);
        }) ||
        assets.find(function (a) {
          return /\.(exe|zip)$/i.test(a.name);
        });
      if (pick && /^https:\/\/github\.com\//.test(pick.browser_download_url)) {
        btn.href = pick.browser_download_url;
        btn.textContent = label + " " + pick.name;
      }
    })
    .catch(function () {});
})();
