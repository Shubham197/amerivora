/* Amerivora v3 — jQuery interactions. Content and links remain accessible without JavaScript. */
$(function(){
  // Responsive navigation: desktop hover/click disclosure, mobile accordion.
  var $menu=$('.menu-button'),$nav=$('.nav'),$mega=$('.mega-toggle'),$panel=$('.mega-panel'),$serviceNav=$('.service-nav');
  var desktop=window.matchMedia('(min-width:981px)'), hoverCapable=window.matchMedia('(hover: hover) and (pointer: fine)'), closeTimer;
  var navOpen=false,hoverOpened=false;
  $('.services-fallback').prop('hidden',true);
  $mega.prop('hidden',false);
  $('html').addClass('js-nav');
  function cancelClose(){if(closeTimer){clearTimeout(closeTimer);closeTimer=null;}}
  function setMega(open,fromHover){
    cancelClose();
    hoverOpened=open&&!!fromHover;
    $panel.prop('hidden',!open);
    $mega.attr('aria-expanded',String(open));
    $serviceNav.toggleClass('mega-open',open);
  }
  function setMenu(open){
    navOpen=open;
    $nav.toggleClass('open',open);
    $menu.attr({'aria-expanded':String(open),'aria-label':open?'Close navigation':'Open navigation'});
    if(!open)setMega(false);
  }
  $menu.on('click',function(){setMenu(!navOpen);});
  $mega.on('click',function(e){e.stopPropagation();if(desktop.matches&&hoverOpened){setMega(true);}else{setMega($panel.prop('hidden'));}});
  $serviceNav.on('mouseenter',function(){if(desktop.matches&&hoverCapable.matches){cancelClose();if($panel.prop('hidden'))setMega(true,true);}});
  $serviceNav.on('mouseleave',function(){if(desktop.matches&&hoverCapable.matches){cancelClose();closeTimer=setTimeout(function(){if(!$serviceNav[0].contains(document.activeElement))setMega(false);},160);}});
  $serviceNav.on('focusout',function(e){if(desktop.matches&&e.relatedTarget&&!$serviceNav[0].contains(e.relatedTarget))setMega(false);});
  $(document).on('click',function(e){
    if(!$(e.target).closest('.service-nav').length)setMega(false);
    if(navOpen&&!desktop.matches&&!$(e.target).closest('.nav-inner').length)setMenu(false);
  });
  $(document).on('keydown',function(e){
    if(e.key!=='Escape')return;
    if(!$panel.prop('hidden')){setMega(false);$mega.trigger('focus');}
    else if(navOpen){setMenu(false);$menu.trigger('focus');}
  });
  $nav.on('click','a',function(){if(!desktop.matches)setMenu(false);else setMega(false);});
  $mega.on('keydown',function(e){if(e.key==='ArrowDown'&&desktop.matches){e.preventDefault();setMega(true);$panel.find('a').first().trigger('focus');}});
  function resetNavigation(){setMenu(false);}
  if(typeof desktop.addEventListener==='function')desktop.addEventListener('change',resetNavigation);
  else if(typeof desktop.addListener==='function')desktop.addListener(resetNavigation);
  // Portfolio category and text filtering.
  var $cards=$('.portfolio-grid .project-card'), $search=$('#portfolio-search'), filter='All';
  function applyFilters(){
    var term=($search.val()||'').trim().toLowerCase(), visible=0;
    $cards.each(function(){var matches=(filter==='All'||$(this).attr('data-group')===filter) && ($(this).text().toLowerCase().indexOf(term)>-1); $(this).prop('hidden',!matches); if(matches){visible++;$(this).addClass('visible');}});
    $('#project-count').text(visible+' project'+(visible===1?'':'s')+' shown');
    $('#no-projects').prop('hidden',visible!==0);
  }
  $('.filter').on('click',function(){filter=$(this).attr('data-filter');$('.filter').attr('aria-pressed','false');$(this).attr('aria-pressed','true');applyFilters();});
  $search.on('input',applyFilters);
  if($cards.length)applyFilters();
  // Interactive service finder; all panels remain visible when scripting is unavailable.
  var $tabs=$('.finder-tabs .finder-tab'),$findPanels=$('.finder-panel');
  function choosePanel(id){$tabs.attr('aria-pressed','false').filter(function(){return $(this).attr('data-panel')===id;}).attr('aria-pressed','true');$findPanels.prop('hidden',true).filter(function(){return this.id===id;}).prop('hidden',false);}
  if($tabs.length){$('.finder-tabs').prop('hidden',false);choosePanel($tabs.first().attr('data-panel'));$tabs.on('click',function(){choosePanel($(this).attr('data-panel'));});}
  // Native accessible project preview dialog. The actual project page remains a normal link.
  var dialog=document.getElementById('project-preview'), previousFocus=null;
  if(dialog && typeof dialog.showModal==='function'){
    $('.quick-preview').prop('hidden',false).on('click',function(){
      previousFocus=this;
      var title=$(this).attr('data-title');
      $('#preview-title').text(title+' — project preview');
      $('#preview-image').attr({src:$(this).attr('data-image'),alt:title+' portfolio preview'});
      $('#preview-detail').attr('href',$(this).attr('data-link'));
      $('.dialog-view').scrollTop(0);
      dialog.showModal();
      $('.dialog-close').trigger('focus');
    });
    $('.dialog-close').on('click',function(){dialog.close();});
    $(dialog).on('click',function(e){if(e.target===dialog){var b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
    $(dialog).on('close',function(){if(previousFocus)previousFocus.focus();});
  }
  // Scroll progress + optional motion based on device preferences.
  var $progress=$('.reading-progress'), $back=$('.back-top');
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function updateScroll(){
    var y=window.scrollY||document.documentElement.scrollTop, max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    $progress.css('width',Math.min(100,100*y/max)+'%');$back.prop('hidden',y<600);
  }
  $(window).on('scroll resize',updateScroll);updateScroll();
  $back.on('click',function(){window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});});
  if(!reduced && 'IntersectionObserver' in window){
    var $reveals=$('main .section .intro,main .section .service-card,main .section .team-card,main .section .process-card,main .finder').not('.portfolio-grid .project-card');
    var watcher=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){$(entry.target).addClass('visible');watcher.unobserve(entry.target);}});},{threshold:.06});
    $reveals.each(function(){var rect=this.getBoundingClientRect();if(rect.top>window.innerHeight&&rect.height<window.innerHeight*1.8){$(this).addClass('reveal');watcher.observe(this);}});
    $('html').addClass('reveal-ready');
  }
  // Enquiry composition. This static site does not send or save contact data.
  var $enquiry=$('#enquiry-form');
  if($enquiry.length){
    var params=new URLSearchParams(window.location.search), service=params.get('service');
    if(service){$('select[name=service] option').filter(function(){return this.value===service;}).prop('selected',true);}
    function draft(){
      return 'Hello Amerivora,\n\nI would like to discuss a project.\n\nName: '+$('#name').val()+'\nEmail: '+$('#email').val()+'\nPhone: '+$('#phone').val()+'\nWebsite: '+$('#website').val()+'\nService: '+$('#service').val()+'\n\nProject details:\n'+$('#message').val()+'\n\nThank you.';
    }
    function valid(){return $enquiry[0].reportValidity();}
    function status(message){$('#form-status').text(message).prop('hidden',false);}
    $enquiry.on('submit',function(e){e.preventDefault();if(!valid())return;var uri='mailto:info@amerivora.com?subject='+encodeURIComponent('Amerivora enquiry: '+$('#service').val())+'&body='+encodeURIComponent(draft());status('Your email draft is ready. Send it using your email app; the website does not send or store your enquiry automatically.');window.location.href=uri;});
    $('#send-whatsapp').on('click',function(){if(!valid())return;status('Your WhatsApp message is ready. Review it and send it in WhatsApp.');window.open('https://wa.me/919477981341?text='+encodeURIComponent(draft()),'_blank','noopener,noreferrer');});
    if(navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
      $('#copy-enquiry').prop('hidden',false).on('click',function(){if(!valid())return;navigator.clipboard.writeText(draft()).then(function(){status('Your enquiry has been copied. Paste it into your preferred messaging app.');}).catch(function(){status('Copying is unavailable in this browser. Please use Compose Email or Send via WhatsApp.');});});
    }
  }
});
