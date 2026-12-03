const SHOW_DE_SITTER_AT = Date.parse('2026-12-13T23:00:00Z');


const DE_SITTER_SENTENCES = [
 '[PHRASE DE DE SITTER — FRAGMENT À DÉFINIR]',
 '[PHRASE DE DE SITTER — FRAGMENT À DÉFINIR]',
 '[PHRASE DE DE SITTER — FRAGMENT À DÉFINIR]',
 '[PHRASE DE DE SITTER — FRAGMENT À DÉFINIR]',
 '[PHRASE DE DE SITTER — FRAGMENT À DÉFINIR]',
 '[PHRASE DE DE SITTER — FRAGMENT À DÉFINIR]'
];
(() => {
 'use strict';
 const card=document.getElementById('arcana-button');
 const mount=document.getElementById('sitter-manuscript');
 const lines=document.getElementById('sitter-sentences');
 const preview=new URLSearchParams(location.search).get('apercu')==='14decembre';
 if(card) card.addEventListener('click',()=>{
  const shown=card.classList.toggle('is-revealed');
  document.body.classList.toggle('arcana-awake',shown);
  card.setAttribute('aria-pressed',String(shown));
  card.setAttribute('aria-label',shown?'Revoir le dos de la carte':'Retourner la carte de tarot');
 });
 if(lines) for(const sentence of DE_SITTER_SENTENCES){
  const p=document.createElement('p');
  p.className='sitter-sentence';
  p.textContent=sentence;
  lines.appendChild(p);
 }
 function refresh(){if(mount)mount.hidden=!(preview||Date.now()>=SHOW_DE_SITTER_AT)}
 refresh();
 setInterval(refresh,1000);
 window.addEventListener('pageshow',refresh);
})();
