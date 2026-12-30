import{Gn as e,Sn as t}from"./ei98sxvn.js";import{i as n,n as r}from"./ia04l5m7.js";function i(e,t){return e&&/^#[0-9a-fA-F]{3,8}$/.test(e)?e:t}function a(a,o,s){let c=i(o==null?void 0:o.bgTweak,`#F2EAD9`);return{html:`
    <div class="pk-intro" id="pkIntro" role="presentation" aria-label="${s.ariaLabel}">
      <div class="pk-wash" id="pkWash" aria-hidden="true"></div>
      <div class="pk-loading" id="pkLoading"><div class="love-loading-dot"></div></div>
      <canvas id="pkCanvas" class="pk-canvas" style="opacity:0"></canvas>
      <div class="pk-ui" id="pkUi">
        <p class="pk-title" id="pkTitle">${s.title}</p>
        <p class="pk-tap-hint" id="pkTapHint">Tap to begin</p>
      </div>
    </div>
    <style>
      .pk-intro {
        position:absolute; inset:0; overflow:hidden; background:${c};
        isolation:isolate; touch-action:manipulation;
        -webkit-tap-highlight-color:transparent; cursor:pointer;
        transition:background 1.2s ease-out;
      }
      .pk-wash {
        position:absolute; inset:0; z-index:0; pointer-events:none;
        background:
          radial-gradient(ellipse 76% 68% at 50% 44%, rgba(255,252,246,.58) 0%, transparent 70%),
          radial-gradient(ellipse 46% 40% at 82% 78%, rgba(176,205,172,.16) 0%, transparent 74%),
          radial-gradient(ellipse 54% 42% at 18% 80%, rgba(236,184,200,.12) 0%, transparent 72%),
          linear-gradient(165deg, rgba(255,253,248,.34) 0%, rgba(242,234,217,.15) 55%, rgba(218,205,222,.18) 100%);
        transition:opacity 1100ms ease-out;
      }
      .pk-intro.is-revealing .pk-wash { opacity:0; }
      .pk-loading {
        position:absolute; inset:0; z-index:5; display:flex;
        align-items:center; justify-content:center; background:${c};
      }
      .pk-canvas { position:absolute; inset:0; z-index:1; width:100%; height:100%; pointer-events:none; }
      .pk-ui {
        position:absolute; inset:0; z-index:2; display:flex; flex-direction:column;
        align-items:center; justify-content:center; gap:clamp(12px,3vh,24px); pointer-events:none;
      }
      .pk-title {
        margin:0; max-width:min(88vw,520px); font-family:'Dancing Script',cursive,Georgia,serif;
        font-size:clamp(28px,7vw,42px); font-weight:600; color:#1a1a1a; letter-spacing:.02em;
        text-align:center; text-shadow:0 1px 0 rgba(255,255,255,.7),0 10px 32px rgba(255,255,255,.45);
        opacity:0; transform:translate3d(0,10px,0);
        transition:opacity .8s ease-out,transform .8s cubic-bezier(.22,1,.36,1);
      }
      .pk-intro.is-ready .pk-title { opacity:.92; transform:translate3d(0,0,0); }
      .pk-intro.is-spewing .pk-title,.pk-intro.is-waiting .pk-title { opacity:0; transition-duration:.35s; }
      .pk-tap-hint {
        margin:0; font-family:'Dancing Script',cursive,serif; font-size:clamp(20px,5vw,26px);
        font-weight:600; color:#1a1a1a; letter-spacing:.03em; opacity:0;
        user-select:none; text-shadow:0 1px 12px rgba(255,255,255,.55); transition:opacity .35s ease-out;
      }
      .pk-intro.is-ready .pk-tap-hint { opacity:1; }
      .pk-intro.is-spewing .pk-tap-hint { opacity:0; }
      .pk-reveal-hint { position:absolute; bottom:14%; left:50%; transform:translateX(-50%); z-index:3; }
      @media (prefers-reduced-motion:reduce) {
        .pk-intro,.pk-title { transition:none; }
      }
    </style>
  `,setup:()=>new Promise(i=>{let a=!1,o=null,l=e=>{if(!a){a=!0;try{var t;o==null||o(),(t=document.getElementById(`pkIntro`))==null||t.remove()}catch{}i()}},u=document.getElementById(`pkIntro`),d=document.getElementById(`pkCanvas`),f=document.getElementById(`pkTapHint`);if(!u||!d||!f){l(`missing-elements`);return}t()&&(u.style.transition=`none`),u.style.background=c;let p=!1,m=null;e()||(m=setTimeout(()=>{p||l(`watchdog-20s`)},2e4));let h=document.getElementById(`pkLoading`);s.loadSources(1e4).then(e=>{if(e.length===0){l(`no-sources`);return}h==null||h.remove(),d.style.opacity=`1`,p=!0,m&&clearTimeout(m),u.classList.add(`is-ready`);let t=`idle`,i=document.createElement(`p`);i.className=`pk-tap-hint pk-reveal-hint`,i.textContent=`Tap to reveal`,i.style.opacity=`0`,u.appendChild(i);let c=()=>{if(t!==`idle`)return;t=`spewing`,u.classList.remove(`is-ready`),u.classList.add(`is-spewing`),f.style.transition=`opacity .2s ease-out`,f.style.opacity=`0`,d.style.zIndex=`3`;let c=s.runSpew({canvas:d,sources:e,onFilled:()=>{u.classList.remove(`is-spewing`),u.classList.add(`is-waiting`),i.style.transition=`opacity .6s ease-out`,i.style.opacity=`1`,r(u)}});o=c.abort;let p=async()=>{var e;c.getPhase()===`waiting`&&(u.removeEventListener(`click`,p),i.style.transition=`opacity .2s`,i.style.opacity=`0`,await n(u),!a&&(u.classList.add(`is-revealing`),u.style.setProperty(`background`,`transparent`,`important`),(e=u.parentElement)==null||e.style.setProperty(`background`,`transparent`,`important`),c.beginDrop()))};u.addEventListener(`click`,p),c.done.then(()=>l(`done`))},g=()=>{t===`idle`&&(u.removeEventListener(`click`,g),c())};u.addEventListener(`click`,g)}).catch(e=>{m&&clearTimeout(m),l(`async-error`)})})}}export{a as t};