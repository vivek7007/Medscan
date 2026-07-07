/* ==== EXPIRY TRACKER (from original, upgraded) ==== */
function addExpiry(){
  const name = document.getElementById('expMedName').value.trim();
  const date = document.getElementById('expDate').value;
  if(!name) return alert('Enter medicine name');
  if(!date) return alert('Choose expiry date');
  const existing = expiryList.findIndex(x => x.name === name);
  if(existing >= 0) expiryList[existing].date = date;
  else expiryList.push({ name, date });
  saveExpiry();
  renderExpiryCards();
  document.getElementById('expMedName').value = '';
  document.getElementById('expDate').value = '';
}

function daysUntil(d){
  if(!d) return null;
  return Math.ceil((new Date(d) - new Date()) / (1000*60*60*24));
}

function renderExpiryCards(){
  const div = document.getElementById('expiryCards');
  if(!expiryList.length){
    div.innerHTML = `<div class="empty"><div class="empty-icon">📅</div><p>No medicines tracked yet. Add one above.</p></div>`;
    return;
  }
  div.innerHTML = expiryList.map((e,i) => {
    const days = daysUntil(e.date);
    const expired = days < 0;
    const expiring = days >= 0 && days <= 30;
    const cls = expired ? 'expired' : expiring ? 'expiring' : 'ok';
    const dcls = expired ? 'red' : expiring ? 'amber' : 'green';
    const label = expired ? `Expired ${Math.abs(days)} days ago` : days === 0 ? 'Expires today!' : `${days} days left`;
    return `<div class="expiry-card ${cls}">
      <h4 style="font-weight:600;font-size:1rem;margin-bottom:4px">${e.name}</h4>
      <p style="font-size:0.8rem;color:var(--muted);margin-bottom:4px">Expires: ${new Date(e.date).toLocaleDateString()}</p>
      <div class="expiry-days ${dcls}">${expired ? '⛔' : expiring ? '⚠️' : '✅'} ${label}</div>
      <button class="btn-sm-red" style="margin-top:1rem;font-size:0.78rem" onclick="deleteExpiry(${i})">Remove</button>
    </div>`;
  }).join('');

  // Check for expired — notify
  expiryList.forEach(e => {
    const d = daysUntil(e.date);
    if(d !== null && d <= 7 && 'Notification' in window && Notification.permission === 'granted'){
      try{ new Notification(d < 0 ? '❗ Medicine Expired' : '⚠️ Expiry Warning', {
        body: `${e.name} ${d < 0 ? 'expired on' : 'expires on'} ${e.date}`, tag: 'expiry-' + e.name
      }); }catch(ex){}
    }
  });
}
function deleteExpiry(i){
  expiryList.splice(i,1);
  saveExpiry();
  renderExpiryCards();
}

/* ==== POLLING (from original — check reminders every 15s) ==== */
function pollReminders(){
  const now = new Date();
  const hh = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
  reminders.forEach(r => { if(r.time === hh && r.firedDate !== todayStr()) triggerReminder(r.id); });
}
setInterval(pollReminders, 15000);

