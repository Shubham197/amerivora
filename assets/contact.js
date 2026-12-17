/* Amerivora V7 — static frontend to remote PHP SMTP API. */
(function(){
  'use strict';
  const form=document.getElementById('enquiry-form');
  if(!form)return;
  const button=form.querySelector('button[type=submit]');
  const label=button.querySelector('span');
  const status=document.getElementById('form-status');
  const icon=button.querySelector('i');
  const started=Date.now();
  let submitting=false;
  function showStatus(kind,message){
    status.hidden=false;
    status.dataset.status=kind;
    status.textContent=message;
  }
  function busy(value){
    submitting=value;button.disabled=value;
    form.setAttribute('aria-busy',String(value));
    icon.className=value?'fa-solid fa-circle-notch fa-spin':'fa-solid fa-paper-plane';
    label.textContent=value?'Sending enquiry…':'Send enquiry';
  }
  function endpointURL(){
    const configured=window.AmerivoraContactConfig?.endpoint?.trim();
    if(!configured)return null;
    try{
      const url=new URL(configured);
      if(url.protocol==='https:' || (url.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(url.hostname)))return url.href;
    }catch(_){}
    return null;
  }
  busy(false);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submitting || !form.reportValidity())return;
    if(location.protocol==='file:'){
      showStatus('error','Open the website on GitHub Pages or a local web server to send your enquiry.');
      return;
    }
    const endpoint=endpointURL();
    if(!endpoint){
      showStatus('error','Online enquiry is not configured yet. Please email info.amerivora@gmail.com or call +91 94779 81341.');
      return;
    }
    const data=Object.fromEntries(new FormData(form).entries());
    data.elapsed_ms=Date.now()-started;
    busy(true);
    showStatus('loading','Sending your enquiry. Please keep this page open.');
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),75000);
    let received=false;
    try{
      const response=await fetch(endpoint,{
        method:'POST',mode:'cors',credentials:'omit',cache:'no-store',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify(data),signal:controller.signal
      });
      const result=await response.json().catch(()=>null);
      if(!response.ok || !result || result.ok!==true){
        const message=result && typeof result.message==='string' ? result.message : 'The enquiry service is temporarily unavailable. Please try again or contact us directly.';
        showStatus('error',message);
        return;
      }
      received=true;
      const confirmationSent=result.confirmationSent===true;
      const reference=typeof result.reference==='string' ? result.reference : '';
      try{sessionStorage.setItem('amerivora-enquiry-confirmation',JSON.stringify({confirmationSent, reference}));}catch(_){}
      showStatus('success',confirmationSent?'Enquiry sent! A confirmation email has been submitted for delivery. Redirecting…':'Enquiry received! The confirmation email could not be sent. Redirecting…');
      label.textContent='Enquiry sent';
      icon.className='fa-solid fa-check';
      form.reset();
      // The redirect stays on the actual GitHub Pages folder, not a hard-coded domain.
      window.setTimeout(()=>location.assign(new URL('thank-you.html',location.href).href),850);
    }catch(error){
      showStatus('error',error.name==='AbortError'?'The request timed out. Delivery status is unknown; please contact us directly before resubmitting.':'Could not connect to the enquiry service. Check your connection or contact us directly.');
    }finally{
      clearTimeout(timer);
      if(!received)busy(false);
    }
  });
  // Restore a usable form when returning from the confirmation page.
  window.addEventListener('pageshow',event=>{if(event.persisted){busy(false);status.hidden=true;}});
})();
