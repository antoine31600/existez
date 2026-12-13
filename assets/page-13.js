const SHOW_DE_SITTER_AT = Date.parse('2026-12-13T23:00:00Z');


const DE_SITTER_SENTENCES = [
 "On m’a promis que je ferais partie d’un plan, alors je vais raconter une journée normale de ma vie.",
 "Tout d’abord, je me lève à 3 h 40 ou à 8 h 15, mais ça n’a pas d’importance. Je me réveille souvent au bruit de la création de l’univers ou du dernier souffle d’un être vivant. Ou alors à la sonnerie « Rêve Bleu » du réveil-matin de Clank.",
 "Ensuite, à 19 h 30, je lis le journal de Benevigo. Ce matin, ils viennent de terminer le Nirvana et Achille vient de faire la rencontre de Nordak.",
 "À 9 h 15, je déjeune en prison un anachronisme, mon repas favori après les pommes de Belenor.",
 "Lorsque le zénith est dépassé de 50 minutes ou qu’il arrive dans 10 minutes, je profite du coucher de soleil, le même qu’a vu ce petit morceau de moi au nexus des rêves.",
 "À 10 h 15, je fais une sieste et rêve de ma deuxième partie dispersée un peu partout. Je rêve qu’un jour nous nous rejoindrons et nous pardonnerons.",
 "Je travaille après 3 h 45 pour faire en sorte que la faille ne brise pas la réalité, puis me couche en assistant à ma naissance sur la première, à 6 h 30, et uniquement à 6 h 30.",
 "J’espère que ma journée vous a divertis et j’ai hâte d’entendre la vôtre.",
 "À qui est-ce que je parle, au juste ?",
 "Et pourquoi dois-je leur dire de voler de leurs propres ailes ?"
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
