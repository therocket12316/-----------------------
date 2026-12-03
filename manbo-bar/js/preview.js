/* Manbo bar — preview of unsaved admin changes.
   Only active on index.html?preview=1, and only shows the draft saved on THIS device by admin.html.
   Normal visitors never see it. */
(function () {
  "use strict";
  if (!/[?&]preview=1\b/.test(location.search)) return;
  let ok = false;
  try {
    const d = JSON.parse(localStorage.getItem("manbo-admin-draft") || "null");
    if (d && d.data) { window.MANBO = d.data; ok = true; }
  } catch (e) { /* no draft */ }
  document.addEventListener("DOMContentLoaded", function () {
    const bar = document.createElement("div");
    bar.setAttribute("role", "status");
    bar.style.cssText = "position:fixed;bottom:0;inset-inline:0;z-index:9999;background:#ffcf6e;color:#120b02;" +
      "font:700 15px/1.4 system-ui,sans-serif;text-align:center;padding:10px 12px;";
    bar.textContent = ok
      ? "תצוגה מקדימה: השינויים עוד לא באתר · Preview: changes are not live yet"
      : "תצוגה מקדימה: אין טיוטה, זו הגרסה שבאתר · Preview: no draft, this is the live version";
    document.body.appendChild(bar);
  });
})();
