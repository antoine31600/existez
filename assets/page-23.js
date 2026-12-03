const AUNA_QUESTION_AT=Date.parse('2026-12-23T23:00:00Z');
(() => {
 'use strict';
 const card=document.getElementById('arcana-button');
 const question=document.getElementById('auna-question');
 const preview=new URLSearchParams(location.search).get('apercu')==='24decembre';
 if(card)card.addEventListener('click',()=>{
  const flipped=card.classList.toggle('is-revealed');
  document.body.classList.toggle('arcana-awake',flipped);
  card.setAttribute('aria-pressed',String(flipped));
  card.setAttribute('aria-label',flipped?'Revoir le dos de la carte':'Retourner la carte de tarot');
 });
 function update(){if(question)question.hidden=!(preview||Date.now()>=AUNA_QUESTION_AT)}
 update();setInterval(update,1000);window.addEventListener('pageshow',update);
})();
