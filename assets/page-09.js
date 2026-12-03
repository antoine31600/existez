const REVEAL_SKY_AT = Date.parse('2026-12-09T23:00:00Z');






const SKY_DATA = [
  [4,8,72,"Festival de Lagrène"],
  [21,15,51,"Le nexus des rêves s'effondre"],
  [27,22,72,"Rentrée des classes"],
  [8,40,30,"La confrérie rouge offre un beau spectacle à Sitter"],
  [29,40,72,"Rencontre avec le paradoxe"],
  [18,29,51,"Thia et Noham font la rencontre de Narcelia"],
  [14,51,30,"Noham subit un interrogatoire musclé"],
  [22,65,41,"Caméra en marche"],
  [25,56,51,"Le départ de Sarren"],
  [20,59,62,"Coup d'État"],
  [2,72,30,"Roger met fin au règne d'Angstrom"],
  [1,88,30,"Cap vers de nouveaux horizons"],
  [32,25,24,"La rencontre entre Basile et Sarren"],
  [17,25,82,"Discussion avec Penro"],
  [10,48,57,"Exploration spatiale"],
  [5,69,22,"Le nexus de l'En Dehors"],
  [33,69,84,"Le palais blanc"],
  [13,8,30,"Les parents de Javier meurent"],
  [6,22,30,"Arrivée à Hautelune"],
  [12,33,30,"Alistair obtient un majordome"],
  [26,44,51,"La confrérie rouge rencontre sa mascotte"],
  [19,33,72,"Bienvenue dans la cité de demain"],
  [3,51,72,"Plan pour ressusciter Javier"],
  [24,61,30,"Fenkkil, pulvérisé"],
  [28,61,51,"L'énigme de la toupie"],
  [9,51,51,"Roger apprend ce qu'est la vraie peur"],
  [11,65,72,"Le sacrifice de Vorrund"],
  [16,80,30,"Vorrund expulse Achille du temple d'Ethune"],
  [15,80,72,"Milbeoss et Xatira"],
  [30,26,55,"Course de vers des sables dans le désert"],
  [7,47,23,"Braquage de la banque des bois"],
  [31,47,81,"Le combat de boxe"],
  [34,69,53,"La quête de la prêtresse aux yeux bandés"],
  [23,92,46,"20 mille lieues sous terre"]
];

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

  if (toggleEvents) {
    toggleEvents.addEventListener('click', () => {
      const expanded = toggleEvents.getAttribute('aria-expanded') === 'true';
      events.hidden = expanded;
      toggleEvents.setAttribute('aria-expanded', String(!expanded));
      toggleEvents.textContent = expanded ? 'Afficher les événements' : 'Cacher les événements';
    });
  }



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

  const assigned=SKY_DATA.map(([id,x,y,event])=>({id,x,y,event}));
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
    event.textContent=star.event;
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
