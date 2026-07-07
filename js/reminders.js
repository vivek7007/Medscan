/* ==== REMINDERS (from original, upgraded) ==== */
function addReminder(){
  const med = document.getElementById('remMedName').value.trim();
  const time = document.getElementById('remTime').value;
  const freq = document.getElementById('remFreq').value;
  if(!med) return alert('Enter medicine name');
  if(!time) return alert('Choose a time');
  const id = Date.now() + Math.floor(Math.random()*9999);
  const obj = { id, med, time, freq, taken: false, firedDate: '' };
  reminders.push(obj);
  saveReminders();
  scheduleReminder(obj);
  renderReminders();
  document.getElementById('remMedName').value = '';
  document.getElementById('remTime').value = '';
}

function renderReminders(){
  const div = document.getElementById('reminderCards');
  const now = new Date();
  const curMin = now.getHours()*60 + now.getMinutes();
  let hasMissed = false;

  if(!reminders.length){
    div.innerHTML = `<div class="empty"><div class="empty-icon">⏰</div><p>No reminders set yet. Add a reminder above.</p></div>`;
    document.getElementById('missedBanner').style.display = 'none';
    return;
  }

  div.innerHTML = reminders.map(r => {
    const [h,m] = r.time.split(':').map(Number);
    const rMin = h*60+m;
    const missed = rMin < curMin && !r.taken;
    if(missed) hasMissed = true;
    const cls = r.taken ? 'taken' : missed ? 'missed' : '';
    const status = r.taken ? '✅ Taken today' : missed ? '⚠️ Missed' : '⏳ Pending';
    return `<div class="rem-card ${cls}">
      <div class="rem-time">${r.time}</div>
      <div class="rem-info">
        <p class="rem-med">${r.med}</p>
        <p class="rem-status">${status} · ${r.freq}</p>
      </div>
      <div class="rem-actions">
        <button class="btn-sm" onclick="toggleTaken(${r.id})">${r.taken ? t('notTaken') : t('taken')}</button>
        <button class="btn-sm-red" onclick="deleteReminder(${r.id})">${t('del')}</button>
      </div>
    </div>`;
  }).join('');

  document.getElementById('missedBanner').style.display = hasMissed ? 'flex' : 'none';
}

function toggleTaken(id){
  const r = reminders.find(x => x.id === id);
  if(r){ r.taken = !r.taken; saveReminders(); renderReminders(); }
}
function deleteReminder(id){
  if(scheduled[id]){ clearTimeout(scheduled[id]); delete scheduled[id]; }
  reminders = reminders.filter(x => x.id !== id);
  saveReminders(); renderReminders();
}

function msUntil(hhmm){
  const [h,m] = hhmm.split(':').map(Number);
  const now = new Date();
  let t = new Date(now.getFullYear(),now.getMonth(),now.getDate(),h,m,0);
  if(t <= now) t.setDate(t.getDate()+1);
  return t - now;
}
function todayStr(){ return new Date().toISOString().slice(0,10); }

function scheduleReminder(rem){
  if(scheduled[rem.id]) clearTimeout(scheduled[rem.id]);
  const ms = msUntil(rem.time);
  scheduled[rem.id] = setTimeout(() => triggerReminder(rem.id), ms);
}
function scheduleAll(){ reminders.forEach(r => scheduleReminder(r)); }

function triggerReminder(id){
  const r = reminders.find(x => x.id === id);
  if(!r) return;
  const today = todayStr();
  if(r.firedDate === today) return;
  r.firedDate = today;
  saveReminders();
  playAlarm();
  currentAlarmRemId = id;
  document.getElementById('alarmTitle').textContent = '⏰ ' + r.med;
  document.getElementById('alarmBody').textContent = `Time to take ${r.med} at ${r.time}`;
  document.getElementById('alarmModal').classList.add('open');
  // re-schedule for next day
  scheduleReminder(r);
  // push notification
  if('Notification' in window && Notification.permission === 'granted'){
    try{ new Notification('💊 Medicine Reminder', { body: `Time to take ${r.med} at ${r.time}`, tag: 'medscan-' + id }); }catch(e){}
  }
}

function closeAlarm(){
  document.getElementById('alarmModal').classList.remove('open');
  stopAlarm();
}
function markTakenFromAlarm(){
  if(currentAlarmRemId){
    const r = reminders.find(x => x.id === currentAlarmRemId);
    if(r){ r.taken = true; saveReminders(); renderReminders(); }
  }
  closeAlarm();
}

/* ---- WebAudio alarm (from original app.js) ---- */
function initAudio(){
  try{ audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){ audioCtx = null; }
}
function playAlarm(){
  if(!audioCtx) initAudio();
  if(!audioCtx) return;
  const osc1 = audioCtx.createOscillator(), osc2 = audioCtx.createOscillator();
  const g = audioCtx.createGain(); g.gain.value = 0.0001;
  osc1.type='sine'; osc2.type='sine';
  osc1.frequency.value=880; osc2.frequency.value=660;
  osc1.connect(g); osc2.connect(g); g.connect(audioCtx.destination);
  osc1.start(); osc2.start();
  g.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime+0.02);
  alarmInterval = setInterval(() => {
    g.gain.setValueAtTime(0.00001, audioCtx.currentTime);
    setTimeout(() => { g.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime+0.02); }, 200);
  }, 800);
  audioCtx._alarm = { osc1, osc2, gain: g };
}
function stopAlarm(){
  if(!audioCtx || !audioCtx._alarm) return;
  const { osc1, osc2, gain } = audioCtx._alarm;
  try{ gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime+0.01); }catch(e){}
  try{ osc1.stop(); osc2.stop(); }catch(e){}
  clearInterval(alarmInterval);
  audioCtx._alarm = null;
}

/* ---- Permission (from original) ---- */
function reqPermission(){
  document.getElementById('permModal').classList.add('open');
}
function closePermModal(){
  document.getElementById('permModal').classList.remove('open');
}
function doReqPermission(){
  closePermModal();
  if(!('Notification' in window)) return alert('Notifications not supported in this browser.');
  Notification.requestPermission().then(p => {
    if(p === 'granted') alert('Notifications enabled! You will receive dose reminders.');
    else alert('Notifications blocked — in-page alarm will still work while the app is open.');
  });
}

