const FIRST_PART_AT=Date.parse('2026-12-22T23:00:00Z'); // 23 décembre, 00 h Paris
const FINAL_UNLOCK_AT=Date.parse('2026-12-23T23:00:00Z'); // 24 décembre, 00 h Paris
const PROTOTYPE_URL='';
(() => {
 'use strict';
 const previewValue=new URLSearchParams(location.search).get('apercu');
 const previewFirst=previewValue==='23decembre'||previewValue==='24decembre';
 const previewFinal=previewValue==='24decembre';
 const first=document.getElementById('final-part-23');
 const second=document.getElementById('final-part-24');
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
  const started=previewFirst||Date.now()>=FIRST_PART_AT;
  const finale=previewFinal||Date.now()>=FINAL_UNLOCK_AT;
  if(page)page.hidden=!started;
  if(first)first.hidden=!started||finale;
  if(second)second.hidden=!finale;
  const index=document.querySelector('.last-index');
  if(index)index.hidden=finale;
  if(locked)locked.hidden=started;
 }
 refresh();setInterval(refresh,1000);window.addEventListener('pageshow',refresh);
})();
