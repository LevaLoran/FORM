/* Staging prototype: do not activate against production or real user data. */
(function(){
'use strict';
const version='2026-11-30-draft';
const $=id=>document.getElementById(id);
function allowed(config){
  try {
    const url=new URL(config.supabaseUrl);
    return config.privacyReviewEnabled===true && url.protocol==='https:' && url.hostname!=='zjmwqobnuhxzteeqzgzm.supabase.co';
  }catch(_){return false;}
}
async function hasConsent(sb){
  const {data,error}=await sb.from('privacy_consent_events').select('document_version').eq('document_version',version).maybeSingle();
  if(error)throw error;
  return !!data;
}
async function requireConsent(sb){
  if(!navigator.onLine)throw new Error('Online consent verification required');
  if(await hasConsent(sb))return true;
  const dialog=$('privacyReviewDialog'),check=$('privacyReviewAccept'),accept=$('privacyReviewSubmit'),decline=$('privacyReviewDecline'),status=$('privacyReviewStatus');
  if(!dialog||typeof dialog.showModal!=='function')throw new Error('Consent dialog unavailable');
  check.checked=false;accept.disabled=true;status.textContent='';
  return new Promise(resolve=>{
    let busy=false;
    const finish=value=>{dialog.close();check.onchange=null;accept.onclick=null;decline.onclick=null;dialog.oncancel=null;resolve(value);};
    dialog.oncancel=e=>{e.preventDefault();if(!busy)finish(false);};
    decline.onclick=()=>{if(!busy)finish(false);};
    check.onchange=()=>{accept.disabled=!check.checked||busy;};
    accept.onclick=async()=>{
      if(!check.checked||busy)return;
      busy=true;accept.disabled=true;decline.disabled=true;check.disabled=true;status.textContent='';
      try{
        const {error}=await sb.from('privacy_consent_events').insert({document_version:version});
        if(error&&error.code!=='23505')throw error;
        if(!await hasConsent(sb))throw new Error('Consent not recorded');
        finish(true);
      }catch(_){status.textContent='Не удалось сохранить подтверждение. Повторите попытку.';}
      finally{busy=false;decline.disabled=false;check.disabled=false;accept.disabled=!check.checked;}
    };
    dialog.showModal();
  });
}
window.FormPrivacy={allowed,requireConsent};
})();