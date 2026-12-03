const JOUR_03_MOT_DE_PASSE = 'lunaire'; // PROVISOIRE : adresse /existez/passage/
const JOUR_03_DATE_PARIS = Date.parse('2026-12-02T23:00:00Z');

(() => {
  'use strict';
  const button = document.getElementById('arcana-button');
  if (button) {
    button.addEventListener('click', () => {
      const revealed = button.classList.toggle('is-revealed');
      document.body.classList.toggle('arcana-awake', revealed);
      button.setAttribute('aria-pressed', String(revealed));
      button.setAttribute('aria-label', revealed ? 'Revoir le dos de la carte de tarot' : 'Retourner la carte de tarot');
    });
  }


  const intrusion=document.querySelector('.archive-two .intrusion');
  if(intrusion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const original=intrusion.textContent;
    const glyphs=['▒','▓','╳','⟁','⟟','█'];
    const positions=Array.from(original).map((char,i)=>/[A-Za-zÀ-ÿ]/u.test(char)?i:-1).filter(i=>i>=0);
    let restoreTimer=null;
    let corrupt=false;
    function restoreIntrusion(){
      intrusion.textContent=original;
      intrusion.classList.remove('is-corrupt');
      corrupt=false;
    }
    function corruptIntrusion(){
      if(corrupt || document.hidden || !positions.length)return;
      corrupt=true;
      const text=Array.from(original);
      const count=1+Math.floor(Math.random()*3);
      for(let i=0;i<count;i++){
        const spot=positions[Math.floor(Math.random()*positions.length)];
        text[spot]=glyphs[Math.floor(Math.random()*glyphs.length)];
      }
      intrusion.textContent=text.join('');
      intrusion.classList.add('is-corrupt');
      restoreTimer=setTimeout(restoreIntrusion,150+Math.floor(Math.random()*110));
    }
    const corruptionInterval=setInterval(()=>{
      if(Math.random()<.72)corruptIntrusion();
    },1750);
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden && corrupt){clearTimeout(restoreTimer);restoreIntrusion();}
    });
    window.addEventListener('pagehide',()=>clearInterval(corruptionInterval),{once:true});
  }

  let hintNode = null;
  function showDatedHint() {
    const isUnlocked = Date.now() >= JOUR_03_DATE_PARIS;
    if (isUnlocked && !hintNode) {

      hintNode = document.createComment('INDICE DU TROISIÈME SEUIL : ' + JOUR_03_MOT_DE_PASSE);
      document.documentElement.appendChild(hintNode);
    } else if (!isUnlocked && hintNode) {
      hintNode.remove();
      hintNode = null;
    }
  }
  showDatedHint();

  setInterval(showDatedHint, 1000);
  window.addEventListener('pageshow', showDatedHint);
})();
