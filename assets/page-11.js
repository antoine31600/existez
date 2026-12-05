const MASK_REVEAL_AT = Date.parse('2026-12-11T23:00:00Z');
(() => {
 'use strict';
 const preview = new URLSearchParams(location.search).get('apercu') === '12decembre';
 const card = document.getElementById('arcana-button');
 const mask = document.getElementById('mask-discovery');
 if(card)card.addEventListener('click',()=>{
   const flipped=card.classList.toggle('is-revealed');
   document.body.classList.toggle('arcana-awake',flipped);
   card.setAttribute('aria-pressed',String(flipped));
   card.setAttribute('aria-label',flipped?'Revoir le dos de la carte':'Retourner la carte de tarot');
 });
 function refresh(){
   if(!mask)return;
   mask.hidden=!(preview||Date.now()>=MASK_REVEAL_AT);
 }
 refresh();
 setInterval(refresh,1000);
 window.addEventListener('pageshow',refresh);
})();
