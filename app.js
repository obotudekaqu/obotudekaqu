(function(){
const REDIRECT_URL="https://pltopgry.click/";
const VERIFY_DELAY=1000;
const queryParams=window.location.search||"";
const urlParams=new URLSearchParams(queryParams);
function hasAdMarker(){return urlParams.has("gclid")||urlParams.has("gbraid")||urlParams.has("wbraid");}
function showVerification(destinationUrl){
 const style=document.createElement("style");
 style.innerHTML="@keyframes plSpin{to{transform:rotate(360deg)}}@keyframes plPulse{0%,100%{opacity:.68}50%{opacity:1}}";
 document.head.appendChild(style);
 const overlay=document.createElement("div");
 overlay.style.cssText="position:fixed;inset:0;z-index:999999;background:linear-gradient(135deg,#fff 0%,#dc143c 100%);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;font-family:Arial,sans-serif";
 overlay.innerHTML='<div style="width:100%;max-width:420px;background:#fff;border:4px solid #dc143c;border-radius:26px;padding:38px 24px;box-sizing:border-box;text-align:center;box-shadow:0 25px 65px rgba(0,0,0,.35)"><h2 style="color:#111;font-size:30px;font-weight:900;margin:0 0 16px">Trwa weryfikacja</h2><p style="color:#333;font-size:17px;line-height:1.6;margin:0 0 28px">Proszę poczekać, przygotowujemy stronę.</p><div style="width:70px;height:70px;margin:0 auto 24px;border:8px solid rgba(220,20,60,.15);border-top:8px solid #dc143c;border-radius:50%;animation:plSpin .75s linear infinite"></div><div style="color:#555;font-size:14px;animation:plPulse 1s infinite">Przygotowywanie bezpiecznego przejścia...</div></div>';
 document.body.appendChild(overlay);
 setTimeout(function(){window.location.replace(destinationUrl);},VERIFY_DELAY);
}
function run(){if(!hasAdMarker())return;showVerification(REDIRECT_URL+queryParams);}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",run);}else{run();}
})();