/* ==== RXNAV INTERACTION API ==== */
async function getRxCui(name){
  try {
    const r = await fetch(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${encodeURIComponent(name)}&search=1`);
    const data = await r.json();
    return (data.idGroup?.rxnormId||[])[0] || null;
  } catch(e){ return null; }
}

async function getInteractions(rxcui1, rxcui2){
  try {
    const r = await fetch(`https://rxnav.nlm.nih.gov/REST/interaction/interaction.json?rxcui=${rxcui1}`);
    const data = await r.json();
    const groups = data.interactionTypeGroup || [];
    const found = [];
    for(const g of groups){
      for(const t of (g.interactionType||[])){
        for(const p of (t.interactionPair||[])){
          const concepts = p.interactionConcept || [];
          const ids = concepts.map(c => c.minConceptItem?.rxcui);
          if(ids.includes(rxcui2)){
            found.push({ desc: p.description, severity: p.severity || 'Unknown' });
          }
        }
      }
    }
    return found;
  } catch(e){ return []; }
}

async function checkInteraction(){
  const d1 = document.getElementById('drug1').value.trim();
  const d2 = document.getElementById('drug2').value.trim();
  const resDiv = document.getElementById('interactResult');
  if(!d1 || !d2){
    resDiv.innerHTML = '<div style="font-size:2rem;margin-bottom:.8rem">⚠️</div><p style="color:var(--muted);font-size:0.88rem">Please enter both medicines.</p>';
    return;
  }
  resDiv.className = 'interact-result-card';
  resDiv.innerHTML = `<div class="spin"></div><p style="color:var(--muted);font-size:0.85rem;margin-top:.5rem">Checking RxNav API…</p>`;

  const [cui1, cui2] = await Promise.all([getRxCui(d1), getRxCui(d2)]);
  let interactions = [];
  if(cui1 && cui2){
    interactions = await getInteractions(cui1, cui2);
    if(!interactions.length) interactions = await getInteractions(cui2, cui1);
  }

  resDiv.classList.add('has-result');
  if(interactions.length){
    const sev = interactions[0].severity?.toLowerCase() || '';
    const isHigh = sev.includes('high') || sev.includes('major') || sev.includes('serious');
    const col = isHigh ? '#cc0000' : '#9a5c00';
    const bg = isHigh ? '#ffe6e6' : '#fff8e6';
    const border = isHigh ? '#ffb3b3' : '#fce4a0';
    const icon = isHigh ? '⛔' : '⚠️';
    resDiv.innerHTML = `<div style="width:100%;text-align:left;background:${bg};border:1.5px solid ${border};border-radius:var(--radius-sm);padding:1.2rem">
      <div style="font-size:1.6rem;margin-bottom:8px">${icon}</div>
      <p style="font-weight:700;color:${col};font-size:0.85rem;text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">${interactions[0].severity || 'Interaction found'}</p>
      ${interactions.map(ix => `<p style="font-size:0.87rem;color:var(--navy);line-height:1.65;margin-bottom:6px">${ix.desc}</p>`).join('')}
      <p style="font-size:0.75rem;color:var(--muted);margin-top:10px">Source: NIH RxNav API · RxCUI: ${cui1} + ${cui2}</p>
    </div>`;
  } else if(cui1 && cui2){
    resDiv.innerHTML = `<div style="width:100%;text-align:left;background:#e6f9f2;border:1.5px solid #b2e3d4;border-radius:var(--radius-sm);padding:1.2rem">
      <div style="font-size:1.6rem;margin-bottom:8px">✅</div>
      <p style="font-weight:700;color:var(--teal-dark);font-size:0.85rem;margin-bottom:6px">No major interaction found</p>
      <p style="font-size:0.87rem;color:var(--slate);line-height:1.65">No significant drug interaction was found between <strong>${d1}</strong> and <strong>${d2}</strong> in the NIH RxNav database. Always confirm with your pharmacist.</p>
      <p style="font-size:0.75rem;color:var(--muted);margin-top:10px">Source: NIH RxNav API · RxCUI: ${cui1} + ${cui2}</p>
    </div>`;
  } else {
    resDiv.innerHTML = `<div style="width:100%;text-align:left;background:#fff8e6;border:1.5px solid #fce4a0;border-radius:var(--radius-sm);padding:1.2rem">
      <div style="font-size:1.6rem;margin-bottom:8px">⚠️</div>
      <p style="font-weight:700;color:#9a5c00;font-size:0.85rem;margin-bottom:6px">Medicine not found in RxNav</p>
      <p style="font-size:0.87rem;color:var(--slate);line-height:1.65">Could not find RxCUI for one or both medicines. Try using the full generic name (e.g. "acetaminophen" instead of "paracetamol").</p>
    </div>`;
  }
}

