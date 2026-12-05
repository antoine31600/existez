const VIDEO_REVEAL_AT=Date.parse('2026-12-20T23:00:00Z');
const VIDEO_URL='https://www.youtube.com/watch?v=dIpr-SH_Dfo';
(() => {
 'use strict';
 const card=document.getElementById('arcana-button');
 const panel=document.getElementById('video-revelation');
 const anchor=document.getElementById('archive-video-link');
 const pending=document.getElementById('archive-video-pending');
 const palaisLine=document.getElementById('palais-blanc-line');
 const preview=new URLSearchParams(location.search).get('apercu')==='21decembre';
 if(card)card.addEventListener('click',()=>{
  const flipped=card.classList.toggle('is-revealed');
  document.body.classList.toggle('arcana-awake',flipped);
  card.setAttribute('aria-pressed',String(flipped));
  card.setAttribute('aria-label',flipped?'Revoir le dos de la carte':'Retourner la carte de tarot');
 });
 const isYoutubeUrl=()=>{
  try {
   const url=new URL(VIDEO_URL);
   const host=url.hostname.toLowerCase();
   return url.protocol==='https:'&&(host==='youtube.com'||host.endsWith('.youtube.com')||host==='youtu.be');
  } catch {return false;}
 };
 const validLink=isYoutubeUrl();
 if(anchor&&pending){
  anchor.hidden=!validLink;
  pending.hidden=validLink;
  if(validLink)anchor.href=VIDEO_URL;
 }
 function refresh(){
  const revealed=preview||Date.now()>=VIDEO_REVEAL_AT;
  if(panel)panel.hidden=!revealed;
  if(palaisLine)palaisLine.hidden=!revealed;
 }
 refresh();setInterval(refresh,1000);window.addEventListener('pageshow',refresh);
})();
