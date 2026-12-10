/* Google AdSense (web) / AdMob (Capacitor-app) kapcsoló. Csak akkor tölt be bármit, ha ADS_CONFIG.enabled && cmpReady, és a felhasználó a süti-sávban az "Mind elfogadom"-ot választotta. */
(()=>{const C=()=>window.ADS_CONFIG||{},ok=()=>{const c=C();return !!(c.enabled&&c.cmpReady)};let loaded=false;
 const AM=()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.AdMob;
 const load=(src,at)=>new Promise((res,rej)=>{const s=document.createElement("script");s.async=true;s.src=src;s.crossOrigin="anonymous";Object.entries(at||{}).forEach(([k,v])=>s.setAttribute(k,v));s.onload=res;s.onerror=rej;document.head.appendChild(s)});
 async function enable(){const c=C();if(loaded||!ok())return false;loaded=true;
  try{if(AM()){/* app: az AdMob-ot a jutalomhirdetés hívása indítja */return true}
   if(!c.adsensePub){loaded=false;return false}
   window.adsbygoogle=window.adsbygoogle||[];
   if(c.rewardedWeb){window.adBreak=window.adConfig=o=>{window.adsbygoogle.push(o)};window.adConfig({preloadAdBreaks:"on",sound:"on"})}
   const at={};if(c.rewardedWeb){at["data-ad-frequency-hint"]="30s";if(c.testMode)at["data-adbreak-test"]="on"}
   await load("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+encodeURIComponent(c.adsensePub),at);
   const slot=document.getElementById("ad-slot-top");
   if(slot&&c.bannerSlot){slot.textContent="";const ins=document.createElement("ins");ins.className="adsbygoogle";ins.style.cssText="display:block;width:100%;height:100%";ins.setAttribute("data-ad-client",c.adsensePub);ins.setAttribute("data-ad-slot",c.bannerSlot);ins.setAttribute("data-ad-format","auto");ins.setAttribute("data-full-width-responsive","false");if(c.testMode)ins.setAttribute("data-adtest","on");slot.append(ins);window.adsbygoogle.push({})}
   return true}catch(e){console.error(e);loaded=false;return false}}
 function reward(onReward,onFail){const c=C();if(!ok())return false;
  const am=AM();
  if(am&&c.admobRewardedUnit){(async()=>{let got=false,h=null;try{if(am.requestConsentInfo){const i=await am.requestConsentInfo();if(i&&i.isConsentFormAvailable&&i.status==="REQUIRED")await am.showConsentForm()}
    await am.initialize({initializeForTesting:!!c.testMode});h=await am.addListener("onRewarded",()=>{got=true});await am.prepareRewardVideoAd({adId:c.admobRewardedUnit,isTesting:!!c.testMode});await am.showRewardVideoAd();
    if(h&&h.remove)h.remove();got?onReward():onFail("no-reward")}catch(e){onFail(e)}})();return true}
  if(c.rewardedWeb&&window.adBreak){window.adBreak({type:"reward",name:"extra-tokens",beforeReward:show=>show(),adViewed:()=>onReward(),adDismissed:()=>onFail("dismissed"),adBreakDone:i=>{if(i&&i.breakStatus!=="viewed"&&i.breakStatus!=="dismissed")onFail(i.breakStatus)}});return true}
  return false}
 window.CSAds={enable,reward,ok};
 document.body.classList.toggle("noads",!(window.ADS_CONFIG&&window.ADS_CONFIG.enabled));
})();
