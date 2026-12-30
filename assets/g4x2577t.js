import{E as e}from"./magqhlmq.js";var t=e({SCIENCE_LAB_BACKDROP:()=>n,SCIENCE_LAB_BG_SRC:()=>a,SCIENCE_LAB_CORRECT_TILES:()=>c,SCIENCE_LAB_LEGEND_SRC:()=>s,SCIENCE_LAB_TILE_SRC:()=>o,SCIENCE_LAB_TOKEN:()=>r,flashScienceLabError:()=>p,renderScienceLabCaptchaHtml:()=>u,renderScienceLabSceneHtml:()=>d,scienceLabLockCss:()=>f,scienceLabWarmupAssets:()=>l,setupScienceLab:()=>h}),n=`#006CF1`,r=`20260823-science-lab-v2`,i=`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/lock/science-lab`,a=`${i}/bg.webp?v=${r}`,o=e=>`${i}/tile-${e}.webp?v=${r}`,s=`${i}/legend-mushroom.webp?v=${r}`,c=[1,4,7];function l(){return[a,s,...Array.from({length:9},(e,t)=>o(t))]}function u(e){let t=e.subject.toUpperCase(),n=e.esc((e.eyebrow??`SELECT ALL SQUARES WITH`).toUpperCase()),r=e.tileSrc??o,i=Array.from({length:9},(e,t)=>`<button class="slab-tile" type="button" data-idx="${t}" aria-pressed="false" aria-label="Square ${t+1}"><img src="${r(t)}" alt="" draggable="false" /><span class="slab-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><circle cx="12" cy="12" r="11" fill="#FCC643"/><path d="M7 12.5 L10.5 16 L17 8.5" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>`).join(``);return`<div class="slab-card slab-card-compact" role="group">
    <header class="slab-header">
      <p class="slab-eyebrow">${n}</p>
      <h3 class="slab-subject slab-subject-compact">${e.esc(t)}</h3>
      <div class="slab-legend" aria-label="Example icon to match">
        <img src="${e.legendSrc}" alt="" draggable="false" />
        <span class="slab-legend-copy">match this sticker</span>
      </div>
    </header>
    <div class="slab-grid" id="science-lab-grid">${i}</div>
    <footer class="slab-footer">
      <button class="slab-hint" id="science-lab-hint" type="button">Hint</button>
      <button class="slab-refresh" id="science-lab-refresh" type="button">Clear</button>
      <button class="slab-verify" id="science-lab-verify" type="button">VERIFY</button>
    </footer>
    <p class="slab-status" id="science-lab-status" aria-live="polite"></p>
  </div>`}function d(e){let t=(e.subject??`MUSHROOMS`).toUpperCase(),n=Array.from({length:9},(e,t)=>`<button class="slab-tile" type="button" data-idx="${t}" aria-pressed="false" aria-label="Square ${t+1}"><img src="${o(t)}" alt="" draggable="false" /><span class="slab-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><circle cx="12" cy="12" r="11" fill="#FCC643"/><path d="M7 12.5 L10.5 16 L17 8.5" stroke="#111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>`).join(``);return`<div class="science-lab-scene" aria-label="${e.esc(e.caption)}">
    <div class="slab-card" role="group">
      <header class="slab-header">
        <p class="slab-eyebrow">SELECT ALL SQUARES WITH</p>
        <h2 class="slab-subject">${e.esc(t)}</h2>
        <div class="slab-legend" aria-label="Example icon to match">
          <img src="${s}" alt="" draggable="false" />
          <span class="slab-legend-copy">match this sticker</span>
        </div>
        <p class="slab-sub">tap every match, then verify</p>
      </header>
      <div class="slab-grid" id="science-lab-grid">${n}</div>
      <footer class="slab-footer">
        <button class="slab-hint" id="science-lab-hint" type="button">Hint</button>
        <button class="slab-refresh" id="science-lab-refresh" type="button">Clear</button>
        <button class="slab-verify" id="science-lab-verify" type="button">VERIFY</button>
      </footer>
      <p class="slab-status" id="science-lab-status" aria-live="polite"></p>
    </div>
  </div>`}function f(e){return`
      .lock-root-science-lab{background:${n}}
      .lock-root-science-lab .lock-scroll,.lock-root-science-lab .lock-scroll-frame{background:transparent}
      .lock-root-science-lab .lock-bg{opacity:1!important;background:url('${a}') center/cover no-repeat,${n};image-rendering:pixelated}
      .lock-root-science-lab .lock-bg,.lock-root-science-lab .lock-bg-veil{display:none!important}
      .lock-root-science-lab .lock-scroll,.lock-root-science-lab .lock-scroll-frame,.lock-root-science-lab .lock-card,.lock-root-science-lab .lock-card-inner{height:100%;min-height:100dvh;max-height:none}
      .lock-root-science-lab .lock-scroll-frame{align-items:stretch!important;justify-content:stretch!important}
      .lock-root-science-lab .science-lab-journey{min-height:100dvh}
      .lock-root-science-lab .lock-bg-veil,.lock-root-science-lab .lock-edges{display:none!important}
      .lock-root-science-lab .lock-card{background:transparent!important;box-shadow:none!important;max-width:none;width:100%;height:100%}
      .lock-root-science-lab .lock-card::before{display:none}
      .lock-root-science-lab .lock-card-inner,.lock-root-science-lab .lock-scroll-frame{padding:0;height:100%;display:flex;align-items:stretch;justify-content:stretch;max-width:none;width:100%}
      .science-lab-scene{width:min(100%,420px);min-height:min(100dvh,860px);margin:0 auto;display:flex;align-items:center;justify-content:center;padding:20px 16px;box-sizing:border-box}
      .slab-card{width:min(100%,340px);background:#0a3d8f;border:4px solid #000;box-shadow:8px 8px 0 #000;font-family:"Press Start 2P","Courier New",monospace}
      .lock-root-science-lab.lock-slab-error .slab-card{animation:slabShake 420ms ease}
      @keyframes slabShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
      .slab-header{background:#006CF1;color:#FCC643;padding:14px 12px;border-bottom:4px solid #000;text-align:center}
      .slab-eyebrow{margin:0;font-size:8px;line-height:1.6}
      .slab-subject{margin:8px 0 10px;font-size:22px;color:#F9F6E5;text-shadow:3px 3px 0 #000}
      .slab-legend{display:inline-flex;align-items:center;gap:10px;margin:0 auto 10px;padding:6px 10px;border:3px solid #000;background:#0a3d8f;box-shadow:3px 3px 0 #000}
      .slab-legend img{width:44px;height:44px;object-fit:contain;image-rendering:pixelated;display:block;background:#006CF1}
      .slab-legend-copy{font-size:7px;line-height:1.5;color:#F9F6E5;text-align:left}
      .slab-sub{margin:0;font-size:7px;color:#FCC643}
      .slab-grid{display:grid;grid-template-columns:repeat(3,1fr);background:#111}
      .slab-tile{position:relative;aspect-ratio:1;border:2px solid #000;padding:0;background:#006CF1;cursor:pointer;overflow:hidden}
      .slab-tile img{width:100%;height:100%;object-fit:cover;image-rendering:pixelated;display:block}
      .slab-check{position:absolute;inset:0;display:grid;place-items:center;background:rgba(0,108,241,.55);opacity:0;transition:opacity .12s}
      .slab-tile[aria-pressed=true] .slab-check{opacity:1}
      .slab-tile.slab-tile-hint{animation:slabHintPulse 900ms ease 2;z-index:1}
      @keyframes slabHintPulse{0%,100%{box-shadow:inset 0 0 0 0 #FCC643}50%{box-shadow:inset 0 0 0 4px #FCC643,0 0 0 3px #FCC643}}
      .slab-footer{display:flex;gap:8px;padding:12px;border-top:4px solid #000;background:#0a3d8f}
      .slab-hint,.slab-refresh,.slab-verify{flex:1;min-height:44px;border:3px solid #000;font-family:inherit;font-size:9px;cursor:pointer;box-shadow:3px 3px 0 #000}
      .slab-hint{background:#006CF1;color:#F9F6E5}
      .slab-refresh{background:#F9F6E5;color:#111}
      .slab-verify{background:#FCC643;color:#111;font-weight:700}
      .slab-verify:disabled{opacity:.55;cursor:default}
      .slab-status{margin:0;max-height:0;overflow:hidden;padding:0 12px;font-size:8px;color:#F9F6E5;transition:max-height .16s,padding .16s}
      .slab-status.slab-status-visible{max-height:56px;padding:0 12px 12px}
      .slab-status-error{color:#ff8a78}
      .slab-status-ok{color:#b8e0c8}
      .slab-card-compact{width:100%}
      .slab-subject-compact{font-size:16px;margin:6px 0 8px}`}function p(e){let t=e instanceof HTMLElement&&e.classList.contains(`lock-root`)?e:e.querySelector(`.lock-root`);t&&(t.classList.remove(`lock-slab-error`),t.offsetWidth,t.classList.add(`lock-slab-error`),window.setTimeout(()=>t.classList.remove(`lock-slab-error`),450))}function m(e,t){return e.size===t.length&&t.every(t=>e.has(t))}function h(e,t){let n=e.querySelector(`#science-lab-grid`),r=e.querySelector(`#science-lab-verify`),i=e.querySelector(`#science-lab-refresh`),a=e.querySelector(`#science-lab-hint`),o=e.querySelector(`#science-lab-status`);if(!n||!r)return()=>{};let s=t.correctTiles??c,l=(t.subject??`MUSHROOMS`).toLowerCase(),u=Array.from(n.querySelectorAll(`.slab-tile`)),d=new Set,f=!1,h=!1,g=0,_=(e,t=``)=>{o&&(o.textContent=e,o.classList.toggle(`slab-status-visible`,!!e),o.classList.toggle(`slab-status-error`,t===`error`),o.classList.toggle(`slab-status-ok`,t===`ok`))},v=()=>{for(let e of u){let t=Number(e.dataset.idx);e.setAttribute(`aria-pressed`,d.has(t)?`true`:`false`)}},y=()=>{let e=s.filter(e=>!d.has(e));if(!e.length){_(`You already picked every ${l} square.`),window.setTimeout(()=>_(``),1200);return}let t=e[g%e.length];g+=1;let n=u.find(e=>Number(e.dataset.idx)===t);n&&(n.classList.remove(`slab-tile-hint`),n.offsetWidth,n.classList.add(`slab-tile-hint`),window.setTimeout(()=>n.classList.remove(`slab-tile-hint`),1900),_(`Look for the glowing square.`),window.setTimeout(()=>_(``),1400))},b=e=>{if(f||t.isLocked())return;if(!h){var n;h=!0,(n=t.onFirstInteraction)==null||n.call(t)}let r=Number(e.dataset.idx);Number.isNaN(r)||(d.has(r)?d.delete(r):d.add(r),v(),_(``))};r.addEventListener(`click`,()=>{if(!(f||t.isLocked())){if(!h){var n;h=!0,(n=t.onFirstInteraction)==null||n.call(t)}if(m(d,s)){f=!0,r.disabled=!0,a==null||a.setAttribute(`disabled`,`true`),_(`Check cleared — continuing…`,`ok`),t.onVerified();return}p(e),_(`Not quite — only tap squares that match the ${l} above.`,`error`),window.setTimeout(()=>{f||(d.clear(),v(),_(``))},900)}}),a==null||a.addEventListener(`click`,()=>{if(!(f||t.isLocked())){if(!h){var e;h=!0,(e=t.onFirstInteraction)==null||e.call(t)}y()}});for(let e of u)e.addEventListener(`click`,()=>b(e));return i==null||i.addEventListener(`click`,()=>{f||t.isLocked()||(d.clear(),v(),_(`Selection cleared.`),window.setTimeout(()=>_(``),1100))}),_(t.initialHint??`Tap every square that shows a ${l}, then verify.`),()=>{f=!0}}export{t as a,u as i,s as n,h as o,o as r,a as t};