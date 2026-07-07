/* ---- STATE ---- */
let lang = 'en';
let reminders = [];
let expiryList = [];
let scheduled = {};
let audioCtx = null;
let alarmInterval = null;
let currentAlarmRemId = null;
let currentDrug = null;
let searchResultsCache = [];

const STORAGE_REM = 'medscan_reminders_v2';
const STORAGE_EXP = 'medscan_expiry_v2';

/* ---- LOAD / SAVE ---- */
function loadStorage(){
  try{ reminders = JSON.parse(localStorage.getItem(STORAGE_REM) || '[]'); }catch(e){ reminders = []; }
  try{ expiryList = JSON.parse(localStorage.getItem(STORAGE_EXP) || '[]'); }catch(e){ expiryList = []; }
}
function saveReminders(){ localStorage.setItem(STORAGE_REM, JSON.stringify(reminders)); }
function saveExpiry(){ localStorage.setItem(STORAGE_EXP, JSON.stringify(expiryList)); }
function saveImg(key, data){ try{ localStorage.setItem('medscan_img_' + key, data); }catch(e){} }
function loadImg(key){ return localStorage.getItem('medscan_img_' + key) || ''; }

/* ---- PAGE ROUTING ---- */
function showPage(id){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-tabs li a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });
  document.querySelectorAll('.mobile-nav-item').forEach(b => {
    b.classList.toggle('active', b.textContent.toLowerCase().includes(id));
  });
  window.scrollTo(0,0);
  if(id === 'reminders') renderReminders();
  if(id === 'expiry') renderExpiryCards();
}

/* ---- MOBILE NAV ---- */
function openMobileNav(){ document.getElementById('mobileNav').classList.add('open'); }
function closeMobileNav(){ document.getElementById('mobileNav').classList.remove('open'); }
function closeMobileNavBg(e){ if(e.target === document.getElementById('mobileNav')) closeMobileNav(); }

/* ---- SERVICE WORKER ---- */
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('service-worker.js').catch(()=>{});
}

