const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/kreca6k1.js","assets/magqhlmq.js","assets/lzyvr030.css","assets/pba6ri9e.js","assets/jw66giy5.js","assets/k3w76rq0.js","assets/l9bjfus7.js","assets/jgrmkl0r.js","assets/nok3k2i7.js","assets/ihtdbni4.js","assets/dlasjfsa.js","assets/j6m1342j.js","assets/chui21cy.js","assets/f26dec3l.js","assets/i6bmptea.js","assets/mjv299z6.js","assets/oskr97o1.js","assets/bouzjyuv.js","assets/mqjpd9mv.js","assets/gzara08t.js","assets/ei98sxvn.js","assets/72c2o2ae.js","assets/me6gs3s8.js","assets/i1q41cio.js","assets/jrrzs8tc.js","assets/m1n5uwg7.js","assets/f7h68rfy.js","assets/jmtdzauu.js","assets/nuts6vcv.js","assets/kc8dvz4v.js","assets/n818et5w.js","assets/neb98532.js","assets/he3hk67n.js","assets/0hfvl1vz.js","assets/es4o1isw.js","assets/e7k7ggnk.js","assets/krsqw3lj.js","assets/kfm7q3qf.js","assets/n9zjx7gj.js","assets/ox9y169z.js","assets/m52quxe4.js","assets/hi9riqec.js","assets/b1mpjkss.js","assets/jri3d3ih.js","assets/kzv4pn5b.js","assets/ok8qj123.js","assets/mfypfg7a.js","assets/nti2ew78.js","assets/ixqrr1m4.js","assets/mefb5gb6.js","assets/dm1bmyp9.js","assets/i7ik6brs.js","assets/kax0d0ox.js","assets/mcveoceg.js","assets/o40ka45l.css","assets/b1mfzpta.js","assets/ebbzzgtc.js"])))=>i.map(i=>d[i]);
import{C as e,E as t,O as n,S as r}from"./magqhlmq.js";import{a as i}from"./mqjpd9mv.js";import{r as a}from"./j6m1342j.js";import{c as o}from"./m52quxe4.js";import{i as s,o as c}from"./i6bmptea.js";import{a as l,p as u}from"./dlasjfsa.js";import{n as d,t as f,u as p}from"./mjv299z6.js";import{n as m}from"./i7ik6brs.js";e(),s();var h=new WeakMap;async function g(e){let t=e.querySelector(`.gvp-player`);if(!t)return!1;h.has(t)||T(e);let n=h.get(t);return n?(await n(),!0):!1}function _(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function v(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function y(e){return e.replace(/[^A-Za-z0-9_-]/g,``).slice(0,64)||`giftVoicePlayer`}function b(e,t,n,r){return Number.isFinite(e)?Math.max(n,Math.min(r,e)):t}function x(e){let t=[22,34,18,42,28,50,30,38,24,46,32,20,40,26,36,18,30,44,24,34,20,38],n=Math.round(Math.max(0,Math.min(1,e))*t.length);return t.map((e,t)=>`<span class="gvp-wave-bar${t<n?` is-active`:``}" style="height:${e}%"></span>`).join(``)}function S(e){if(!e)return 18;let t=e.trim().split(`:`).map(e=>Number(e));return t.some(e=>!Number.isFinite(e)||e<0)?18:t.length===2?Math.max(1,Math.round(t[0]*60+t[1])):t.length===3?Math.max(1,Math.round(t[0]*3600+t[1]*60+t[2])):Math.max(1,Math.round(t[0]||18))}function ee(e){let t=Math.max(0,Math.round(e)),n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`}function C(e={}){let{id:t=`giftVoicePlayer`,title:n=c(`voice.title`),subtitle:r=c(`voice.subtitle`),durationLabel:i=`0:18`,progress:a=.36,audioUrl:o,audioFallbackUrl:s,audioFallbackUrls:l,x:u=32,y:f=32,w:p=328,h:m=82,editable:h=!1,variant:g=`glass`}=e,S=y(t),ee=b(u,32,-2e3,8e3),C=b(f,32,-2e3,8e3),w=b(p,328,148,1200),T=b(m,82,54,320),E=Array.from(new Set([...l??[],s,...o?d(o).slice(1):[],...o!=null&&o.includes(`flowerisblooming.com/voice-preview.m4a`)?[`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/voice-preview.m4a`]:[]].filter(e=>!!(e&&e!==o)))),D=E.length>0?` data-gift-media-fallback="${_(E[0])}" data-gift-media-fallbacks="${_(JSON.stringify(E))}"`:``;return`
    <div
      id="${_(S)}"
      class="gvp-player gvp-${g}${h?` gvp-editable`:``}"
      style="left:${ee}px;top:${C}px;width:${w}px;height:${T}px;"
      data-player-id="${_(S)}"
    >
      ${o?`<audio class="gvp-audio" src="${_(o)}"${D} preload="metadata"></audio>`:``}
      <button class="gvp-play" type="button" aria-label="${_(c(`voice.playAria`))}" aria-pressed="false">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path class="gvp-play-icon" d="M9 7.2v9.6c0 .7.8 1.1 1.4.7l7.2-4.8c.5-.3.5-1.1 0-1.4l-7.2-4.8C9.8 6.1 9 6.5 9 7.2Z"/>
          <g class="gvp-pause-icon">
            <rect x="8" y="7" width="3" height="10" rx="1"/>
            <rect x="13" y="7" width="3" height="10" rx="1"/>
          </g>
        </svg>
      </button>
      <div class="gvp-copy">
        <div class="gvp-title">${v(n)}</div>
        <div class="gvp-subtitle">${v(r)}</div>
      </div>
      <div class="gvp-wave" aria-hidden="true">${x(a)}</div>
      <div class="gvp-time">${v(i)}</div>
      ${h?`<div class="gvp-drag-handle" aria-hidden="true"></div>`:``}
    </div>
  `}function w(){return`
    .gvp-player {
      --gvp-cream: #F2EAD9;
      --gvp-light-cream: #F8F4EC;
      --gvp-deep-green: #163D22;
      --gvp-forest: #1E4D2B;
      --gvp-sage: #5A8A64;
      --gvp-teal: #1D3D54;
      position: absolute;
      z-index: 9300;
      container-type: size;
      min-width: 184px;
      min-height: 62px;
      max-width: min(92vw, 620px);
      border-radius: 999px;
      padding: 10px 14px 14px 10px;
      display: grid;
      grid-template-columns: auto minmax(72px, auto) minmax(54px, 1fr) auto;
      align-items: center;
      gap: 10px;
      background:
        linear-gradient(180deg, rgba(248,244,236,0.54), rgba(242,234,217,0.28)),
        rgba(242,234,217,0.18);
      border: 1px solid rgba(242,234,217,0.62);
      border-bottom: 4px solid rgba(29,61,84,0.22);
      box-shadow:
        0 18px 44px rgba(14,46,24,0.18),
        inset 0 1px 0 rgba(255,255,255,0.58);
      -webkit-backdrop-filter: blur(18px) saturate(145%);
      backdrop-filter: blur(18px) saturate(145%);
      color: var(--gvp-deep-green);
      box-sizing: border-box;
      touch-action: none;
      resize: both;
      overflow: hidden;
    }
    .gvp-paper {
      background:
        linear-gradient(180deg, rgba(248,244,236,0.98), rgba(242,234,217,0.94)),
        #F2EAD9;
      border-color: rgba(196,184,164,0.78);
      border-bottom-color: rgba(180,165,138,0.92);
      box-shadow:
        0 14px 26px rgba(88,69,35,0.14),
        inset 0 1px 0 rgba(255,255,255,0.74),
        inset 0 -1px 0 rgba(180,165,138,0.28);
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
    .gvp-paper .gvp-play {
      border-color: rgba(242,234,217,0.72);
      border-bottom-color: rgba(22,61,34,0.72);
      box-shadow: 0 9px 18px rgba(14,46,24,0.20);
    }
    .gvp-paper .gvp-subtitle {
      color: rgba(90,138,100,0.98);
    }
    .gvp-paper .gvp-wave-bar {
      background: rgba(90,138,100,0.26);
    }
    .gvp-paper .gvp-wave-bar.is-active {
      background: rgba(30,77,43,0.88);
    }
    .gvp-paper .gvp-time {
      color: rgba(29,61,84,0.70);
    }
    .gvp-player::after {
      content: "";
      position: absolute;
      inset: 1px;
      border-radius: inherit;
      pointer-events: none;
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
    }
    .gvp-play {
      position: relative;
      width: clamp(42px, 21cqh, 56px);
      height: clamp(42px, 21cqh, 56px);
      min-width: 42px;
      border: 1px solid rgba(242,234,217,0.42);
      border-bottom: 4px solid rgba(242,234,217,0.42);
      border-radius: 999px;
      display: grid;
      place-items: center;
      background: var(--gvp-forest);
      color: var(--gvp-cream);
      cursor: pointer;
      padding: 0;
      box-shadow: 0 9px 20px rgba(14,46,24,0.24);
      transition: transform 90ms ease, border-bottom-width 90ms ease, background 160ms ease;
    }
    .gvp-play:active,
    .gvp-player.is-playing .gvp-play {
      transform: translateY(3px);
      border-bottom-width: 1px;
      background: var(--gvp-deep-green);
    }
    .gvp-play svg {
      width: 23px;
      height: 23px;
      fill: currentColor;
      transition: opacity 160ms ease;
    }
    .gvp-pause-icon { display: none; }
    .gvp-player.is-playing .gvp-play-icon { display: none; }
    .gvp-player.is-playing .gvp-pause-icon { display: block; }
    .gvp-player.is-loading .gvp-play svg {
      opacity: 0;
    }
    .gvp-player.is-loading .gvp-play::after {
      content: "";
      position: absolute;
      width: 18px;
      height: 18px;
      border-radius: 999px;
      border: 2px solid rgba(242,234,217,0.38);
      border-top-color: var(--gvp-cream);
      animation: gvp-spin 740ms linear infinite;
    }
    .gvp-player.is-error .gvp-play {
      opacity: 0.55;
    }
    @keyframes gvp-spin {
      to { transform: rotate(360deg); }
    }
    .gvp-copy {
      min-width: 0;
      padding-right: 1px;
    }
    .gvp-title {
      font-family: Georgia, "Source Serif 4", serif;
      font-size: clamp(15px, 5.2cqh, 22px);
      font-weight: 650;
      line-height: 1.02;
      color: var(--gvp-deep-green);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .gvp-subtitle {
      margin-top: 2px;
      font-family: Georgia, "Source Serif 4", serif;
      font-size: clamp(11px, 3.8cqh, 15px);
      font-style: italic;
      line-height: 1.1;
      color: rgba(90,138,100,0.92);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .gvp-wave {
      height: 44%;
      min-height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(2px, 0.8cqw, 5px);
      padding-inline: 2px;
      overflow: hidden;
    }
    .gvp-wave-bar {
      width: clamp(2px, 1.15cqw, 4px);
      min-width: 2px;
      border-radius: 999px;
      background: rgba(90,138,100,0.34);
      transform-origin: center;
      transition: background 180ms ease, transform 180ms ease;
    }
    .gvp-wave-bar.is-active {
      background: rgba(30,77,43,0.82);
    }
    .gvp-player.is-playing .gvp-wave-bar {
      animation: gvpPulse 820ms ease-in-out infinite;
      animation-delay: calc(var(--i, 0) * 30ms);
    }
    .gvp-time {
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: clamp(11px, 3.6cqh, 14px);
      font-weight: 700;
      color: rgba(29,61,84,0.62);
      font-variant-numeric: tabular-nums;
      justify-self: end;
      white-space: nowrap;
    }
    .gvp-editable {
      outline: 1px dashed rgba(30,77,43,0.34);
      outline-offset: 4px;
    }
    .gvp-drag-handle {
      position: absolute;
      inset: 0;
      cursor: move;
      z-index: -1;
    }
    .gvp-player.is-dragging {
      outline-color: rgba(30,77,43,0.72);
      box-shadow:
        0 24px 58px rgba(14,46,24,0.26),
        inset 0 1px 0 rgba(255,255,255,0.68);
    }
    @keyframes gvpPulse {
      0%, 100% { transform: scaleY(0.82); }
      50% { transform: scaleY(1.16); }
    }
    @container (max-width: 250px) {
      .gvp-player {
        grid-template-columns: auto minmax(48px, 1fr) auto;
        gap: 8px;
      }
      .gvp-wave { display: none; }
      .gvp-subtitle { display: none; }
    }
  `}function T(e=document){e.querySelectorAll(`.gvp-player`).forEach(t=>{if(t.dataset.gvpReady===`1`)return;t.dataset.gvpReady=`1`,t.querySelectorAll(`.gvp-wave-bar`).forEach((e,t)=>{e.style.setProperty(`--i`,String(t))});let n=t.querySelector(`.gvp-play`),r=t.querySelector(`.gvp-audio`),i=Array.from(t.querySelectorAll(`.gvp-wave-bar`)),a=t.querySelector(`.gvp-time`),o=S(a==null?void 0:a.textContent),s=(a==null?void 0:a.textContent)??ee(o),l=null,u=0,d=(()=>{if(!r)return[];try{let e=JSON.parse(r.dataset.giftMediaFallbacks||`[]`);if(Array.isArray(e))return Array.from(new Set(e.filter(e=>typeof e==`string`&&!!e.trim())))}catch{}return r.dataset.giftMediaFallback?[r.dataset.giftMediaFallback]:[]})(),m=()=>{if(!r)return!1;let e=d[u];return e?(u+=1,r.src=f(e,u),r.load(),!0):!1},g=(r==null?void 0:r.getAttribute(`src`))??``,_=p(g),v=!1,y=async e=>{for(e.error&&u>=d.length&&(u=0,e.src=g);;){let t=u,n=!1;try{let t=e.play();return n=!e.paused,await t,!0}catch(r){let i=u!==t;if(n&&(i?v:e.paused))return!1;if(i)continue;if(r instanceof DOMException&&[`NotAllowedError`,`AbortError`].includes(r.name)||!m())return!1}}},b=(e,t)=>{let n=Math.round(Math.max(0,Math.min(1,e))*i.length);i.forEach((e,t)=>e.classList.toggle(`is-active`,t<n)),a&&t!==void 0&&(a.textContent=ee(t))},x=e=>{l&&(window.clearInterval(l),l=null),e&&a&&(a.textContent=s)},C=e=>{t.classList.toggle(`is-playing`,e),n==null||n.setAttribute(`aria-pressed`,String(e)),n==null||n.setAttribute(`aria-label`,c(e?`voice.pauseAria`:`voice.playAria`))},w=e=>{t.classList.toggle(`is-loading`,e),n&&(n.disabled=e)},T=()=>{if(!r||!Number.isFinite(r.duration)||r.duration<=0)return;let e=Math.max(0,Math.min(1,r.currentTime/r.duration)),t=Math.max(0,Math.round(r.duration-r.currentTime));b(e,t)},E=()=>{x(!1);let e=performance.now();b(0,o),l=window.setInterval(()=>{let t=(performance.now()-e)/1e3,n=Math.min(1,t/o);b(n,o-t),n>=1&&(x(!1),C(!1))},120)};r==null||r.addEventListener(`timeupdate`,T),r==null||r.addEventListener(`ended`,()=>{r&&(r.currentTime=0),C(!1),T()}),r==null||r.addEventListener(`pause`,()=>{r.ended||C(!1)}),r==null||r.addEventListener(`error`,()=>{v=_&&r.paused;let e=_&&!r.paused&&t.classList.contains(`is-playing`)?r.currentTime:null;if(m()){if(e===null)return;r.currentTime=e,r.play().catch(()=>C(!1));return}if(_&&r.pause(),r.src.includes(`flowerisblooming.com/voice-preview.m4a`)){r.src=`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/voice-preview.m4a`,r.load();return}C(!1),t.classList.add(`is-error`)});let D=async()=>{if(!(n!=null&&n.disabled)){if(!r){let e=!t.classList.contains(`is-playing`);C(e),e?E():x(!1);return}if(r.paused){e.querySelectorAll(`.gvp-audio`).forEach(e=>{e!==r&&e.pause()});try{if(w(!0),t.classList.remove(`is-error`),_){let e=await y(r);C(e),e||r.pause();return}await r.play(),C(!0)}catch{if(m())try{await r.play(),C(!0);return}catch{}t.classList.remove(`is-error`),E(),C(!0)}finally{w(!1)}return}r.pause(),x(!1),C(!1)}};if(h.set(t,D),n==null||n.addEventListener(`click`,async e=>{e.stopPropagation(),await D()}),!t.classList.contains(`gvp-editable`))return;let O=!1,te=0,ne=0,k=0,A=0;t.addEventListener(`pointerdown`,e=>{let n=e.target;if(n!=null&&n.closest(`button`))return;let r=t.getBoundingClientRect();e.clientX>r.right-22&&e.clientY>r.bottom-22||(O=!0,te=e.clientX,ne=e.clientY,k=parseFloat(t.style.left||`0`),A=parseFloat(t.style.top||`0`),t.classList.add(`is-dragging`),t.setPointerCapture(e.pointerId))}),t.addEventListener(`pointermove`,e=>{O&&(t.style.left=`${Math.max(0,k+e.clientX-te)}px`,t.style.top=`${Math.max(0,A+e.clientY-ne)}px`)});let j=e=>{if(O){O=!1,t.classList.remove(`is-dragging`);try{t.releasePointerCapture(e.pointerId)}catch{}}};t.addEventListener(`pointerup`,j),t.addEventListener(`pointercancel`,j)})}function E(e,t){let n=[];e&&n.push({kind:`video`,url:e});for(let e of t)e&&!n.some(t=>t.url===e)&&n.push({kind:`photo`,url:e});return n.slice(0,5)}function D(e){return e.includes(`#`)||e.startsWith(`data:`)?e:`${e}#t=0.001`}function O(e,t){let n=t.fallbackAttrs??(()=>``);return e?e.kind===`photo`?`<img class="gift-memory-photo" src="${t.escape(e.url)}"${n(e.url)} alt="">`:`<div class="gift-memory-video-shell is-loading">
      <div class="gift-extra-media-loading">${t.escape(t.loadingLabel)}</div>
      <video class="gift-memory-video gift-memory-video--hero" src="${t.escape(D(e.url))}"${n(e.url)} controls playsinline webkit-playsinline preload="metadata"></video>
    </div>`:`<div class="gift-memory-photo is-empty"></div>`}function te(e,t,n){if(e.length<2)return``;let r=n.fallbackAttrs??(()=>``);return`<div class="gift-memory-photo-strip" role="group">
      ${e.map((e,i)=>{let a=e.kind===`video`?n.videoLabel:n.photoLabel,o=e.kind===`video`?`<video src="${n.escape(D(e.url))}"${r(e.url)} muted playsinline webkit-playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video><span class="gift-memory-thumb-play" aria-hidden="true"></span>`:`<img src="${n.escape(e.url)}"${r(e.url)} alt="" loading="lazy">`;return`<button class="gift-memory-thumb${i===t?` is-active`:``}" type="button" data-memory-media-index="${i}" data-memory-media-kind="${e.kind}" aria-pressed="${i===t?`true`:`false`}" aria-label="${n.escape(`${a} ${i+1}`)}">${o}</button>`}).join(``)}
    </div>`}var ne=t({SPOTIFY_ORBIT_EXTRA_ASPECT_CSS:()=>A,SPOTIFY_ORBIT_EXTRA_NATIVE_SIZE:()=>k,activateGiftExtrasSurface:()=>pt,activateGiftMemoryMaps:()=>gt,activateSpotifyEmbedShell:()=>Ze,activateYouTubeEmbedShell:()=>Ke,appendYouTubeEmbedParams:()=>U,applySpotifyCompactFrameDimensions:()=>re,giftExtraClips:()=>We,holdGiftSongForEmbed:()=>Q,hydrateDeferredExtraFrames:()=>mt,isUntouchedDefaultGiftMapMemory:()=>Ve,normalizeSpotifyUrl:()=>W,normalizeYouTubeUrl:()=>H,parseDurationToSeconds:()=>je,prewarmGiftMapRuntime:()=>ge,renderGiftExtraElementCards:()=>st,renderGiftExtraElementStyles:()=>ct,renderGiftExtraElements:()=>lt,renderSpotifyOrbitExtraResetStyles:()=>j,setupGiftExtraElements:()=>ut,syncGiftExtraZoneContentScale:()=>Ae,voiceFlowerHeadFallbacks:()=>et,voiceFlowerHeads:()=>tt,wireMobileYouTubeTapToLoad:()=>J,wireSpotifyTapToLoadCover:()=>q,youTubeBackgroundEmbedUrl:()=>Ye,youTubePlaybackEmbedUrl:()=>qe,youTubePreloadEmbedUrl:()=>Je});s();var k={w:300,h:80},A=`${k.w} / ${k.h}`;function j(e){return`
    ${e} .gift-extra-card--spotify{height:100%;min-height:0;padding:0;border:0;border-radius:12px;background:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;--gift-extra-spotify-frame-height:100%;}
    ${e} .gift-extra-card--spotify .gift-extra-platform-shell{height:100%;border-radius:12px;background:transparent;box-shadow:none;overflow:hidden;}
    ${e} .gift-extra-card--spotify .gift-extra-spotify-frame{display:block;width:100%;height:100%;min-height:0;border:0;border-radius:12px;}
  `}function re(e){e.width=String(k.w),e.height=String(k.h)}var ie={spotify:{w:150,h:40},youtube:{w:170,h:96},map:{w:168,h:136},voice:{w:142,h:34}},ae=[`extraElements`,`giftExtraElements`,`mediaElements`,`extras`],oe=`https://tiles.openfreemap.org/styles`,se=`positron`,ce=new Set([`positron`,`bright`,`liberty`,`dark`,`fiord`,`3d`]),le=`${oe}/${se}`,ue=1.5,de=1.55,fe=18,pe=1,me=4,he=700;function M(e){return/^[a-z][a-z0-9+.-]*:\/\//i.test(e)?e:`https://${e}`}var N=null;function ge(){typeof window>`u`||N||(N=Promise.all([r(()=>__flowersImportRetry(`./kreca6k1.js`,["./magqhlmq.js"]).then(e=>n(e.default)),__vite__mapDeps([0,1])),r(()=>Promise.resolve({}),__vite__mapDeps([2]))]).then(([e])=>e),N.catch(()=>{N=null}))}var P=null,_e=!1,F=null,ve=!1,ye=[],be=420;function xe(e){let t=e.default&&typeof e.default.Map==`function`?e.default:e;if(typeof t.Map!=`function`)throw Error(`MapLibre constructor unavailable`);return t}function I(){return typeof navigator<`u`&&/iPhone|iPad|Android/i.test(navigator.userAgent)}function Se(e){return!!e.closest(`.orbit3d-root`)}function Ce(e){if(typeof window>`u`){e();return}let t=window.requestIdleCallback;typeof t==`function`?t(e,{timeout:1500}):window.setTimeout(e,he)}function we(e){if(!I()||typeof window>`u`){L(e);return}let t=()=>{window.setTimeout(()=>{Ce(()=>L(e))},he)};document.readyState===`complete`?t():window.addEventListener(`load`,t,{once:!0})}function L(e){if(!I()){e();return}if(ye.push(e),ve)return;ve=!0;let t=()=>{let e=ye.shift();if(!e){ve=!1;return}e(),window.setTimeout(t,be)};window.setTimeout(t,0)}function Te(e,t,n){if(I()&&t===`frame`)return;if(!I()||typeof IntersectionObserver>`u`){t===`map`?we(n):L(n);return}let r=Ee(e,t),i=e.getBoundingClientRect();if(i.top<window.innerHeight+r&&i.bottom>-120){t===`map`?we(n):L(n);return}t===`map`&&(P||(P=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;let t=e.target;P==null||P.unobserve(t),t.dataset.extraActivate!==`1`&&(t.dataset.extraActivate=`1`,we(()=>t.dispatchEvent(new CustomEvent(`gift-extra-activate`))))})},{root:null,rootMargin:`${r}px 0px`,threshold:.01})),P.observe(e))}function Ee(e,t){return!I()||!e.closest(`#xoxoCard`)?80:t===`map`?-80:0}function R(e){return typeof e==`string`&&e.trim()?e.trim():void 0}function z(e){return typeof e==`number`&&Number.isFinite(e)?e:void 0}function B(e){if(!e||e<=0)return`0:18`;let t=Math.max(1,Math.round(e/1e3)),n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`}function V(e,t){return(R(e)??t).replace(/[^A-Za-z0-9_-]/g,``).slice(0,48)||t}function De(e){if(!e||typeof e!=`object`)return;let t=e,n=z(t.x),r=z(t.y),i=z(t.w),a=z(t.h);if(n!==void 0||r!==void 0||i!==void 0||a!==void 0)return{x:n,y:r,w:i,h:a}}function Oe(e){if(!e||e===`none`)return;let t=e.match(/scale\(([-\d.]+)/);if(t){let e=Number(t[1]);return Number.isFinite(e)&&e>0?e:void 0}let n=e.match(/^matrix\(([-\d.]+)/);if(n){let e=Number(n[1]);return Number.isFinite(e)&&e>0?e:void 0}}function ke(e){let t=e.parentElement;for(;t;){let e=Number(t.style.zoom);if(e>0&&e!==1)return e;let n=Oe(t.style.transform);if(n)return n;let r=Oe(getComputedStyle(t).transform);if(r)return r;t=t.parentElement}return 1}function Ae(e){let{zone:t,content:n,native:r,key:i}=e,a=parseFloat(t.style.width)||t.offsetWidth||r.w,o=parseFloat(t.style.height)||t.offsetHeight||r.h,s=ke(t),c=Math.max(.03,Math.min(a/r.w,o/r.h)),l=ie[i],u=Math.max(1,a*s),d=Math.max(1,o*s),f=Math.max(a*.66,(l==null?void 0:l.w)??0),p=Math.max(o*.66,(l==null?void 0:l.h)??0),m=Math.max(1,f/u,p/d),h=typeof window<`u`?window.innerWidth:0,g=typeof window<`u`?window.innerHeight:0,_=h>0?Math.max(160,h*.58):1/0,v=g>0?Math.max(110,g*.24):1/0,y=Math.max(1,Math.min(_/u,v/d)),b=c*Math.min(m,y),x=r.w*b,S=r.h*b;n.style.width=`${r.w}px`,n.style.height=`${r.h}px`,n.style.left=`${(a-x)/2}px`,n.style.top=`${(o-S)/2}px`,n.style.transform=`scale(${b})`}function H(e){let t=R(e);if(t)try{let e=new URL(M(t)),n=e.hostname.toLowerCase().replace(/^www\./,``),r;if(n===`youtu.be`)r=e.pathname.split(`/`).filter(Boolean)[0];else if(n===`youtube.com`||n===`m.youtube.com`||n===`youtube-nocookie.com`||n===`music.youtube.com`){let t=e.pathname.split(`/`).filter(Boolean);t[0]===`watch`&&(r=e.searchParams.get(`v`)??void 0),(t[0]===`embed`||t[0]===`shorts`||t[0]===`live`)&&t[1]&&(r=t[1])}return!r||!/^[A-Za-z0-9_-]{6,32}$/.test(r)?void 0:`https://www.youtube-nocookie.com/embed/${encodeURIComponent(r)}`}catch{return}}function je(e){if(e==null)return;let t=e.trim();if(!t)return;let n=t.match(/^(\d+)s?$/);if(n)return parseInt(n[1],10);let r=t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);if(r&&(r[1]||r[2]||r[3]))return parseInt(r[1]??`0`,10)*3600+parseInt(r[2]??`0`,10)*60+parseInt(r[3]??`0`,10);let i=t.match(/^(\d+):(\d{1,2})$/);if(i)return parseInt(i[1],10)*60+parseInt(i[2],10);let a=t.match(/^(?:(\d+):)?(\d+):(\d+)$/);if(a)return parseInt(a[1]??`0`,10)*3600+parseInt(a[2],10)*60+parseInt(a[3],10);let o=t.match(/^(\d+)\.(\d{1,2})$/);if(o)return parseInt(o[1],10)*60+parseInt(o[2],10)}function Me(e){let t=R(e);if(t)try{let e=new URL(M(t)),n=je(e.searchParams.get(`start`)??e.searchParams.get(`t`));return n!==void 0&&n>0?n:void 0}catch{return}}function U(e,t,n){var r;if(!e)return;let i=new URL(e),a=z(t);return a!==void 0&&a>0&&i.searchParams.set(`start`,String(Math.max(0,Math.floor(a)))),i.searchParams.set(`autoplay`,(n==null?void 0:n.autoplay)===!0?`1`:`0`),(n==null?void 0:n.mute)===!0&&i.searchParams.set(`mute`,`1`),i.searchParams.set(`playsinline`,`1`),i.searchParams.set(`rel`,`0`),i.searchParams.set(`modestbranding`,`1`),i.searchParams.set(`enablejsapi`,`1`),typeof window<`u`&&(r=window.location)!=null&&r.origin&&i.searchParams.set(`origin`,window.location.origin),i.toString()}function W(e){let t=R(e);if(t)try{let e=new URL(M(t));if(e.hostname.toLowerCase()!==`open.spotify.com`)return;let n=e.pathname.split(`/`).filter(Boolean),r=new Set([`track`,`album`,`playlist`,`episode`,`show`]),i=+!!/^intl-[a-z]{2}$/i.test(n[0]??``),a=n[i]===`embed`?n[i+1]:n[i],o=n[i]===`embed`?n[i+2]:n[i+1];return!r.has(a)||!o||!/^[A-Za-z0-9]{10,64}$/.test(o)?void 0:`https://open.spotify.com/embed/${a}/${o}?utm_source=generator&theme=1`}catch{return}}function G(e){let t=R(e);if(t){if(t.startsWith(`data:audio/`)||t.startsWith(`data:video/`)||t.startsWith(`blob:`)||t.startsWith(`/api/gift-media?`)||t.startsWith(`/__gift-media-proxy?`)||t.startsWith(`/`)&&!t.startsWith(`//`)&&/\.(m4a|mp3|wav|ogg|aac|webm)(\?|#|$)/i.test(t))return t;try{let e=new URL(t,typeof location<`u`?location.href:void 0);return e.protocol===`https:`?e.toString():void 0}catch{return}}}function Ne(e){return G(e)}function Pe(e){let t=R(e);if(t){if(t.startsWith(`data:image/`)||t.startsWith(`blob:`)||t.startsWith(`/`)&&!t.startsWith(`//`)||t.startsWith(`/api/gift-media?`)||t.startsWith(`/__gift-media-proxy?`))return t;try{let e=new URL(t);return e.protocol===`https:`?e.toString():void 0}catch{return}}}function Fe(e){let t=d(e).slice(1);return t.length===0?``:` data-gift-media-fallback="${l(t[0])}" data-gift-media-fallbacks="${l(JSON.stringify(t))}"`}function Ie(e){let t=R(e);if(t)return ce.has(t)?t:void 0}function Le(e,t){if(!e||typeof e!=`object`)return null;let n=e,r=(R(n.type)??``).toLowerCase(),i=De(n.placement)??De(n);if(r===`voice`||r===`voice-note`||r===`audio`){let e=z(n.durationMs)??z(n.voiceDurationMs);return{id:V(n.id,`giftVoice${t}`),type:`voice`,title:R(n.title)??`Voice note`,subtitle:R(n.subtitle)??`tap to listen`,url:G(n.url??n.audioUrl??n.voiceUrl),durationMs:e,durationLabel:R(n.durationLabel)??B(e),placement:i}}if(r===`clip`||r===`uploaded-video`){let e=Ne(n.url??n.videoUrl);return e?{id:V(n.id,`giftClip${t}`),type:`clip`,url:e,title:R(n.title)??`Video`,placement:i}:null}if(r===`youtube`||r===`yt`||r===`video`){let e=n.url??n.youtubeUrl??n.embedUrl,r=U(H(e),n.youtubeStartSec??n.startSec??Me(e));return r?{id:V(n.id,`giftYoutube${t}`),type:`youtube`,title:R(n.title)??`YouTube video`,url:r,placement:i}:null}if(r===`spotify`||r===`song`||r===`music`){let e=W(n.url??n.spotifyUrl??n.embedUrl);return e?{id:V(n.id,`giftSpotify${t}`),type:`spotify`,title:R(n.title)??`Spotify`,url:e,placement:i}:null}if(r===`map`||r===`memory-map`||r===`memories`){let e=He(n.memories??n.items);return e.length?{id:V(n.id,`giftMap${t}`),type:`map`,title:R(n.title)??`Memory map`,subtitle:R(n.subtitle)??`places we keep`,memories:e,mapStyle:Ie(n.mapStyle),placement:i}:null}return null}var Re=16.5,ze=106.2,Be=/^(?:memory pin \d+|a saved moment)$/i;function Ve(e){var t,n,r,i;let a=(t=e.location)==null?void 0:t.lat,o=(n=e.location)==null?void 0:n.lng;if(typeof a!=`number`||typeof o!=`number`||Math.abs(a-Re)>1e-4||Math.abs(o-ze)>1e-4||(r=e.location)!=null&&(r=r.label)!=null&&r.trim()||(i=e.happenedAt)!=null&&i.trim()||e.photoUrl||e.photoUrls&&e.photoUrls.length>0||e.videoUrl||e.voiceUrl)return!1;let s=(e.caption??``).trim();return!s||Be.test(s)}function He(e){return Array.isArray(e)?e.map((e,t)=>{if(!e||typeof e!=`object`)return null;let n=e,r=n.location&&typeof n.location==`object`?n.location:{},i=z(r.lat)??z(n.lat),a=z(r.lng)??z(n.lng),o=Ne(n.videoUrl),s=(Array.isArray(n.photoUrls)?n.photoUrls:[]).map(Pe).filter(e=>!!e).slice(0,o?4:5),c=Pe(n.photoUrl)??s[0];return{id:V(n.id,`memory${t}`),caption:R(n.caption)??R(n.title)??`A saved moment`,...c?{photoUrl:c}:{},...s.length>0?{photoUrls:s}:{},x:z(n.x),y:z(n.y),location:{lat:i,lng:a,label:R(r.label)},happenedAt:R(n.happenedAt),voiceUrl:G(n.voiceUrl),voiceDurationMs:z(n.voiceDurationMs)??z(n.durationMs),videoUrl:o,videoDurationMs:z(n.videoDurationMs)}}).filter(e=>{var t,n;if(!e)return!1;let r=(t=e.location)==null?void 0:t.lat,i=(n=e.location)==null?void 0:n.lng;return!Number.isFinite(r)||!Number.isFinite(i)?!1:!Ve(e)}):[]}function Ue(e){let t=[];for(let n of ae){let r=e[n];Array.isArray(r)&&r.forEach((e,n)=>{let r=Le(e,t.length+n);r&&t.push(r)})}let n=G(e.voiceUrl??e.audioUrl);if(n||e.voiceDurationMs){let r=z(e.voiceDurationMs);t.push({id:`giftVoiceTopLevel`,type:`voice`,title:R(e.voiceTitle)??`Voice note`,subtitle:R(e.voiceSubtitle)??`tap to listen`,url:n,durationMs:r,durationLabel:B(r)})}let r=U(H(e.youtubeUrl),e.youtubeStartSec??Me(e.youtubeUrl));r&&t.push({id:`giftYoutubeTopLevel`,type:`youtube`,title:R(e.youtubeTitle)??`YouTube video`,url:r});let i=W(e.spotifyUrl);i&&t.push({id:`giftSpotifyTopLevel`,type:`spotify`,title:R(e.spotifyTitle)??`Spotify`,url:i}),(Array.isArray(e.spotifyTrackUrls)?e.spotifyTrackUrls:[]).forEach((e,n)=>{let r=W(e);r&&t.push({id:`giftSpotifyTrack${n+1}`,type:`spotify`,title:`Song ${n+2}`,url:r})});let a=He(e.mapMemories??e.memories);a.length&&t.push({id:`giftMemoryMapTopLevel`,type:`map`,title:R(e.mapTitle)??`Memory map`,subtitle:R(e.mapSubtitle)??`places we keep`,memories:a,mapStyle:Ie(e.mapStyle)});let o=new Set,s={spotify:0,youtube:1,clip:2,map:3,voice:4};return t.filter(e=>{let t=`${e.type}:${e.url??e.id}`;return!o.has(t)&&(o.add(t),!0)}).sort((e,t)=>s[e.type]-s[t.type])}function We(e){return Ue(e).filter(e=>e.type===`clip`&&!!e.url).map(e=>({url:e.url,title:e.title}))}function Ge(e){let t=l(e.url??``);return`
    <article class="gift-extra-card gift-extra-card--youtube">
      <div class="gift-extra-embed is-loading">
        <div class="gift-extra-media-loading">${typeof navigator<`u`&&/iPhone|iPad|Android/i.test(navigator.userAgent)?`Tap to load video`:`Loading video`}</div>
        <iframe
          data-extra-src="${t}"
          data-extra-await-kick="1"
          title="${l(e.title)}"
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
    </article>
  `}function Ke(e,t,n){var r;let i=U(H(t),n);if(!i)return;let a=e.querySelector(`iframe`);a||(e.innerHTML=`
      <div class="gift-extra-media-loading">Loading video</div>
      <iframe
        title="YouTube video"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `,a=e.querySelector(`iframe`)),a&&((r=a.getAttribute(`src`))!=null&&r.trim()||(a.setAttribute(`src`,i),a.removeAttribute(`data-extra-src`),a.removeAttribute(`data-extra-await-kick`),a.dataset.extraFrameReady=`1`),e.classList.remove(`is-loading`))}function qe(e,t){return U(H(e),t,{autoplay:!0})}function Je(e,t){return U(H(e),t)}function Ye(e,t){return U(H(e),t,{autoplay:!0,mute:!0})}function Xe(e){let t=l(e.url??``);return`
    <article class="gift-extra-card gift-extra-card--spotify">
      <div class="gift-extra-platform-shell is-loading">
        <iframe
          class="gift-extra-spotify-frame"
          width="${k.w}"
          height="${k.h}"
          data-extra-src="${t}"
          title="${l(e.title)}"
          loading="eager"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        ></iframe>
      </div>
    </article>
  `}function Ze(e,t){var n;let i=W(t);if(!i)return;let a=e.querySelector(`.gift-extra-spotify-frame, iframe`);a||(e.innerHTML=`
      <iframe
        class="gift-extra-spotify-frame"
        width="${k.w}"
        height="${k.h}"
        title="Spotify"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      ></iframe>
    `,a=e.querySelector(`iframe`)),a&&(re(a),(n=a.getAttribute(`src`))!=null&&n.trim()||(a.setAttribute(`src`,i),a.removeAttribute(`data-extra-src`),a.removeAttribute(`data-extra-await-kick`),a.dataset.extraFrameReady=`1`,a.removeAttribute(`data-spotify-loaded`),a.dataset.spotifyPlaying=`0`),e.classList.remove(`is-loading`),r(async()=>{let{claimSpotifyPlayback:e}=await __flowersImportRetry(`./pba6ri9e.js`,["./magqhlmq.js","./jw66giy5.js","./dlasjfsa.js","./egf40wdv.js","./oskr97o1.js","./k3w76rq0.js","./l9bjfus7.js","./jgrmkl0r.js","./nok3k2i7.js","./ihtdbni4.js","./j6m1342j.js","./f26dec3l.js","./i6bmptea.js","./mjv299z6.js","./mqjpd9mv.js","./m52quxe4.js","./i7ik6brs.js","./chui21cy.js","./jrrzs8tc.js","./kc8dvz4v.js","./hi9riqec.js","./kax0d0ox.js"]).then(e=>e.c);return{claimSpotifyPlayback:e}},__vite__mapDeps([3,1,4,5,6,7,8,9,10,11,12,13,14,15,16])).then(({claimSpotifyPlayback:t})=>{t(e,i,{autoplay:!1})}))}function Qe(e){return`
    <article class="gift-extra-card gift-extra-card--clip">
      <div class="gift-extra-embed is-loading">
        <div class="gift-extra-media-loading">Loading clip</div>
        <video
          src="${l(e.url??``)}"
          title="${l(e.title)}"
          controls
          playsinline
          preload="none"
        ></video>
      </div>
    </article>
  `}function $e(e){return o(e,`heads-sm`)}function et(e){let t=(Array.isArray(e.flowers)?e.flowers:[]).filter(e=>typeof e==`string`&&/^[a-z0-9][a-z0-9_-]{0,95}$/i.test(e)),n=[...new Set(t)].slice(0,2),r=n.length>=2?n:n.length===1?[n[0],n[0]]:[`iris`,`hydrangea`];return[r[0],r[1],r[0],r[1]].map(e=>o(e,`illustrated-sm`))}function tt(e){let t=(Array.isArray(e.flowers)?e.flowers:[]).filter(e=>typeof e==`string`&&/^[a-z0-9][a-z0-9_-]{0,95}$/i.test(e)),n=[...new Set(t)].slice(0,2),r=n.length>=2?n:n.length===1?[n[0],n[0]]:[`iris`,`hydrangea`];return[r[0],r[1],r[0],r[1]].map($e)}function nt(e,t,n,r=[]){var i,a;return`
    <article class="gift-extra-card gift-extra-card--voice">
      <span class="gift-extra-voice-flowers" aria-hidden="true">
        ${n.map((e,t)=>`<img class="gift-extra-voice-flower gift-extra-voice-flower--${t+1}" src="${l(e)}" data-fallback-src="${l(r[t]??``)}" alt="" loading="lazy" decoding="async">`).join(`
        `)}
      </span>
      ${C({id:e.id||`giftVoice${t}`,title:e.title,subtitle:e.subtitle,durationLabel:e.durationLabel??B(e.durationMs),audioUrl:e.url,x:0,y:0,w:((i=e.placement)==null?void 0:i.w)??328,h:((a=e.placement)==null?void 0:a.h)??82,variant:`paper`})}
    </article>
  `}function rt(e){let t=e&&ce.has(e)?e:se;return{url:`${oe}/${encodeURIComponent(t)}`,styleId:t}}function it(e){return e.dataset.mapStyleUrl||le}function at(e){let t=e.memories??[],{url:n,styleId:r}=rt(e.mapStyle),i=t.map(e=>{var t,n,r;let i=e.videoUrl?`video`:e.voiceUrl?`voice`:``,a=JSON.stringify(e.photoUrls??(e.photoUrl?[e.photoUrl]:[]));return`
      <div
        class="gift-map-memory-source"
        data-memory-id="${l(e.id)}"
        data-caption="${l(e.caption)}"
        data-photo-url="${l(e.photoUrl??``)}"
        data-photo-urls="${l(a)}"
        data-location="${l(((t=e.location)==null?void 0:t.label)??``)}"
        data-happened-at="${l(e.happenedAt??``)}"
        data-media="${l(i)}"
        data-voice-url="${l(e.voiceUrl??``)}"
        data-voice-duration-ms="${l(String(e.voiceDurationMs??``))}"
        data-video-url="${l(e.videoUrl??``)}"
        data-video-duration-ms="${l(String(e.videoDurationMs??``))}"
        data-lat="${l(String(((n=e.location)==null?void 0:n.lat)??``))}"
        data-lng="${l(String(((r=e.location)==null?void 0:r.lng)??``))}"
      ></div>
    `}).join(``);return`
    <article class="gift-extra-card gift-extra-card--map">
      <div class="gift-map-head">
        <div>
          <p class="gift-map-kicker">${l(c(`map.memoryMap`))}</p>
          <h3>${l(e.title)}</h3>
        </div>
        <div class="gift-map-zoom-controls" aria-label="${l(c(`map.zoomControls`))}">
          <button class="gift-map-zoom" type="button" data-map-zoom="out" aria-label="${l(c(`map.zoomOut`))}">−</button>
          <button class="gift-map-zoom" type="button" data-map-zoom="in" aria-label="${l(c(`map.zoomIn`))}">+</button>
        </div>
      </div>
      <div
        class="gift-map-canvas"
        role="group"
        aria-label="${l(c(`map.giftMemoryMap`))}"
        data-world-map="1"
        data-map-style-url="${l(n)}"
        data-map-style-id="${l(r??``)}"
      >
        <div class="gift-map-loading">${l(c(`map.loading`))}</div>
        ${i}
      </div>
    </article>
  `}function ot(e,t,n){return e.type===`voice`?nt(e,t,tt(n),et(n)):e.type===`youtube`?Ge(e):e.type===`spotify`?Xe(e):e.type===`clip`?Qe(e):at(e)}function st(e){return Ue(e).map((t,n)=>({key:t.type===`clip`?`youtube`:t.type,sourceType:t.type,id:t.id,html:ot(t,n,e)}))}function ct(){return`<style>${w()}${It()}</style>`}function lt(e,t={}){let n=st(e);if(t.includeEmptyMap&&!n.some(e=>e.key===`map`)&&n.push({key:`map`,id:`giftMemoryMapEmpty`,html:at({id:`giftMemoryMapEmpty`,type:`map`,title:R(e.mapTitle)??`Memory map`,subtitle:R(e.mapSubtitle)??`places we keep`,memories:[]})}),!n.length)return``;let r=t.surface===`og-card`?` gift-extra-elements--og`:``;return`
    ${ct()}
    <section class="gift-extra-elements${r}" aria-label="${l(c(`extras.aria`))}">
      <div class="gift-extra-elements-inner">
        ${n.map(e=>e.html).join(``)}
      </div>
    </section>
  `}function ut(e=document){m(),T(e),Ct(e),wt(e),Tt(e),r(async()=>{let{setupYouTubeExclusivePlayback:e,setupSpotifyExclusivePlayback:t,activateDeferredSpotifyExtras:n,isSequenceAutoplayKickRequested:r}=await __flowersImportRetry(`./pba6ri9e.js`,["./magqhlmq.js","./jw66giy5.js","./dlasjfsa.js","./egf40wdv.js","./oskr97o1.js","./k3w76rq0.js","./l9bjfus7.js","./jgrmkl0r.js","./nok3k2i7.js","./ihtdbni4.js","./j6m1342j.js","./f26dec3l.js","./i6bmptea.js","./mjv299z6.js","./mqjpd9mv.js","./m52quxe4.js","./i7ik6brs.js","./chui21cy.js","./jrrzs8tc.js","./kc8dvz4v.js","./hi9riqec.js","./kax0d0ox.js"]).then(e=>e.c);return{setupYouTubeExclusivePlayback:e,setupSpotifyExclusivePlayback:t,activateDeferredSpotifyExtras:n,isSequenceAutoplayKickRequested:r}},__vite__mapDeps([3,1,4,5,6,7,8,9,10,11,12,13,14,15,16])).then(({setupYouTubeExclusivePlayback:t,setupSpotifyExclusivePlayback:n,activateDeferredSpotifyExtras:r,isSequenceAutoplayKickRequested:i})=>{t(e),n(e),i()&&r(e)})}var dt=new WeakSet,K=null;function ft(e){typeof IntersectionObserver<`u`&&(K??(K=new IntersectionObserver(e=>{for(let t of e)t.target.toggleAttribute(`data-offscreen`,!t.isIntersecting)})),e.querySelectorAll(`.gift-extra-voice-flowers`).forEach(e=>{dt.has(e)||(dt.add(e),K==null||K.observe(e))}))}function pt(e=document,t={}){if(ut(e),ft(e),mt(e,{lowTierTapToLoad:t.lowTierDeferred}),t.lowTierDeferred&&i())return;let n=()=>gt(e);if(typeof window>`u`){n();return}window.requestAnimationFrame(()=>{window.requestAnimationFrame(n)}),window.setTimeout(n,160),window.setTimeout(n,480)}function mt(e=document,t={}){e.querySelectorAll(`iframe[data-extra-src]`).forEach(e=>{var n;let r=!(!e.closest(`.gift-extra-card--youtube, .gift-extra-embed`)||e.classList.contains(`gift-extra-spotify-frame`));if(I()&&r){J(e);return}if(t.lowTierTapToLoad&&i()&&e.classList.contains(`gift-extra-spotify-frame`)){ht(e);return}let a=u(e.dataset.extraSrc||``);a&&(e.src=a,e.removeAttribute(`data-extra-src`),e.removeAttribute(`data-extra-await-kick`),e.dataset.extraFrameReady=`1`,(n=e.closest(`.gift-extra-embed, .gift-extra-platform-shell`))==null||n.classList.remove(`is-loading`))})}function ht(e){var t;if(e.dataset.spotifyTapWired===`1`||(t=e.getAttribute(`src`))!=null&&t.trim())return;let n=e.closest(`.gift-extra-platform-shell`)??e.parentElement;n&&(e.dataset.spotifyTapWired=`1`,q(n,()=>{var t;let r=u(e.dataset.extraSrc||``);if(!r||(t=e.getAttribute(`src`))!=null&&t.trim())return;let i=()=>n.classList.remove(`is-loading`);e.addEventListener(`load`,i,{once:!0}),window.setTimeout(i,6e3),e.src=r,e.removeAttribute(`data-extra-src`),e.dataset.extraFrameReady=`1`}))}function q(e,t){if(e.dataset.spotifyTapCover===`1`)return;e.dataset.spotifyTapCover=`1`,e.classList.add(`is-loading`,`is-awaiting-tap`),e.style.position=e.style.position||`relative`;let n=document.createElement(`button`);n.type=`button`,n.className=`gift-extra-yt-tap`,n.textContent=`Tap to load player`,n.setAttribute(`aria-label`,`Tap to load player`),n.style.cssText=`position:absolute;inset:0;z-index:4;border:0;border-radius:12px;background:rgba(24,20,28,0.72);color:#f6efe4;font:600 13px/1.2 system-ui,sans-serif;letter-spacing:.02em;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;`,e.appendChild(n);let r=r=>{r.preventDefault(),r.stopPropagation(),e.classList.remove(`is-awaiting-tap`),n.remove(),t()};n.addEventListener(`click`,r,{once:!0}),n.addEventListener(`touchend`,r,{once:!0,passive:!1})}function gt(e=document){e.querySelectorAll(`.gift-map-canvas[data-world-map="1"]`).forEach(e=>{e.dispatchEvent(new CustomEvent(`gift-extra-activate`,{bubbles:!0}))})}function J(e){var t;if(!I()||e.dataset.ytTapWired===`1`||(t=e.getAttribute(`src`))!=null&&t.trim())return;let n=e.closest(`.gift-extra-embed`)??e.parentElement;if(!n)return;e.dataset.ytTapWired=`1`,n.classList.add(`is-loading`,`is-awaiting-tap`);let r=n.querySelector(`.gift-extra-media-loading`);if(r||(r=document.createElement(`div`),r.className=`gift-extra-media-loading`,n.prepend(r)),r.textContent=`Tap to load video`,!n.querySelector(`.gift-extra-yt-tap`)){let e=document.createElement(`button`);e.type=`button`,e.className=`gift-extra-yt-tap`,e.setAttribute(`aria-label`,`Tap to load video`),e.style.cssText=`position:absolute;inset:0;z-index:4;border:0;background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;`,n.style.position=n.style.position||`relative`,n.appendChild(e)}let i=t=>{var i,a;if(t==null||t.preventDefault(),t==null||t.stopPropagation(),(i=e.getAttribute(`src`))!=null&&i.trim()){var o;n.classList.remove(`is-awaiting-tap`,`is-loading`),(o=n.querySelector(`.gift-extra-yt-tap`))==null||o.remove();return}let s=u(e.dataset.extraSrc||``);if(!s)return;let c=s;try{let e=new URL(s);e.searchParams.set(`autoplay`,`1`),c=e.toString()}catch{}if(t){St(c);return}r.textContent=`Loading video`,n.classList.remove(`is-awaiting-tap`);let l=()=>n.classList.remove(`is-loading`);e.addEventListener(`load`,l,{once:!0}),window.setTimeout(l,6e3),e.src=c,e.removeAttribute(`data-extra-src`),e.removeAttribute(`data-extra-await-kick`),e.dataset.extraFrameReady=`1`,(a=n.querySelector(`.gift-extra-yt-tap`))==null||a.remove()};n.addEventListener(`click`,i);let a=0,o=0;n.addEventListener(`touchstart`,e=>{var t,n;a=((t=e.touches[0])==null?void 0:t.clientX)??0,o=((n=e.touches[0])==null?void 0:n.clientY)??0},{passive:!0}),n.addEventListener(`touchend`,e=>{let t=e.changedTouches[0];t&&Math.hypot(t.clientX-a,t.clientY-o)>10||i(e)},{passive:!1}),e.addEventListener(`gift-extra-activate`,()=>i(),{once:!0})}var Y=`gift-song-sheet`,_t=`gift-song-sheet-style`,X=new Map,Z=0,vt=null;function Q(e,t,n){if(!n){var i;let t=X.get(e);if(!t)return;X.delete(e),(i=t.release)==null||i.call(t),!X.size&&Z&&(window.clearInterval(Z),Z=0);return}if(X.has(e)||!e.isConnected)return;let a={kind:t,release:null};X.set(e,a);let o=n=>{if(!(X.get(e)!==a||a.release)){a.release=n.holdBackgroundTrackForTemplateSound({});for(let[n,r]of Array.from(X))n!==e&&r.kind===t&&Q(n,t,!1)}};vt?o(vt):r(()=>__flowersImportRetry(`./bouzjyuv.js`,["./magqhlmq.js","./mqjpd9mv.js","./gzara08t.js","./i6bmptea.js","./egf40wdv.js","./ei98sxvn.js","./b1mfzpta.js","./ebbzzgtc.js","./j6m1342j.js","./m52quxe4.js","./dlasjfsa.js","./mjv299z6.js","./i7ik6brs.js","./72c2o2ae.js","./k3w76rq0.js","./me6gs3s8.js","./jrrzs8tc.js","./chui21cy.js","./m1n5uwg7.js","./f7h68rfy.js","./f26dec3l.js","./jmtdzauu.js","./l9bjfus7.js","./nuts6vcv.js","./jgrmkl0r.js","./n818et5w.js","./neb98532.js","./0hfvl1vz.js","./he3hk67n.js","./es4o1isw.js","./e7k7ggnk.js","./krsqw3lj.js","./kfm7q3qf.js","./nok3k2i7.js","./n9zjx7gj.js","./ox9y169z.js","./b1mpjkss.js","./dm1bmyp9.js","./oskr97o1.js","./pba6ri9e.js","./mcveoceg.js","./kc8dvz4v.js","./hi9riqec.js","./jw66giy5.js","./kax0d0ox.js","./i1q41cio.js","./jri3d3ih.js","./nti2ew78.js","./ixqrr1m4.js","./mefb5gb6.js","./ihtdbni4.js","./kzv4pn5b.js","./ok8qj123.js","./mfypfg7a.js"]).then(e=>e.r).then(e=>{vt=e,o(e)}),__vite__mapDeps([17,1,18,19,14,20,21,5,22,23,24,12,11,25,26,13,27,6,28,29,7,30,31,32,33,34,35,36,37,8,38,39,40,41,42,43,44,45,46,47,48,49,10,4,9,15,50,51,52,16,3,53,54,55,56])).catch(()=>{X.get(e)===a&&X.delete(e)}),Z||(Z=window.setInterval(()=>{for(let[e,t]of Array.from(X))e.isConnected||Q(e,t.kind,!1)},1e3))}function yt(){window.addEventListener(`message`,e=>{if(e.origin!==`https://open.spotify.com`)return;let t=e.data;if(typeof t==`string`)try{t=JSON.parse(t)}catch{return}let n=t;if((n==null?void 0:n.type)!==`playback_update`||!n.payload)return;let r=n.payload.isPaused??n.payload.is_paused;if(typeof r!=`boolean`)return;let i;for(let t of X.keys())t.contentWindow===e.source&&(i=t);if(r){i&&Q(i,`spotify`,!1);return}i||(i=Array.from(document.querySelectorAll(`iframe`)).find(t=>t.contentWindow===e.source),i&&Q(i,`spotify`,!0))})}typeof window<`u`&&typeof window.addEventListener==`function`&&typeof document<`u`&&yt();function bt(){if(document.getElementById(_t))return;let e=document.createElement(`style`);e.id=_t,e.textContent=`
#${Y}{position:fixed;inset:0;z-index:100500;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;background:rgba(18,14,12,.72);-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#${Y} .gss-card{position:relative;width:min(100%,560px)}
#${Y} .gss-frame{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000;box-shadow:0 18px 50px rgba(0,0,0,.45)}
#${Y} iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#${Y} .gss-btn{position:absolute;width:44px;height:44px;border:0;border-radius:999px;background:rgba(255,253,247,.94);color:#2b2420;font:600 22px/44px system-ui,sans-serif;text-align:center;padding:0;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);touch-action:manipulation}
#${Y} .gss-close{top:-14px;right:-10px}
#${Y} .gss-grow{display:none}
#${Y}.is-mini{inset:auto auto calc(var(--gift-chrome-clearance,84px) + env(safe-area-inset-bottom,0px)) 16px;display:block;padding:0;background:transparent}
#${Y}.is-mini .gss-card{width:184px}
#${Y}.is-mini .gss-frame{border-radius:10px}
#${Y}.is-mini .gss-btn{width:32px;height:32px;font-size:17px;line-height:32px}
#${Y}.is-mini .gss-close{top:-10px;right:-10px}
#${Y}.is-mini .gss-grow{display:block;top:-10px;left:-10px}
`,document.head.appendChild(e)}function xt(e){document.querySelectorAll(`iframe`).forEach(t=>{if(t!==e&&/youtube/.test(t.getAttribute(`src`)||``)&&!(t.dataset.giftBackgroundTrack===`1`||t.closest(`#gift-background-track-root`)))try{var n;(n=t.contentWindow)==null||n.postMessage(JSON.stringify({event:`command`,func:`pauseVideo`,args:``}),`*`)}catch{}})}function St(e){bt();let t=document.getElementById(Y);if(!t){t=document.createElement(`div`),t.id=Y,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-label`,`Song player`),t.innerHTML=`
      <div class="gss-card">
        <div class="gss-frame"><iframe title="Song" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        <button type="button" class="gss-btn gss-close" aria-label="Stop the song">&times;</button>
        <button type="button" class="gss-btn gss-grow" aria-label="Make the player bigger">&#8599;</button>
      </div>`;let e=t;e.addEventListener(`click`,t=>{let n=t.target;if(n.closest(`.gss-close`)){Q(e,`youtube`,!1),e.remove();return}if(n.closest(`.gss-grow`)){e.classList.remove(`is-mini`);return}n.closest(`.gss-card`)||e.classList.add(`is-mini`)}),document.body.appendChild(e),a(e,()=>e.remove())}t.classList.remove(`is-mini`);let n=t.querySelector(`iframe`);n&&(n.getAttribute(`src`)!==e&&n.setAttribute(`src`,e),Q(t,`youtube`,!0),xt(n))}function Ct(e=document){e.querySelectorAll(`iframe[data-extra-src]`).forEach(e=>{let t=!(!e.closest(`.gift-extra-card--youtube, .gift-extra-embed`)||e.classList.contains(`gift-extra-spotify-frame`));if(I()&&t){J(e);return}if(e.dataset.extraAwaitKick===`1`||e.dataset.extraFrameReady===`1`)return;e.dataset.extraFrameReady=`1`;let n=()=>{let t=u(e.dataset.extraSrc||``);t&&(e.src=t,e.removeAttribute(`data-extra-src`))},i=()=>{if(e.classList.contains(`gift-extra-spotify-frame`)){r(async()=>{let{isSequenceAutoplayKickRequested:e,activateDeferredSpotifyExtras:t}=await __flowersImportRetry(`./pba6ri9e.js`,["./magqhlmq.js","./jw66giy5.js","./dlasjfsa.js","./egf40wdv.js","./oskr97o1.js","./k3w76rq0.js","./l9bjfus7.js","./jgrmkl0r.js","./nok3k2i7.js","./ihtdbni4.js","./j6m1342j.js","./f26dec3l.js","./i6bmptea.js","./mjv299z6.js","./mqjpd9mv.js","./m52quxe4.js","./i7ik6brs.js","./chui21cy.js","./jrrzs8tc.js","./kc8dvz4v.js","./hi9riqec.js","./kax0d0ox.js"]).then(e=>e.c);return{isSequenceAutoplayKickRequested:e,activateDeferredSpotifyExtras:t}},__vite__mapDeps([3,1,4,5,6,7,8,9,10,11,12,13,14,15,16])).then(({isSequenceAutoplayKickRequested:t,activateDeferredSpotifyExtras:r})=>{if(t()){r(e.getRootNode());return}n()});return}n()};e.addEventListener(`gift-extra-activate`,i,{once:!0}),Te(e,`frame`,i)})}function wt(e=document){e.querySelectorAll(`.gift-extra-embed.is-loading, .gift-extra-platform-shell.is-loading, .gift-memory-video-shell.is-loading`).forEach(e=>{let t=e.querySelector(`iframe, video`);if(!t||t.dataset.extraLoadingReady===`1`)return;t.dataset.extraLoadingReady=`1`;let n=()=>{t.dataset.extraSrc||(e.classList.remove(`is-loading`),t.removeEventListener(`load`,n))};t.addEventListener(`load`,n),t.addEventListener(`loadedmetadata`,n,{once:!0}),t.addEventListener(`canplay`,n,{once:!0}),t instanceof HTMLVideoElement&&t.readyState>=HTMLMediaElement.HAVE_METADATA&&n()}),e.querySelectorAll(`video[data-gift-media-fallbacks], video[data-gift-media-fallback]`).forEach(e=>{if(e.dataset.giftMediaFallbackReady===`1`)return;e.dataset.giftMediaFallbackReady=`1`;let t=0,n=[];try{let t=JSON.parse(e.dataset.giftMediaFallbacks||`[]`);Array.isArray(t)&&(n=t.filter(e=>typeof e==`string`&&!!e.trim()))}catch{}n.length===0&&e.dataset.giftMediaFallback&&(n=[e.dataset.giftMediaFallback]),e.addEventListener(`error`,()=>{let r=n[t];r&&(t+=1,e.src=f(r,t),e.load())})})}function Tt(e=document){e.querySelectorAll(`.gift-map-canvas[data-world-map="1"]`).forEach(e=>{if(e.dataset.mapReady===`1`||e.dataset.mapObserveReady===`1`)return;e.dataset.mapObserveReady=`1`;let t=()=>{if(e.dataset.mapReady===`1`||e.dataset.mapStarting===`1`)return;if(I()){let t=kt(e);if(t){jt(t);return}let n=e.closest(`.gift-left-rail`);n&&jt(n)}e.dataset.mapStarting=`1`;let t=0,n=()=>{if(e.dataset.mapReady!==`1`){if(!(e.clientWidth>=40&&e.clientHeight>=40)&&t<45){t+=1,window.requestAnimationFrame(n);return}e.dataset.mapReady=`1`,e.dataset.mapStarting=`0`,Nt(e)}};e.clientWidth>=40&&e.clientHeight>=40?n():window.requestAnimationFrame(n)},n=e.closest(`.orbit3d-item`);if(n){e.addEventListener(`gift-extra-activate`,t,{once:!0}),n.addEventListener(`orbit3d-focus`,t,{once:!0}),n.addEventListener(`focusin`,t,{once:!0}),n.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&t()});return}if(e.addEventListener(`gift-extra-activate`,t),!(i()&&(e.closest(`.gift-left-rail`)||e.closest(`.env-extra-map`)))){if(i()){let n=e.closest(`.gift-extra-card--map`)??e;n.addEventListener(`pointerdown`,t,{once:!0}),n.addEventListener(`click`,t,{once:!0});return}Te(e,`map`,t)}}),Pt(e)}function Et(e){return Array.from(e.querySelectorAll(`.gift-map-memory-source`)).filter(e=>{let t=Number(e.dataset.lat),n=Number(e.dataset.lng);return Number.isFinite(t)&&Number.isFinite(n)})}function Dt(e){let t=e.dataset.photoUrl||``,n=e.dataset.media||``;return`
    ${t?`<img src="${l(t)}"${Fe(t)} alt="" loading="lazy"/>`:`<span class="gift-map-pin-fallback" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.35-6-10a6 6 0 1 1 12 0c0 4.65-6 10-6 10z"/><circle cx="12" cy="11" r="2.2" fill="currentColor" stroke="none"/></svg></span>`}
    ${n?`<span class="gift-map-pin-badge">${n===`voice`?`♪`:`▶`}</span>`:``}
  `}function Ot(e){if(I()&&!_e){_e=!0;try{e.setWorkerCount(1),e.setMaxParallelImageRequests(me)}catch{}}}function $(e){var t;(t=e.giftMapCleanup)==null||t.call(e),e.dataset.mapReady===`1`&&(e.dataset.mapReady=`0`),e.dataset.mapStarting=`0`}function kt(e){return e.closest(`.gift-left-rail.is-collapsed`)}var At=new WeakSet;function jt(e){At.has(e)||typeof MutationObserver>`u`||(At.add(e),new MutationObserver(()=>{e.classList.contains(`is-collapsed`)?document.querySelectorAll(`.gift-map-canvas[data-world-map="1"]`).forEach(e=>{e.closest(`.gift-left-rail`)||e.dispatchEvent(new CustomEvent(`gift-extra-activate`,{bubbles:!0}))}):i()||e.querySelectorAll(`.gift-map-canvas[data-world-map="1"]`).forEach(e=>{e.dispatchEvent(new CustomEvent(`gift-extra-activate`,{bubbles:!0}))})}).observe(e,{attributes:!0,attributeFilter:[`class`]}))}function Mt(e){if(!I())return{};let t=Se(e);return{canvasContextAttributes:{antialias:!1,preserveDrawingBuffer:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!1,desynchronized:!0,contextType:`webgl2`},pixelRatio:i()?1:Math.min(window.devicePixelRatio||1,t?de:ue),maxCanvasSize:i()?[768,768]:t?[1536,1536]:[1024,1024],maxTileCacheSize:fe,maxTileCacheZoomLevels:pe,refreshExpiredTiles:!1,renderWorldCopies:!1,fadeDuration:0,validateStyle:!1,collectResourceTiming:!1,scrollZoom:!1,boxZoom:!1,doubleClickZoom:!1,pitchWithRotate:!1,rollEnabled:!1,dragRotate:!1,touchZoomRotate:!1,touchPitch:!1,keyboard:!1,trackResize:!1,style:it(e)}}async function Nt(e){let t=e,i=Et(e);try{N||(N=Promise.all([r(()=>__flowersImportRetry(`./kreca6k1.js`,["./magqhlmq.js"]).then(e=>n(e.default)),__vite__mapDeps([0,1])),r(()=>Promise.resolve({}),__vite__mapDeps([2]))]).then(([e])=>e));let a=xe(await N);Ot(a),$(t),I()&&F&&F!==t&&$(F),I()&&(F=t);let o=i.length?Number(i[0].dataset.lat):21.03,s=i.length?Number(i[0].dataset.lng):105.85,l={container:e,style:it(e),center:[s,o],zoom:i.length===1?10.5:i.length===0?5:2.2,minZoom:1.4,maxZoom:15,attributionControl:!1,cooperativeGestures:!0,interactive:!0,...Mt(e),...e.closest(`.cgt-frame-runtime`)?{pixelRatio:1,maxCanvasSize:[640,640],maxTileCacheSize:12,maxTileCacheZoomLevels:1,fadeDuration:0,cooperativeGestures:!1,interactive:!1}:{}},u=new a.Map(l),d=0,f=!1,p=()=>{f||I()&&window.visualViewport&&window.visualViewport.scale!==1||(d&&cancelAnimationFrame(d),d=requestAnimationFrame(()=>{f||I()&&window.visualViewport&&window.visualViewport.scale!==1||(d=0,u.resize())}))},m=typeof ResizeObserver<`u`?new ResizeObserver(p):void 0;m==null||m.observe(e),window.addEventListener(`resize`,p,{passive:!0});let h=()=>$(t);window.addEventListener(`pagehide`,h,{once:!0}),t.giftMapResize=p,t.giftMapCleanup=()=>{if(!f){f=!0,d&&cancelAnimationFrame(d),m==null||m.disconnect(),window.removeEventListener(`resize`,p),window.removeEventListener(`pagehide`,h);try{u.remove()}catch{}t.giftMap===u&&(t.giftMap=void 0),F===t&&(F=null),t.giftMapResize=void 0,t.giftMapCleanup=void 0}},u.addControl(new a.NavigationControl({showCompass:!1}),`bottom-right`),u.addControl(new a.AttributionControl({compact:!0}),`bottom-left`);let g=new a.LngLatBounds;i.forEach(e=>{let t=Number(e.dataset.lat),n=Number(e.dataset.lng);g.extend([n,t]);let r=document.createElement(`div`);r.className=`gift-map-marker`;let i=document.createElement(`button`);i.className=`gift-map-pin`,i.type=`button`,i.dataset.memoryId=e.dataset.memoryId||``,i.dataset.caption=e.dataset.caption||``,i.dataset.photoUrl=e.dataset.photoUrl||``,i.dataset.photoUrls=e.dataset.photoUrls||`[]`,i.dataset.location=e.dataset.location||``,i.dataset.happenedAt=e.dataset.happenedAt||``,i.dataset.media=e.dataset.media||``,i.dataset.voiceUrl=e.dataset.voiceUrl||``,i.dataset.voiceDurationMs=e.dataset.voiceDurationMs||``,i.dataset.videoUrl=e.dataset.videoUrl||``,i.dataset.videoDurationMs=e.dataset.videoDurationMs||``,i.setAttribute(`aria-label`,e.dataset.caption||c(`map.memory`)),i.innerHTML=Dt(e),i.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),Ft(i)}),r.appendChild(i),new a.Marker({element:r,anchor:`bottom`}).setLngLat([n,t]).addTo(u)});let _=()=>{p(),i.length>1?u.fitBounds(g,{padding:{top:50,right:48,bottom:48,left:48},maxZoom:8,duration:0}):(u.setCenter([s,o]),u.setZoom(i.length===1?10.5:5))};u.once(`load`,()=>{e.classList.add(`is-loaded`);let t=e.querySelector(`.gift-map-loading`);t&&t.remove(),_(),window.setTimeout(_,80),window.setTimeout(_,320)}),u.once(`idle`,_),t.giftMap=u}catch{e.classList.add(`is-unavailable`);let t=e.querySelector(`.gift-map-loading`);t&&(t.textContent=c(`map.unavailable`))}}function Pt(e=document){e.querySelectorAll(`.gift-map-zoom`).forEach(e=>{e.dataset.mapReady!==`1`&&(e.dataset.mapReady=`1`,e.addEventListener(`click`,t=>{var n;t.preventDefault(),t.stopPropagation();let r=e.closest(`.gift-extra-card--map`),i=r==null?void 0:r.querySelector(`.gift-map-canvas`),a=i==null?void 0:i.giftMap;if(!a)return;i==null||(n=i.giftMapResize)==null||n.call(i);let o=e.dataset.mapZoom===`out`?-1:1,s=Math.max(a.getMinZoom(),Math.min(a.getMaxZoom(),a.getZoom()+o));a.easeTo({zoom:s,duration:260,essential:!0}),window.setTimeout(()=>{var e;return i==null||(e=i.giftMapResize)==null?void 0:e.call(i)},300)}))})}function Ft(e){var t;let n=e.dataset.caption||c(`map.savedMoment`),r=e.dataset.photoUrl||``,i=(()=>{let t=e=>typeof e!=`string`||!e.trim()?!1:e.startsWith(`/api/gift-media?`)||e.startsWith(`/__gift-media-proxy?`)||e.startsWith(`data:image/`)||e.startsWith(`blob:`)?!0:/^https:\/\//i.test(e);try{let n=JSON.parse(e.dataset.photoUrls||`[]`);return Array.isArray(n)?n.filter(t).slice(0,5):[]}catch{return t(r)?[r]:[]}})(),o=e.dataset.location||c(`map.somewhereSpecial`),s=e.dataset.happenedAt||``,u=e.dataset.media||``,d=e.dataset.voiceUrl||``,f=e.dataset.videoUrl||``,p=Number(e.dataset.voiceDurationMs),m=Number.isFinite(p)&&p>0?p:void 0,h=E(f,i.length?i:r?[r]:[]),g={escape:l,fallbackAttrs:Fe,loadingLabel:c(`media.loadingClip`),videoLabel:c(`media.playVideo`),photoLabel:c(`media.giftPhoto`)},_=document.createElement(`div`);_.className=`gift-memory-modal`,_.setAttribute(`role`,`dialog`),_.setAttribute(`aria-label`,c(`map.memory`)),_.innerHTML=`
    <div class="gift-memory-dialog">
      <button class="gift-memory-close" type="button" aria-label="${l(c(`common.close`))}">&times;</button>
      <div class="gift-memory-media">
        <div class="gift-memory-stage">${O(h[0],g)}</div>
        ${te(h,0,g)}
      </div>
      <div class="gift-memory-text">
      <p class="gift-memory-date">${l(s||o)}</p>
      <h3>${l(n)}</h3>
      <p class="gift-memory-location">${l(o)}</p>
      ${d?`
        <div class="gift-memory-voice">
          ${C({id:`giftMapVoice${V(e.dataset.memoryId,`memory`)}`,title:`Voice note`,subtitle:`tap to listen`,durationLabel:B(m),audioUrl:d,x:0,y:0,w:308,h:76,variant:`paper`})}
        </div>
      `:``}
      ${!d&&!f&&u?`<div class="gift-memory-chip">${u===`voice`?`Voice note attached`:`Video attached`}</div>`:``}
      </div>
    </div>
  `;let v=()=>{_.querySelectorAll(`video`).forEach(e=>e.pause()),_.remove()};_.addEventListener(`click`,e=>{e.target===_&&v()}),(t=_.querySelector(`.gift-memory-close`))==null||t.addEventListener(`click`,v);let y=e.getRootNode();y instanceof ShadowRoot?y.appendChild(_):document.body.appendChild(_),a(_,v),T(_),wt(_);let b=_.querySelector(`.gift-memory-stage`);_.querySelectorAll(`.gift-memory-thumb`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation();let n=Number(e.dataset.memoryMediaIndex),r=h[n];b&&r&&!e.classList.contains(`is-active`)&&(b.querySelectorAll(`video`).forEach(e=>e.pause()),b.innerHTML=O(r,g),_.querySelectorAll(`.gift-memory-thumb`).forEach(t=>{let n=t===e;t.classList.toggle(`is-active`,n),t.setAttribute(`aria-pressed`,n?`true`:`false`)}),wt(b))})})}function It(){return`
    .gift-extra-elements {
      width: 100%;
      margin: 4px 0 10px;
    }
    .gift-extra-elements--og {
      margin-bottom: 30px;
    }
    .gift-extra-elements-inner {
      display: grid;
      gap: 14px;
      width: 100%;
    }
    .gift-extra-card {
      width: 100%;
      box-sizing: border-box;
      overflow: hidden;
      border: 1px solid rgba(196,184,164,0.72);
      border-bottom: 4px solid rgba(180,165,138,0.86);
      border-radius: 22px;
      background:
        linear-gradient(180deg, rgba(248,244,236,0.98), rgba(242,234,217,0.94)),
        #F2EAD9;
      box-shadow:
        0 16px 34px rgba(88,69,35,0.13),
        inset 0 1px 0 rgba(255,255,255,0.74);
    }
    .gift-extra-card--voice {
      min-height: 84px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      isolation: isolate;
      overflow: hidden;
      border: 1px solid rgba(196,184,164,0.72);
      border-bottom: 3px solid rgba(180,165,138,0.82);
      border-radius: 999px;
      background:
        linear-gradient(180deg, rgba(250,246,237,0.98), rgba(242,234,217,0.96)),
        #F2EAD9;
      box-shadow:
        0 14px 28px rgba(88,69,35,0.12),
        inset 0 1px 0 rgba(255,255,255,0.74);
    }
    .gift-extra-voice-flowers {
      position: absolute;
      inset: -42px -18px;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
      opacity: 0.5;
    }
    .gift-extra-voice-flower {
      position: absolute;
      width: 46px;
      height: 46px;
      object-fit: contain;
      transform-origin: center;
      filter: saturate(0.88) sepia(0.08);
      animation: gift-extra-voice-fall 11s linear infinite;
      will-change: transform;
    }
    .gift-extra-voice-flowers[data-offscreen] .gift-extra-voice-flower { animation-play-state: paused; }
    .gift-extra-voice-flower--1 {
      left: 8%;
      top: -24px;
      width: 56px;
      height: 56px;
      opacity: 0.44;
      animation-duration: 12.5s;
      animation-delay: -6.5s;
    }
    .gift-extra-voice-flower--2 {
      left: 34%;
      top: -34px;
      opacity: 0.38;
      animation-duration: 10.8s;
      animation-delay: -2.2s;
    }
    .gift-extra-voice-flower--3 {
      left: 61%;
      top: -30px;
      width: 64px;
      height: 64px;
      opacity: 0.42;
      animation-duration: 13.6s;
      animation-delay: -9.1s;
    }
    .gift-extra-voice-flower--4 {
      left: 83%;
      top: -22px;
      width: 50px;
      height: 50px;
      opacity: 0.36;
      animation-duration: 11.7s;
      animation-delay: -4.4s;
    }
    .gift-extra-card--spotify {
      --gift-extra-spotify-frame-height: 80px;
      --gift-extra-spotify-radius: 14px;
      padding: 8px;
      border-radius: 26px;
      background:
        linear-gradient(180deg, rgba(248,244,236,0.34), rgba(242,234,217,0.10)),
        rgba(248,244,236,0.08);
      border-color: rgba(255,255,255,0.42);
      border-bottom-color: rgba(180,165,138,0.24);
      -webkit-backdrop-filter: blur(16px) saturate(120%);
      backdrop-filter: blur(16px) saturate(120%);
      box-shadow:
        0 18px 34px rgba(88,69,35,0.10),
        inset 0 1px 0 rgba(255,255,255,0.42);
    }
    .gift-extra-card--clip {
      padding: 8px;
      border-radius: 26px;
      overflow: hidden;
      background:
        linear-gradient(180deg, rgba(248,244,236,0.72), rgba(242,234,217,0.48)),
        rgba(242,234,217,0.50);
    }
    .gift-extra-card--map {
      padding: 12px;
      border-radius: 28px;
      background:
        linear-gradient(180deg, rgba(248,244,236,0.70), rgba(232,221,197,0.46)),
        rgba(242,234,217,0.50);
      border-color: rgba(255,255,255,0.46);
      border-bottom-color: rgba(180,165,138,0.40);
      box-shadow:
        0 18px 34px rgba(88,69,35,0.12),
        inset 0 1px 0 rgba(255,255,255,0.54);
    }
    .gift-map-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 2px 4px 10px;
      color: #163D22;
    }
    .gift-map-kicker {
      margin: 0 0 2px;
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: rgba(29,61,84,0.50);
    }
    .gift-map-head h3 {
      margin: 0;
      font-family: Georgia, "Source Serif 4", serif;
      font-size: 22px;
      line-height: 1.05;
      color: #163D22;
    }
    .gift-map-zoom-controls {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px;
      border-radius: 999px;
      background: rgba(248,244,236,0.34);
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.36),
        0 4px 9px rgba(14,46,24,0.06);
      -webkit-backdrop-filter: blur(12px) saturate(125%);
      backdrop-filter: blur(12px) saturate(125%);
    }
    .gift-map-zoom {
      width: 33px;
      height: 33px;
      border-radius: 999px;
      border: 1px solid rgba(242,234,217,0.36);
      display: grid;
      place-items: center;
      background: rgba(30,77,43,0.92);
      color: #F2EAD9;
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 21px;
      font-weight: 800;
      line-height: 1;
      cursor: pointer;
      box-shadow:
        0 2px 5px rgba(14,46,24,0.10),
        inset 0 1px 0 rgba(255,255,255,0.10);
    }
    .gift-map-zoom[data-map-zoom="out"] {
      background: rgba(30,77,43,0.82);
    }
    .gift-map-canvas {
      position: relative;
      height: 214px;
      overflow: hidden;
      border-radius: 22px;
      background:
        radial-gradient(circle at 20% 18%, rgba(255,255,255,0.75), transparent 24%),
        linear-gradient(135deg, rgba(225,213,184,0.96), rgba(194,215,191,0.88) 48%, rgba(232,221,197,0.96));
      box-shadow:
        inset 0 0 0 1px rgba(255,255,255,0.40),
        inset 0 -20px 50px rgba(22,61,34,0.08);
    }
    .gift-map-canvas::after {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 2;
      background:
        radial-gradient(circle at 16% 12%, rgba(248,244,236,0.40), transparent 26%),
        linear-gradient(180deg, rgba(248,244,236,0.03), rgba(242,234,217,0.13));
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.24);
    }
    .gift-map-loading {
      position: absolute;
      inset: 0;
      z-index: 3;
      display: grid;
      place-items: center;
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(29,61,84,0.58);
      background: rgba(242,234,217,0.46);
      -webkit-backdrop-filter: blur(10px);
      backdrop-filter: blur(10px);
    }
    html[data-quality="low"] .gift-map-loading {
      background: rgba(242,234,217,0.88);
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
    .gift-map-memory-source {
      display: none;
    }
    .gift-map-canvas .maplibregl-canvas {
      filter: saturate(0.84) contrast(0.92) sepia(0.10);
    }
    .gift-map-canvas .maplibregl-control-container {
      position: relative;
      z-index: 4;
    }
    .gift-map-canvas .maplibregl-ctrl-attrib {
      border-radius: 999px 0 0 0;
      color: rgba(22,61,34,0.58);
      background: rgba(248,244,236,0.58);
      font-size: 9px;
      -webkit-backdrop-filter: blur(8px);
      backdrop-filter: blur(8px);
    }
    .gift-map-canvas .maplibregl-ctrl-bottom-right {
      display: none;
    }
    .gift-map-marker {
      width: 0;
      height: 0;
      z-index: 3;
    }
    .gift-map-pin {
      width: 56px;
      height: 56px;
      padding: 4px;
      border: 2px solid rgba(248,244,236,0.96);
      border-bottom-width: 5px;
      border-radius: 18px 18px 18px 6px;
      background: rgba(248,244,236,0.94);
      box-shadow: 0 10px 20px rgba(22,61,34,0.20);
      transform: translate(-50%, -50%) rotate(-4deg);
      cursor: pointer;
      overflow: visible;
      pointer-events: auto;
      transition: transform 160ms ease, box-shadow 160ms ease;
    }
    .gift-map-pin:hover {
      transform: translate(-50%, -50%) rotate(-4deg) scale(1.04);
    }
    .gift-map-marker:nth-of-type(even) .gift-map-pin {
      transform: translate(-50%, -50%) rotate(5deg);
    }
    .gift-map-marker:nth-of-type(even) .gift-map-pin:hover {
      transform: translate(-50%, -50%) rotate(5deg) scale(1.04);
    }
    .gift-map-pin img,
    .gift-map-pin-fallback {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      border-radius: 13px 13px 13px 4px;
      object-fit: cover;
      background: linear-gradient(135deg, #F5EFE0, #D3DFC8);
      color: #36563A;
    }
    .gift-map-pin-badge {
      position: absolute;
      right: -5px;
      bottom: -5px;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      display: grid;
      place-items: center;
      background: #1E4D2B;
      color: #F2EAD9;
      font-size: 11px;
      border: 2px solid rgba(248,244,236,0.98);
    }
    .gift-memory-modal {
      position: fixed;
      inset: 0;
      z-index: 23050;
      display: grid;
      place-items: center;
      padding: 22px;
      background: rgba(22,61,34,0.28);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
    }
    .gift-memory-dialog {
      width: min(340px, 100%);
      max-height: calc(100vh - 44px);
      max-height: calc(100dvh - 44px);
      overflow-y: auto;
      overscroll-behavior: contain;
      box-sizing: border-box;
      border-radius: 28px;
      padding: 14px 14px 18px;
      background:
        linear-gradient(180deg, rgba(248,244,236,0.86), rgba(242,234,217,0.64)),
        rgba(242,234,217,0.60);
      border: 1px solid rgba(255,255,255,0.58);
      box-shadow: 0 28px 70px rgba(14,46,24,0.26);
      color: #163D22;
      position: relative;
      -webkit-backdrop-filter: blur(24px) saturate(140%);
      backdrop-filter: blur(24px) saturate(140%);
    }
    .gift-memory-close {
      position: absolute;
      top: 10px;
      right: 12px;
      z-index: 2;
      width: 32px;
      height: 32px;
      border: 0;
      border-radius: 999px;
      background: rgba(22,61,34,0.14);
      color: #163D22;
      font-size: 22px;
      cursor: pointer;
    }
    .gift-memory-photo {
      width: 100%;
      aspect-ratio: 1 / 0.78;
      object-fit: cover;
      border-radius: 22px;
      background: rgba(22,61,34,0.10);
      box-shadow: inset 0 0 0 1px rgba(255,255,255,0.32);
    }
    .gift-memory-photo.is-empty {
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, rgba(90,138,100,0.22), rgba(248,244,236,0.42));
    }
    .gift-memory-photo-strip {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
      margin-top: 8px;
    }
    .gift-memory-thumb {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: 1;
      padding: 0;
      border: 0;
      border-radius: 10px;
      overflow: hidden;
      background: rgba(22,61,34,0.10);
      cursor: pointer;
      opacity: 0.72;
      transition: opacity 160ms ease, box-shadow 160ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .gift-memory-thumb.is-active {
      opacity: 1;
      box-shadow: 0 0 0 2px #F8F4EC, 0 0 0 4px rgba(30,77,43,0.72);
    }
    .gift-memory-thumb:focus-visible {
      outline: 2px solid #1E4D2B;
      outline-offset: 2px;
    }
    .gift-memory-photo-strip img,
    .gift-memory-photo-strip video {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 10px;
      background: rgba(22,61,34,0.10);
      pointer-events: none;
    }
    .gift-memory-thumb-play {
      position: absolute;
      inset: 50% auto auto 50%;
      width: 22px;
      height: 22px;
      transform: translate(-50%, -50%);
      border-radius: 999px;
      background: rgba(22,61,34,0.62);
      box-shadow: 0 2px 6px rgba(14,46,24,0.24);
    }
    .gift-memory-thumb-play::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 54%;
      transform: translate(-50%, -50%);
      border-style: solid;
      border-width: 5px 0 5px 8px;
      border-color: transparent transparent transparent #F8F4EC;
    }
    .gift-memory-stage > img,
    .gift-memory-stage > .gift-memory-video-shell {
      display: block;
    }
    /* A phone on its side: the media beside the words, so the whole pin card fits the short screen. */
    @media (orientation: landscape) and (max-height: 520px) {
      .gift-memory-modal {
        padding: 12px;
      }
      .gift-memory-dialog {
        width: min(620px, 100%);
        max-height: calc(100vh - 24px);
        max-height: calc(100dvh - 24px);
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
        column-gap: 16px;
        align-items: start;
      }
      .gift-memory-text {
        padding-top: 22px;
      }
      .gift-memory-text .gift-memory-date {
        margin-top: 0;
      }
    }
    .gift-memory-date {
      margin: 14px 2px 4px;
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(29,61,84,0.54);
    }
    .gift-memory-dialog h3 {
      margin: 0 2px 8px;
      font-family: Georgia, "Source Serif 4", serif;
      font-size: 26px;
      line-height: 1.05;
    }
    .gift-memory-location {
      margin: 0 2px;
      font-family: Georgia, "Source Serif 4", serif;
      font-size: 15px;
      font-style: italic;
      color: rgba(30,77,43,0.68);
      line-height: 1.35;
    }
    .gift-memory-voice {
      margin: 16px 0 0;
    }
    .gift-memory-video {
      display: block;
      width: 100%;
      margin: 14px 0 0;
      border-radius: 18px;
      overflow: hidden;
      background: #163D22;
      clip-path: inset(0 round 18px);
      box-shadow:
        0 9px 18px rgba(88,69,35,0.08),
        inset 0 1px 0 rgba(255,255,255,0.28);
    }
    .gift-memory-video-shell {
      position: relative;
      overflow: hidden;
      border-radius: 22px;
      background: rgba(22,61,34,0.10);
      clip-path: inset(0 round 22px);
      isolation: isolate;
    }
    .gift-memory-video-shell .gift-extra-media-loading {
      border-radius: inherit;
    }
    .gift-memory-video--hero {
      aspect-ratio: 1 / 0.78;
      margin-top: 0;
      object-fit: cover;
      background: rgba(22,61,34,0.10);
      border-radius: 22px;
      clip-path: inset(0 round 22px);
    }
    .gift-memory-voice .gvp-player {
      position: relative;
      left: auto !important;
      top: auto !important;
      width: 100% !important;
      max-width: 100%;
      resize: none;
      z-index: 1;
    }
    .gift-memory-voice .gvp-paper {
      border-bottom-width: 2px;
      box-shadow:
        0 9px 18px rgba(88,69,35,0.08),
        inset 0 1px 0 rgba(255,255,255,0.62);
    }
    .gift-memory-chip {
      display: inline-flex;
      margin: 14px 2px 0;
      padding: 7px 10px;
      border-radius: 999px;
      background: rgba(30,77,43,0.10);
      color: #1E4D2B;
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 12px;
      font-weight: 700;
    }
    .gift-extra-platform-shell {
      overflow: hidden;
      border-radius: 20px;
      background: #121212;
      box-shadow:
        0 8px 18px rgba(14,46,24,0.10),
        inset 0 0 0 1px rgba(255,255,255,0.06);
    }
    .gift-extra-card--spotify .gift-extra-platform-shell {
      height: var(--gift-extra-spotify-frame-height, 80px);
      border-radius: var(--gift-extra-spotify-radius, 14px);
    }
    .gift-extra-card--voice .gvp-player {
      position: relative;
      left: auto !important;
      top: auto !important;
      width: 100% !important;
      max-width: 100%;
      resize: none;
      z-index: 1;
    }
    .gift-extra-card--voice .gvp-paper {
      background:
        linear-gradient(180deg, rgba(250,246,237,0.96), rgba(242,234,217,0.92)),
        #F2EAD9;
      border-color: rgba(196,184,164,0.68);
      border-bottom-color: rgba(180,165,138,0.82);
      box-shadow:
        0 8px 18px rgba(88,69,35,0.08),
        inset 0 1px 0 rgba(255,255,255,0.64);
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
    .gift-extra-elements--og .gvp-paper {
      background: transparent;
      border-color: rgba(255,255,255,0.34);
      border-bottom-width: 2px;
      border-bottom-color: rgba(180,165,138,0.12);
      box-shadow:
        0 10px 20px rgba(88,69,35,0.055),
        inset 0 1px 0 rgba(255,255,255,0.28);
      -webkit-backdrop-filter: blur(38px) saturate(170%);
      backdrop-filter: blur(38px) saturate(170%);
    }
    .gift-extra-elements--og .gift-extra-card--voice .gvp-paper {
      background:
        linear-gradient(180deg, rgba(250,246,237,0.96), rgba(242,234,217,0.92)),
        #F2EAD9;
      border-color: rgba(196,184,164,0.68);
      border-bottom-color: rgba(180,165,138,0.82);
      box-shadow:
        0 8px 18px rgba(88,69,35,0.08),
        inset 0 1px 0 rgba(255,255,255,0.64);
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
    .gift-extra-elements--og .gvp-paper .gvp-play {
      box-shadow: 0 8px 16px rgba(14,46,24,0.20);
      border-bottom-width: 4px;
    }
    .gift-extra-embed {
      position: relative;
      aspect-ratio: 16 / 9;
      width: 100%;
      overflow: hidden;
      border-radius: 20px;
      background: #163D22;
      clip-path: inset(0 round 20px);
      isolation: isolate;
    }
    .gift-extra-media-loading {
      position: absolute;
      inset: 0;
      z-index: 1;
      display: grid;
      place-items: center;
      color: rgba(242,234,217,0.92);
      font: 700 12px/1.2 Inter, system-ui, sans-serif;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      background:
        radial-gradient(circle at center, rgba(242,234,217,0.12), transparent 34%),
        #163D22;
      pointer-events: none;
      transition: opacity 180ms ease, visibility 180ms ease;
    }
    .gift-extra-media-loading::before {
      content: "";
      position: absolute;
      width: 32px;
      height: 32px;
      border-radius: 999px;
      border: 2px solid rgba(242,234,217,0.26);
      border-top-color: rgba(242,234,217,0.92);
      transform: translateY(-24px);
      animation: gift-extra-spin 780ms linear infinite;
    }
    .gift-extra-embed:not(.is-loading) .gift-extra-media-loading,
    .gift-extra-platform-shell:not(.is-loading) .gift-extra-media-loading,
    .gift-memory-video-shell:not(.is-loading) .gift-extra-media-loading {
      opacity: 0;
      visibility: hidden;
    }
    .gift-extra-embed.is-awaiting-tap .gift-extra-media-loading::before {
      display: none;
    }
    /* A hidden spinner still ticks every frame; stop it once loading ends. */
    .gift-extra-embed:not(.is-loading) .gift-extra-media-loading::before,
    .gift-extra-platform-shell:not(.is-loading) .gift-extra-media-loading::before,
    .gift-memory-video-shell:not(.is-loading) .gift-extra-media-loading::before {
      animation: none;
    }
    /* Low tier (gift/src/device-quality.ts): the voice-note flowers rest in
       place, and the map and map controls drop their filters and blur. */
    html[data-quality="low"] .gift-extra-voice-flower {
      animation: none;
      filter: none;
      will-change: auto;
    }
    html[data-quality="low"] .gift-map-canvas .maplibregl-canvas {
      filter: none;
    }
    html[data-quality="low"] .gift-map-zoom-controls {
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
    @keyframes gift-extra-spin {
      to { transform: translateY(-24px) rotate(360deg); }
    }
    @keyframes gift-extra-voice-fall {
      0% { transform: translate3d(-8px, -12px, 0) rotate(-18deg) scale(0.94); }
      48% { transform: translate3d(10px, 66px, 0) rotate(10deg) scale(1.02); }
      100% { transform: translate3d(-6px, 138px, 0) rotate(24deg) scale(0.96); }
    }
    @media (prefers-reduced-motion: reduce) {
      .gift-extra-voice-flower {
        animation: none;
      }
    }
    .gift-extra-embed iframe,
    .gift-extra-embed video,
    .gift-extra-spotify-frame {
      display: block;
      width: 100%;
      border: 0;
      border-radius: inherit;
    }
    .gift-extra-embed iframe {
      position: absolute;
      inset: 0;
      height: 100%;
    }
    /* Low tier: a lighter player. YouTube picks its stream from the player's
       own size, so the frame lays out at half size and is scaled up: a smaller
       stream to decode and composite on a budget GPU (owner choice 2026-09-29:
       tap to play, lighter player). Taps map through the transform. */
    html[data-quality="low"] .gift-extra-embed iframe {
      inset: auto;
      top: 0;
      left: 0;
      width: 50%;
      height: 50%;
      border-radius: 10px;
      transform: scale(2);
      transform-origin: 0 0;
    }
    .gift-extra-embed video {
      position: absolute;
      inset: 0;
      height: 100%;
      object-fit: cover;
      background: #163D22;
    }
    .gift-extra-spotify-frame {
      height: var(--gift-extra-spotify-frame-height, 80px);
      min-height: 0;
      border-radius: var(--gift-extra-spotify-radius, 14px);
      background: #121212;
    }
    @media (max-width: 360px) {
      .gift-extra-card--voice {
        min-height: 78px;
      }
      .gift-extra-card--voice .gvp-player {
        min-width: 0;
      }
    }
  `}globalThis.__flowersImportRetryV=4;export{q as C,g as D,Je as E,J as S,qe as T,st as _,Ze as a,j as b,re as c,Q as d,mt as f,ge as g,je as h,gt as i,ne as l,H as m,k as n,Ke as o,W as p,pt as r,U as s,A as t,We as u,ct as v,Ye as w,ut as x,lt as y};
function __flowersImportRetry(u,d){return import(u).catch(function(e){if((typeof window!=="undefined"&&window.__flowersLeaving)||/[?&]retry=1(?:&|$)/.test(u)||!/Importing a module script failed|dynamically imported module|Failed to fetch|error loading dynamically imported module/i.test(String(e&&e.message||e)))throw e;var x=new URL(u,import.meta.url);var h=[x.href];if(d&&d.length){for(var i=0;i<d.length;i++){try{h.push(new URL(d[i],import.meta.url).href);}catch(_){}}}var p=typeof fetch==="function"?Promise.all(h.map(function(a){return fetch(a,{cache:"reload",mode:"cors",credentials:"omit"}).catch(function(){});})):Promise.resolve();return p.then(function(){x.searchParams.set("retry","1");return import(x.href).catch(function(e2){if(typeof window!=="undefined"&&!window.__flowersLeaving&&!window.__flowersAssetRetryPending&&d&&d.length&&/Importing a module script failed|dynamically imported module|Failed to fetch|error loading dynamically imported module/i.test(String(e2&&e2.message||e2))){try{var l=new URL(window.location.href);if(l.searchParams.get("_giftAssetRetry")!=="1"){window.__flowersAssetRetryPending=true;l.searchParams.set("_giftAssetRetry","1");window.location.replace(l.toString());return new Promise(function(){});}}catch(_){}}throw e2;});});});}
