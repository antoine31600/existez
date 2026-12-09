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

/* Corruption progressive : invocation, puis trois quatrains. */
(() => {
 'use strict';
 const lines=[...document.querySelectorAll('.archive-eleven .prophecy-placeholder .poem-line')];
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const glyphs=['∅','⟁','⌁','⟐','⊗','⋈','▓','▒'];
 let stanza=0;
 for(const line of lines){
  if(line.classList.contains('poem-stanza-start'))stanza++;
  line.dataset.corruptStage=String(stanza);
 }
 function pulse(){
  if(reduced.matches||document.hidden||document.body.classList.contains('existence-key-mode'))return;
  for(const line of lines){
   const stage=Number(line.dataset.corruptStage);
   if(!stage||Math.random()>.05+stage*.10)continue;
   for(const span of line.querySelectorAll('.page-sentence.is-visible')){
    if(span.dataset.glitching)continue;
    const original=span.textContent;
    const chars=Array.from(original);
    const indexes=chars.map((c,i)=>/\p{L}/u.test(c)?i:-1).filter(i=>i>=0);
    if(!indexes.length)continue;
    const count=Math.min(indexes.length,Math.max(1,Math.round(indexes.length*(.02+stage*.03))));
    const fragment=document.createDocumentFragment();
    for(let n=0;n<count;n++){
     const j=Math.floor(Math.random()*indexes.length);
     chars[indexes.splice(j,1)[0]]=glyphs[Math.floor(Math.random()*glyphs.length)];
    }
    chars.forEach((c,i)=>{
     if(c===Array.from(original)[i])fragment.append(c);
     else{const g=document.createElement('span');g.className='corrupt-glyph';g.textContent=c;fragment.append(g)}
    });
    span.dataset.glitching='1';
    span.setAttribute('aria-label',original);
    span.replaceChildren(fragment);
    setTimeout(()=>{span.textContent=original;delete span.dataset.glitching;span.removeAttribute('aria-label')},140+Math.random()*150);
   }
  }
 }
 setInterval(pulse,1400);
})();
