(function () {
  const HEART_KINDS = ["fill", "empty", "outline"];
  /* The live preview is the gift as it will arrive: it gets no hearts. A tap
     there is the sender playing the gift (the fireworks sky, a PIN key, a
     hold), and nine hearts over it cost the preview frames and left residue
     behind (owner, 2026-09-30). */
  const LIVE_PREVIEW = ".step-live-preview__stage, .surface-live-preview, .desk-stage-frame, .template-fullscreen-preview__panel";
  /* A gift shown inside Create's live preview (its page sits in a frame under one of LIVE_PREVIEW) is the gift as it will
     arrive: no hearts in it or in its own frames (11-29, Redmi Chrome: hearts popping in the Code intro on every tap held
     Create's step preview at 33 ms a frame; without them 16.7). */
  function inLivePreview() {
    try { let w = window; while (w && w !== w.parent) { const fe = w.frameElement; if (!fe) return false; if (fe.closest && fe.closest(LIVE_PREVIEW)) return true; w = w.parent; } }
    catch { /* cross-origin parent: not Create's preview */ }
    return false;
  }
  if (inLivePreview()) return;
  function previewHolds(doc) {
    try { if ((window.top || window).document.documentElement.hasAttribute("data-shell-hold")) return true; } catch { /* cross-origin top */ }
    return doc.documentElement.hasAttribute("data-shell-hold");
  }
  // Built at runtime, not written as a literal path: this CSS is also injected
  // into same-origin surface iframes (templates/misc-screen-02/index.html),
  // where a relative "./assets/..." would resolve under the iframe directory
  // and 404. A leading-slash literal would instead be claimed by the
  // runtime-media rewrite and demanded from R2, where these never ship.
  const CURSOR_BASE = self.location.origin + "/assets/cursor/";
  const HEART_CURSOR_CSS = `
html,body{cursor:url("${CURSOR_BASE}heart-outline.svg") 12 20,auto!important}
html :is(a,button,[role="button"],[role="tab"],label,summary,select):not(:is(.step-live-preview__stage,.surface-live-preview,.desk-stage-frame,.template-fullscreen-preview__panel) *){cursor:url("${CURSOR_BASE}heart-fill.svg") 12 20,pointer!important}
html :is(input,textarea,[contenteditable="true"]):not(:is(.step-live-preview__stage,.surface-live-preview,.desk-stage-frame,.template-fullscreen-preview__panel) *){cursor:url("${CURSOR_BASE}heart-empty.svg") 12 20,text!important}
.fw-heart-layer{position:fixed;inset:0;z-index:2147483000;pointer-events:none}
.fw-heart-pop{position:fixed;width:var(--size);height:var(--size);margin:calc(var(--size) / -2) 0 0 calc(var(--size) / -2);pointer-events:none;background:center/contain no-repeat;filter:drop-shadow(0 5px 8px rgba(119,38,68,.3));animation:fw-heart-pop var(--duration) cubic-bezier(0.16,1,0.3,1) var(--delay) forwards}
.fw-heart-pop-fill{background-image:url("${CURSOR_BASE}heart-fill.svg")}
.fw-heart-pop-empty{background-image:url("${CURSOR_BASE}heart-empty.svg")}
.fw-heart-pop-outline{background-image:url("${CURSOR_BASE}heart-outline.svg")}
@keyframes fw-heart-pop{0%{transform:translate(0,0) rotate(0) scale(.24);opacity:0}18%{transform:translate(calc(var(--dx) * .12),calc(var(--dy) * .08)) rotate(calc(var(--rot) * .08)) scale(1.22);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--rot)) scale(.82);opacity:0}}
@media (prefers-reduced-motion:reduce){.fw-heart-pop{animation-duration:180ms;filter:none}}
:is(.step-live-preview__stage,.surface-live-preview,.desk-stage-frame,.template-fullscreen-preview__panel){cursor:default}
`;

  function heartLayer(doc) {
    let layer = doc.getElementById("fw-heart-layer");
    if (layer) return layer;
    layer = doc.createElement("div");
    layer.id = "fw-heart-layer";
    layer.className = "fw-heart-layer";
    layer.setAttribute("aria-hidden", "true");
    (doc.body || doc.documentElement).appendChild(layer);
    return layer;
  }

  function burstHearts(doc, x, y) {
    if (!doc?.body) return;
    const layer = heartLayer(doc);
    const reduced = doc.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const count = reduced ? 1 : 9;
    while (layer.childElementCount > 45) layer.firstElementChild?.remove();
    for (let index = 0; index < count; index += 1) {
      const pop = doc.createElement("i");
      pop.className = `fw-heart-pop fw-heart-pop-${HEART_KINDS[index % HEART_KINDS.length]}`;
      pop.style.left = `${x}px`;
      pop.style.top = `${y}px`;
      const centerBloom = index === 0;
      const spread = count > 1 ? (index / (count - 1) - 0.5) * 112 : 0;
      pop.style.setProperty("--size", `${centerBloom ? 34 : 18 + Math.random() * 11}px`);
      pop.style.setProperty("--dx", `${reduced ? 0 : spread + (Math.random() - 0.5) * 22}px`);
      pop.style.setProperty("--dy", `${reduced ? 0 : centerBloom ? -42 : -58 - Math.random() * 62}px`);
      pop.style.setProperty("--rot", `${reduced ? 0 : (Math.random() - 0.5) * 72}deg`);
      pop.style.setProperty("--delay", `${reduced ? 0 : index * 10}ms`);
      pop.style.setProperty("--duration", `${reduced ? 180 : 410 + Math.random() * 80}ms`);
      layer.appendChild(pop);
      pop.addEventListener("animationend", () => pop.remove());
      /* A paused animation never ends (the shell holds CSS still while a
         preview plays), so a pop caught mid-flight stayed on screen. */
      doc.defaultView?.setTimeout(() => pop.remove(), (reduced ? 180 : 500) + index * 10 + 250);
    }
  }

  function paintHeartCursor(doc) {
    if (!doc?.head || doc.getElementById("fw-heart-cursor")) return;
    const style = doc.createElement("style");
    style.id = "fw-heart-cursor";
    style.textContent = HEART_CURSOR_CSS;
    doc.head.appendChild(style);
  }

  function heartDocumentReady(doc) {
    if (!doc?.documentElement || !doc.head || !doc.body || doc.readyState === "loading") return false;
    // The archived Next document owns its initial HTML. Its explicit ready
    // signal is published only after root and deferred hydration complete.
    const replica = doc.defaultView?.__fwLiveReplica === true
      || doc.documentElement.getAttribute("data-dpl-id") === "dpl_CE9ZgQdTHz6ETZXNEKgzARBAY8eu";
    return !replica || doc.defaultView?.__fwReplicaHydrated === true;
  }

  const heartFrameBindings = new WeakMap();
  function watchHeartFrame(frame) {
    let state = heartFrameBindings.get(frame);
    if (state) { state.attach(); return; }
    state = { timer: 0, document: null, attempts: 0, attach: null, detachReady: null };
    const attach = () => {
      window.clearTimeout(state.timer);
      state.timer = 0;
      if (frame.isConnected === false || !canAttachHeartFrame(frame)) return;
      let doc;
      try { doc = frame.contentDocument; } catch { return; }
      if (!doc) return;
      if (state.document !== doc) {
        state.detachReady?.();
        state.document = doc; state.attempts = 0;
        const onReady = () => {
          if (frame.isConnected === false || !canAttachHeartFrame(frame)) return;
          try { if (frame.contentDocument !== doc) return; } catch { return; }
          state.attempts = 0; attach();
        };
        doc.addEventListener("fw-replica-hydrated", onReady);
        state.detachReady = () => doc.removeEventListener("fw-replica-hydrated", onReady);
      }
      if (heartDocumentReady(doc)) { bindHeartClicksOn(doc); return; }
      // A deadline stops decorative work; it never forces hydration-ready.
      if (state.attempts++ >= 400) return;
      state.timer = window.setTimeout(() => {
        if (frame.isConnected === false || !canAttachHeartFrame(frame)) return;
        try { if (frame.contentDocument !== doc) return; } catch { return; }
        attach();
      }, 25);
    };
    state.attach = attach;
    heartFrameBindings.set(frame, state);
    frame.addEventListener("load", () => { state.attempts = 0; attach(); });
    attach();
  }

  function bindHeartClicksOn(doc) {
    if (!heartDocumentReady(doc)) return;
    if (!doc || doc.documentElement?.dataset.fwHearts === "1") return;
    doc.documentElement.dataset.fwHearts = "1";
    paintHeartCursor(doc);
    doc.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 && event.pointerType !== "touch") return;
      // Drag surfaces (e.g. the Bouquet Recipe table) opt out per element.
      if (event.target?.closest?.('[data-fw-hearts="off"]')) return;
      if (event.target?.closest?.(LIVE_PREVIEW) || previewHolds(doc)) return;
      burstHearts(doc, event.clientX, event.clientY);
    }, true);
  }

  function canAttachHeartFrame(frame) {
    // A frame inside the live preview is the gift itself.
    if (frame.closest?.(LIVE_PREVIEW)) return false;
    // Sandboxed documents without allow-same-origin have an opaque origin,
    // even when src is a local URL. Never probe their document.
    if (frame.hasAttribute("sandbox") && !frame.sandbox.contains("allow-same-origin")) return false;
    if (frame.hasAttribute("srcdoc")) return true;
    const src = (frame.getAttribute("src") || "").trim();
    if (!src || src === "about:blank" || src.startsWith("about:blank#")) return true;
    try { return new URL(src, document.baseURI).origin === location.origin; }
    catch { return false; }
  }

  function watchHeartFrames() {
    document.querySelectorAll("iframe").forEach(watchHeartFrame);
  }

  function bindHeartCursor() {
    bindHeartClicksOn(document);
    watchHeartFrames();
    const observer = new MutationObserver((records) => {
      const addedFrame = records.some((record) => [...record.addedNodes].some((node) => (
        node.nodeType === 1 && (node.tagName === "IFRAME" || node.querySelector?.("iframe"))
      )));
      if (addedFrame) watchHeartFrames();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  document.addEventListener("fw-replica-hydrated", () => bindHeartClicksOn(document));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bindHeartCursor, { once: true });
  else bindHeartCursor();
}());
