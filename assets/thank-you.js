/* Only show a successful enquiry when the current browser received server confirmation. */
(function(){
  'use strict';
  const title=document.getElementById('confirmation-title');
  if(!title)return;
  let result=null;
  try{result=JSON.parse(sessionStorage.getItem('amerivora-enquiry-confirmation')||'null');}catch(_){}
  if(result&&typeof result.confirmationSent==='boolean'){
    document.getElementById('confirmation-eyebrow').textContent='Enquiry received';
    title.textContent='Thank you for contacting Amerivora!';
    document.getElementById('confirmation-message').textContent=result.confirmationSent
      ? 'Your project enquiry has been accepted and a confirmation email has been submitted for delivery to the email address you provided. Our team will review your details and get back to you.'
      : 'Your enquiry has been accepted. We could not send the confirmation email, but our team will review your details and get back to you.';
    if(result.reference){
      const element=document.getElementById('confirmation-reference');
      element.textContent='Enquiry reference: '+result.reference;element.hidden=false;
    }
  }
  if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    window.gsap.fromTo('.confirmation-card',{opacity:.2,y:24,scale:.98},{opacity:1,y:0,scale:1,duration:.72,ease:'power2.out',clearProps:'opacity,transform'});
    window.gsap.fromTo('.confirmation-icon',{scale:.6,rotation:-12},{scale:1,rotation:0,duration:.72,ease:'back.out(1.7)',clearProps:'transform'});
  }
})();
