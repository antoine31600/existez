/* EXISTENCE — affichage des effets des arcanes, phrase par phrase.
 * Même cadence que le seuil du jour 1 : 3 secondes entre deux phrases.
 * L'animation démarre au retournement et se réinitialise au verso.
 */
(() => {
 'use strict';
 function init() {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const split=text => (text.match(/[^.!?]+[.!?]+(?:\\s|$)|[^.!?]+$/gu)||[]).map(s=>s.trim()).filter(Boolean);
  for (const card of document.querySelectorAll('.tarot-card')) {
   const effect=card.querySelector('.card-effect');
   if(!effect)continue;
   const sentences=split(effect.textContent.trim());
   if(sentences.length<2)continue;
   effect.replaceChildren();
   const fragments=sentences.map(sentence=>{
    const span=document.createElement('span');
    span.className='arcana-sentence';
    span.textContent=sentence;
    effect.appendChild(span);
    return span;
   });
   let timers=[];
   const stop=()=>{timers.forEach(clearTimeout);timers=[]};
   const show=()=>{
    stop();
    fragments.forEach(s=>s.classList.remove('is-visible'));
    effect.scrollTop=0;
    fragments.forEach((s,i)=>{
     if(reduced.matches||i===0)s.classList.add('is-visible');
     else timers.push(setTimeout(()=>s.classList.add('is-visible'),i*3000));
    });
   };
   card.addEventListener('click',()=>{
    // Les scripts propres à chaque jour retournent la carte pendant le clic.
    // Le microtask attend que leurs gestionnaires aient mis à jour la classe.
    queueMicrotask(()=>{
     if(card.classList.contains('is-revealed'))show();
     else{stop();fragments.forEach(s=>s.classList.remove('is-visible'))}
    });
   });
   if(card.classList.contains('is-revealed'))show();
   document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();