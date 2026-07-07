/* ==== INIT ==== */
function init(){
  loadStorage();
  scheduleAll();
  initAudio();
  renderReminders();
  renderExpiryCards();
  applyLang();
}
init();
