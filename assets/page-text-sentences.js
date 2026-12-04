/* EXISTENCE — textes narratifs hors cartes : une phrase toutes les 3 secondes.
 * Reprend l'effet du jour 1 sans toucher aux cartes de tarot, aux indices
 * ni aux mécanismes interactifs des énigmes. Conserve le HTML (italiques).
 */
(() => {
  'use strict';
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets='.prophecy-placeholder, .sitter-sentences, .farewell-letter';
  const animated=new WeakSet();
  function isHidden(node) {
    return !!node.closest('[hidden]') || getComputedStyle(node).display==='none';
  }
  function segments(paragraph) {
    const value=paragraph.textContent;
    const matcher=/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/gu;
    const found=Array.from(value.matchAll(matcher));
    if (!found.length && value.trim()) return [{start:0,end:value.length}];
    return found.map(m=>({start:m.index,end:m.index+m[0].length}));
  }
  function fragments(paragraph, chunks) {
    const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);
    const entries=[];let offset=0;
    while(walker.nextNode()) {
      const node=walker.currentNode;
      const end=offset+node.length;
      entries.push({node,start:offset,end});offset=end;
    }
    const position=(number)=>{
      const entry=entries.find(e=>number>=e.start && number<e.end) || entries[entries.length-1];
      return [entry.node,Math.min(entry.node.length,Math.max(0,number-entry.start))];
    };
    return chunks.map(({start,end})=>{
      const range=document.createRange();
      const [a,ao]=position(start),[b,bo]=position(end);
      range.setStart(a,ao);range.setEnd(b,bo);
      const span=document.createElement('span');
      span.className='page-sentence';
      span.append(range.cloneContents());
      return span;
    });
  }
  function setup(container) {
    if(animated.has(container)||!container.querySelector('p')||isHidden(container))return;
    animated.add(container);
    let index=0;
    for(const paragraph of container.querySelectorAll('p')){
      if(paragraph.closest('.tarot-card')||!paragraph.textContent.trim())continue;
      const chunks=segments(paragraph);
      if(!chunks.length)continue;
      const spans=fragments(paragraph,chunks);
      paragraph.replaceChildren(...spans);
      spans.forEach(span=>{
        const delay=index++*3000;
        if(reduced.matches||delay===0)span.classList.add('is-visible');
        else setTimeout(()=>span.classList.add('is-visible'),delay);
      });
    }
  }
  function refresh(){
    for(const container of document.querySelectorAll(targets))setup(container);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});
  else refresh();
  // Les lettres de certaines énigmes sont construites après le chargement.
  // Lancement uniquement quand leur conteneur est effectivement visible.
  setInterval(refresh,750);
  window.addEventListener('pageshow',refresh);
})();