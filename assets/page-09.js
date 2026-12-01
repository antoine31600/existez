/*
 * PROJET EXISTENCE — JOUR IX
 * Déblocage : 10 décembre 2026 00:00 à Paris = 9 décembre 23:00 UTC.
 * Avant cette date : toutes les étoiles sans chiffres, sans chronologie.
 * Après : TOUTES les étoiles de premier plan sont numérotées,
 * y compris les leurres, sans distinction visuelle.
 *
 * À COMPLÉTER PAR L'AUTEUR :
 * - Remplacer [ÉVÉNEMENT ...] pour les 34 numéros, y compris les leurres.
 * - Les événements associés aux étoiles du tracé doivent être ordonnables
 *   chronologiquement ; ceux des leurres ne doivent pas perturber la logique.
 * - Quatre glyphes à reconstituer par les événements, sans traits affichés.
 * - AUCUNE interaction de dessin ou de connexion n'est intégrée.
 *
 * Aperçu : ?apercu=10decembre
 * Le dépôt public expose nécessairement ces positions et données.
 */
const REVEAL_SKY_AT = Date.parse('2026-12-09T23:00:00Z');

// Les suites de points constituent quatre glyphes séparés : M, O, R et T.
// Les coordonnées (x,y) représentent des pourcentages du ciel.
// Identifiants mélangés : aucun numéro ne reflète l'ordre chronologique.
// L'auteur fournit les événements, le site ne fournit pas leur solution.
// Tracés en étoiles uniquement, sans lignes : M (5), O (6), R (9), T (4).
// Les glyphes partagent une hauteur commune et disposent d'espaces distincts.
const STAR_PATHS = [
  [[8,72],[8,30],[15,51],[22,30],[22,72]],              // M
  [[33,30],[40,30],[44,51],[40,72],[33,72],[29,51]],   // O
  [[51,72],[51,30],[61,30],[65,41],[61,51],[56,51],[51,51],[59,62],[65,72]], // R
  [[72,30],[80,30],[88,30],[80,72]]                    // T
];
// Dix étoiles de diversion : la numérotation ne révèle pas les lettres.
// Dix leurres répartis principalement dans les espaces entre les lettres.
// Ils brouillent les silhouettes sans participer aux tracés M, O, R, T.
const DECO_STARS = [[25,24],[26,55],[25,82],[47,23],[48,57],[47,81],[69,22],[69,53],[69,84],[92,46]];
const STAR_IDS = [4,13,21,6,27,12,8,16,29,19,18,3,14,24,22,28,25,9,20,11,2,1,26,15,32,30,17,7,10,31,5,34,33,23];

(() => {
  'use strict';
  const body = document.body;
  const sky = document.getElementById('starfield');
  const events = document.getElementById('event-list');
  const chronicle = document.getElementById('chronicle');
  const toggleEvents = document.getElementById('toggle-events');
  const card = document.getElementById('arcana-button');
  const preview = new URLSearchParams(location.search).get('apercu') === '10decembre';
  if (!sky || !events || !chronicle) return;

  if (card) card.addEventListener('click', () => {
    const shown = card.classList.toggle('is-revealed');
    body.classList.toggle('arcana-awake', shown);
    card.setAttribute('aria-pressed', String(shown));
    card.setAttribute('aria-label', shown ? 'Revoir le dos de la carte' : 'Retourner la carte de tarot');
  });

  // Les événements peuvent être repliés pour dégager la vue sur les étoiles.
  if (toggleEvents) {
    toggleEvents.addEventListener('click', () => {
      const expanded = toggleEvents.getAttribute('aria-expanded') === 'true';
      events.hidden = expanded;
      toggleEvents.setAttribute('aria-expanded', String(!expanded));
      toggleEvents.textContent = expanded ? 'Afficher les événements' : 'Cacher les événements';
    });
  }

  const starLocations = STAR_PATHS.flat().concat(DECO_STARS);
  // Fixed pseudo-random background: same sky for every visit.
  let seed=129739;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const fragment=document.createDocumentFragment();
  for(let i=0;i<170;i++){
    const dot=document.createElement('span');
    dot.className='sky-dust';
    dot.style.left=(random()*100).toFixed(3)+'%';
    dot.style.top=(random()*100).toFixed(3)+'%';
    const size=(.6+random()*1.5).toFixed(2)+'px';
    dot.style.width=size;dot.style.height=size;
    dot.style.opacity=(.2+random()*.6).toFixed(2);
    fragment.appendChild(dot);
  }

  const assigned=starLocations.map(([x,y],i)=>({id:STAR_IDS[i],x,y}));
  for(const star of assigned){
    const dot=document.createElement('span');
    dot.className='constellation-star';
    dot.style.left=star.x+'%';
    dot.style.top=star.y+'%';
    const number=document.createElement('span');
    number.className='star-number';
    number.textContent=star.id;
    dot.appendChild(number);
    fragment.appendChild(dot);
  }
  sky.appendChild(fragment);

  assigned.sort((a,b)=>a.id-b.id).forEach(star=>{
    const li=document.createElement('li');
    const id=document.createElement('span');
    id.className='event-id';
    id.textContent=String(star.id).padStart(2,'0')+' —';
    const event=document.createElement('span');
    event.textContent='[ÉVÉNEMENT '+String(star.id).padStart(2,'0')+' — À REMPLIR]';
    li.append(id,event);
    events.appendChild(li);
  });

  function refresh(){
    const visible = preview || Date.now()>=REVEAL_SKY_AT;
    body.classList.toggle('stars-numbered',visible);
    chronicle.hidden=!visible;
  }
  refresh();
  setInterval(refresh,1000);
  window.addEventListener('pageshow',refresh);
})();
