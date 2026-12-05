/* EXISTENCE — 21 marques distinctes. Chaque pictogramme a une silhouette
 * différente pour permettre une énigme qui les désigne par leur forme.
 * Les coordonnées des jours 1 à 5 sont conservées.
 */
(() => {
 'use strict';
 const src=document.currentScript;
 const day=Number(src&&src.dataset.markDay);
 const positions=[
  [10,78],[10,25],[14,38],[19,51],[24,38],
  [28,25],[28,49],[28,78],[48,23],[41,29],[39,42],
  [39,62],[43,76],[55,76],[60,62],[60,29],
  [72,24],[81,24],[90,24],[81,29],[81,78]
 ];
 // SVG monochromes : pas de variations d'émojis selon le système utilisé.
 const icons=[
  ['losange','<path d="M12 2 22 12 12 22 2 12Z"/>'],
  ['triangle','<path d="M12 2 22 21H2Z"/>'],
  ['cercle','<circle cx="12" cy="12" r="9"/>'],
  ['carré','<rect x="3" y="3" width="18" height="18" rx="1"/>'],
  ['étoile à cinq branches','<path d="m12 2 3.1 6.5 7.1 1-5.1 5 1.2 7-6.3-3.4-6.3 3.4 1.2-7-5.1-5 7.1-1Z"/>'],
  ['croissant de lune','<path d="M20 15.6A9 9 0 0 1 8.4 4 9 9 0 1 0 20 15.6Z"/>'],
  ['soleil','<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1m0-15.6-2.1 2.1M6.3 17.7l-2.1 2.1"/>'],
  ['cœur','<path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z"/>'],
  ['pique','<path d="M12 2C9 7 3 10 3 15a5 5 0 0 0 9 2 5 5 0 0 0 9-2C21 10 15 7 12 2ZM9 22h6l-3-6Z"/>'],
  ['clé','<circle cx="8" cy="8" r="5"/><path d="m12 12 9 9m-4-4 2-2m-5-1 2-2"/>'],
  ['couronne','<path d="m2 7 5 5 5-8 5 8 5-5-2 13H4Z"/><path d="M4 20h16"/>'],
  ['ancre','<circle cx="12" cy="4" r="2"/><path d="M12 6v15m-6-10H3m18 0h-3M4 15a8 8 0 0 0 16 0m-9 6h2"/>'],
  ['spirale','<path d="M12 12c0-2.7 4-2.7 4 0 0 4.8-8 4.8-8 0 0-7 12-7 12 0 0 10-16 10-16 0 0-13 20-13 20 0"/>'],
  ['sablier','<path d="M5 2h14M5 22h14M7 2v5l5 5-5 5v5m10-20v5l-5 5 5 5v5M9 18h6"/>'],
  ['feuille','<path d="M21 3C10 3 3 7 3 15a6 6 0 0 0 6 6c8 0 12-7 12-18ZM4 20C8 14 12 11 18 8"/>'],
  ['flamme','<path d="M12 22a8 8 0 0 0 8-8c0-5-3-8-5-11 0 5-3 6-4 8-1-2-1-4-1-6C7 8 4 11 4 15a8 8 0 0 0 8 7Zm0-1c-2 0-3.5-2-3.5-4 0-2 2-4 3-5 0 2 3.5 3 3.5 5a4 4 0 0 1-3 4Z"/>'],
  ['éclair','<path d="M14 1 4 13h7l-1 10 10-13h-7Z"/>'],
  ['œil','<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'],
  ['engrenage','<circle cx="12" cy="12" r="3"/><path d="m10 2-.5 3-2 1-2.5-1.5-2 3.5L5 10l-.1 4-2 2 2 3.5 2.6-1.5 2 1 .5 3h4l.5-3 2-1 2.5 1.5 2-3.5-2-2 .1-4 2-2-2-3.5L16.5 6l-2-1L14 2Z"/>'],
  ['épée','<path d="m20 2 2 2L10 16l-2-2ZM7 13l4 4m-7 1 6-6M3 21l4-4"/>'],
  ['note de musique','<path d="M9 18V5l12-3v13M9 9l12-3"/><ellipse cx="6" cy="19" rx="3" ry="2"/><ellipse cx="18" cy="16" rx="3" ry="2"/>']
 ];
 if(!Number.isInteger(day)||day<1||day>positions.length)return;
 const [x,y]=positions[day-1];
 const [name,drawing]=icons[day-1];
 const mark=document.createElement('span');
 mark.className='existence-constellation-mark';
 mark.setAttribute('aria-label','Marque : '+name);
 mark.setAttribute('title',name);
 mark.style.left=x+'%';
 mark.style.top=y+'%';
 mark.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+drawing+'</svg>';
 const style=document.createElement('style');
 style.textContent='.existence-constellation-mark{position:fixed;z-index:2147483000;display:flex;align-items:center;justify-content:center;width:23px;height:23px;transform:translate(-50%,-50%);color:#e4d2ab;opacity:.83;filter:drop-shadow(0 0 3px #000) drop-shadow(0 0 4px #dfc49566);pointer-events:none;user-select:none;-webkit-user-select:none;contain:layout style paint}.existence-constellation-mark svg{display:block;width:21px;height:21px;overflow:visible}@media(max-width:600px){.existence-constellation-mark{width:23px;height:23px;opacity:.9}.existence-constellation-mark svg{width:21px;height:21px}}';
 document.head.appendChild(style);
 document.body.appendChild(mark);
})();