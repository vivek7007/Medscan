/* ==== OPENFD API MEDICINE SEARCH ==== */
const FDA_BASE = 'https://api.fda.gov/drug/label.json';

async function fetchFDA(query, limit=9){
  const url = `${FDA_BASE}?search=openfda.brand_name:"${encodeURIComponent(query)}"+openfda.generic_name:"${encodeURIComponent(query)}"&limit=${limit}`;
  const url2 = `${FDA_BASE}?search=${encodeURIComponent(query)}&limit=${limit}`;
  try {
    let r = await fetch(url);
    if(!r.ok) r = await fetch(url2);
    if(!r.ok) throw new Error('API error');
    return await r.json();
  } catch(e) {
    // fallback: generic search
    try {
      const r = await fetch(`${FDA_BASE}?search=openfda.generic_name:"${encodeURIComponent(query)}"&limit=${limit}`);
      if(!r.ok) throw e;
      return await r.json();
    } catch(e2){ return null; }
  }
}

function parseDrug(result){
  const o = result.openfda || {};
  const brand = (o.brand_name || [])[0] || 'Unknown';
  const generic = (o.generic_name || [])[0] || '';
  const mfr = (o.manufacturer_name || [])[0] || '';
  const rxcui = (o.rxcui || [])[0] || '';
  const ndc = (o.product_ndc || [])[0] || '';
  const route = (o.route || [])[0] || '';
  const productType = (o.product_type || [])[0] || '';
  const substanceName = (o.substance_name || []).join(', ');

  const indication = (result.indications_and_usage||[])[0] || '';
  const dosageAdmin = (result.dosage_and_administration||[])[0] || '';
  const warnings = (result.warnings||result.warnings_and_cautions||[])[0] || '';
  const adv = (result.adverse_reactions||[])[0] || '';
  const drugInter = (result.drug_interactions||[])[0] || '';
  const howSupplied = (result.how_supplied||[])[0] || '';
  const contraindications = (result.contraindications||[])[0] || '';
  const mechanism = (result.mechanism_of_action||[])[0] || '';
  const description = (result.description||[])[0] || '';
  const clinicalPharm = (result.clinical_pharmacology||[])[0] || '';
  const storageCond = (result.storage_and_handling||result.information_for_patients||[])[0] || '';

  return { brand, generic, mfr, rxcui, ndc, route, productType, substanceName,
    indication, dosageAdmin, warnings, adv, drugInter, howSupplied, contraindications,
    mechanism, description, clinicalPharm, storageCond };
}

function trunc(str, n=180){ if(!str) return '—'; return str.length > n ? str.slice(0,n) + '…' : str; }
function clean(str){ if(!str) return ''; return str.replace(/\n+/g,' ').replace(/\s+/g,' ').trim(); }

/* ---- Search flow ---- */
function heroSearch(){
  const q = document.getElementById('heroSearchInput').value.trim();
  if(!q) return;
  document.getElementById('searchPageInput').value = q;
  showPage('search');
  doSearch(q);
}
function quickSearch(q){
  document.getElementById('searchPageInput').value = q;
  showPage('search');
  doSearch(q);
}
function searchMedicines(){
  const q = document.getElementById('searchPageInput').value.trim();
  if(!q) return;
  doSearch(q);
}

async function doSearch(query){
  const resultsDiv = document.getElementById('searchResults');
  const detailView = document.getElementById('detailView');
  detailView.classList.remove('visible');
  resultsDiv.innerHTML = `<div class="loading"><div class="spin"></div><p>Searching FDA database for "<strong>${query}</strong>"…</p></div>`;

  const data = await fetchFDA(query, 9);
  if(!data || !data.results || !data.results.length){
    resultsDiv.innerHTML = `<div class="empty"><div class="empty-icon">🔍</div><p>No results found for "<strong>${query}</strong>" in the FDA database.<br>Try a different name or generic name.</p></div>`;
    return;
  }
  searchResultsCache = data.results.map(parseDrug);
  renderResults(searchResultsCache);
}

