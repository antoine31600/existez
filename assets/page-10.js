const SWITCH_AUDIO_AT = Date.parse('2026-12-10T23:00:00Z');
const AUDIO_BEFORE = '../assets/audio/jour-10-avant.mp3';
const AUDIO_AFTER = '../assets/audio/jour10-avant.mp3';

(() => {
  'use strict';
  const audio = document.getElementById('signal-audio');
  const card = document.getElementById('arcana-button');
  if (!audio) return;
  const preview = new URLSearchParams(location.search).get('apercu') === '11decembre';
  const CLEAN_GAIN = Math.pow(10, -6.88 / 20);
  let currentFile = '';
  let loadingError = false;
  let attempting = false;
  let blocked = false;

  if (card) card.addEventListener('click', () => {
    const shown = card.classList.toggle('is-revealed');
    document.body.classList.toggle('arcana-awake', shown);
    card.setAttribute('aria-pressed', String(shown));
    card.setAttribute('aria-label', shown ? 'Revoir le dos de la carte' : 'Retourner la carte de tarot');
  });

  const afterSwitch = () => preview || Date.now() >= SWITCH_AUDIO_AT;
  const desiredFile = () => afterSwitch() ? AUDIO_AFTER : AUDIO_BEFORE;

  function flash() {
    if (!afterSwitch()) return;
    document.body.classList.remove('loop-flash');

    void document.body.offsetWidth;
    document.body.classList.add('loop-flash');
  }

  function selectFile() {
    const next = desiredFile();
    if (currentFile === next) return false;
    if (!next) { audio.pause(); audio.removeAttribute('src'); audio.load(); currentFile=''; return false; }
    currentFile = next;

    audio.volume = next === AUDIO_AFTER ? 1 : CLEAN_GAIN;
    loadingError = false;
    audio.pause();
    audio.src = next;
    audio.load();
    document.body.classList.remove('loop-flash');
    return true;
  }

  async function play() {
    if (!currentFile || attempting || loadingError || !audio.paused) return;
    attempting = true;
    try {
      await audio.play();
      blocked = false;
      document.body.classList.add('is-playing');
    } catch (error) {
      document.body.classList.remove('is-playing');
      blocked = error && error.name === 'NotAllowedError';
    } finally {
      attempting = false;
    }
  }


  audio.addEventListener('ended', () => {
    flash();
    selectFile();
    audio.currentTime = 0;
    play();
  });

  audio.addEventListener('playing', () => {
    document.body.classList.add('is-playing');
  });
  audio.addEventListener('pause', () => document.body.classList.remove('is-playing'));
  audio.addEventListener('error', () => {
    loadingError = true;
    document.body.classList.remove('is-playing');
  });
  document.body.addEventListener('animationend', event => {
    if (event.animationName === 'loop-flicker') document.body.classList.remove('loop-flash');
  });


  const unlock = () => { if (blocked || audio.paused) play(); };
  document.addEventListener('pointerdown', unlock, {passive:true});
  document.addEventListener('keydown', unlock);

  selectFile();
  play();
  setInterval(() => { if (selectFile()) play(); }, 1000);
  window.addEventListener('pageshow', () => { selectFile(); if (audio.paused) play(); });
})();

/* Même indice de survol que le fragment du jour VIII. */
(() => {
 if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;
 const links=document.querySelectorAll('.ten-fragments a');
 if(!links.length)return;
 const dot=document.createElement('div');dot.className='ten-fragment-cursor';dot.setAttribute('aria-hidden','true');document.body.append(dot);
 const hide=()=>dot.classList.remove('is-visible');
 const move=e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';dot.classList.add('is-visible')};
 for(const link of links){link.addEventListener('pointerenter',move);link.addEventListener('pointermove',move);link.addEventListener('pointerleave',hide);link.addEventListener('pointercancel',hide);link.addEventListener('click',hide)}
 window.addEventListener('blur',hide);document.body.addEventListener('existence:key-mode',hide);
})();
