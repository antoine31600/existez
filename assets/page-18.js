const ARCHIVE_SIGNAL_AT=Date.parse('2026-12-18T23:00:00Z');
(() => {
 'use strict';
 const card=document.getElementById('arcana-button');
 const panel=document.getElementById('archive-signal');
 const preview=new URLSearchParams(location.search).get('apercu')==='19decembre';
 if(card)card.addEventListener('click',()=>{
  const flipped=card.classList.toggle('is-revealed');
  document.body.classList.toggle('arcana-awake',flipped);
  card.setAttribute('aria-pressed',String(flipped));
  card.setAttribute('aria-label',flipped?'Revoir le dos de la carte':'Retourner la carte de tarot');
 });
 function refresh(){if(panel)panel.hidden=!(preview||Date.now()>=ARCHIVE_SIGNAL_AT)}
 refresh();setInterval(refresh,1000);window.addEventListener('pageshow',refresh);
})();
