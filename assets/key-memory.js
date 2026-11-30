/* EXISTENCE — Navigation entre le souvenir (par défaut) et l'énigme.
 * Aucun choix mémorisé : même en revisitant une ancienne page, elle s'ouvre
 * toujours sur la prophétie et la carte. Ne remplace pas les verrous par date.
 */
(() => {
 'use strict';
 function init() {
  const script=document.querySelector('script[data-existence-key-day]');
  const day=Number(script&&script.dataset.existenceKeyDay);
  if(!Number.isInteger(day)||day<2||day>23)return;
  const body=document.body;
  const isPreview=new URLSearchParams(location.search).get('apercu') === (day+1)+'decembre';
  const revealAt=Date.UTC(2026,11,day,23,0,0);
  const nav=document.createElement('nav');
  nav.className='existence-key-nav';
  nav.setAttribute('aria-label','Navigation entre la transmission et son énigme');
  nav.hidden=true;
  const create=document.createElement('button');
  create.type='button';create.className='existence-key-button';
  create.textContent='Créez la clé';
  create.setAttribute('aria-label','Afficher l’énigme de cette transmission');
  const remember=document.createElement('button');
  remember.type='button';remember.className='existence-key-button';
  remember.textContent='Se remémorer';
  remember.setAttribute('aria-label','Revenir à la prophétie et à la carte');
  remember.hidden=true;
  nav.append(create,remember);
  body.append(nav);
  const notes={
   2:'La suite de la transmission n’est pas toujours visible sur la page.',
   7:'Les couleurs se succèdent. À vous de découvrir ce qu’elles portent.',
   10:'Écoutez ce que la transmission laisse entendre.',
   14:'Écoutez les sons, puis examinez ce qu’ils dissimulent.'
  };
  if(notes[day]){
   const hint=document.createElement('p');
   hint.className='existence-key-hint';
   hint.textContent=notes[day];
   document.querySelector('main')?.append(hint);
  }
  function available(){return isPreview||Date.now()>=revealAt}
  function scrollStart(){
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)window.scrollTo(0,0);
   else window.scrollTo({top:0,behavior:'smooth'});
  }
  function setMode(next){
   if(next && !available())return;
   const enabled=Boolean(next);
   body.classList.toggle('existence-key-mode',enabled);
   create.hidden=enabled;
   remember.hidden=!enabled;
   if(day===3){
    // Le jour 3 déplace physiquement la même carte au centre du repère.
    const original=document.getElementById(enabled?'view-puzzle':'view-archive');
    if(original && !original.hidden)original.click();
   }
   body.dispatchEvent(new CustomEvent('existence:key-mode',{detail:{mode:enabled?'key':'memory'}}));
   scrollStart();
  }
  create.addEventListener('click',()=>setMode(true));
  remember.addEventListener('click',()=>setMode(false));
  function refresh(){
   const unlocked=available();
   nav.hidden=!unlocked;
   body.classList.toggle('existence-key-enabled',unlocked);
   if(!unlocked && body.classList.contains('existence-key-mode'))setMode(false);
  }
  // Important : débuter systématiquement en mode souvenir, même si la date
  // de l'énigme est déjà passée et que le joueur revient sur la page.
  body.classList.remove('existence-key-mode');
  refresh();
  setInterval(refresh,1000);
  window.addEventListener('pageshow',()=>{
   setMode(false);
   refresh();
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();
