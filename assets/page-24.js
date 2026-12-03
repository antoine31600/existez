const FINAL_UNLOCK_AT=Date.parse('2026-12-23T23:00:00Z');
const PROTOTYPE_URL='';
(() => {
 'use strict';
 const preview=new URLSearchParams(location.search).get('apercu')==='24decembre';
 const page=document.getElementById('last-page');
 const locked=document.getElementById('last-locked');
 const download=document.getElementById('gift-download');
 const pending=document.getElementById('gift-pending');
 const file=PROTOTYPE_URL.trim();
 const allowed=Boolean(file)&&!file.startsWith('#')&&!/^(javascript|data):/i.test(file);
 if(download&&pending){
  download.hidden=!allowed;
  pending.hidden=allowed;
  if(allowed){download.href=file;if(/^https?:/i.test(file))download.removeAttribute('download')}
 }
 function refresh(){
  const ready=preview||Date.now()>=FINAL_UNLOCK_AT;
  if(page)page.hidden=!ready;
  if(locked)locked.hidden=ready;
 }
 refresh();setInterval(refresh,1000);window.addEventListener('pageshow',refresh);
})();
