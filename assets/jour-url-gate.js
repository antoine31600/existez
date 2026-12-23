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
  const routes={
    6: [1144214021],
    7: [248797917,322301741],
    8: [3565825577],
    9: [3299357107],
    10: [4183121059],
    11: [3875663524],
    12: [2053661568],
    13: [2776197376],
    14: [2152632778],
    15: [1203820097],
    16: [3406399737],
    17: [1620671687],
    18: [2164647662],
    19: [3021258722],
    20: [722156272],
    21: [4184744274],
    22: [1718896414],
    23: [3408930200],
    24: [2744936234,3936256980]
  };
  const finger=value=>{let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
  let hasCode=false;
  try {const token=sessionStorage.getItem('existence-route-'+day);hasCode=Boolean(token)&& (routes[day]||[]).includes(finger(token.toLowerCase()));}catch(_){}
  const params=new URLSearchParams(location.search);
  const preview=params.get('apercu')===(day+1)+'decembre'||(day===24&&['23decembre','24decembre'].includes(params.get('apercu')));
  // La clé n'est valide qu'à partir de minuit à Paris, le jour XX.
  const dayStart=day===24?Date.UTC(2026,11,22,23,0,0):Date.UTC(2026,11,day-1,23,0,0);
  // Les URL publiques /jour-XX/ s'ouvrent librement deux jours plus tard.
  const publicRelease=Date.UTC(2026,11,day+1,23,0,0);
  const now=Date.now();
  // /nous/ est aussi la clé littérale « nous » vers la conclusion.
  const isNous=day===24 && location.pathname.replace(/\/+$/,'').endsWith('/nous');
  const allowed=preview || (now>=dayStart && (hasCode || (isNous && now>=dayStart) || now>=publicRelease || day<=5));
  if(allowed){
    document.documentElement.style.visibility='visible';
    const addAmbiance=()=>{
      if(day===23)return;
      const script=document.createElement('script');
      script.src=new URL('ambiance-calendrier.js?v=2',tag.src).href;
      script.dataset.ambianceDay=String(day);
      document.body.append(script);
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addAmbiance,{once:true});
    else addAmbiance();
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