import{E as e}from"./magqhlmq.js";import{a as t,i as n,o as r,s as i,t as a}from"./i6bmptea.js";import{ct as o}from"./ei98sxvn.js";n();var s={en:`EN`,ar:`AR`,"zh-Hant":`ZH-TW`,id:`ID`,ja:`JA`,ko:`KO`,"pt-BR":`PT-BR`,"pt-PT":`PT-PT`,"es-MX":`ES-MX`,"es-ES":`ES-ES`,th:`TH`,tr:`TR`,bn:`BN`,ca:`CA`,zh:`ZH-CN`,hr:`HR`,cs:`CS`,da:`DA`,nl:`NL`,"en-AU":`EN-AU`,"en-CA":`EN-CA`,"en-GB":`EN-GB`,fi:`FI`,fr:`FR`,"fr-CA":`FR-CA`,de:`DE`,el:`EL`,gu:`GU`,he:`HE`,hi:`HI`,hu:`HU`,it:`IT`,kn:`KN`,ms:`BM`,fil:`FIL`,ml:`ML`,mr:`MR`,no:`NO`,or:`OR`,pl:`PL`,pa:`PA`,ro:`RO`,ru:`RU`,sk:`SK`,sl:`SL`,sv:`SV`,ta:`TA`,te:`TE`,uk:`UK`,ur:`UR`,vi:`VI`},c={en:`English (U.S.)`,ar:`العربية`,"zh-Hant":`繁體中文`,id:`Bahasa Indonesia`,ja:`日本語`,ko:`한국어`,"pt-BR":`Português (Brasil)`,"pt-PT":`Português (Portugal)`,"es-MX":`Español (México)`,"es-ES":`Español (España)`,th:`ไทย`,tr:`Türkçe`,bn:`বাংলা`,ca:`Català`,zh:`简体中文`,hr:`Hrvatski`,cs:`Čeština`,da:`Dansk`,nl:`Nederlands`,"en-AU":`English (Australia)`,"en-CA":`English (Canada)`,"en-GB":`English (U.K.)`,fi:`Suomi`,fr:`Français`,"fr-CA":`Français (Canada)`,de:`Deutsch`,el:`Ελληνικά`,gu:`ગુજરાતી`,he:`עברית`,hi:`हिन्दी`,hu:`Magyar`,it:`Italiano`,kn:`ಕನ್ನಡ`,ms:`Bahasa Malaysia`,fil:`Filipino`,ml:`മലയാളം`,mr:`मराठी`,no:`Norsk`,or:`ଓଡ଼ିଆ`,pl:`Polski`,pa:`ਪੰਜਾਬੀ`,ro:`Română`,ru:`Русский`,sk:`Slovenčina`,sl:`Slovenščina`,sv:`Svenska`,ta:`தமிழ்`,te:`తెలుగు`,uk:`Українська`,ur:`اردو`,vi:`Tiếng Việt`},l=e({COMPOSE_ORIGIN:()=>u,COMPOSE_URL:()=>h,CREATE_CHECKOUT_URL:()=>p,CREATE_DIY_URL:()=>m,CREATE_GIFT_URL:()=>f,renderSiteNav:()=>y,setupSiteNav:()=>b}),u=`http://localhost:4002`,d=`https://create.flowerisblooming.com`,f=`${d}/dashboard/gifts/create`,p=`${d}/dashboard/gifts/checkout`,m=`${d}/compose/diy`,h=f;function g(e=!1){let t=e?i:r;return[{href:h,label:t(`nav.compose`)},{href:`/photobooth/`,label:t(`nav.photobooth`)},{href:`/pricing`,label:t(`nav.pricing`)},{href:`/refund-policy`,label:t(`nav.refunds`)},{href:`/privacy`,label:t(`nav.privacy`)},{href:`/terms`,label:t(`nav.terms`)},{href:`/eula`,label:t(`nav.eula`)},{href:`/support`,label:t(`nav.support`)},{href:`/support#report`,label:t(`nav.report`)},{href:`/delete-account`,label:t(`nav.deleteAccount`)}]}function _(e,n=t){let r=new URL(e,typeof window>`u`?`https://flowerisblooming.com`:window.location.origin);return r.searchParams.set(`lang`,n),r.origin===(typeof window>`u`?`https://flowerisblooming.com`:window.location.origin)?`${r.pathname}${r.search}${r.hash}`:r.toString()}function v(){let e=a.map(e=>`<option value="${e}"${e===t?` selected`:``}>${c[e]}</option>`).join(``);return`
    <label class="site-nav-language" title="${r(`nav.language`)}">
      <span class="site-nav-language-text">${r(`nav.language`)}</span>
      <span class="site-nav-language-icon" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.7"/>
          <path d="M3.8 12h16.4M12 3.5c2.2 2.2 3.2 5 3.2 8.5s-1 6.3-3.2 8.5M12 3.5C9.8 5.7 8.8 8.5 8.8 12s1 6.3 3.2 8.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
      </span>
      <span class="site-nav-language-code" aria-hidden="true">${s[t]}</span>
      <select class="site-nav-language-select" id="site-nav-language-select" aria-label="${r(`nav.language`)}">
        ${e}
      </select>
      <span class="site-nav-language-chevron" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path d="m7 10 5 5 5-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </label>
  `}function y(e,t={}){let n=t.englishOnly??!1,a=n?i:r,s=o(),c=g(n).filter(e=>!s||e.href!==h).map(e=>`<li><a href="${_(e.href)}">${e.label}</a></li>`).join(``);return`
    <nav class="site-nav" role="navigation" aria-label="${a(`nav.primary`)}">
      <a class="site-nav-logo" href="${_(`/`)}">
        <img class="site-nav-logo-icon" src="https://media.flowerisblooming.com/gift-runtime-media/v1-20260808/app-icon.webp?v=gift-nav-icon-20260704" alt="" aria-hidden="true" width="40" height="40" />
        <span>Flowers</span>
      </a>
      <div class="site-nav-actions">
        ${n?``:v()}
        <button
          class="site-nav-menu-toggle"
          id="site-nav-menu-toggle"
          type="button"
          aria-label="${a(`nav.openMenu`)}"
          aria-expanded="false"
          aria-controls="site-nav-panel"
        >
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
            <line class="hb-top" x1="2" y1="7" x2="16" y2="7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            <line class="hb-mid" x1="2" y1="7" x2="16" y2="7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            <line class="hb-bot" x1="2" y1="7" x2="16" y2="7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
        </button>
        <a class="site-nav-cta" href="${s??_(h)}">${a(s?`landing.downloadApp`:`nav.sendGift`)}</a>
      </div>
    </nav>
    <div
      class="site-nav-panel"
      id="site-nav-panel"
      role="region"
      aria-label="${a(`nav.links`)}"
      aria-hidden="true"
    >
      <ul>${c}</ul>
    </div>
    <div class="site-nav-scrim" id="site-nav-scrim" aria-hidden="true"></div>
  `}function b(e={}){let t=e.englishOnly?i:r,n=document.getElementById(`site-nav-menu-toggle`),a=document.getElementById(`site-nav-panel`),o=document.getElementById(`site-nav-scrim`),s=document.getElementById(`site-nav-language-select`);if(!n||!a)return;let c=!1;function l(e){c=e,a.classList.toggle(`is-open`,e),o==null||o.classList.toggle(`is-open`,e),n.setAttribute(`aria-expanded`,String(e)),n.setAttribute(`aria-label`,t(e?`nav.closeMenu`:`nav.openMenu`)),a.setAttribute(`aria-hidden`,String(!e))}n.addEventListener(`click`,e=>{e.stopPropagation(),l(!c)}),a.querySelectorAll(`a`).forEach(e=>{e.addEventListener(`click`,()=>l(!1))}),o==null||o.addEventListener(`click`,()=>l(!1)),s==null||s.addEventListener(`change`,()=>{var e,t;let n=s.value;(e=(t=navigator).vibrate)==null||e.call(t,8),window.location.assign(_(window.location.href,n))}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&c&&l(!1)})}export{y as a,c,f as i,p as n,l as o,m as r,s,u as t};