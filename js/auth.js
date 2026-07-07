/* ============================================================
   AUTH — localStorage-based user system
   Users stored as: medscan_users = [{name, email, password}]
   Session stored as: medscan_session = {email, name}
============================================================ */
const AUTH_USERS_KEY = 'medscan_users_v1';
const AUTH_SESSION_KEY = 'medscan_session_v1';

function getUsers(){ try{ return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)||'[]'); }catch(e){ return []; } }
function saveUsers(u){ localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(u)); }
function getSession(){ try{ return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY)||'null'); }catch(e){ return null; } }
function saveSession(s){ localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(s)); }
function clearSession(){ localStorage.removeItem(AUTH_SESSION_KEY); }

function switchAuthTab(tab){
  document.querySelectorAll('.auth-tab').forEach((t,i) => t.classList.toggle('active', (i===0&&tab==='signin')||(i===1&&tab==='signup')));
  document.getElementById('signinForm').classList.toggle('active', tab==='signin');
  document.getElementById('signupForm').classList.toggle('active', tab==='signup');
  clearAuthErrors();
}
function clearAuthErrors(){
  ['signinError','signupError','signupSuccess'].forEach(id => {
    const el = document.getElementById(id); if(el){ el.classList.remove('show'); el.textContent=''; }
  });
}
function showAuthErr(id, msg){ const el=document.getElementById(id); el.textContent=msg; el.classList.add('show'); }

function doSignIn(){
  const email = document.getElementById('siEmail').value.trim().toLowerCase();
  const pass  = document.getElementById('siPassword').value;
  clearAuthErrors();
  if(!email || !pass) return showAuthErr('signinError','Please fill in all fields.');
  const users = getUsers();
  const user  = users.find(u => u.email === email && u.password === pass);
  if(!user) return showAuthErr('signinError','Incorrect email or password. Please try again.');
  saveSession({ email: user.email, name: user.name });
  enterApp(user);
}

function doSignUp(){
  const name    = document.getElementById('suName').value.trim();
  const email   = document.getElementById('suEmail').value.trim().toLowerCase();
  const pass    = document.getElementById('suPassword').value;
  const confirm = document.getElementById('suConfirm').value;
  clearAuthErrors();
  if(!name || !email || !pass || !confirm) return showAuthErr('signupError','Please fill in all fields.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAuthErr('signupError','Please enter a valid email address.');
  if(pass.length < 6) return showAuthErr('signupError','Password must be at least 6 characters.');
  if(pass !== confirm) return showAuthErr('signupError','Passwords do not match.');
  const users = getUsers();
  if(users.find(u => u.email === email)) return showAuthErr('signupError','An account with this email already exists.');
  const user = { name, email, password: pass };
  users.push(user);
  saveUsers(users);
  saveSession({ email, name });
  const suc = document.getElementById('signupSuccess');
  suc.textContent = `Account created! Welcome, ${name}!`;
  suc.classList.add('show');
  setTimeout(() => enterApp(user), 900);
}

function enterApp(user){
  document.getElementById('authOverlay').style.display = 'none';
  document.getElementById('userMenuBtn').style.display = '';
  document.getElementById('umName').textContent = user.name;
  document.getElementById('umEmail').textContent = user.email;
}

function doSignOut(){
  clearSession();
  closeUserMenu();
  document.getElementById('userMenuBtn').style.display = 'none';
  document.getElementById('authOverlay').style.display = '';
  document.getElementById('siEmail').value = '';
  document.getElementById('siPassword').value = '';
  switchAuthTab('signin');
  showPage('home');
}

function toggleUserMenu(){
  document.getElementById('userMenu').classList.toggle('open');
}
function closeUserMenu(){
  document.getElementById('userMenu').classList.remove('open');
}
document.addEventListener('click', function(e){
  const btn = document.getElementById('userMenuBtn');
  const menu = document.getElementById('userMenu');
  if(btn && menu && !btn.contains(e.target) && !menu.contains(e.target)){
    menu.classList.remove('open');
  }
});

// Check for existing session on load
(function checkAuthOnLoad(){
  const session = getSession();
  if(session){
    enterApp(session);
  }
})();

/* ============================================================
   MEDSCAN APP.JS — Full frontend + API backend
   Based on: MedScan_for_patient_care-main (original project)
   APIs: OpenFDA (api.fda.gov) + RxNav (rxnav.nlm.nih.gov)
   Features preserved from original:
     - Medicine search & display
     - EN/HI/MR language toggle
     - Dose reminder with alarm sound (WebAudio)
     - Expiry date tracker
     - Image upload per medicine
     - PWA / service worker
     - Notification permission flow
   New features added:
     - Live FDA API for all medicine data (no manual entry)
     - Live RxNav API for drug interactions
     - Full medicine detail view (5 tabs)
     - Dosage calculator (4 medicines)
     - Category browsing
     - Medicine image upload per drug (localStorage)
     - Multilingual UI labels
============================================================ */

/* Keep mobile language buttons in sync with desktop */
function updateMobileLang(l){
  ['en','hi','mr'].forEach(id => {
    const b = document.getElementById('mbtn-'+id);
    if(b) b.classList.toggle('active', id === l);
  });
}
