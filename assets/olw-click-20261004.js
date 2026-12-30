(function () {
  function place(node) {
    if (!node || node.nodeType !== 1 || !node.classList || !node.classList.contains("gift-memory-modal")) return;
    var host = document.getElementById("our-little-world");
    var root = host && host.shadowRoot;
    if (!root || node.getRootNode() === root) return;
    root.appendChild(node);
  }
  function arm(target) {
    if (!target || target.__olwModalArm) return;
    target.__olwModalArm = true;
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        record.addedNodes.forEach(place);
      });
    }).observe(target, { childList: true });
  }
  function boot() {
    arm(document.body);
    document.querySelectorAll(".gift-memory-modal").forEach(place);
  }
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
