import{i as e,o as t,s as n}from"./i6bmptea.js";import{it as r,ut as i}from"./ei98sxvn.js";import{i as a}from"./nyxvgw21.js";e();var o=a;function s(e={}){let a=e.englishOnly?n:t,s=e.hideComposeLink??i()?``:`<a href="${o}" class="js-compose-link" data-enter>${a(`nav.compose`)}</a>`;return`
    <footer class="site-footer" role="contentinfo" data-landing-reveal>
      <p data-enter>&copy; ${new Date().getFullYear()} Hoang Hai Long Do. ${a(`footer.rights`)}</p>
      <p class="ai-restriction-notice" data-enter>${a(`footer.aiRestriction`)}</p>
      <nav aria-label="${a(`nav.links`)}">
        ${s}
        <a href="/flower-messages" data-enter>Gift message helper</a>
        <a href="/photobooth/" data-enter>${a(`nav.photobooth`)}</a>
        <a href="/pricing" data-enter>${a(`nav.pricing`)}</a>
        <a href="/refund-policy" data-enter>${a(`nav.refunds`)}</a>
        <a href="/privacy" data-enter>${a(`nav.privacy`)}</a>
        <a href="/terms" data-enter>${a(`nav.terms`)}</a>
        <a href="/eula" data-enter>${a(`nav.eula`)}</a>
        <button type="button" class="site-footer-link-button" data-cookie-settings data-enter>${a(`cookies.settings`)}</button>
        <a href="/support" data-enter>${a(`nav.support`)}</a>
        <a href="mailto:${r}" data-enter>${r}</a>
        <a href="/support#report" data-enter>${a(`nav.report`)}</a>
        <a href="/delete-account" data-enter>${a(`nav.deleteAccount`)}</a>
      </nav>
    </footer>
  `}export{s as t};