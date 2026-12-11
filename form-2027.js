/* FORM 2027 seasonal reward. Ownership is determined by the authenticated RPC, not local storage. */
(function(){
'use strict';
const words={
ru:['Вам подарок!','Новогодняя рамка для вашего профиля.','Получить','Рамка получена!','Установить','Позже','Не удалось получить подарок. Повторите попытку.'],
en:['A gift for you!','A New Year frame for your profile.','Claim gift','Frame unlocked!','Equip','Later','Could not complete the request. Try again.'],
es:['¡Un regalo para ti!','Un marco de Año Nuevo para tu perfil.','Recibir','¡Marco desbloqueado!','Usar','Más tarde','No se pudo completar. Inténtalo de nuevo.'],
de:['Ein Geschenk für dich!','Ein Neujahrsrahmen für dein Profil.','Abholen','Rahmen freigeschaltet!','Anlegen','Später','Nicht möglich. Bitte erneut versuchen.'],
fr:['Un cadeau pour toi !','Un cadre du Nouvel An pour ton profil.','Recevoir','Cadre débloqué !','Équiper','Plus tard','Impossible de terminer. Réessaie.'],
it:['Un regalo per te!','Una cornice di Capodanno per il tuo profilo.','Ricevi','Cornice sbloccata!','Usa','Dopo','Operazione non riuscita. Riprova.'],
pt:['Um presente para você!','Uma moldura de Ano Novo para seu perfil.','Receber','Moldura desbloqueada!','Equipar','Depois','Não foi possível concluir. Tente novamente.'],
pl:['Prezent dla Ciebie!','Noworoczna ramka profilu.','Odbierz','Ramka odblokowana!','Załóż','Później','Nie udało się. Spróbuj ponownie.'],
tr:['Sana bir hediye!','Profilin için yılbaşı çerçevesi.','Al','Çerçeve açıldı!','Kullan','Sonra','İşlem tamamlanamadı. Tekrar dene.'],
uk:['Вам подарунок!','Новорічна рамка для вашого профілю.','Отримати','Рамку отримано!','Установити','Пізніше','Не вдалося виконати дію. Спробуйте ще раз.'],
zh:['送你一份礼物！','为你的个人资料准备的新年头像框。','领取','头像框已解锁！','使用','稍后','操作失败，请重试。'],
ja:['プレゼントです！','プロフィール用の新年フレーム。','受け取る','フレームを獲得！','装着','後で','操作に失敗しました。再試行してください。']
};
let busy=false,shown=false;
const reduced=()=>document.documentElement.dataset.anim==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const gift='<svg viewBox="0 0 100 94" aria-hidden="true"><g class="fw27-lid"><path d="M49 25C9 23 22 1 36 11L50 25C90 23 78 1 64 11Z" fill="none" stroke="#ead19a" stroke-width="5" stroke-linejoin="round"/><rect x="10" y="25" width="80" height="17" rx="4" fill="#7899a9"/><rect x="44" y="25" width="12" height="17" fill="#ead19a"/></g><rect x="16" y="42" width="68" height="46" rx="5" fill="#526f84"/><rect x="44" y="42" width="12" height="46" fill="#d2b579"/><path d="M20 47h60" stroke="#a9c7d6" stroke-opacity=".4"/></svg>';
async function offer(api){
 if(busy||shown||!navigator.onLine||!api.active())return;busy=true;
 try{
  if(await api.status()!==false){shown=true;return}
  // Do not cover the initial theme choice.
  for(let i=0;i<120&&document.getElementById('formThemeWelcome');i++)await sleep(250);
  if(!api.active()||document.getElementById('formThemeWelcome'))return;
  const w=words[document.documentElement.lang]||words.en;
  const d=document.createElement('dialog');d.className='fw27-dialog';d.setAttribute('aria-labelledby','fw27-title');
  d.innerHTML='<div class="fw27-content"><span class="fw27-kicker">FORM 2027</span><h2 id="fw27-title"></h2><p class="fw27-caption"></p><div class="fw27-stage"><div class="fw27-character fai-character" data-state="happy"></div><div class="fw27-box">'+gift+'</div><div class="fw27-preview" hidden></div><div class="fw27-snow" aria-hidden="true">✦ ❄ ✧ ❄ ✦</div></div><p class="fw27-error" role="status"></p><button class="fw27-claim" type="button"></button><button class="fw27-later" type="button"></button></div>';
  const q=s=>d.querySelector(s),title=q('h2'),caption=q('.fw27-caption'),claim=q('.fw27-claim'),later=q('.fw27-later'),error=q('.fw27-error');
  title.textContent=w[0];caption.textContent=w[1];claim.textContent=w[2];later.textContent=w[5];
  if(window.FormAICharacter)q('.fw27-character').innerHTML=window.FormAICharacter('formik-winter-2027');
  let unlocked=false,working=false;
  d.addEventListener('cancel',e=>{if(working)e.preventDefault()});
  d.addEventListener('close',()=>d.remove(),{once:true});
  later.onclick=()=>{if(!working)d.close()};
  claim.onclick=async()=>{
   if(working)return;working=true;claim.disabled=later.disabled=true;error.textContent='';
   try{
    if(unlocked){await api.equip();d.close();return}
    await api.claim();unlocked=true;d.classList.add('fw27-open');
    if(!reduced())await sleep(470);
    q('.fw27-preview').innerHTML=api.preview();q('.fw27-preview').hidden=false;
    q('.fw27-box').hidden=true;q('.fw27-character').hidden=true;
    title.textContent=w[3];claim.textContent=w[4];d.classList.add('fw27-unlocked');
   }catch(_){error.textContent=w[6]}
   finally{working=false;claim.disabled=later.disabled=false}
  };
  document.body.append(d);d.showModal();shown=true;
 }catch(_){/* The app remains usable when offline or before the SQL update. */}
 finally{busy=false}
}
window.Form2027={offer};
})();