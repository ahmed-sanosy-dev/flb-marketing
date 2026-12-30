import{i as e}from"./j6m1342j.js";import{t}from"./f26dec3l.js";import{c as n,l as r}from"./nuts6vcv.js";import{n as i,t as a}from"./mfypfg7a.js";import{i as o,s}from"./dm1bmyp9.js";import{_ as c,r as l,v as u}from"./egf40wdv.js";import{Q as d,Z as f,ft as p}from"./ei98sxvn.js";var m=`matcha-cafe-save-v1`,h=`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/opening-sticker.webp?v=20260706-v1`,g=`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/cafe-welcome.webp?v=20260706-v1`,_=[`Open the Café`,`Pick Up Matcha Order`,`Pick Your Matcha`,`View Memories`,`Unlock Final Surprise`],v=`local`,y=null,b=`20260706-v9`,x=[`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-1.webp?v=${b}`,`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-2.webp?v=${b}`,`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-3.webp?v=${b}`,`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-4.webp?v=${b}`,`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-5.webp?v=${b}`],S=[{label:`Voice note`,title:`Voice note`,extraKey:`voice`,image:`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-1.webp?v=${b}`},{label:`Memory map`,title:`Memory map`,extraKey:`map`,image:`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-2.webp?v=${b}`},{label:`Spotify`,title:`Our song`,extraKey:`spotify`,image:`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-3.webp?v=${b}`},{label:`YouTube`,title:`Video memory`,extraKey:`youtube`,image:`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-4.webp?v=${b}`},{label:`Bouquet`,title:`Your bouquet`,extraKey:`bouquet`,image:`https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/matcha-cafe/match-cup-5.webp?v=${b}`}],C={map:0,spotify:1,youtube:2,voice:3,bouquet:4},w=null,T=null;function ee(){return G().finalLetterUnlocked?Promise.resolve():(T||(T=new Promise(e=>{w=e})),T)}function E(){T=null,w=null}function te(e){e.finalLetterUnlocked&&w&&(w(),E())}var D=[`rose`,`peony`,`sunflower`,`pink_rose`,`lily`],O=`https://flowerisblooming.com/voice-preview.m4a`,k=`https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT`,A=`https://www.youtube.com/watch?v=ysz5S6PUM-U`;function j(e){let t=n();return Object.fromEntries(e.map(e=>[e,r(e,t)]))}function M(e={}){var t,n,r,i,a,o,s,c,l,u,d,f,p,m;let h=V(e),g=new Date,_=(t=e.flowers)!=null&&t.length?[...e.flowers]:[...D],v=(n=e.voiceUrl)==null?void 0:n.trim(),y=(r=e.spotifyUrl)==null?void 0:r.trim(),b=(i=e.youtubeUrl)==null?void 0:i.trim(),x=(a=e.mapMemories)!=null&&a.length?e.mapMemories:void 0;return{id:`matcha-cafe`,flowers:_,containerVariant:e.containerVariant??`bouquet_2`,...(o=e.slots)!=null&&o.length?{slots:e.slots}:{},...(s=e.renderOrder)!=null&&s.length?{renderOrder:[...e.renderOrder]}:{},...(c=e.faceIndices)!=null&&c.length?{faceIndices:[...e.faceIndices]}:{},...typeof e.includeBouquet==`boolean`?{includeBouquet:e.includeBouquet}:{},senderName:h.senderName,recipientName:h.recipientName,note:h.note,...e.matchaCopy?{matchaCopy:e.matchaCopy}:{},...v?{voiceUrl:v,voiceDurationMs:e.voiceDurationMs??18e3,voiceTitle:((l=e.voiceTitle)==null?void 0:l.trim())||`Voice note`}:{},...y?{spotifyUrl:y,spotifyTitle:((u=e.spotifyTitle)==null?void 0:u.trim())||`Hold Me Tight`}:{},...b?{youtubeUrl:b,youtubeTitle:((d=e.youtubeTitle)==null?void 0:d.trim())||`Video memory`}:{},...typeof e.youtubeStartSec==`number`&&e.youtubeStartSec>=0?{youtubeStartSec:e.youtubeStartSec}:{},...x!=null&&x.length?{mapMemories:x,mapTitle:((f=e.mapTitle)==null?void 0:f.trim())||`Memory map`,mapSubtitle:((p=e.mapSubtitle)==null?void 0:p.trim())||`places we keep`}:{},...(m=e.mapStyle)!=null&&m.trim()?{mapStyle:e.mapStyle.trim()}:{},createdAt:g.toISOString(),expiresAt:new Date(g.getTime()+6048e5).toISOString()}}function ne(e,t){switch(e){case`voice`:return t.voiceTitle||`Voice note`;case`map`:return t.mapTitle||`Memory map`;case`spotify`:return t.spotifyTitle||`Spotify`;case`youtube`:return t.youtubeTitle||`Video memory`;case`bouquet`:return`Your bouquet`;default:return`Surprise`}}function re(e,t){if(e===`bouquet`){let e=t.flowers??[];return`<div class="mc-extra-bouquet" aria-label="Flower bouquet">${s(e,void 0,t.slots,j(e),t.containerVariant||`bouquet_2`,t.faceIndices,t.renderOrder,t.wrapperColor,1,o(t),t.stickers)}</div>`}let n=c(t).find(t=>t.key===e);return(n==null?void 0:n.html)??`<p class="mc-extra-fallback">Something sweet is brewing…</p>`}var N=[`A`,`B`,`C`,`D`,`E`],ie=N.length;function P(e){let t=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#F2EAD9"/><text x="100" y="138" font-family="Source Serif 4, Georgia, serif" font-size="120" font-weight="700" fill="#163D22" text-anchor="middle">${e}</text></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(t)}`}function F(e){return N.map((t,n)=>{var r;return(e==null||(r=e[n])==null?void 0:r.trim())||P(t)})}function I(){return typeof window<`u`?window.location.origin:`https://flowerisblooming.com`}function L(){let e=d(I());return{photoUrls:e,senderName:`Someone`,recipientName:`you`,note:f,flowers:[...D],containerVariant:`bouquet_2`,includeBouquet:!0,voiceUrl:O,voiceTitle:`Voice note`,voiceDurationMs:18e3,spotifyUrl:k,spotifyTitle:`Hold Me Tight`,youtubeUrl:A,youtubeTitle:`Video memory`,mapTitle:`Memory map`,mapSubtitle:`places we keep`,mapMemories:[{id:`mcMapA`,caption:`Our first adventure together`,photoUrl:e[0],location:{lat:21.0285,lng:105.8522,label:`Hanoi`}},{id:`mcMapB`,caption:`That rainy afternoon in Paris`,photoUrl:e[1],location:{lat:48.8606,lng:2.3376,label:`Paris`}},{id:`mcMapC`,caption:`Tokyo at night`,photoUrl:e[2],location:{lat:35.6764,lng:139.65,label:`Tokyo`}}]}}function R(e){let t=Array.isArray(e.photos)?e.photos.map(e=>e==null?void 0:e.trim()).filter(Boolean):void 0;return{...t!=null&&t.length?{photoUrls:t}:{},note:typeof e.note==`string`?e.note:void 0,recipientName:typeof e.recipientName==`string`?e.recipientName:void 0,senderName:typeof e.senderName==`string`?e.senderName:void 0,flowers:Array.isArray(e.flowers)?[...e.flowers]:void 0,slots:Array.isArray(e.slots)?[...e.slots]:void 0,containerVariant:typeof e.containerVariant==`string`?e.containerVariant:void 0,renderOrder:Array.isArray(e.renderOrder)?[...e.renderOrder]:void 0,faceIndices:Array.isArray(e.faceIndices)?[...e.faceIndices]:void 0,includeBouquet:typeof e.includeBouquet==`boolean`?e.includeBouquet:void 0,voiceUrl:typeof e.voiceUrl==`string`?e.voiceUrl:void 0,voiceDurationMs:typeof e.voiceDurationMs==`number`?e.voiceDurationMs:void 0,voiceTitle:typeof e.voiceTitle==`string`?e.voiceTitle:void 0,spotifyUrl:typeof e.spotifyUrl==`string`?e.spotifyUrl:void 0,spotifyTitle:typeof e.spotifyTitle==`string`?e.spotifyTitle:void 0,youtubeUrl:typeof e.youtubeUrl==`string`?e.youtubeUrl:void 0,youtubeTitle:typeof e.youtubeTitle==`string`?e.youtubeTitle:void 0,youtubeStartSec:typeof e.youtubeStartSec==`number`?e.youtubeStartSec:void 0,mapMemories:Array.isArray(e.mapMemories)?[...e.mapMemories]:void 0,mapTitle:typeof e.mapTitle==`string`?e.mapTitle:void 0,mapSubtitle:typeof e.mapSubtitle==`string`?e.mapSubtitle:void 0,mapStyle:typeof e.mapStyle==`string`?e.mapStyle:void 0,matchaCopy:a(e.matchaCopy)}}function z(e={},t={}){var n,r,i,a,o,s,c,l;let u=t.fillShowcaseMedia!==!1,d=L(),f=(n=e.photoUrls)==null?void 0:n.some(e=>e==null?void 0:e.trim());if(!u){var p,m,h,g,_,v,y;return{...e,photoUrls:f?F(e.photoUrls):void 0,note:((p=e.note)==null?void 0:p.trim())||void 0,recipientName:((m=e.recipientName)==null?void 0:m.trim())||void 0,senderName:((h=e.senderName)==null?void 0:h.trim())||void 0,voiceUrl:((g=e.voiceUrl)==null?void 0:g.trim())||void 0,spotifyUrl:((_=e.spotifyUrl)==null?void 0:_.trim())||void 0,youtubeUrl:((v=e.youtubeUrl)==null?void 0:v.trim())||void 0,mapMemories:(y=e.mapMemories)!=null&&y.length?e.mapMemories:void 0}}return{...d,...e,photoUrls:f?F(e.photoUrls):d.photoUrls,note:((r=e.note)==null?void 0:r.trim())||d.note,recipientName:((i=e.recipientName)==null?void 0:i.trim())||d.recipientName,senderName:((a=e.senderName)==null?void 0:a.trim())||d.senderName,voiceUrl:((o=e.voiceUrl)==null?void 0:o.trim())||d.voiceUrl,spotifyUrl:((s=e.spotifyUrl)==null?void 0:s.trim())||d.spotifyUrl,youtubeUrl:((c=e.youtubeUrl)==null?void 0:c.trim())||d.youtubeUrl,mapMemories:(l=e.mapMemories)!=null&&l.length?e.mapMemories:d.mapMemories}}function ae(){v=`ephemeral`,y=U(),E()}function B(e){return ae(),Oe(R(e),{fillShowcaseMedia:!1})}var oe=f;function V(e={}){var t,n,r;return{note:((t=e.note)==null?void 0:t.trim())||oe,recipientName:((n=e.recipientName)==null?void 0:n.trim())||``,senderName:((r=e.senderName)==null?void 0:r.trim())||`me`}}function se(e){let t=(...t)=>{for(let r of t){var n;let t=(n=e.get(r))==null?void 0:n.trim();if(t)return t}return``};return V({note:t(`note`),recipientName:t(`recipientName`,`toName`,`to`,`forName`,`for`,`recipient`),senderName:t(`senderName`,`fromName`,`from`,`sender`)})}function H(e,...t){for(let r of t){var n;let t=(n=e.get(r))==null?void 0:n.trim();if(t)return t}return``}function ce(e){let t=H(e,`flowers`),n=t?t.split(`,`).map(e=>e.trim()).filter(Boolean):void 0,r=H(e,`voiceDurationMs`),i=r?Number.parseInt(r,10):void 0,a=H(e,`youtubeStart`,`youtubeStartSec`),o=a?Number.parseInt(a,10):void 0,s=H(e,`containerVariant`);return{...n!=null&&n.length?{flowers:n}:{},...s?{containerVariant:s}:{},voiceUrl:H(e,`voiceUrl`)||void 0,voiceTitle:H(e,`voiceTitle`)||void 0,...Number.isFinite(i)&&i>0?{voiceDurationMs:i}:{},spotifyUrl:H(e,`spotifyUrl`)||void 0,spotifyTitle:H(e,`spotifyTitle`)||void 0,youtubeUrl:H(e,`youtubeUrl`)||void 0,youtubeTitle:H(e,`youtubeTitle`)||void 0,...Number.isFinite(o)&&o>=0?{youtubeStartSec:o}:{},mapTitle:H(e,`mapTitle`)||void 0,mapSubtitle:H(e,`mapSubtitle`)||void 0,mapStyle:H(e,`mapStyle`)||void 0}}function le(e){return e.split(/\n{2,}/).map(e=>e.trim()).filter(Boolean).map(e=>`<p class="mc-final-letter__para">${e.split(`
`).map(e=>q(e)).join(`<br>`)}</p>`).join(``)}function ue(e){return e?`My dearest, ${q(e)},`:`My dearest,`}function U(){return{currentPhase:0,seenIntro:!1,stickerRevealed:!1,cafeOpened:!1,matchaOrderViewed:!1,matchaPickedUp:!1,matchaMessageRead:!1,openedLetters:[!1,!1,!1,!1,!1],viewedPhotos:[!1,!1,!1,!1,!1],receiptOpened:!1,receiptKept:!1,completedChecklistItems:[!1,!1,!1,!1,!1],finalLetterUnlocked:!1,musicPreference:`off`,pwaGuideDismissed:!1}}function W(e,t){let n=Array.isArray(e)?e.map(Boolean):[];for(;n.length<t;)n.push(!1);return n.slice(0,t)}function G(){if(v===`ephemeral`)return y??U();try{let e=localStorage.getItem(m);if(!e)return U();let t=JSON.parse(e),n=U();return{...n,...t,currentPhase:Math.max(0,Math.min(4,Number(t.currentPhase??n.currentPhase))),openedLetters:W(t.openedLetters,5),viewedPhotos:W(t.viewedPhotos,ie),completedChecklistItems:W(t.completedChecklistItems,5),musicPreference:t.musicPreference===`on`?`on`:`off`,stickerRevealed:!!t.stickerRevealed}}catch{return U()}}function K(e){if(v===`ephemeral`){y=e;return}try{localStorage.setItem(m,JSON.stringify(e))}catch{}}function q(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function J(e){return q(e)}function de(e,t,n){switch(t){case 0:return{done:+!!e.cafeOpened,total:1};case 1:return{done:[e.matchaOrderViewed,e.matchaPickedUp,e.matchaMessageRead].filter(Boolean).length,total:3};case 2:{let t=n?Q(n):S.map((e,t)=>({cup:e,index:t}));return t.length?{done:t.filter(({index:t})=>!!e.openedLetters[t]).length,total:t.length}:{done:1,total:1}}case 3:return{done:e.viewedPhotos.filter(Boolean).length+ +!!e.receiptOpened+ +!!e.receiptKept,total:7};case 4:return{done:e.completedChecklistItems.filter(Boolean).length+ +!!e.finalLetterUnlocked,total:6};default:return{done:0,total:1}}}function Y(e,t,n){let{done:r,total:i}=de(e,t,n);return t===4?e.completedChecklistItems.every(Boolean)&&e.finalLetterUnlocked:t===2&&n?$(e,n):r>=i}function fe(e,t,n){return Y(e,t,n)?`complete`:t===e.currentPhase?`active`:t<e.currentPhase?`complete`:`locked`}function X(e,t){return _.map((n,r)=>{let i=fe(e,r,t),a=de(e,r,t),o=x[r]??x[0],s=i===`locked`?`<span class="mc-phase-step__badge mc-phase-step__badge--lock" aria-hidden="true">🔒</span>`:i===`complete`?`<span class="mc-phase-step__badge mc-phase-step__badge--done" aria-hidden="true">✓</span>`:``,c=i===`active`?`<span class="mc-phase-step__progress">${a.done}/${a.total}</span>`:``;return`
      <div class="mc-phase-step" role="listitem" data-status="${i}" data-phase="${r}">
        <div class="mc-phase-step__node" aria-hidden="true">
          <img class="mc-phase-step__cup" src="${J(o)}" alt="" width="96" height="124" draggable="false" loading="lazy" />
          ${s}
        </div>
        <div class="mc-phase-step__label">${q(n)}${c}</div>
      </div>`}).join(``)}function pe(e,t){return[0,1,2,3].every(n=>Y(e,n,t))}function me(){return Array.from({length:24},(e,t)=>`<span class="mc-confetti__piece" style="--mc-fall-delay:${(t*.08).toFixed(2)}s;--mc-fall-dur:${(2.4+t%5*.2).toFixed(2)}s"></span>`).join(``)}function he(e){if(e.cafeOpened)return``;let t=e.stickerRevealed;return`
    <section class="mc-landing${t?` mc-landing--revealed`:``}" id="mc-landing" aria-label="Welcome">
      <button type="button" class="mc-opening-sticker" id="mc-opening-sticker" aria-label="Tap the cute matcha shop sticker"${t?` aria-pressed="true"`:``}>
        <img class="mc-opening-sticker__art" src="${h}" alt="" width="1589" height="2828" draggable="false" />
        ${t?``:`<span class="mc-opening-sticker__hint">tap me</span>`}
      </button>
      ${t?`
      <div class="mc-landing__reveal" id="mc-landing-reveal">
        <h1 class="mc-landing__headline">here's some matcha for you</h1>
        <p class="mc-landing__sub">Open the door when you are ready — five little surprises are waiting inside.</p>
        <div class="mc-actions">
          <button type="button" class="mc-btn" id="mc-open-gift">Open your gift</button>
        </div>
      </div>`:``}
    </section>`}function ge(e){return e.cafeOpened?`
    <section class="mc-cafe-scene mc-section" id="mc-cafe-scene" aria-label="Matcha café">
      <h2 class="mc-section-title">Welcome in</h2>
      <p class="mc-section-intro">The kettle is on. Tap the little details if you like.</p>
      <div class="mc-cafe-scene__inner">
        <div class="mc-cafe-scene__artboard">
          <img class="mc-cafe-scene__art" src="${g}" alt="" width="1322" height="1477" draggable="false" loading="lazy" />
          <button type="button" class="mc-cafe-prop mc-cafe-prop--powder" data-prop="lamp" aria-label="Matcha tins"></button>
          <button type="button" class="mc-cafe-prop mc-cafe-prop--bag" data-prop="menu" aria-label="Pickup order"></button>
          <button type="button" class="mc-cafe-prop mc-cafe-prop--bowls" data-prop="plant" aria-label="Bowl stacks"></button>
        </div>
      </div>
    </section>`:``}function Z(){return`
    <div class="mc-section__lock-overlay">
      <span class="mc-section__lock-icon" aria-hidden="true">🔒</span>
      <p class="mc-section__lock-text">Locked until earlier surprises are complete</p>
    </div>`}function _e(e,t){let n=e.currentPhase<1,r=e.matchaPickedUp;return`
    <section class="mc-section${n?` mc-section--locked`:``}" id="mc-phase-matcha" aria-labelledby="mc-matcha-title">
      ${n?Z():``}
      <h2 class="mc-section-title" id="mc-matcha-title">Pick up your order</h2>
      <p class="mc-section-intro">Your cup has a whisper tucked underneath the foam.</p>
      <article class="mc-matcha-card" id="mc-matcha-card">
        <header class="mc-matcha-card__header">
          <div class="mc-matcha-card__swatch" aria-hidden="true"></div>
          <div>
            <h3 class="mc-matcha-card__title">Ceremonial matcha</h3>
            <p class="mc-matcha-card__meta">Order #0406 · extra warm · made with love</p>
          </div>
        </header>
        <div class="mc-matcha-card__body">
          <p>Oat milk, a touch of honey, and a note that says: <em>take your time, you are allowed to be happy today.</em></p>
          ${r?`<p class="mc-matcha-card__note" id="mc-matcha-hidden-note">Hidden message: ${q(t.hiddenMessage)}</p>`:``}
        </div>
      </article>
      <div class="mc-actions">
        <button type="button" class="mc-btn mc-btn--secondary" id="mc-view-order" ${e.matchaOrderViewed?`disabled`:``}>View order card</button>
        <button type="button" class="mc-btn" id="mc-pickup-order" ${!e.matchaOrderViewed||e.matchaPickedUp?`disabled`:``}>Pick up order</button>
        <button type="button" class="mc-btn mc-btn--accent" id="mc-read-matcha-msg" ${!e.matchaPickedUp||e.matchaMessageRead?`disabled`:``}>Read hidden message</button>
      </div>
    </section>`}function ve(e,t){return t===`bouquet`?e.includeBouquet!==!1&&Array.isArray(e.flowers)&&e.flowers.length>0:c(e).some(e=>e.key===t)}function Q(e){return S.map((e,t)=>({cup:e,index:t})).filter(({cup:t})=>ve(e,t.extraKey))}function $(e,t){return Q(t).every(({index:t})=>!!e.openedLetters[t])}function ye(e,t){if(!$(e,t))return``;let n=p(t).split(/(?=<div class="gift-left-rail-extra )/).filter(Boolean).map(e=>{let t=e.match(/data-left-rail-extra="([^"]+)"/),n=(t==null?void 0:t[1])??`extra`;return`<div class="mc-extra-pop mc-extra-pop--${n}" data-mc-extra-pop="${n}" data-pop-order="${C[n]??9}">${e}</div>`}),r=re(`bouquet`,t);return r.trim()&&n.push(`<div class="mc-extra-pop mc-extra-pop--bouquet" data-mc-extra-pop="bouquet" data-pop-order="${C.bouquet}"><div class="gift-left-rail-extra gift-left-rail-extra--bouquet" data-left-rail-extra="bouquet"><article class="gift-extra-card gift-left-rail-bouquet-card" aria-label="Your bouquet"><h3 class="gift-left-rail-bouquet-title">Your bouquet</h3>${r}</article></div></div>`),`
    <section class="mc-section mc-extras-reveal mc-extras-reveal--visible" id="mc-cup-extras-reveal" aria-labelledby="mc-extras-reveal-title">
      <h2 class="mc-section-title" id="mc-extras-reveal-title">Your keepsakes</h2>
      <p class="mc-section-intro">Everything you unlocked — map, music, video, and your bouquet.</p>
      <div class="mc-extras-reveal__stack gift-extra-elements gift-extra-elements--og">
        <div class="gift-extra-elements-inner mc-extras-reveal__inner">${n.join(``)}</div>
      </div>
    </section>`}function be(e,t){let n=e.currentPhase<2,r=Q(t);if(!r.length)return``;let i=r.map(({cup:t,index:n})=>{let r=e.openedLetters[n];return`
      <button type="button" class="mc-match-cup${r?` mc-match-cup--opened`:``}" data-match-cup="${n}" aria-label="${q(t.label)}${r?`, opened`:``}">
        <img class="mc-match-cup__art" src="${t.image}" alt="" width="400" height="520" draggable="false" loading="lazy" />
        <span class="mc-match-cup__label">${q(t.label)}</span>
        ${r?`<span class="mc-match-cup__check" aria-hidden="true">✓</span>`:``}
      </button>`}).join(``),a=r.length===S.length?`Five cups, five little keepsakes — tap each one.`:`${r.length} cup${r.length===1?``:`s`}, ${r.length===1?`one little keepsake`:`little keepsakes`} — tap each one.`;return`
    <section class="mc-section${n?` mc-section--locked`:``}" id="mc-phase-letters" aria-labelledby="mc-letters-title">
      ${n?Z():``}
      <h2 class="mc-section-title" id="mc-letters-title">Pick your matcha</h2>
      <p class="mc-section-intro">${a}</p>
      <div class="mc-match-cups">${i}</div>
    </section>`}function xe(e,t){let n=e.currentPhase<3,r=N.map((n,r)=>{let i=e.viewedPhotos[r],a=t[r]??P(n);return`
      <button type="button" class="mc-polaroid${i?` mc-polaroid--viewed`:``}" data-photo="${r}" aria-label="Memory ${q(n)}${i?`, viewed`:``}">
        <div class="mc-polaroid__frame">
          <img class="mc-polaroid__img" src="${J(a)}" alt="" loading="lazy" draggable="false" />
        </div>
      </button>`}).join(``),i=!e.receiptOpened;return`
    <section class="mc-section${n?` mc-section--locked`:``}" id="mc-phase-memories" aria-labelledby="mc-memories-title">
      ${n?Z():``}
      <h2 class="mc-section-title" id="mc-memories-title">Little memories</h2>
      <p class="mc-section-intro">Tap each memory, then open your Love Receipt.</p>
      <div class="mc-polaroids mc-polaroids--five">${r}</div>
      <div class="mc-divider" aria-hidden="true"></div>
      <div class="mc-actions">
        <button type="button" class="mc-btn mc-btn--secondary" id="mc-open-receipt" ${e.receiptOpened?`disabled`:``}>Open Love Receipt</button>
      </div>
      <div id="mc-receipt-wrap" ${i?`hidden`:``}>
        <article class="mc-receipt" id="mc-receipt">
          <p class="mc-receipt__shop">MATCHA &amp; MOONLIGHT CAFÉ</p>
          <div class="mc-receipt__line"><span>2x shared silence</span><span>priceless</span></div>
          <div class="mc-receipt__line"><span>1x forehead kiss</span><span>free</span></div>
          <div class="mc-receipt__line"><span>infinite patience</span><span>on the house</span></div>
          <p class="mc-receipt__total">TOTAL: forever yours</p>
          <p class="mc-receipt__footer">thank you for choosing me, every ordinary day.</p>
        </article>
        <div class="mc-actions">
          <button type="button" class="mc-btn" id="mc-keep-receipt" ${!e.receiptOpened||e.receiptKept?`disabled`:``}>Keep this receipt</button>
        </div>
      </div>
    </section>`}function Se(e,t,n,r){let i=e.currentPhase<4,a=!pe(e,n)||!e.completedChecklistItems.every(Boolean),o=r.checklistItems.map((t,n)=>`
      <li>
        <button type="button" class="mc-checklist__item${e.completedChecklistItems[n]?` mc-checklist__item--checked`:``}" data-checklist="${n}">
          <span class="mc-checklist__box" aria-hidden="true"></span>
          <span class="mc-checklist__text">If I wanted to, I would ${q(t)}</span>
        </button>
      </li>`).join(``),s=e.finalLetterUnlocked?`mc-final-letter--unlocked`:`mc-final-letter--locked`;return`
    <section class="mc-section${i?` mc-section--locked`:``}" id="mc-phase-finale" aria-labelledby="mc-finale-title">
      ${i?Z():``}
      <h2 class="mc-section-title" id="mc-finale-title">Final surprise</h2>
      <p class="mc-section-intro">Check every box your heart already knows is true.</p>
      <p class="mc-checklist__heading">If I wanted to, I would…</p>
      <ul class="mc-checklist">${o}</ul>
      <div class="mc-actions">
        <button type="button" class="mc-btn mc-btn--accent" id="mc-unlock-final" ${a?`disabled`:``}>Unlock Final Letter</button>
      </div>
      <div class="mc-divider" aria-hidden="true"></div>
      <article class="mc-final-letter ${s}" id="mc-final-letter">
        <div class="mc-final-letter__veil">
          <span aria-hidden="true">🔒</span>
          <span>Locked until all phases are complete</span>
        </div>
        <div class="mc-confetti" aria-hidden="true">${me()}</div>
        <h3 class="mc-final-letter__salutation">${ue(t.recipientName)}</h3>
        <div class="mc-final-letter__body">
          ${le(t.note)}
          <p class="mc-final-letter__signoff">Always,<br>${q(t.senderName)}</p>
        </div>
      </article>
      <p class="mc-section-intro" id="mc-finale-banner" ${e.finalLetterUnlocked?``:`hidden`} role="status">Your final surprise is unlocked.</p>
    </section>`}function Ce(e,t,n,r,i){return`
    ${he(e)}
    ${ge(e)}
    ${_e(e,i)}
    ${be(e,r)}
    ${ye(e,r)}
    ${xe(e,t)}
    ${Se(e,n,r,i)}`}function we(){let e=document.getElementById(`mc-unlock-toast`);e&&e.remove();let t=document.createElement(`div`);t.id=`mc-unlock-toast`,t.className=`mc-unlock-toast mc-unlock-toast--visible`,t.setAttribute(`role`,`status`),t.innerHTML=`
    <div class="mc-unlock-toast__card">
      <div class="mc-unlock-toast__glow" aria-hidden="true"></div>
      <div class="mc-unlock-toast__orbit" aria-hidden="true">
        <span class="mc-unlock-toast__float mc-unlock-toast__float--1">♥</span>
        <span class="mc-unlock-toast__float mc-unlock-toast__float--2">✦</span>
        <span class="mc-unlock-toast__float mc-unlock-toast__float--3">🍃</span>
        <span class="mc-unlock-toast__float mc-unlock-toast__float--4">♥</span>
        <span class="mc-unlock-toast__float mc-unlock-toast__float--5">✧</span>
      </div>
      <div class="mc-unlock-toast__cup-stage" aria-hidden="true">
        <div class="mc-unlock-toast__steam"><i></i><i></i><i></i></div>
        <div class="mc-unlock-toast__cup">
          <div class="mc-unlock-toast__cup-foam"></div>
          <div class="mc-unlock-toast__cup-body"></div>
          <div class="mc-unlock-toast__cup-handle"></div>
        </div>
      </div>
      <p class="mc-unlock-toast__ribbon">matcha milestone</p>
      <h3 class="mc-unlock-toast__title">New surprise unlocked</h3>
      <p class="mc-unlock-toast__message">Keep going — the next chapter is ready.</p>
    </div>`,document.body.appendChild(t),window.setTimeout(()=>{t.classList.remove(`mc-unlock-toast--visible`),window.setTimeout(()=>t.remove(),450)},3600)}function Te(e){let t=e.querySelector(`.mc-confetti`);t&&t.querySelectorAll(`.mc-confetti__piece`).forEach(e=>{e.classList.remove(`mc-confetti__piece`),e.offsetWidth,e.classList.add(`mc-confetti__piece`)})}function Ee(){return`
    <div id="mc-extra-panel" class="mc-extra-panel" hidden aria-hidden="true">
      <div class="mc-extra-panel__backdrop" data-mc-extra-close aria-hidden="true"></div>
      <div class="mc-extra-panel__card" role="dialog" aria-modal="true" aria-labelledby="mc-extra-title">
        <header class="mc-extra-panel__head">
          <h3 class="mc-extra-panel__title" id="mc-extra-title"></h3>
          <button type="button" class="mc-extra-panel__close" id="mc-extra-close" aria-label="Close">✕</button>
        </header>
        <div class="mc-extra-panel__body" id="mc-extra-body"></div>
      </div>
    </div>`}function De(){return`
    <div id="mc-dialog" class="mc-dialog" hidden aria-hidden="true">
      <div class="mc-dialog__card mc-matcha-card" role="dialog" aria-modal="true" aria-labelledby="mc-dialog-title">
        <h3 class="mc-matcha-card__title" id="mc-dialog-title"></h3>
        <div class="mc-matcha-card__body" id="mc-dialog-body"></div>
        <div class="mc-actions mc-dialog__actions">
          <button type="button" class="mc-btn mc-btn--secondary" id="mc-dialog-close">Close</button>
        </div>
      </div>
    </div>`}function Oe(n={},r={}){let a=z(n,r),o=G(),s=F(a.photoUrls),c=V(a),d=M(a),f=i(a.matchaCopy),p=o.musicPreference===`on`,m=o.pwaGuideDismissed?``:`
    <aside class="mc-pwa-guide" id="mc-pwa-guide" role="note">
      <span class="mc-pwa-guide__icon" aria-hidden="true">🍵</span>
      <p class="mc-pwa-guide__text"><strong>Want to keep this gift?</strong> Tap Share → Add to Home Screen.</p>
      <button type="button" class="mc-pwa-guide__dismiss" id="mc-pwa-dismiss" aria-label="Dismiss">✕</button>
    </aside>`;return{html:`
    <div class="mc-root" id="mc-root">
      <header class="mc-toolbar">
        <button type="button" class="mc-toolbar__back" id="mc-back" aria-label="Back to Flowers">←</button>
        <h1 class="mc-toolbar__title">Matcha For You</h1>
        <button type="button" class="mc-music-toggle" id="mc-music-toggle" aria-pressed="${p}" aria-label="Toggle ambient music">
          <span class="mc-music-toggle__icon" aria-hidden="true">${p?`♪`:`♫`}</span>
        </button>
      </header>
      ${m}
      <nav class="mc-phase-track" id="mc-phase-track" aria-label="Gift progress">${X(o,d)}</nav>
      <main id="mc-main">${Ce(o,s,c,d,f)}</main>
      ${De()}
      ${Ee()}
    </div>`,setup:()=>{var n;let r=G();if(document.body.className=`page-matcha-cafe`,document.body.style.background=``,document.documentElement.style.background=``,document.documentElement.dataset.skipCookieConsent=`1`,document.title=`Matcha For You`,(()=>{if(!document.querySelector(`link[rel="manifest"][href="/matcha-cafe/manifest.json"]`)){let e=document.createElement(`link`);e.rel=`manifest`,e.href=`/matcha-cafe/manifest.json`,document.head.appendChild(e)}let e=document.querySelector(`meta[name="theme-color"]`);e||(e=document.createElement(`meta`),e.name=`theme-color`,document.head.appendChild(e)),e.content=`#9DBB7A`,`serviceWorker`in navigator&&navigator.serviceWorker.register(`/matcha-cafe/sw.js`).catch(()=>void 0)})(),!document.getElementById(`mc-gift-extra-styles`)){let e=document.createElement(`div`);e.id=`mc-gift-extra-styles`,e.innerHTML=u(),document.head.append(...Array.from(e.children))}let i=document.getElementById(`mc-root`),a=document.getElementById(`mc-main`),o=document.getElementById(`mc-phase-track`),p=document.getElementById(`mc-dialog`),m=document.getElementById(`mc-dialog-title`),h=document.getElementById(`mc-dialog-body`),g=document.getElementById(`mc-dialog-close`),v=document.getElementById(`mc-extra-panel`),y=document.getElementById(`mc-extra-title`),b=document.getElementById(`mc-extra-body`),x=document.getElementById(`mc-extra-close`);if(!i||!a||!o||!p||!m||!h||!g||!v||!y||!b||!x)return;document.body.appendChild(p),document.body.appendChild(v);let C=(e,t,n)=>{m.textContent=e,n!=null&&n.html?h.innerHTML=t:h.textContent=t,p.hidden=!1,p.setAttribute(`aria-hidden`,`false`),p.classList.add(`mc-dialog--open`)},w=()=>{p.hidden=!0,p.setAttribute(`aria-hidden`,`true`),p.classList.remove(`mc-dialog--open`)},T=()=>{v.hidden=!0,v.setAttribute(`aria-hidden`,`true`),v.classList.remove(`mc-extra-panel--open`),b.innerHTML=``},ee=e=>{let t=S[e];t&&(y.textContent=ne(t.extraKey,d),b.innerHTML=re(t.extraKey,d),l(b),v.hidden=!1,v.setAttribute(`aria-hidden`,`false`),v.classList.add(`mc-extra-panel--open`))};g.addEventListener(`click`,w),x.addEventListener(`click`,T);let D=e(i);D.overlay(p,w),D.overlay(v,T),(n=v.querySelector(`[data-mc-extra-close]`))==null||n.addEventListener(`click`,T),p.addEventListener(`click`,e=>{e.target===p&&w()}),w();let O=r.currentPhase,k=e=>{let t=e.currentPhase;for(let n=0;n<_.length;n+=1){if(!Y(e,n,d)){t=n;break}n===_.length-1&&(t=_.length-1)}return{...e,currentPhase:t}},A=()=>{let e=a.querySelector(`#mc-cup-extras-reveal`);if(e==null||e.remove(),r=k(r),K(r),o.innerHTML=X(r,d),a.innerHTML=Ce(r,s,c,d,f),e){var t;(t=a.querySelector(`#mc-cup-extras-reveal`))==null||t.replaceWith(e)}z(),$(r,d)&&!e&&j(!0),r.currentPhase>O&&we(),O=r.currentPhase,te(r)},j=e=>{let t=document.getElementById(`mc-cup-extras-reveal`);if(t){if(l(t),!e){t.querySelectorAll(`.mc-extra-pop`).forEach(e=>{e.classList.add(`mc-extra-pop--visible`)}),l(t);return}Array.from(t.querySelectorAll(`.mc-extra-pop`)).sort((e,t)=>Number(e.dataset.popOrder??0)-Number(t.dataset.popOrder??0)).forEach((e,t)=>{window.setTimeout(()=>{e.classList.add(`mc-extra-pop--visible`),l(e)},t*380)})}},M=()=>{Y(r,r.currentPhase,d)&&(r.currentPhase>=_.length-1||(r={...r,currentPhase:r.currentPhase+1},A()))},F={lamp:`The lamp hums: stay as long as you need.`,plant:`This plant has seen every smile you have given me.`,menu:`Today’s special: you, right here, right now.`},I=()=>r.stickerRevealed?document.getElementById(`mc-open-gift`):a.querySelector(`.mc-opening-sticker__hint`),L=()=>{var e;let t=I();if(!t)return!0;let n=t.getBoundingClientRect(),r=(((e=window.visualViewport)==null?void 0:e.height)??window.innerHeight)-96;return n.top>=0&&n.bottom<=r},R=()=>{var e,t;if(r.cafeOpened)return;let n=I();if(!n||L())return;let i=(e=(t=window).matchMedia)==null?void 0:e.call(t,`(prefers-reduced-motion: reduce)`).matches;n.scrollIntoView({block:`center`,behavior:i?`auto`:`smooth`})};i.addEventListener(`click`,e=>{let t=e.target;if(!t)return;if(t.closest(`#mc-opening-sticker`)){r.stickerRevealed||(r={...r,stickerRevealed:!0,seenIntro:!0},A()),R();return}if(t.closest(`#mc-open-gift`)){r={...r,seenIntro:!0,cafeOpened:!0},A(),M();return}let n=t.closest(`[data-match-cup]`);if(n&&r.currentPhase>=2){let e=Number(n.dataset.matchCup);if(!Number.isNaN(e)&&S[e]){let t=[...r.openedLetters];t[e]=!0,r={...r,openedLetters:t},$(r,d)?(T(),A(),M()):(ee(e),A(),M())}return}});let z=()=>{var e,t,n,o,c,l,u,d;(e=document.getElementById(`mc-back`))==null||e.addEventListener(`click`,()=>{window.location.href=`/`});let f=document.getElementById(`mc-music-toggle`);if(f==null||f.addEventListener(`click`,()=>{r={...r,musicPreference:r.musicPreference===`on`?`off`:`on`},K(r);let e=r.musicPreference===`on`;f.setAttribute(`aria-pressed`,String(e));let t=f.querySelector(`.mc-music-toggle__icon`);t&&(t.textContent=e?`♪`:`♫`)}),(t=document.getElementById(`mc-pwa-dismiss`))==null||t.addEventListener(`click`,()=>{var e;r={...r,pwaGuideDismissed:!0},(e=document.getElementById(`mc-pwa-guide`))==null||e.remove(),K(r)}),i.querySelectorAll(`.mc-cafe-prop`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.prop??``;C(`Café detail`,F[t]??`Something sweet waits for you here.`)})}),(n=document.getElementById(`mc-view-order`))==null||n.addEventListener(`click`,()=>{r={...r,matchaOrderViewed:!0},A(),M()}),(o=document.getElementById(`mc-pickup-order`))==null||o.addEventListener(`click`,()=>{r={...r,matchaPickedUp:!0},A(),M()}),(c=document.getElementById(`mc-read-matcha-msg`))==null||c.addEventListener(`click`,()=>{r={...r,matchaMessageRead:!0},A(),M()}),a.querySelectorAll(`.mc-polaroid`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.photo);if(Number.isNaN(t)||t<0||t>=ie)return;let n=N[t]??String(t+1),i=s[t]??P(N[t]),a=[...r.viewedPhotos];a[t]=!0,r={...r,viewedPhotos:a},C(`Memory ${n}`,`<img class="mc-memory-view" src="${J(i)}" alt="" />`,{html:!0}),A(),M()})}),(l=document.getElementById(`mc-open-receipt`))==null||l.addEventListener(`click`,()=>{r={...r,receiptOpened:!0},A(),M()}),(u=document.getElementById(`mc-keep-receipt`))==null||u.addEventListener(`click`,()=>{r={...r,receiptKept:!0},A(),M()}),a.querySelectorAll(`[data-checklist]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.checklist);if(Number.isNaN(t))return;let n=[...r.completedChecklistItems];n[t]=!n[t],r={...r,completedChecklistItems:n},A()})}),(d=document.getElementById(`mc-unlock-final`))==null||d.addEventListener(`click`,()=>{var e;if(!r.completedChecklistItems.every(Boolean))return;r={...r,finalLetterUnlocked:!0},A();let t=document.getElementById(`mc-final-letter`);t&&Te(t),(e=document.getElementById(`mc-finale-banner`))==null||e.removeAttribute(`hidden`),M()}),r.finalLetterUnlocked){let e=document.getElementById(`mc-final-letter`);e&&Te(e)}};r=k(r),O=r.currentPhase,K(r),o.innerHTML=X(r,d),E(),z(),$(r,d)&&j(!1),te(r);let ae=()=>{let e=document.getElementById(`mc-landing`);if(!e||document.body.style.overflow===`hidden`)return!1;let t=e.getBoundingClientRect(),n=t.left+t.width/2,r=Math.max(0,t.top),i=Math.min(window.innerHeight,t.bottom);if(i<=r)return!1;let a=(r+i)/2,o=document.elementsFromPoint(n,a).find(e=>{for(let t=e;t&&t!==document.body;t=t.parentElement){let e=getComputedStyle(t);if(e.visibility===`hidden`||Number(e.opacity)<.05)return!1}return!0});return!!(o!=null&&o.closest(`#mc-landing`))},B=a.querySelector(`.mc-opening-sticker__art`),oe=B&&!B.complete?new Promise(e=>{B.addEventListener(`load`,()=>e(),{once:!0}),B.addEventListener(`error`,()=>e(),{once:!0})}):Promise.resolve();Promise.all([oe,t()]).then(()=>{let e=Date.now()+6e5,t=0,n=()=>{if(!(r.cafeOpened||!a.isConnected||Date.now()>e)){if(!ae()){window.setTimeout(n,400);return}L()||t>=3||t===0&&window.scrollY>=40||(t+=1,R(),window.setTimeout(n,900))}};requestAnimationFrame(n)})}}}export{L as buildMatchaShowcaseOptions,R as matchaOptionsFromGiftDoc,B as renderMatchaCafeGiftScreen,se as resolveMatchaGiftFieldsFromParams,ce as resolveMatchaGiftMediaFromParams,ee as waitForMatchaGiftComplete};