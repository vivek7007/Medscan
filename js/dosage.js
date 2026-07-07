/* ==== DOSAGE CALCULATOR (from original, extended) ==== */
function calcP(){
  const w = +document.querySelector('[oninput="calcP()"]').value;
  const d = +document.querySelectorAll('[oninput="calcP()"]')[1].value;
  document.getElementById('p-w-val').textContent = w + ' kg';
  document.getElementById('p-d-val').textContent = d + ' mg/kg';
  document.getElementById('p-total').textContent = (w*d) + ' mg';
}
function calcIb(){
  const sliders = document.querySelectorAll('[oninput="calcIb()"]');
  const w = +sliders[0].value; const d = +sliders[1].value;
  document.getElementById('ib-w-val').textContent = w + ' kg';
  document.getElementById('ib-d-val').textContent = d + ' mg/kg';
  document.getElementById('ib-total').textContent = (w*d) + ' mg';
}
function calcAm(){
  const sliders = document.querySelectorAll('[oninput="calcAm()"]');
  const w = +sliders[0].value; const d = +sliders[1].value;
  document.getElementById('am-w-val').textContent = w + ' kg';
  document.getElementById('am-d-val').textContent = d + ' mg/kg';
  document.getElementById('am-total').textContent = (w*d) + ' mg/day';
}
function calcCe(){
  const age = +document.querySelector('[oninput="calcCe()"]').value;
  document.getElementById('ce-a-val').textContent = age + ' years';
  const dose = age >= 6 ? '10 mg' : age >= 2 ? '5 mg' : 'Not recommended';
  document.getElementById('ce-total').textContent = dose;
}

