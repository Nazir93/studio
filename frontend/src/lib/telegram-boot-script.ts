/** Fired on window once the Telegram SDK has loaded inside a Mini App. */
export const TELEGRAM_READY_EVENT = "code1618:telegram-ready";

/**
 * Loads the Telegram SDK only when Telegram opened the page.
 *
 * telegram.org is unreachable on many Russian networks. A regular visitor must
 * never wait for it, so the SDK is served from our own origin and is async.
 * Launch params are saved in the SDK's own storage key, so they survive a
 * navigation that happens before the SDK runs.
 *
 * Same script as in the academy (`src/lib/telegram/boot-script.ts`).
 */
export function telegramBootScript(sdkSrc: string): string {
  return `(function(){
var KEY="__telegram__initParams";
function launched(){
  try{
    var h=location.hash.replace(/^#/,"");
    if(/(^|[?&])tgWebApp(Data|Version|Platform)=/.test(h)){
      var p={};
      new URLSearchParams(h.slice(h.indexOf("?")+1)).forEach(function(v,k){p[k]=v});
      try{sessionStorage.setItem(KEY,JSON.stringify(p))}catch(e){}
      return true;
    }
  }catch(e){}
  if(window.TelegramWebviewProxy)return true;
  try{
    var s=JSON.parse(sessionStorage.getItem(KEY)||"{}");
    return !!(s&&(s.tgWebAppData||s.tgWebAppPlatform));
  }catch(e){return false}
}
function boot(){
  try{
    var tg=window.Telegram&&window.Telegram.WebApp;
    if(!tg||!(tg.initData||(tg.platform&&tg.platform!=="unknown")))return;
    tg.ready();tg.expand();
    if(tg.isFullscreen&&tg.exitFullscreen){try{tg.exitFullscreen()}catch(e){}}
    if(tg.disableVerticalSwipes)tg.disableVerticalSwipes();
    var root=document.documentElement;
    root.classList.add("tg-miniapp");
    var top=0;
    if(tg.isFullscreen){
      var safe=(tg.safeAreaInset&&tg.safeAreaInset.top)||0;
      var content=(tg.contentSafeAreaInset&&tg.contentSafeAreaInset.top)||0;
      top=Math.max(64,safe+content);
    }
    root.style.setProperty("--tg-safe-top",top+"px");
  }catch(e){}
}
if(!launched())return;
var s=document.createElement("script");
s.async=true;
s.src=${JSON.stringify(sdkSrc)};
s.onload=function(){boot();window.dispatchEvent(new Event(${JSON.stringify(TELEGRAM_READY_EVENT)}))};
document.head.appendChild(s);
})();`;
}
