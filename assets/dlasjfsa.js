import{r as e}from"./j6m1342j.js";import{t}from"./f26dec3l.js";import{i as n,o as r}from"./i6bmptea.js";import{r as i,t as a}from"./jw66giy5.js";import{l as o,p as s,u as c}from"./mjv299z6.js";function l(e){if(!e.querySelector(`br, p, div, li, blockquote, section, h1, h2, h3, h4, h5, h6`))return e.textContent??``;let t=``,n=!1;function r(e){if(e.nodeName===`BR`){t+=`
`,n=!1;return}let i=/^(P|DIV|LI|BLOCKQUOTE|SECTION|H[1-6])$/.test(e.nodeName);(i||e.nodeType===3)&&((i||n)&&t&&!t.endsWith(`
`)&&(t+=`
`),n=!1),e.nodeType===3?t+=e.textContent??``:e.childNodes.forEach(r),i&&(n=!0)}return e.childNodes.forEach(r),t}var u=[`latin`,`cyrillic`,`greek`,`arabic`,`hebrew`,`devanagari`,`thai`,`han`,`hiragana`,`katakana`,`hangul`,`emoji`,`other`],d={latin:{id:`latin`,label:`Latin`,fontFamily:`'Source Serif 4', 'IBM Plex Serif', Georgia, serif`,fontLabel:`Source Serif 4`,googleFontParam:`Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400`},cyrillic:{id:`cyrillic`,label:`Cyrillic`,fontFamily:`'IBM Plex Serif', 'Noto Serif', Georgia, serif`,fontLabel:`IBM Plex Serif`,googleFontParam:`IBM+Plex+Serif:ital,wght@0,400;1,400`},greek:{id:`greek`,label:`Greek`,fontFamily:`'IBM Plex Serif', 'Noto Serif', Georgia, serif`,fontLabel:`IBM Plex Serif`,googleFontParam:`IBM+Plex+Serif:ital,wght@0,400;1,400`},arabic:{id:`arabic`,label:`Arabic`,fontFamily:`'IBM Plex Sans Arabic', 'Noto Sans Arabic', sans-serif`,fontLabel:`IBM Plex Sans Arabic`,googleFontParam:`IBM+Plex+Sans+Arabic:wght@400`},hebrew:{id:`hebrew`,label:`Hebrew`,fontFamily:`'IBM Plex Sans Hebrew', 'Noto Sans Hebrew', sans-serif`,fontLabel:`IBM Plex Sans Hebrew`,googleFontParam:`IBM+Plex+Sans+Hebrew:wght@400`},devanagari:{id:`devanagari`,label:`Devanagari`,fontFamily:`'IBM Plex Sans Devanagari', 'Noto Sans Devanagari', sans-serif`,fontLabel:`IBM Plex Sans Devanagari`,googleFontParam:`IBM+Plex+Sans+Devanagari:wght@400`},thai:{id:`thai`,label:`Thai`,fontFamily:`'IBM Plex Sans Thai', 'Noto Sans Thai', sans-serif`,fontLabel:`IBM Plex Sans Thai`,googleFontParam:`IBM+Plex+Sans+Thai:wght@400`},han:{id:`han`,label:`Chinese`,fontFamily:`'Noto Sans SC', 'IBM Plex Sans SC', sans-serif`,fontLabel:`Noto Sans SC`,googleFontParam:`Noto+Sans+SC:wght@400`},hiragana:{id:`hiragana`,label:`Japanese`,fontFamily:`'Noto Sans JP', 'IBM Plex Sans JP', sans-serif`,fontLabel:`Noto Sans JP`,googleFontParam:`Noto+Sans+JP:wght@400`},katakana:{id:`katakana`,label:`Japanese`,fontFamily:`'Noto Sans JP', 'IBM Plex Sans JP', sans-serif`,fontLabel:`Noto Sans JP`,googleFontParam:`Noto+Sans+JP:wght@400`},hangul:{id:`hangul`,label:`Korean`,fontFamily:`'Noto Sans KR', 'IBM Plex Sans KR', sans-serif`,fontLabel:`Noto Sans KR`,googleFontParam:`Noto+Sans+KR:wght@400`},emoji:{id:`emoji`,label:`Emoji`,fontFamily:`'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif`,fontLabel:`System emoji`},other:{id:`other`,label:`Other scripts`,fontFamily:`'Noto Sans', sans-serif`,fontLabel:`Noto Sans`,googleFontParam:`Noto+Sans:wght@400`}};function f(e){return e>=127744&&e<=129791||e>=128512&&e<=128591||e>=128640&&e<=128767||e>=9728&&e<=10175||e>=129280&&e<=129535||e>=129648&&e<=129791}function p(e){return f(e)?`emoji`:e<=127||e>=160&&e<=591||e>=7680&&e<=7935?`latin`:e>=1024&&e<=1327||e>=11744&&e<=11775||e>=42560&&e<=42655?`cyrillic`:e>=880&&e<=1023||e>=7936&&e<=8191?`greek`:e>=1536&&e<=1791||e>=1872&&e<=1919||e>=2208&&e<=2303||e>=64336&&e<=65023||e>=65136&&e<=65279?`arabic`:e>=1424&&e<=1535?`hebrew`:e>=2304&&e<=2431?`devanagari`:e>=3584&&e<=3711?`thai`:e>=12352&&e<=12447?`hiragana`:e>=12448&&e<=12543?`katakana`:e>=19968&&e<=40959||e>=13312&&e<=19903||e>=131072&&e<=173791?`han`:e>=44032&&e<=55215||e>=4352&&e<=4607||e>=12592&&e<=12687?`hangul`:/\s/u.test(String.fromCodePoint(e))?`latin`:`other`}function m(e){if(!e)return`latin`;let t=e.codePointAt(0);return t===void 0?`latin`:p(t)}function h(e){let t=(e==null?void 0:e.templateId)??``;return(e==null?void 0:e.surfaceKind)===`letter`&&t===`og`?{fontFamily:`Georgia, 'Times New Roman', serif`,fontLabel:`Georgia`}:{fontFamily:d.latin.fontFamily,fontLabel:d.latin.fontLabel,googleFontParam:d.latin.googleFontParam}}function g(e,t){return e===`latin`?{...d.latin,fontFamily:t.fontFamily,fontLabel:t.fontLabel,googleFontParam:t.googleFontParam??d.latin.googleFontParam}:d[e]}function _(e){let t=new Set;for(let n of e){let e=m(n);/\s/u.test(n)||t.add(e)}return u.filter(e=>t.has(e))}function v(e,t){if(!e)return[];let n=[],r=null,i=``,a=()=>{if(!i)return;let e=r??`latin`,a=g(e,t),o=n[n.length-1];if(o&&o.script===e){o.text+=i;return}n.push({text:i,script:e,fontFamily:a.fontFamily,fontLabel:a.fontLabel}),i=``};for(let t of e){let e=m(t);if(r===null){r=e,i=t;continue}if(e===r){i+=t;continue}a(),r=e,i=t}return a(),n}function y(e,t){let n=new Set;t.googleFontParam&&n.add(t.googleFontParam);for(let r of _(e)){let e=g(r,t);e.googleFontParam&&n.add(e.googleFontParam)}return n.size===0&&d.latin.googleFontParam&&n.add(d.latin.googleFontParam),[...n]}var b=new Set,ee=[`[data-sincerely-preview-note-text] p`,`[data-sincerely-preview-note-text]`,`.gift-left-rail-note-body`,`.misc-princess-text-body`,`[data-zone="note"]`,`[data-env-card-fit="message"]`,`.nb-overlay--text`,`.note-text`,`.ll-message`,`.pc-message p`,`.fr-message`,`.share-note-text`,`[data-flowers-auto-text-inner]`].join(`,`);function te(e,t){if(typeof document>`u`)return;let n=y(e,t);if(!n.length)return;let r=n.slice().sort().join(`|`);if(b.has(r))return;b.add(r);let i=`https://fonts.googleapis.com/css2?${n.map(e=>`family=${e}`).join(`&`)}&display=swap`;if(document.querySelector(`link[data-gift-note-script-fonts="${r}"]`))return;let a=document.createElement(`link`);a.rel=`stylesheet`,a.href=i,a.dataset.giftNoteScriptFonts=r,document.head.appendChild(a)}function x(e){let t=e instanceof HTMLElement?e:null;if(t!=null&&t.closest(`.gift-letter-section`))return h({surfaceKind:`letter`,templateId:`og`});if(typeof window<`u`){let e=new URLSearchParams(window.location.search);if((e.get(`card`)||e.get(`cardId`)||``)===`og`)return h({surfaceKind:`letter`,templateId:`og`})}return h({surfaceKind:`card`})}function S(e){return!!e.closest(`[data-zone="fromFor"], .nb-overlay--fromfor`)}function C(e,t,n){let r=n??x(e);te(t,r),e.replaceChildren();let i=v(t,r);if(!i.length){e.textContent=t;return}for(let t of i){let n=document.createElement(`span`);n.className=`gift-note-script-run`,n.style.fontFamily=t.fontFamily,n.textContent=t.text,e.appendChild(n)}e.dataset.giftNoteScriptHydrated=`true`,e.dispatchEvent(new CustomEvent(`flowers:gift-note-script-hydrated`,{bubbles:!0}))}function w(e,t){if(S(e)||e.dataset.giftNoteScriptHydrated===`true`)return;if(e.querySelector(`.gift-note-script-run`)){e.dataset.giftNoteScriptHydrated=`true`;return}let n=l(e);n.trim()&&C(e,n,t??x(e))}function T(e=document){let t=new Set;e.querySelectorAll(ee).forEach(e=>{if(!t.has(e)&&!e.closest(`.misc-inspiration-extras--misc-screen-17, .misc-inspiration-extras--misc-screen-20`)){if(t.add(e),e.matches(`[data-env-card-fit="message"]`)){let t=e.querySelector(`:scope > [data-flowers-auto-text-inner]`);t&&w(t);return}if(!e.closest(`.env-imported-card-text--message`)){if(e.matches(`[data-sincerely-preview-note-text]`)){e.querySelectorAll(`p`).forEach(e=>{e instanceof HTMLElement&&w(e)}),e.querySelector(`p`)||w(e);return}if(e.matches(`[data-zone="note"]`)){let t=e.querySelector(`[data-flowers-auto-text-inner]`);if(t){w(t);return}}if(e.matches(`.nb-overlay--text`)){let t=e.querySelector(`.nb-overlay-inner`);if(t){w(t);return}}w(e)}}})}function E(e=document){requestAnimationFrame(()=>{T(e),t().then(()=>T(e))})}n();var D=`flowers-gift-full-note-modal-styles`,O=`flowers-gift-full-note-modal-root`,k=320,A=``,j=null;function ne(){let e=document.getElementById(D);e&&e.remove();let t=document.createElement(`style`);t.id=D,t.textContent=`
    .flowers-gift-full-note-modal {
      position: fixed;
      inset: 0;
      z-index: 23050;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(20px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right))
        max(20px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));
      background: rgba(8, 2, 14, 0.62);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      /* Hidden only after the fade, so closing still fades out. */
      transition: opacity 240ms ease, visibility 0s linear 240ms;
    }
    .flowers-gift-full-note-modal.is-open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition: opacity 240ms ease, visibility 0s;
      /* The blur exists only while open: a closed, transparent root with a
         full-screen backdrop blur still cost budget GPUs ~20% of their frames. */
      backdrop-filter: blur(10px) saturate(1.2);
      -webkit-backdrop-filter: blur(10px) saturate(1.2);
    }
    html[data-quality="low"] .flowers-gift-full-note-modal.is-open {
      background: rgba(8, 2, 14, 0.8);
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    .flowers-gift-full-note-modal.is-closing {
      opacity: 0;
      pointer-events: none;
    }
    .flowers-gift-full-note-modal__card {
      width: min(100%, 420px);
      max-height: min(calc(100vh - 40px), 680px);
      max-height: min(calc(100dvh - 40px), 680px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 9px;
      overflow: hidden;
      padding: 15px 16px 17px;
      border-radius: 22px;
      border: 1px solid rgba(255, 210, 224, 0.40);
      background:
        linear-gradient(180deg, rgba(255, 250, 240, 0.98), rgba(250, 239, 226, 0.96)),
        repeating-linear-gradient(
          to bottom,
          transparent,
          transparent 27px,
          rgba(198, 155, 142, 0.20) 27px,
          rgba(198, 155, 142, 0.20) 28px
        );
      color: #2d191f;
      box-shadow:
        0 24px 64px rgba(0, 0, 0, 0.42),
        0 12px 30px rgba(0, 0, 0, 0.18),
        inset 0 1px 0 rgba(255, 255, 255, 0.60);
      transform: scale(0.94) translateY(16px);
      opacity: 0;
      transition:
        transform 360ms cubic-bezier(0.16, 1, 0.3, 1),
        opacity 240ms ease;
    }
    .flowers-gift-full-note-modal.is-open .flowers-gift-full-note-modal__card {
      transform: scale(1) translateY(0);
      opacity: 1;
    }
    .flowers-gift-full-note-modal.is-closing .flowers-gift-full-note-modal__card {
      transform: scale(0.97) translateY(10px);
      opacity: 0;
    }
    .flowers-gift-full-note-modal__kicker {
      margin: 0;
      color: rgba(93, 38, 59, 0.52);
      font: 600 10px/1.1 system-ui, sans-serif;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      text-align: center;
    }
    .flowers-gift-full-note-modal__title {
      margin: 0;
      color: #5d263b;
      font: 700 19px/1.12 Georgia, 'Times New Roman', serif;
      text-align: center;
    }
    .flowers-gift-full-note-modal__kicker,
    .flowers-gift-full-note-modal__title,
    .flowers-gift-full-note-modal__from {
      overflow-wrap: anywhere;
    }
    .flowers-gift-full-note-modal__body-wrap {
      flex: 1 1 auto;
      min-height: 48px;
      overflow: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
      scrollbar-width: none;
      padding-right: 2px;
    }
    .flowers-gift-full-note-modal__body-wrap::-webkit-scrollbar {
      display: none;
    }
    .flowers-gift-full-note-modal__body {
      margin: 3px 0 0;
      white-space: pre-wrap;
      overflow-wrap: break-word;
      color: rgba(45, 25, 31, 0.88);
      font: italic 16px/1.48 Georgia, 'Times New Roman', serif;
      text-align: start;
    }
    .flowers-gift-full-note-modal__from {
      margin: 0;
      color: rgba(93, 38, 59, 0.58);
      font: 400 11px/1.2 system-ui, sans-serif;
      text-align: right;
    }
    .flowers-gift-full-note-modal__close {
      width: 100%;
      min-height: 44px;
      margin-top: 4px;
      border: 0;
      border-radius: 999px;
      background: #5d263b;
      color: #fffaf0;
      font: 700 14px/1 system-ui, sans-serif;
      letter-spacing: 0.02em;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(93, 38, 59, 0.22);
    }
    .flowers-gift-full-note-modal__close:focus-visible {
      outline: 2px solid #ffd269;
      outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      .flowers-gift-full-note-modal,
      .flowers-gift-full-note-modal__card {
        transition: none;
      }
    }
  `,document.head.appendChild(t)}function M(){ne();let t=document.getElementById(O);t&&t.remove(),t=document.createElement(`div`),t.id=O,t.className=`flowers-gift-full-note-modal`,t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`
    <section class="flowers-gift-full-note-modal__card" role="dialog" aria-modal="true" aria-labelledby="flowers-full-note-title">
      <p class="flowers-gift-full-note-modal__kicker" hidden></p>
      <h2 id="flowers-full-note-title" class="flowers-gift-full-note-modal__title"></h2>
      <div class="flowers-gift-full-note-modal__body-wrap">
        <p class="flowers-gift-full-note-modal__body" data-flowers-full-note-body dir="auto"></p>
      </div>
      <p class="flowers-gift-full-note-modal__from" hidden></p>
      <button type="button" class="flowers-gift-full-note-modal__close" data-flowers-full-note-close></button>
    </section>
  `;let n=()=>F();return t.addEventListener(`click`,e=>{e.target instanceof Element&&(e.target===t||e.target.closest(`[data-flowers-full-note-close]`))&&(e.preventDefault(),n())}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&t!=null&&t.classList.contains(`is-open`)&&(e.preventDefault(),n())}),document.body.appendChild(t),e(t,F),t}function N(e,t){var n,r,i;return{body:l(t).trim(),title:((n=e.dataset.flowersAutoTextTitle)==null?void 0:n.trim())||void 0,kicker:((r=e.dataset.flowersAutoTextKicker)==null?void 0:r.trim())||void 0,from:((i=e.dataset.flowersAutoTextFrom)==null?void 0:i.trim())||void 0,lineHeight:Number.parseFloat(e.dataset.flowersAutoTextLineHeight??``)||void 0}}function P(e){var t;if(!e.body)return;let n=M();j&&(clearTimeout(j),j=null),n.classList.remove(`is-closing`);let i=n.querySelector(`.flowers-gift-full-note-modal__kicker`),a=n.querySelector(`.flowers-gift-full-note-modal__title`),o=n.querySelector(`[data-flowers-full-note-body]`),s=n.querySelector(`.flowers-gift-full-note-modal__from`);if(!o||!a)return;i&&(e.kicker?(i.hidden=!1,i.textContent=e.kicker):(i.hidden=!0,i.textContent=``)),a.textContent=((t=e.title)==null?void 0:t.trim())||r(`gift.aLittleNote`),a.hidden=!1,C(o,e.body);let c=n.querySelector(`[data-flowers-full-note-close]`);c&&(c.textContent=r(`common.close`)),o.style.lineHeight=e.lineHeight?String(e.lineHeight):`1.48`,s&&(e.from?(s.hidden=!1,s.textContent=e.from):(s.hidden=!0,s.textContent=``)),A=document.body.style.overflow,document.body.style.overflow=`hidden`,n.setAttribute(`aria-hidden`,`false`),requestAnimationFrame(()=>{n.classList.add(`is-open`),c==null||c.focus()})}function F(){let e=document.getElementById(O);e&&e.classList.contains(`is-open`)&&(e.classList.remove(`is-open`),e.classList.add(`is-closing`),e.setAttribute(`aria-hidden`,`true`),j=setTimeout(()=>{e.classList.remove(`is-closing`),document.body.style.overflow=A,j=null},k))}function re(){M()}var I={en:[`Open my letter`,`Scratch me`],ar:[`افتح رسالتي`,`اكشط هنا`],"zh-Hant":[`打開我的信`,`刮開看看`],id:[`Buka suratku`,`Gosok di sini`],ja:[`手紙を開く`,`こすってね`],ko:[`내 편지 열기`,`긁어 보세요`],"pt-BR":[`Abra minha carta`,`Raspe aqui`],"pt-PT":[`Abre a minha carta`,`Raspa aqui`],"es-MX":[`Abre mi carta`,`Raspa aquí`],"es-ES":[`Abre mi carta`,`Rasca aquí`],th:[`เปิดจดหมายของฉัน`,`ขูดตรงนี้`],tr:[`Mektubumu aç`,`Burayı kazı`],bn:[`আমার চিঠি খোলো`,`এখানে ঘষো`],ca:[`Obre la meva carta`,`Rasca aquí`],zh:[`打开我的信`,`刮开看看`],hr:[`Otvori moje pismo`,`Zagrebi ovdje`],cs:[`Otevři můj dopis`,`Setři mě`],da:[`Åbn mit brev`,`Skrab her`],nl:[`Open mijn brief`,`Kras hier`],"en-AU":[`Open my letter`,`Scratch me`],"en-CA":[`Open my letter`,`Scratch me`],"en-GB":[`Open my letter`,`Scratch me`],fi:[`Avaa kirjeeni`,`Raaputa tästä`],fr:[`Ouvre ma lettre`,`Gratte ici`],"fr-CA":[`Ouvre ma lettre`,`Gratte ici`],de:[`Öffne meinen Brief`,`Hier rubbeln`],el:[`Άνοιξε το γράμμα μου`,`Ξύσε εδώ`],gu:[`મારો પત્ર ખોલો`,`અહીં ઘસો`],he:[`לפתוח את המכתב שלי`,`לגרד כאן`],hi:[`मेरी चिट्ठी खोलो`,`यहाँ खुरचो`],hu:[`Nyisd ki a levelem`,`Kaparj itt`],it:[`Apri la mia lettera`,`Gratta qui`],kn:[`ನನ್ನ ಪತ್ರ ತೆರೆ`,`ಇಲ್ಲಿ ಉಜ್ಜಿ`],ms:[`Buka surat saya`,`Gosok di sini`],fil:[`Buksan ang liham ko`,`Kuskusin dito`],ml:[`എന്റെ കത്ത് തുറക്കൂ`,`ഇവിടെ ഉരയ്ക്കൂ`],mr:[`माझं पत्र उघड`,`इथे खरवड`],no:[`Åpne brevet mitt`,`Skrap her`],or:[`ମୋ ଚିଠି ଖୋଲ`,`ଏଠାରେ ଘଷ`],pl:[`Otwórz mój list`,`Zdrap tutaj`],pa:[`ਮੇਰੀ ਚਿੱਠੀ ਖੋਲ੍ਹੋ`,`ਇੱਥੇ ਖੁਰਚੋ`],ro:[`Citește-mi scrisoarea`,`Răzuiește aici`],ru:[`Открой моё письмо`,`Сотри здесь`],sk:[`Otvor môj list`,`Zotri ma`],sl:[`Odpri moje pismo`,`Podrgni tukaj`],sv:[`Öppna mitt brev`,`Skrapa här`],ta:[`என் கடிதத்தைத் திற`,`இங்கே தேய்`],te:[`నా లేఖ తెరువు`,`ఇక్కడ రుద్దు`],uk:[`Відкрий мій лист`,`Зітри тут`],ur:[`میرا خط کھولو`,`یہاں کھرچیں`],vi:[`Mở thư nhé`,`Cào ở đây`]};function L(e=document.documentElement.lang){let[t,n]=Object.prototype.hasOwnProperty.call(I,e)?I[e]:I.en;return{letter:t,scratch:n}}function R(e){if(!e||typeof e!=`string`||!e.includes(`firebasestorage.googleapis.com`)&&!c(e)||!e.includes(`/o/gifts%2F`)&&!e.includes(`%2Fgifts%2F`)&&!e.includes(`/gifts/`))return null;try{var t;let n=new URL(e),r=(t=n.pathname.split(`/o/`)[1])==null?void 0:t.split(`/`)[0],i=r?decodeURIComponent(r):``;if(i){if(!i.startsWith(`gifts/`)||/_800x800\.(webp|jpe?g|png)$/i.test(i))return null;let e=i.split(`/`),t=e[0]===`gifts`&&e.length>=7&&e[3]===`steps`&&e.slice(5).includes(`photos`);if(/\.webp$/i.test(i)){if(!t)return null}else if(e[0]===`gifts`&&e[1]===`demo-seed`||e[0]===`gifts`&&e[3]===`photos`||!/\.(jpe?g|png)$/i.test(i))return null;let a=t?i.replace(/(\.(jpe?g|png|webp))$/i,`_800x800$1`):i.replace(/\.(jpe?g|png)$/i,`_800x800.webp`);return n.pathname=n.pathname.replace(r,encodeURIComponent(a)),n.search=`?alt=media`,n.hash=``,n.toString()}}catch{}if(/\/gifts\/[^/?#]+\/[^/?#]+\/steps\/[^/?#]+\/(?:map\/[^/?#]+\/)?photos\//i.test(e)){let t=e.match(/^(.+?)(\.(?:jpe?g|png))(?:\?[^#]*)?(#.*)?$/i);if(!t)return null;let[,n,r,i=``]=t;return`${n}_800x800${r}?alt=media${i}`}let n=e.match(/^(.+?)\.(?:jpe?g|png)(?:\?[^#]*)?(#.*)?$/i);if(!n)return null;let[,r,i=``]=n;return`${r}_800x800.webp?alt=media${i}`}function ie(e){if(!o(e))return null;try{var t;let n=new URL(e),r=(t=n.pathname.split(`/o/`)[1])==null?void 0:t.split(`/`)[0],i=r?decodeURIComponent(r):``;if(!i.startsWith(`gifts/`)||/_800x800\.\w+$/i.test(i)||!/\.(jpe?g|png|webp)$/i.test(i))return null;let a=i.replace(/(\.(jpe?g|png|webp))$/i,`_800x800$1`);return n.pathname=n.pathname.replace(r,encodeURIComponent(a)),n.search=`?alt=media`,n.hash=``,n.toString()}catch{return null}}function ae(e){let t=s(e);return R(t)??ie(t)}function oe(){if(typeof navigator<`u`&&/Android/i.test(navigator.userAgent))return Math.round(window.innerHeight||document.documentElement.clientHeight);try{let e=document.createElement(`div`);e.style.cssText=`position:fixed;top:0;left:0;width:1px;height:100lvh;visibility:hidden;pointer-events:none;`,document.body.appendChild(e);let t=e.offsetHeight;if(document.body.removeChild(e),t>0)return Math.max(t,window.innerHeight,document.documentElement.clientHeight)}catch{}return Math.max(window.innerHeight,document.documentElement.clientHeight)}var z=16,B=`flowersAutoTextAuthoredFontSize`,V=`flowersAutoTextOverflowBound`,H=`flowersAutoTextOwnTabIndex`,U=`flowers-auto-text-overflow-chip`,W=`flowers-auto-text-preview`,G=12;function K(e){if(!e||e===`none`)return;let t=e.match(/scale\(\s*([-\d.]+)\s*(?:,\s*([-\d.]+)\s*)?\)/i);if(t){let e=Number(t[1]);return Number.isFinite(e)&&e>0?e:void 0}let n=e.match(/^matrix\(([-\d.]+)/);if(n){let e=Number(n[1]);return Number.isFinite(e)&&e>0?e:void 0}}function q(e){let t=e.parentElement;for(;t;){let e=Number(t.style.zoom);if(e>0&&e!==1)return e;let n=K(t.style.transform);if(n)return n;let r=K(getComputedStyle(t).transform);if(r)return r;t=t.parentElement}return 1}function J(e,t){let n=q(e);return!(n>0)||n>=.95?!1:t*n<G}function Y(e){return!!e.closest(`[data-zone="fromFor"], [data-overlay="fromFor"], .nb-overlay--fromfor`)}function se(e,t){let n=q(e);if(!(n>0)||n>=.92){let n=e.clientWidth>0?Math.min(10,Math.max(0,Math.floor((e.clientWidth-136)/2))):10;t.style.removeProperty(`width`),t.style.removeProperty(`margin-left`),t.style.removeProperty(`transform-origin`),t.style.removeProperty(`zoom`),t.style.left=`${n}px`,t.style.right=`${n}px`,t.style.bottom=`10px`,t.style.transform=`translateY(0)`;return}let r=1/n,i=Math.max(120,e.clientWidth-20)/r;if(t.style.left=`50%`,t.style.right=`auto`,t.style.width=`${i}px`,t.style.marginLeft=`${-i/2}px`,X(e)){t.style.bottom=`10px`,t.style.removeProperty(`transform-origin`),t.style.transform=`none`,t.style.zoom=String(r);return}t.style.removeProperty(`zoom`),t.style.bottom=`${10/n}px`,t.style.transformOrigin=`bottom center`,t.style.transform=`scale(${r})`}function X(e){let t=e.parentElement;for(;t;){let e=Number(t.style.zoom);if(e>0&&e!==1)return!0;if(K(t.style.transform))return!1;t=t.parentElement}return!1}function ce(e,t){let n=Number.parseFloat(e.dataset[B]??``);if(Number.isFinite(n)&&n>0)return n;let r=Number.parseFloat(getComputedStyle(e).fontSize),i=Number.isFinite(r)&&r>0?r:t;return e.dataset[B]=String(i),i}function le(){if(document.getElementById(`flowers-auto-text-overflow-styles`))return;let e=document.createElement(`style`);e.id=`flowers-auto-text-overflow-styles`,e.textContent=`
    [data-flowers-auto-text-overflow="true"] {
      isolation: isolate;
      cursor: pointer;
      touch-action: manipulation;
    }
    .${W} {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: var(--note-lines);
      font-size: var(--note-preview-size) !important;
      padding-bottom: 0 !important;
    }
    .${W}:dir(rtl) {
      text-align: right !important;
    }
    .${U} {
      position: absolute;
      left: 10px;
      right: 10px;
      bottom: 10px;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      gap: 6px;
      min-height: 38px;
      padding: 7px 9px;
      border-radius: 999px;
      border: 1px solid #692238;
      background: linear-gradient(#963f55, #70223b);
      color: #fff9ed;
      font: italic 15px/1.28 Georgia, 'Times New Roman', serif;
      text-align: center;
      text-transform: none;
      white-space: normal;
      overflow-wrap: anywhere;
      text-wrap: balance;
      box-shadow: inset 0 0 0 2px #812f46, inset 0 0 0 3px #edb8a2,
        0 3px 6px rgba(74, 28, 26, 0.2);
      pointer-events: none;
      opacity: 0;
      transform: translateY(4px);
      transition: opacity 160ms ease, transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .${U} svg {
      width: 20px;
      flex: none;
    }
    [data-flowers-auto-text-overflow="true"] .${U} {
      opacity: 1;
    }
  `,document.head.appendChild(e)}function ue(e){let t=e.querySelector(`.${U}`);return t||(t=document.createElement(`button`),t.type=`button`,t.className=U,t.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 18" fill="none">
      <rect x="1" y="1" width="22" height="16" rx="2" fill="#fff0d6"/>
      <path d="M2 16l8-7m12 7-8-7M2 2l10 8L22 2" stroke="#cb8a76" stroke-linejoin="round"/>
      <path d="M12 14C2 8 10 4 12 8c2-4 10 0 0 6" fill="#a12e47"/>
    </svg><span></span>`,e.appendChild(t)),t.querySelector(`span`).textContent=L().letter,t}function de(e,t,n){let r=q(e),i=r>0&&r<.92,a=i?r:1;t.style.removeProperty(`max-height`),t.style.removeProperty(`visibility`),n.style.fontSize=n.offsetWidth<145?`13px`:``;let o=n.offsetHeight,s=(o+16)/a,c=Math.max(0,e.clientHeight-s),l=getComputedStyle(t),u=Math.max(parseFloat(l.fontSize),G/r);t.style.setProperty(`--note-preview-size`,`${u}px`),t.classList.add(W);let d=parseFloat(l.lineHeight)||u*1.2,f=c<=0?0:Math.max(1,Math.floor((c-parseFloat(l.paddingTop))/d));if(f>0&&(t.style.setProperty(`--note-lines`,String(f)),t.offsetHeight>c+.5&&(f=Math.floor(f*c/t.offsetHeight),f>0&&t.style.setProperty(`--note-lines`,String(f)))),f>0){t.style.maxHeight=`${c}px`,t.style.removeProperty(`visibility`);return}t.style.maxHeight=`0px`,t.style.visibility=`hidden`,i?X(e)?n.style.bottom=`${(e.clientHeight*r-o)/2}px`:n.style.bottom=`${(e.clientHeight-o/r)/2}px`:n.style.bottom=`${(e.clientHeight-o)/2}px`}function fe(e,t){if(e.dataset[V]===`true`)return;e.dataset[V]=`true`;let n=n=>{if(e.dataset.flowersAutoTextOverflow!==`true`)return;n.preventDefault(),n.stopPropagation();let r=N(e,t);r.body&&P(r)};e.addEventListener(`click`,n),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&n(e)})}function Z(e,t,n){if(le(),!t.hasAttribute(`dir`)&&!Y(e)&&(t.dir=`auto`),fe(e,t),n){var r;(r=e.querySelector(`.flowers-auto-text-overflow-fade`))==null||r.remove();let n=ue(e);e.dataset.flowersAutoTextOverflow=`true`,e.style.overflowX=`visible`,e.style.overflowY=`visible`,e.style.pointerEvents=`auto`,e.setAttribute(`role`,`button`),e.setAttribute(`aria-label`,n.textContent??``),e.hasAttribute(`tabindex`)||(e.tabIndex=0,e.dataset[H]=`true`),t.style.overflow=`hidden`,n.style.opacity=`1`,n.style.pointerEvents=`auto`,n.setAttribute(`aria-hidden`,`true`),n.tabIndex=-1,se(e,n),de(e,t,n);return}delete e.dataset.flowersAutoTextOverflow,e.style.overflowX=`hidden`,e.style.overflowY=`hidden`,e.style.removeProperty(`pointer-events`),e.style.cursor=``,e.removeAttribute(`role`),e.removeAttribute(`aria-label`),e.dataset[H]===`true`&&(e.removeAttribute(`tabindex`),delete e.dataset[H]),t.style.removeProperty(`max-height`),t.style.removeProperty(`overflow`),t.style.removeProperty(`visibility`),t.style.removeProperty(`--note-lines`),t.style.removeProperty(`--note-preview-size`),t.classList.remove(W);let i=e.querySelector(`.${U}`);i&&(i.style.opacity=`0`,i.style.pointerEvents=`none`,i.setAttribute(`aria-hidden`,`true`),i.tabIndex=-1,i.style.removeProperty(`width`),i.style.removeProperty(`margin-left`),i.style.removeProperty(`transform-origin`),i.style.removeProperty(`zoom`),i.style.left=`10px`,i.style.right=`10px`,i.style.bottom=`10px`,i.style.transform=`translateY(4px)`)}function Q(e,t,n){Z(e,t,n)}function pe(e,t,n){Q(e,t,n)}function me(e,t,n){if(!e||!t)return n.max;let r=Math.max(n.min,z),i=Math.max(r,n.maxFontSize??n.max);Z(e,t,!1),t.style.whiteSpace||(t.style.whiteSpace=`pre-wrap`),t.style.overflowWrap=`break-word`,t.style.wordBreak=`break-word`;let a=e=>{t.style.fontSize=`${e}px`,typeof n.lineHeight==`function`?t.style.lineHeight=String(n.lineHeight(e)):typeof n.lineHeight==`number`&&(t.style.lineHeight=String(n.lineHeight))},o=()=>t.scrollHeight<=e.clientHeight;if(a(i),o())return Z(e,t,J(e,i)),i;let s=r,c=i-1,l=r;for(;s<=c;){let e=s+c>>1;a(e),o()?(l=e,s=e+1):c=e-1}return a(l),Z(e,t,!o()||J(e,l)),l}function he(e,t,n={}){if(!e||!t)return 0;let r=e.clientWidth,i=e.clientHeight;if(r<=0||i<=0)return parseFloat(getComputedStyle(t).fontSize)||0;w(t),t.style.boxSizing=`border-box`,t.style.width||(t.style.width=`100%`),t.style.whiteSpace||(t.style.whiteSpace=`pre-wrap`),t.style.overflowWrap=`break-word`,t.style.wordBreak=`break-word`,Z(e,t,!1),typeof n.lineHeight==`number`&&(e.dataset.flowersAutoTextLineHeight=String(n.lineHeight));let a=e=>{t.style.fontSize=`${e}px`,typeof n.lineHeight==`function`?t.style.lineHeight=String(n.lineHeight(e)):typeof n.lineHeight==`number`&&(t.style.lineHeight=String(n.lineHeight))},o=()=>t.scrollHeight<=e.clientHeight+.5&&t.scrollWidth<=e.clientWidth+.5,s=ce(t,z),c=!Y(e),l=Math.max(n.minFontSize??z,z),u=Math.max(l,n.maxFontSize??s),d=l;if(a(u),o())return Z(e,t,c&&J(e,u)),u;let f=d,p=n.precision??.1;for(let e=0;e<32&&u-d>p;e++){let e=(d+u)/2;a(e),o()?(f=e,d=e):u=e}a(f);let m=!o()||t.scrollHeight>e.clientHeight+.5;return Z(e,t,c&&(m||J(e,f))),f}function ge(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function _e(e){return e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function $(e){return e.replace(/&amp%3B/gi,`&`).replace(/&amp;/g,`&`).replace(/&quot;/g,`"`).replace(/&#39;/g,`'`).replace(/&lt;/g,`<`).replace(/&gt;/g,`>`)}function ve(e,t){if(!e||!t)return;if(typeof DOMParser<`u`)try{var n;let r=(n=new DOMParser().parseFromString(e,`text/html`).querySelector(`[${t}]`))==null||(n=n.getAttribute(t))==null?void 0:n.trim();if(r)return r}catch{}let r=t.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),i=e.match(RegExp(`\\b${r}="([^"]+)"`,`i`));return i!=null&&i[1]?$(i[1].trim()):void 0}function ye(e){let t=new Date(e).getTime();if(isNaN(t))return{days:0,hours:0,minutes:0,seconds:0,past:!0};let n=t-Date.now();return n<=0?{days:0,hours:0,minutes:0,seconds:0,past:!0}:{days:Math.floor(n/864e5),hours:Math.floor(n%864e5/36e5),minutes:Math.floor(n%36e5/6e4),seconds:Math.floor(n%6e4/1e3),past:!1}}function be(e){let t={...e};if(t.flowers=Array.isArray(e.flowers)?e.flowers:[],t.slots=Array.isArray(e.slots)?e.slots:[],t.renderOrder=Array.isArray(e.renderOrder)?e.renderOrder:[],t.faceIndices=Array.isArray(e.faceIndices)?e.faceIndices:[],t.stickers=Array.isArray(e.stickers)?e.stickers:[],t.includeBouquet=typeof e.includeBouquet==`boolean`?e.includeBouquet:t.flowers.length>0,t.eventDate&&typeof t.eventDate==`string`){let e=new Date(t.eventDate);if(isNaN(e.getTime())){let e=t.eventDate.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);if(e){let[,n,r,i]=e,a=Number(n)>12?Number(n):Number(r)>12?Number(r):Number(n),o=a===Number(n)?Number(r):Number(n),s=new Date(Number(i),o-1,a);isNaN(s.getTime())||(t.eventDate=s.toISOString().split(`T`)[0])}}else t.eventDate=e.toISOString().split(`T`)[0]}for(let e of[`createdAt`,`expiresAt`]){let n=t[e];n&&typeof n==`object`&&`seconds`in n&&(t[e]=new Date(n.seconds*1e3).toISOString())}if(`giftSequence`in e){let n=i(e.giftSequence,e.giftSequenceRef===`sequenceSteps`?a:30);n.length>0?(t.giftSequence=n,t.giftSequenceVersion=3):(delete t.giftSequence,delete t.giftSequenceVersion)}return t}export{N as _,_e as a,E as b,oe as c,ae as d,R as f,P as g,re as h,he as i,be as l,L as m,pe as n,ge as o,$ as p,me as r,ye as s,Q as t,ve as u,C as v,w as y};