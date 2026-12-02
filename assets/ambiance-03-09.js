/* EXISTENCE — ambiance musicale progressive, jours III à IX.
 * Le son n'est joué que dans la vue de transmission, non dans l'énigme.
 * Les navigateurs exigent parfois un premier geste utilisateur pour lire du son.
 * Niveau de référence : version corrompue du jour 10 = 0 dB (volume 1).
 * Version non corrompue : ~6,88 LUFS plus forte à la source, compensation -6,88 dB.
 */
(() => {
 'use strict';
 const tag=document.querySelector('script[data-ambiance-day]');
 const day=Number(tag && tag.dataset.ambianceDay);
 const gainsDb={3:-60,4:-48,5:-36,6:-27,7:-18,8:-10,9:-5};
 if(!(day in gainsDb))return;
 const CLEAN_GAIN=Math.pow(10,-6.88/20);
 const dayGain=Math.pow(10,gainsDb[day]/20);
 const audio=document.createElement('audio');
 audio.src='../assets/audio/jour-10-avant.mp3';
 audio.preload='auto';
 audio.loop=true;
 audio.controls=false;
 audio.setAttribute('aria-hidden','true');
 audio.style.display='none';
 audio.volume=Math.min(1,CLEAN_GAIN*dayGain);
 document.body.append(audio);
 let trying=false;
 function inPuzzle(){return document.body.classList.contains('existence-key-mode') ||
   (day===3 && document.body.classList.contains('coordinate-mode'))}
 async function refresh(){
   if(inPuzzle()){audio.pause();return;}
   if(!audio.paused||trying)return;
   trying=true;
   try{await audio.play()}catch(_){/* L'autoplay dépend du navigateur. */}
   finally{trying=false}
 }
 document.body.addEventListener('existence:key-mode',refresh);
 const unlock=()=>refresh();
 document.addEventListener('pointerdown',unlock,{passive:true});
 document.addEventListener('keydown',unlock);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else refresh()});
 window.addEventListener('pageshow',refresh);
 setInterval(refresh,1500);
 refresh();
})();