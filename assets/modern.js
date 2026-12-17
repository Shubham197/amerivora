/* Amerivora V6 – theme, search, contact motion and optional content controls. */
(function () {
  'use strict';
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const themeButton=document.querySelector('.theme-toggle');
  function syncTheme(theme) {
    root.dataset.theme=theme;
    const light=theme==='light';
    const label=light?'Switch to dark mode':'Switch to light mode';
    if (themeButton) {
      themeButton.setAttribute('aria-label',label);
      themeButton.title=label;
      themeButton.querySelector('i').className='fa-solid fa-'+(light?'moon':'sun');
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',light?'#f4f7fb':'#071426');
  }
  syncTheme(root.dataset.theme);
  if(themeButton){
    themeButton.hidden=false;
    themeButton.addEventListener('click',()=>{
      const theme=root.dataset.theme==='dark'?'light':'dark';
      syncTheme(theme);
      try {localStorage.setItem('amerivora-theme',theme);} catch (_) {}
    });
  }
  document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear();});

  // Site-wide search: real local pages, keyboard accessible native dialog.
  const search=document.getElementById('site-search');
  const searchButton=document.querySelector('.site-search-button');
  const query=document.getElementById('site-query');
  const count=document.getElementById('site-result-count');
  const results=search ? [...search.querySelectorAll('#site-search-results li')] : [];
  let restoreFocus=null;
  function filter() {
    const words=query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible=0;
    results.forEach(item=>{
      const link=item.querySelector('a');
      const hay=(item.textContent+' '+link.getAttribute('href').replace(/-/g,' ')).toLowerCase();
      const matches=words.every(word=>hay.includes(word));
      item.hidden=!matches;
      visible+=Number(matches);
    });
    count.textContent=visible+' result'+(visible===1?'':'s');
    search.querySelector('.search-empty').hidden=visible!==0;
  }
  function openSearch() {
    if(!search||search.open||typeof search.showModal!=='function')return;
    // Don't stack over other modal dialogs.
    if(document.querySelector('dialog[open]'))return;
    restoreFocus=document.activeElement;
    query.value='';
    filter();search.showModal();query.focus();
  }
  if(search&&searchButton&&typeof search.showModal==='function'){
    searchButton.hidden=false;
    searchButton.addEventListener('click',openSearch);
    search.querySelector('.search-close').addEventListener('click',()=>search.close());
    search.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();search.close();}});
    search.addEventListener('close',()=>restoreFocus?.focus());
    query.addEventListener('input',filter);
    query.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){results.find(item=>!item.hidden)?.querySelector('a')?.focus();e.preventDefault();}
    });
    search.addEventListener('click',e=>{
      if(e.target!==search)return;
      const rect=search.getBoundingClientRect();
      if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)search.close();
    });
  }
  // Exclusive FAQs, even on browsers without support for <details name>.
  document.querySelectorAll('.faq-grid').forEach(group=>{
    const items=[...group.querySelectorAll('details')];
    items.forEach(item=>item.addEventListener('toggle',()=>{
      if(item.open) items.forEach(other=>{if(other!==item)other.open=false;});
    }));
  });
  // Animated native scroll indicator and scrollbar color, with reduced-motion support.
  let scheduled=false;
  function updateScroll(){
    const max=Math.max(1,root.scrollHeight-window.innerHeight);
    const ratio=Math.max(0,Math.min(1,window.scrollY/max));
    root.style.setProperty('--scroll-hue',String(Math.round(217+ratio*130)));
    root.style.setProperty('--page-progress',(ratio*100).toFixed(2)+'%');
    scheduled=false;
  }
  function scheduleScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}}
  window.addEventListener('scroll',scheduleScroll,{passive:true});
  window.addEventListener('resize',scheduleScroll);
  updateScroll();

  // Local GSAP entrance motion; AOS scroll reveals stay below the fold.
  if(!reduceMotion.matches){
    if(window.gsap){
      const hero=document.querySelector('.premium-hero .hero-copy, .page-hero .container');
      if(hero)window.gsap.fromTo(hero.children,{opacity:0.2,y:18},{opacity:1,y:0,duration:0.72,stagger:0.075,ease:'power2.out',clearProps:'transform,opacity'});
      const visual=document.querySelector('.hero-image-frame');
      if(visual)window.gsap.fromTo(visual,{opacity:0.3,scale:0.975},{opacity:1,scale:1,duration:0.9,ease:'power2.out',clearProps:'transform,opacity'});
      const contact=document.querySelector('.contact-page');
      if(contact){
        const revealContact=el=>{
          const children=el.matches('.contact-form')
            ? el.querySelectorAll('.contact-form-heading, .field-grid, .field:not(.field-grid .field), .consent, .contact-form-actions, .contact-form-note')
            : el.matches('.contact-person') ? el.querySelectorAll('.contact-card-heading, .contact-link')
            : el.children;
          window.gsap.fromTo(children,{opacity:.35,y:16},{opacity:1,y:0,duration:.58,stagger:.08,ease:'power2.out',clearProps:'transform,opacity'});
        };
        const targets=contact.querySelectorAll('.contact-intro,.contact-card,.contact-form');
        if('IntersectionObserver' in window){
          const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
            if(entry.isIntersecting){revealContact(entry.target);observer.unobserve(entry.target);}
          }),{threshold:0.08});
          targets.forEach(el=>observer.observe(el));
        }else targets.forEach(revealContact);
      }
      const wa=document.querySelector('.whatsapp');
      if(wa)window.gsap.fromTo(wa,{x:54,opacity:0},{x:0,opacity:1,duration:.65,delay:.35,ease:'power3.out',clearProps:'transform,opacity'});
    }
    if(window.AOS){
      document.querySelectorAll('main .section .intro, main .section .service-card, main .section .founder-card, main .section .process-card, main .section .contact-card, main .finder').forEach(el=>{
        if(!el.closest('.contact-page .contact-grid') && el.getBoundingClientRect().top>innerHeight+100 && el.getBoundingClientRect().height<innerHeight*1.7)el.setAttribute('data-aos','fade-up');
      });
      window.AOS.init({duration:650,offset:40,once:true,easing:'ease-out-cubic',disable:()=>reduceMotion.matches});
      window.addEventListener('load',()=>window.AOS.refresh(),{once:true});
    }
  }
  // On small screens, keep fixed controls clear of form fields.
  const enquiry=document.getElementById('enquiry-form');
  if(enquiry&&'IntersectionObserver' in window){
    const formObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>document.body.classList.toggle('form-in-view',entry.isIntersecting));
    },{threshold:0.03});
    formObserver.observe(enquiry);
  }
  // Soft content protection only: public HTML cannot actually be hidden.
  // Keep text inputs, select controls, keyboard navigation and paste usable.
  const editable=target=>target instanceof Element && !!target.closest('input, textarea, select, [contenteditable="true"]');
  // Set this to true only if the inspection deterrent is wanted again.
  const blockInspection = false;
  const contentEvents = ['copy','cut','paste','dragstart'];
  if(blockInspection)contentEvents.push('contextmenu');
  contentEvents.forEach(type=>document.addEventListener(type,e=>{
    if(!editable(e.target) && (type!=='dragstart'||e.target instanceof HTMLImageElement))e.preventDefault();
  }));
  document.addEventListener('keydown',e=>{
    const key=e.key.toLowerCase();
    const command=e.ctrlKey||e.metaKey;
    if(command&&key==='k'&&!editable(e.target)&&!document.querySelector('dialog[open]')){
      if(searchButton&&!searchButton.hidden){e.preventDefault();openSearch();return;}
    }
    const inspectShortcut=key==='f12'||(command&&e.shiftKey&&['i','j','c'].includes(key))||(command&&key==='u')||(e.metaKey&&e.altKey&&['i','j','c'].includes(key));
    if(inspectShortcut){if(blockInspection)e.preventDefault();return;}
    if(!editable(e.target)&&command&&!e.shiftKey&&!e.altKey&&['c','x','v'].includes(key))e.preventDefault();
  });
})();
