/* AABHA site integrations runtime: Facebook Pixel, Google Analytics 4, WhatsApp / phone numbers.
   Settings live in table site_integrations and are edited in Admin -> Integrations -> Marketing. */
(function(){
  if(/\/admin\//.test(location.pathname))return;
  var C=window.AABHA_CONFIG;if(!C||!C.SUPABASE_URL)return;
  var Q=[],READY=false,CFG={};
  function fire(n,p){
    p=p||{};
    try{if(window.fbq){
      var m={purchase:'Purchase',add_to_cart:'AddToCart',view_item:'ViewContent',begin_checkout:'InitiateCheckout'}[n];
      if(m)fbq('track',m,{value:p.value||0,currency:'BDT',content_ids:p.ids,content_name:p.name})}}catch(e){}
    try{if(window.gtag){
      if(n==='purchase')gtag('event','purchase',{transaction_id:String(p.id||''),value:p.value||0,currency:'BDT'});
      else gtag('event',n,{value:p.value||0,currency:'BDT',items:p.name?[{item_name:p.name}]:undefined})}}catch(e){}
  }
  window.AabhaTrack={event:function(n,p){if(READY)fire(n,p);else Q.push([n,p])}};
  function pixel(id){
    if(window.fbq)return;
    var f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)};
    if(!window._fbq)window._fbq=f;f.push=f;f.loaded=true;f.version='2.0';f.queue=[];
    var s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(s);
    fbq('init',id);fbq('track','PageView');
  }
  function ga(id){
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',id);
  }
  function contacts(s){
    var wa=s.wa_number,ph=s.phone_number;
    function fix(a){
      var h=a.getAttribute('href')||'';
      if(wa&&/wa\.me\/\d+/.test(h))a.setAttribute('href',h.replace(/wa\.me\/\d+/,'wa.me/'+wa));
      if(ph&&/^tel:/.test(h))a.setAttribute('href','tel:'+ph);
    }
    function all(){document.querySelectorAll('a[href*="wa.me/"],a[href^="tel:"]').forEach(fix)}
    all();setTimeout(all,1500);
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me/"],a[href^="tel:"]');if(a)fix(a)},true);
    if(ph){var f=ph.replace(/^\+?880/,'').replace(/^0/,''),show='+880 '+f.slice(0,4)+' '+f.slice(4);
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
      while(n=w.nextNode()){if(n.nodeValue.indexOf('+880 1000 000000')>-1)n.nodeValue=n.nodeValue.replace('+880 1000 000000',show)}}
  }
  function apply(s){
    CFG=s||{};
    if(CFG.fb_pixel_id)pixel(CFG.fb_pixel_id);
    if(CFG.ga4_id)ga(CFG.ga4_id);
    if(CFG.wa_number||CFG.phone_number){if(document.body)contacts(CFG);else document.addEventListener('DOMContentLoaded',function(){contacts(CFG)})}
    READY=true;Q.splice(0).forEach(function(x){fire(x[0],x[1])});
  }
  var cached=null;try{cached=JSON.parse(sessionStorage.getItem('aabha_si')||'null')}catch(e){}
  if(cached&&Date.now()-cached.t<6e5){apply(cached.v);return}
  fetch(C.SUPABASE_URL+'/rest/v1/site_integrations?id=eq.1&select=fb_pixel_id,ga4_id,wa_number,phone_number',{headers:{apikey:C.SUPABASE_ANON_KEY,Authorization:'Bearer '+C.SUPABASE_ANON_KEY}})
    .then(function(r){return r.json()}).then(function(a){var v=(a&&a[0])||{};try{sessionStorage.setItem('aabha_si',JSON.stringify({t:Date.now(),v:v}))}catch(e){}apply(v)})
    .catch(function(){READY=true});
})();
