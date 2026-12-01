/* EXISTENCE — Verrou des transmissions par date (heure de Paris).
 * Une clé correcte ne peut ouvrir un jour avant sa date.
 * Les URL directes des jours 6-23 restent publiques deux jours après.
 * Le mode aperçu demeure réservé aux essais de l'auteur.
 * GitHub Pages est statique : ce contrôle côté client n'est pas sécurisé.
 */
(() => {
  'use strict';
  const tag=document.currentScript;
  const day=Number(tag && tag.dataset.jour);
  if(!Number.isInteger(day)||day<2||day>24)return;
  const codes={
    6:['achille'],7:['gardien','guarden'],8:['archiviste'],9:['etoile'],
    10:['mort'],11:['viens-a-nous-basile','viensanousbasile'],
    12:['chouette'],13:['opilion'],14:['martyr'],15:['destructeur'],
    16:['porte'],17:['prophetie'],18:['destin'],
    20:['justice'],21:['messie'],22:['patamon'],23:['passage']
  };
  const keys=codes[day]||[];
  let hasCode=false;
  try {hasCode=keys.includes(sessionStorage.getItem('existence-route-'+day));}catch(_){}
  const params=new URLSearchParams(location.search);
  const preview=params.get('apercu')===(day+1)+'decembre';
  // La clé n'est valide qu'à partir de minuit à Paris, le jour XX.
  const dayStart=Date.UTC(2026,11,day-1,23,0,0);
  // Les URL publiques /jour-XX/ s'ouvrent librement deux jours plus tard.
  const publicRelease=Date.UTC(2026,11,day+1,23,0,0);
  const now=Date.now();
  const allowed=preview || (now>=dayStart && (hasCode || now>=publicRelease || day<=5 || day===24));
  if(allowed){
    document.documentElement.style.visibility='visible';
    return;
  }
  const onReady=()=>{
    document.body.replaceChildren();
    document.body.className='existence-route-locked';
    document.body.style.cssText='margin:0;min-height:100dvh;background:#030305;color:#cfc0a7;display:grid;place-items:center;text-align:center;font-family:Georgia,serif';
    const section=document.createElement('main');
    section.style.cssText='padding:36px 24px;max-width:600px';
    const small=document.createElement('p');
    small.textContent='EXISTENCE — TRANSMISSION INACCESSIBLE';
    small.style.cssText='font:12px/1.8 monospace;letter-spacing:.18em;color:#ac9475';
    const message=document.createElement('p');
    message.textContent='Ce chemin ne s’ouvrira qu’une fois son heure venue.';
    message.style.cssText='font:italic clamp(18px,3vw,27px)/1.6 Georgia,serif';
    section.append(small,message);
    document.body.append(section);
    document.documentElement.style.visibility='visible';
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',onReady,{once:true});
  else onReady();
})();