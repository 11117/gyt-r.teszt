/* Hirdetések beállítása – csak ezt a fájlt kell kitölteni. Alapból MINDEN KI VAN KAPCSOLVA (nincs kapcsolat a Google felé). */
window.ADS_CONFIG={
 enabled:false,        /* true = valódi hirdetések (előtte lásd: reklam-bekapcsolas.md) */
 cmpReady:false,       /* true = a Google "Adatvédelem és üzenetküldés" (TCF-es hozzájárulás-kezelő) be van állítva a fiókban – EGT/UK/CH felhasználóknál kötelező */
 testMode:true,        /* teszthirdetések (élesítéskor false) */
 adsensePub:"",        /* pl. "ca-pub-1234567890123456" */
 bannerSlot:"",        /* AdSense banner hirdetési egység azonosítója (számsor) */
 rewardedWeb:false,    /* true = webes jutalomhirdetés (Google Ad Placement API – külön jóváhagyás kell) */
 admobRewardedUnit:""  /* AdMob jutalom-egység a Capacitor-os appban: "ca-app-pub-XXXX/YYYY" */
};
