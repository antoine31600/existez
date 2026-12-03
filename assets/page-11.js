/* EXISTENCE — Jour XI : à partir du 12 décembre 2026, 00:00 à Paris,
   une seule image apparaît, sans prophétie, carte ni navigation.
   Prévisualisation : ?apercu=12decembre
*/
const MASK_REVEAL_AT = Date.parse('2026-12-11T23:00:00Z');
(() => {
 'use strict';
 const preview = new URLSearchParams(location.search).get('apercu') === '12decembre';
 const card = document.getElementById('arcana-button');
 if(card)card.addEventListener('click',()=>{
   const flipped=card.classList.toggle('is-revealed');
   document.body.classList.toggle('arcana-awake',flipped);
   card.setAttribute('aria-pressed',String(flipped));
 });
 let activated=false;
 function refresh(){
   if(activated || !(preview || Date.now() >= MASK_REVEAL_AT)) return;
   activated=true;
   const main=document.createElement('main');
   main.className='mask-only-shell';
   main.setAttribute('aria-label','Masque');
   const link=document.createElement('a');
   link.className='mask-only-link';
   link.href='../assets/archives/masque-11.svg?v=4';
   link.download='masque-11.svg';
   link.setAttribute('aria-label','Télécharger le masque');
   const img=document.createElement('img');
   img.className='mask-only-image';
   img.src='../assets/archives/masque-11.svg?v=4';
   img.alt='Masque noir avec quatre rectangles blancs';
   link.append(img); main.append(link);
   document.body.className='mask-only-page';
   document.body.replaceChildren(main);
 }
 refresh();
 setInterval(refresh,1000);
 window.addEventListener('pageshow',refresh);
})();