function renderResults(drugs){
  const resultsDiv = document.getElementById('searchResults');
  const icons = ['💊','🔬','🩺','🧬','🌿','❤️','🦠','🧠','💉'];
  const colors = ['#0a9e79','#3a7bd5','#e67e22','#9b59b6','#27ae60','#e84b4b','#3498db','#f39c12','#2ecc71'];
  const bgs    = ['#e0f5ef','#e6f0ff','#fff0e6','#f5e6ff','#e6f9f0','#ffe6e6','#e6f5ff','#fff9e6','#e6ffe9'];

  resultsDiv.innerHTML = `<p style="font-size:0.85rem;color:var(--muted);margin-bottom:1rem">Found ${drugs.length} result(s) from OpenFDA database</p>
  <div class="results-grid">${drugs.map((d,i) => `
    <div class="med-card" style="--card-accent:${colors[i%colors.length]}" onclick="showDetail(${i})">
      <div class="med-card-top">
        <div class="med-icon-wrap" style="background:${bgs[i%bgs.length]}">${icons[i%icons.length]}</div>
        <span class="rx-badge ${d.productType && d.productType.includes('OTC') ? 'rx-no' : 'rx-yes'}">${d.productType && d.productType.includes('OTC') ? 'OTC' : 'Rx'}</span>
      </div>
      <h3>${d.brand}</h3>
      <p class="med-brand">${d.generic || ''}</p>
      <p class="med-desc">${trunc(clean(d.indication), 130)}</p>
      <div class="med-footer">
        <span style="font-size:0.78rem;color:var(--muted)">${d.route || ''}</span>
        <button class="med-link" onclick="showDetail(${i});event.stopPropagation()">View details →</button>
      </div>
    </div>`).join('')}</div>`;
}

function showDetail(idx){
  currentDrug = searchResultsCache[idx];
  const d = currentDrug;
  document.getElementById('searchResults').style.display = 'none';
  const dv = document.getElementById('detailView');
  dv.classList.add('visible');

  // Build header
  const imgKey = 'drug_' + (d.ndc || d.brand).replace(/\s+/g,'_');
  const savedImg = loadImg(imgKey);
  document.getElementById('detailHeader').innerHTML = `
    <div>
      <img id="detailImg" class="detail-img" src="${savedImg || 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80'}" alt="${d.brand}"/>
      <div class="img-upload-row">
        <label class="btn-sm" style="cursor:pointer">📷 Upload image <input type="file" accept="image/*" style="display:none" onchange="uploadImg(event,'${imgKey}')"/></label>
        ${savedImg ? `<button class="btn-sm-red" onclick="removeImg('${imgKey}')">Remove</button>` : ''}
      </div>
    </div>
    <div>
      <h2 class="detail-name">${d.brand}</h2>
      <p class="detail-generic">${d.generic || ''} ${d.substanceName ? '· ' + d.substanceName : ''}</p>
      <div class="detail-badges">
        <span class="badge ${d.productType&&d.productType.includes('OTC')?'badge-teal':'badge-amber'}">${d.productType || 'Prescription'}</span>
        ${d.route ? `<span class="badge badge-blue">${d.route}</span>` : ''}
        ${d.mfr ? `<span class="badge" style="background:var(--bg);color:var(--slate)">${d.mfr}</span>` : ''}
      </div>
      <div class="detail-meta-grid">
        <div class="meta-item"><label>Generic name</label><span>${d.generic || '—'}</span></div>
        <div class="meta-item"><label>Product NDC</label><span>${d.ndc || '—'}</span></div>
        <div class="meta-item"><label>RxCUI</label><span>${d.rxcui || '—'}</span></div>
        <div class="meta-item"><label>Route</label><span>${d.route || '—'}</span></div>
        <div class="meta-item"><label>Manufacturer</label><span>${d.mfr || '—'}</span></div>
        <div class="meta-item"><label>Type</label><span>${d.productType || '—'}</span></div>
      </div>
      <div style="margin-top:1.2rem;display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn-sm" onclick="setReminderFor('${d.brand}')">⏰ Set Reminder</button>
        <button class="btn-sm" onclick="setExpiryFor('${d.brand}')">📅 Track Expiry</button>
        <button class="btn-sm" onclick="checkInteractionFor('${d.generic||d.brand}')">🔗 Check Interactions</button>
      </div>
    </div>`;

  // Fill tabs
  document.getElementById('tabOverview').innerHTML = `
    <div class="info-section"><h4>${t('usesTitle')}</h4><p>${clean(d.indication)||'Information not available in FDA database for this product.'}</p></div>
    ${d.mechanism ? `<div class="info-section"><h4>Mechanism of action</h4><p>${clean(d.mechanism)}</p></div>` : ''}
    ${d.description ? `<div class="info-section"><h4>Description</h4><p>${trunc(clean(d.description),400)}</p></div>` : ''}
    ${d.clinicalPharm ? `<div class="info-section"><h4>Clinical pharmacology</h4><p>${trunc(clean(d.clinicalPharm),400)}</p></div>` : ''}
  `;
  document.getElementById('tabDosage').innerHTML = `
    <div class="info-section"><h4>${t('howTitle')}</h4><p>${clean(d.dosageAdmin)||'—'}</p></div>
    ${d.howSupplied ? `<div class="info-section"><h4>How supplied</h4><p>${clean(d.howSupplied)}</p></div>` : ''}
    ${d.storageCond ? `<div class="info-section"><h4>Storage & handling</h4><p>${clean(d.storageCond)}</p></div>` : ''}
  `;
  document.getElementById('tabSideeffects').innerHTML = `
    <div class="info-section"><h4>${t('sideTitle')}</h4><p>${clean(d.adv)||'—'}</p></div>
    ${d.contraindications ? `<div class="info-section"><h4>Contraindications</h4><p>${clean(d.contraindications)}</p></div>` : ''}
  `;
  document.getElementById('tabInteractions').innerHTML = `
    <div class="info-section"><h4>Drug interactions</h4><p>${clean(d.drugInter)||'—'}</p></div>
    <button class="btn-sm" style="margin-top:1rem" onclick="checkInteractionFor('${d.generic||d.brand}')">Use live interaction checker →</button>
  `;
  document.getElementById('tabPrecautions').innerHTML = `
    <div class="info-section"><h4>${t('precTitle')}</h4><p>${clean(d.warnings)||'—'}</p></div>
    ${d.warnings ? `<div class="warning-block"><span style="font-size:1.2rem;flex-shrink:0">⚠️</span><p>This medicine has important warnings. Read the full prescribing information. Consult your doctor or pharmacist.</p></div>` : ''}
  `;
  document.getElementById('tabImage').innerHTML = `
    <div class="info-section"><h4>Medicine image</h4><p style="margin-bottom:1rem;font-size:0.85rem;color:var(--muted)">Upload a photo of your medicine packaging or tablet for personal reference.</p>
    <img id="tabDetailImg" src="${savedImg || ''}" style="${savedImg?'':'display:none;'}max-width:300px;border-radius:var(--radius-sm);border:1.5px solid var(--border);margin-bottom:1rem"/>
    <div class="img-upload-row">
      <label class="btn-sm" style="cursor:pointer">📷 Upload image <input type="file" accept="image/*" style="display:none" onchange="uploadImg(event,'${imgKey}')"/></label>
      ${savedImg ? `<button class="btn-sm-red" onclick="removeImg('${imgKey}')">Remove</button>` : ''}
    </div></div>
  `;

  showTab('overview');
  dv.scrollIntoView({behavior:'smooth',block:'start'});
}

