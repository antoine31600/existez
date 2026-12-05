const ARCANA_TEXT_REVEAL_AT=Date.parse('2026-12-22T23:00:00Z');
(() => {
 'use strict';
 const card=document.getElementById('arcana-button');
 const panel=document.getElementById('arcana-text-revelation');
 const preview=new URLSearchParams(location.search).get('apercu')==='23decembre';
 if(card)card.addEventListener('click',()=>{
  const flipped=card.classList.toggle('is-revealed');
  document.body.classList.toggle('arcana-awake',flipped);
  card.setAttribute('aria-pressed',String(flipped));
  card.setAttribute('aria-label',flipped?'Voir l’autre face de la carte (illustration à venir)':'Revenir à l’effet de la carte');
 });
 function refresh(){if(panel)panel.hidden=!(preview||Date.now()>=ARCANA_TEXT_REVEAL_AT)}
 refresh();setInterval(refresh,1000);window.addEventListener('pageshow',refresh);
})();
