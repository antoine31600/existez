/* EXISTENCE — ambiance progressive des jours III à IX, restaurée. */
(() => {
 'use strict';
 const tag=document.currentScript;
 const day=Number(tag?.dataset.ambianceDay);
 const gainsDb={3:-60,4:-48,5:-36,6:-27,7:-18,8:-10,9:-5};
 if(!(day in gainsDb)||document.body.classList.contains('existence-route-locked'))return;
 const audio=document.createElement('audio');
 audio.src=new URL('audio/jour-10-avant.mp3',tag.src).href;
 audio.loop=true;audio.preload='auto';audio.hidden=true;audio.setAttribute('aria-hidden','true');
 audio.volume=Math.pow(10,(-6.88+gainsDb[day])/20);
 document.body.append(audio);
 let trying=false;
 async function refresh(){
  if(document.hidden||document.body.classList.contains('existence-route-locked')){audio.pause();return}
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