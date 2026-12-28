(function(){
  var KEY='dietista-consent-v1';
  var banner=document.getElementById('consent-banner');
  function stored(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function save(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function loadAnalytics(){
    if(window.__dietistaAnalyticsLoaded)return; window.__dietistaAnalyticsLoaded=true;
    var ga=window.DIETISTA_GA_ID, px=window.DIETISTA_PIXEL_ID;
    if(ga){
      var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ga);document.head.appendChild(s);
      window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
      gtag('js',new Date());gtag('config',ga);
    }
    if(px){
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init',px);fbq('track','PageView');
    }
  }
  function show(){if(banner)banner.hidden=false}
  function hide(){if(banner)banner.hidden=true}
  var choice=stored();
  if(choice==='accepted')loadAnalytics();
  else if(choice!=='rejected')show();
  document.addEventListener('click',function(e){
    if(e.target.closest('[data-consent-accept]')){save('accepted');hide();loadAnalytics()}
    else if(e.target.closest('[data-consent-reject]')){save('rejected');hide()}
    else if(e.target.closest('[data-consent-open]')){show()}
  });
})();
