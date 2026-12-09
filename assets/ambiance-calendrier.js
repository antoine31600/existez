/* EXISTENCE — ambiance musicale par transmission. */
(() => {
 'use strict';
 const tag=document.currentScript;
 const day=Number(tag?.dataset.ambianceDay);
 if(!Number.isInteger(day)||day<11||day>24||document.getElementById('existence-ambiance'))return;
 const audio=document.createElement('audio');
 audio.id='existence-ambiance';
 audio.src=new URL('audio/'+(day>=17&&day%2===1?'pattern1original.wav':'pattern3.wav'),tag.src).href;
 audio.loop=true; audio.preload='auto'; audio.volume=.35;
 const coexist=a=>day===12&&a.id==='melody-audio';
 audio.hidden=true; audio.setAttribute('aria-hidden','true');
 document.body.append(audio);
 let trying=false;
 function puzzleActive(){
  return [...document.querySelectorAll('audio:not(#existence-ambiance)')].some(a=>!coexist(a)&&!a.paused&&!a.ended);
 }
 async function refresh(){
  if(document.hidden||document.body.classList.contains('existence-route-locked')||puzzleActive()){audio.pause();return;}
  if(trying||!audio.paused)return;
  trying=true;
  try{await audio.play()}catch(_){}finally{trying=false;if(puzzleActive()||document.hidden)audio.pause()}
 }
 document.addEventListener('play',e=>{if(e.target!==audio&&e.target instanceof HTMLMediaElement&&!coexist(e.target))audio.pause()},true);
 document.addEventListener('pause',e=>{if(e.target!==audio&&e.target instanceof HTMLMediaElement)refresh()},true);
 document.addEventListener('pointerdown',refresh,{passive:true});
 document.addEventListener('keydown',refresh);
 document.addEventListener('visibilitychange',refresh);
 document.body.addEventListener('existence:key-mode',refresh);
 window.addEventListener('pageshow',refresh);
 window.addEventListener('pagehide',()=>audio.pause());
 setInterval(refresh,750);
 refresh();
})();