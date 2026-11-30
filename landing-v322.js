'use strict';
let lang='tr',dark=false;
try{lang=JSON.parse(localStorage.getItem('report-v2:language'))==='en'?'en':'tr';const saved=localStorage.getItem('raporflow:landing-theme');dark=saved===null?false:saved==='dark';}catch{}
const entries=[...document.querySelectorAll('[data-en]')].map(n=>[n,n.textContent,n.dataset.en]);
const themeButton=document.getElementById('landingTheme'),themeIcon=document.getElementById('themeIcon');
function apply(){document.documentElement.lang=lang;document.documentElement.dataset.theme=dark?'dark':'light';for(const [n,tr,en] of entries)n.textContent=lang==='en'?en:tr;document.getElementById('landingLang').textContent=lang==='en'?'TR':'EN';themeButton.setAttribute('aria-pressed',String(dark));const label=lang==='en'?(dark?'Switch to light theme':'Switch to dark theme'):(dark?'Açık temaya geç':'Koyu temaya geç');themeButton.setAttribute('aria-label',label);themeButton.title=label;themeIcon.setAttribute('d',dark?'M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z':'M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z');}
document.getElementById('landingLang').onclick=()=>{lang=lang==='en'?'tr':'en';try{localStorage.setItem('report-v2:language',JSON.stringify(lang));}catch{}apply();};
themeButton.onclick=()=>{dark=!dark;try{localStorage.setItem('raporflow:landing-theme',dark?'dark':'light');}catch{}apply();};apply();
