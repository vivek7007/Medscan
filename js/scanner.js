/* ==== IMAGE SCANNER (Claude Vision via Anthropic API) ==== */
let scanImageBase64 = null;
let scanImageType = 'image/jpeg';
let scannedMedicineName = '';

function openScannerModal(){
  resetScanner();
  document.getElementById('scannerModal').classList.add('open');
}
function closeScannerModal(){
  document.getElementById('scannerModal').classList.remove('open');
}
function openCamera(){
  document.getElementById('scanCameraInput').click();
}

function onScanFileSelected(event){
  const file = event.target.files[0];
  if(!file) return;
  if(!file.type.startsWith('image/')) return showScanErr('Please select an image file (JPG, PNG, WEBP).');
  if(file.size > 10 * 1024 * 1024) return showScanErr('Image too large. Please use an image under 10 MB.');

  scanImageType = file.type || 'image/jpeg';
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    scanImageBase64 = dataUrl.split(',')[1];

    // show preview
    const preview = document.getElementById('scanPreviewImg');
    preview.src = dataUrl;
    preview.style.display = 'block';
    document.getElementById('scanUploadPlaceholder').style.display = 'none';
    document.getElementById('scanUploadZone').classList.add('has-img');
    hideScanErr();
    document.getElementById('scanResultBox').classList.remove('show');

    // auto-analyse
    analyseScanImage();
  };
  reader.readAsDataURL(file);
  event.target.value = ''; // reset so same file can be re-selected
}

function showScanErr(msg){
  const el = document.getElementById('scanErr');
  el.textContent = '⚠️ ' + msg;
  el.classList.add('show');
}
function hideScanErr(){ document.getElementById('scanErr').classList.remove('show'); }

function resetScanner(){
  scanImageBase64 = null;
  scannedMedicineName = '';
  const preview = document.getElementById('scanPreviewImg');
  preview.src = '';
  preview.style.display = 'none';
  document.getElementById('scanUploadPlaceholder').style.display = 'block';
  document.getElementById('scanUploadZone').classList.remove('has-img');
  document.getElementById('scanResultBox').classList.remove('show');
  document.getElementById('scanLoading').classList.remove('show');
  hideScanErr();
}

async function analyseScanImage(){
  if(!scanImageBase64) return;
  document.getElementById('scanLoading').classList.add('show');
  document.getElementById('scanResultBox').classList.remove('show');
  hideScanErr();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: scanImageType,
                data: scanImageBase64
              }
            },
            {
              type: 'text',
              text: `You are a medicine identification expert. Look at this image and identify any medicine, drug, tablet, capsule, syrup, strip, or medicine packaging visible.

Respond ONLY in this exact JSON format (no markdown, no extra text):
{
  "found": true or false,
  "name": "medicine brand name or generic name",
  "searchQuery": "best search term to look up this medicine in FDA database",
  "details": "2-3 sentence description: what it is, what it is commonly used for, and any key information visible on the packaging",
  "confidence": "high / medium / low"
}

If no medicine is visible or the image is unclear, return {"found": false, "name": "", "searchQuery": "", "details": "Could not identify a medicine in this image.", "confidence": "low"}`
            }
          ]
        }]
      })
    });

    const data = await response.json();
    document.getElementById('scanLoading').classList.remove('show');

    if(!response.ok){
      throw new Error(data.error?.message || 'API error');
    }

    const rawText = (data.content || []).map(c => c.text || '').join('').trim();
    let result;
    try {
      const clean = rawText.replace(/```json|```/g, '').trim();
      result = JSON.parse(clean);
    } catch(e) {
      throw new Error('Could not parse AI response. Please try again.');
    }

    if(!result.found){
      showScanErr('No medicine identified. Please try a clearer photo showing the medicine name, packaging, or label.');
      return;
    }

    scannedMedicineName = result.searchQuery || result.name;
    document.getElementById('scanResultName').textContent = result.name;
    document.getElementById('scanResultInfo').textContent = result.details + (result.confidence ? ` (Confidence: ${result.confidence})` : '');
    document.getElementById('scanResultBox').classList.add('show');

  } catch(err) {
    document.getElementById('scanLoading').classList.remove('show');
    showScanErr('Scanner error: ' + (err.message || 'Please try again with a clearer image.'));
  }
}

function searchFromScan(){
  if(!scannedMedicineName) return;
  closeScannerModal();
  document.getElementById('searchPageInput').value = scannedMedicineName;
  showPage('search');
  doSearch(scannedMedicineName);
}

