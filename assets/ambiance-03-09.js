/* EXISTENCE — ambiance progressive des jours III à IX, restaurée. */
(() => {
 'use strict';
 const tag=document.currentScript;
 const day=Number(tag?.dataset.ambianceDay);
 const gainsDb={3:-60,4:-48,5:-36,6:-27,7:-18,8:-10,9:-5};
 if(!(day in gainsDb)||document.body.classList.contains('existence-route-locked'))return;
 const audio=document.createElement('audio');
 const switchAt=Date.parse('2026-12-10T23:00:00Z');
 let currentFile='';
 function selectFile(){
  const next=Date.now()>=switchAt?'jour10-avant.mp3':'jour-10-avant.mp3';
  if(next===currentFile)return;
  audio.pause();currentFile=next;
  audio.src=new URL('audio/'+next,tag.src).href;
  audio.volume=Math.pow(10,((next==='jour10-avant.mp3'?0:-6.88)+gainsDb[day])/20);
  audio.load();
 }
 audio.loop=true;audio.preload='auto';audio.hidden=true;audio.setAttribute('aria-hidden','true');
 selectFile();
 document.body.append(audio);
 let trying=false;
 async function refresh(){
  if(document.hidden||document.body.classList.contains('existence-route-locked')){audio.pause();return}
  selectFile();
  if(trying||!audio.paused)return;
  trying=true;try{await audio.play()}catch(_){}finally{trying=false}
 }
 document.addEventListener('pointerdown',refresh,{passive:true});
 document.addEventListener('keydown',refresh);
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('pageshow',refresh);
 window.addEventListener('pagehide',()=>audio.pause());
 setInterval(refresh,1500);refresh();
})();