function showTab(name){
  document.querySelectorAll('.detail-tab').forEach((btn,i) => {
    const names = ['overview','dosage','sideeffects','interactions','precautions','image'];
    btn.classList.toggle('active', names[i] === name);
  });
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab'+name.charAt(0).toUpperCase()+name.slice(1)).classList.add('active');
}

function closeDetail(){
  document.getElementById('detailView').classList.remove('visible');
  document.getElementById('searchResults').style.display = '';
}

/* ---- Image upload (from original app.js) ---- */
function uploadImg(event, key){
  const f = event.target.files[0];
  if(!f) return;
  const r = new FileReader();
  r.onload = ev => {
    saveImg(key, ev.target.result);
    const imgs = document.querySelectorAll('#detailImg, #tabDetailImg');
    imgs.forEach(img => { img.src = ev.target.result; img.style.display = ''; });
  };
  r.readAsDataURL(f);
}
function removeImg(key){
  localStorage.removeItem('medscan_img_' + key);
  const imgs = document.querySelectorAll('#detailImg, #tabDetailImg');
  imgs.forEach(img => { img.src = 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&q=80'; });
}

/* ---- Quick action buttons from detail ---- */
function setReminderFor(name){
  document.getElementById('remMedName').value = name;
  showPage('reminders');
}
function setExpiryFor(name){
  document.getElementById('expMedName').value = name;
  showPage('expiry');
}
function checkInteractionFor(name){
  document.getElementById('drug1').value = name;
  showPage('interactions');
}

