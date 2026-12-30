import{N as e,b as t,x as n}from"./mqjpd9mv.js";import{i as r,o as i}from"./i6bmptea.js";import{$t as a,Gt as o,ot as s,st as c,ut as l}from"./ei98sxvn.js";import{i as u}from"./nyxvgw21.js";function d(e=`serpentine-divider`){return`
    <svg class="${e}" viewBox="0 0 200 20" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0,10 C 30,3 50,17 80,10 C 110,3 130,17 160,10 C 175,6 190,14 200,10"
        stroke="rgba(205,191,163,0.25)" fill="none" stroke-width="0.8" stroke-linecap="round"/>
      <path d="M 0,13 C 35,6 55,20 85,13 C 115,6 135,20 165,13 C 178,10 192,16 200,13"
        stroke="rgba(90,138,100,0.12)" fill="none" stroke-width="0.5" stroke-linecap="round"/>
    </svg>
  `}r();var f={ios:{action:`open_app_store`,href:s},android:{action:`open_play_store`,href:`${c}&referrer=utm_source%3Dgift_button`},landing:{action:`open_landing`,href:`/`},web:{action:`open_compose`,href:`${u}?src=gift_button`}};function p(){let t=e();return f[t===`web`&&l()?`landing`:t]}typeof document<`u`&&document.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-garden-link]`):null;t&&o()&&a(`cta_click`,{action:t.dataset.gardenLink??``,placement:`footer`,surface:t.dataset.gardenScreen??``})},{capture:!0,passive:!0});function m(e,r){let{action:a,href:s}=p();return`
    <div class="${e}">
      <a class="cta-button" href="${s}" data-garden-link="${a}" data-garden-screen="${r}"${n()&&!t()&&o()?``:` target="_blank" rel="noopener"`}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M 9,3 C 10,1 13,2 12,5 C 14,3 16,6 13,7 C 16,9 14,12 12,10 C 13,13 10,15 9,12 C 8,15 5,13 6,10 C 3,12 2,9 5,7 C 2,6 4,3 6,5 C 5,2 8,1 9,3 Z"
            fill="currentColor" opacity="0.7"/>
          <circle cx="9" cy="7" r="1.5" fill="currentColor" opacity="0.4"/>
        </svg>
        ${i(`footer.startGarden`)}
      </a>
      <p class="cta-sub">${i(`footer.tagline`)}</p>
      <p class="ai-restriction-notice">${i(`footer.aiRestriction`)}</p>
    </div>
  `}export{d as n,m as t};