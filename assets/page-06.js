const REVEAL_ITALICS_AT = Date.parse('2026-12-06T23:00:00Z');
(() => {
  'use strict';
  const card = document.getElementById('arcana-button');
  if (card) card.addEventListener('click', () => {
    const revealed = card.classList.toggle('is-revealed');
    document.body.classList.toggle('arcana-awake', revealed);
    card.setAttribute('aria-pressed', String(revealed));
    card.setAttribute('aria-label', revealed ? 'Revoir le dos de la carte' : 'Retourner la carte de tarot');
  });
  const preview = new URLSearchParams(location.search).get('apercu') === '7decembre';
  function refresh() {
    document.body.classList.toggle('italics-revealed', preview || Date.now() >= REVEAL_ITALICS_AT);
  }
  refresh();
  setInterval(refresh, 1000);
  window.addEventListener('pageshow', refresh);
})();
