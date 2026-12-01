/* EXISTENCE — Une première visite montre la transmission.
 * Les visites suivantes ouvrent l'énigme dès qu'elle est débloquée.
 * Les visites sont conservées localement, sans contourner les dates.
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
  const visitKey='existence-visited-day-'+day;
  let previouslyVisited=false;
  try {
   previouslyVisited=localStorage.getItem(visitKey)==='1';
   localStorage.setItem(visitKey,'1');
  }catch(_) {
   // Le mode souvenir reste utilisable sans stockage local.
  }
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
  function setMode(next,shouldScroll=true){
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
   if(shouldScroll)scrollStart();
  }
  let manuallyRemembered=false;
  create.addEventListener('click',()=>{manuallyRemembered=false;setMode(true)});
  remember.addEventListener('click',()=>{manuallyRemembered=true;setMode(false)});
  function refresh(){
   const unlocked=available();
   nav.hidden=!unlocked;
   body.classList.toggle('existence-key-enabled',unlocked);
   if(!unlocked && body.classList.contains('existence-key-mode'))setMode(false);
  }
  // Première visite : souvenir. Visite suivante : énigme si disponible.
  body.classList.remove('existence-key-mode');
  refresh();
  if(previouslyVisited && available())setMode(true,false);
  setInterval(()=>{
   refresh();
   // Si un ancien jour est revisité avant son déblocage, basculer
   // automatiquement dès que l'heure de révélation arrive.
   if(previouslyVisited && available() && !body.classList.contains('existence-key-mode') && !manuallyRemembered){
    setMode(true,false);
   }
  },1000);
  window.addEventListener('pageshow',(event)=>{
   if(event.persisted)refresh();
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();
