const REVEAL_UNICODE_AT=Date.parse('2026-12-17T23:00:00Z');
(() => {
 'use strict';
 const card=document.getElementById('arcana-button');
 const panel=document.getElementById('unicode-revelation');
 const preview=new URLSearchParams(location.search).get('apercu')==='18decembre';
 if(card)card.addEventListener('click',()=>{
  const shown=card.classList.toggle('is-revealed');
  document.body.classList.toggle('arcana-awake',shown);
  card.setAttribute('aria-pressed',String(shown));
  card.setAttribute('aria-label',shown?'Revoir le dos de la carte':'Retourner la carte de tarot');
 });
 function refresh(){if(panel)panel.hidden=!(preview||Date.now()>=REVEAL_UNICODE_AT)}
 refresh();setInterval(refresh,1000);window.addEventListener('pageshow',refresh);
})();
