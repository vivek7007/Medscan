/* ==== LANGUAGE ==== */
const T = {
  en: {
    heroSub: 'Search real medicine data from the FDA database, check drug interactions, track expiry dates, and set dose reminders — all in one PWA.',
    searchTitle: 'Search medicines', searchSub: 'Live data from the OpenFDA drug database.',
    intTitle: 'Drug interaction checker', intSub: 'Check if two medicines are safe to take together using the RxNav API.',
    intFormTitle: 'Check interaction', intD1: 'First medicine', intD2: 'Second medicine', intBtn: 'Check interaction →',
    dosTitle: 'Paediatric dosage calculator', dosSub: 'Weight-based dosage guide for common medicines.',
    remTitle: 'Dose reminders', remSub: 'Set daily alarms to never miss a dose.',
    remMed: 'Medicine name', remTime: 'Time', remFreq: 'Frequency', remAdd: '+ Add Reminder', remNotif: 'Enable Notifications',
    expTitle: 'Expiry date tracker', expSub: 'Track medicine expiry dates and get alerts.',
    expAddTitle: 'Add medicine expiry',
    emTitle: 'Medical Emergency?', emSub: 'If someone is experiencing overdose or severe reaction — act immediately.',
    catTitle: 'Browse by category', catSub: 'Search directly by therapeutic area using live FDA data.',
    scTitle: 'Find a medicine', scTagLabel: 'Common medicines:',
    taken: 'Mark Taken', notTaken: 'Undo', del: 'Delete',
    usesTitle: 'Uses', howTitle: 'How to Take', sideTitle: 'Side Effects', precTitle: 'Precautions',
    tipsTitle: 'Health Tips', footerMsg: '💙 Get well soon!',
    cats: ['Cardiovascular','Antibiotics','Diabetes','Pain Relief','Mental Health','Allergy','Respiratory','Gastric','Cholesterol','Blood Thinners','Vitamins','Antiviral'],
  },
  hi: {
    heroSub: 'FDA डेटाबेस से वास्तविक दवा जानकारी खोजें, ड्रग इंटरेक्शन जांचें, एक्सपायरी तारीख ट्रैक करें और रिमाइंडर सेट करें।',
    searchTitle: 'दवाइयाँ खोजें', searchSub: 'OpenFDA डेटाबेस से लाइव डेटा।',
    intTitle: 'ड्रग इंटरेक्शन चेकर', intSub: 'जांचें कि दो दवाइयाँ एक साथ लेना सुरक्षित है या नहीं।',
    intFormTitle: 'इंटरेक्शन जांचें', intD1: 'पहली दवा', intD2: 'दूसरी दवा', intBtn: 'जांचें →',
    dosTitle: 'बाल खुराक कैलकुलेटर', dosSub: 'बच्चों के लिए वज़न-आधारित खुराक गाइड।',
    remTitle: 'दवा रिमाइंडर', remSub: 'दैनिक अलार्म सेट करें ताकि खुराक न भूलें।',
    remMed: 'दवा का नाम', remTime: 'समय', remFreq: 'आवृत्ति', remAdd: '+ रिमाइंडर जोड़ें', remNotif: 'सूचनाएं सक्षम करें',
    expTitle: 'एक्सपायरी ट्रैकर', expSub: 'दवाइयों की एक्सपायरी तारीख ट्रैक करें।',
    expAddTitle: 'दवा की एक्सपायरी जोड़ें',
    emTitle: 'मेडिकल इमरजेंसी?', emSub: 'ओवरडोज़ या गंभीर प्रतिक्रिया होने पर तुरंत कार्रवाई करें।',
    catTitle: 'श्रेणी के अनुसार ब्राउज़ करें', catSub: 'FDA डेटा से सीधे चिकित्सीय क्षेत्र खोजें।',
    scTitle: 'दवा खोजें', scTagLabel: 'सामान्य दवाइयाँ:',
    taken: 'ली गई', notTaken: 'पूर्ववत करें', del: 'हटाएं',
    usesTitle: 'उपयोग', howTitle: 'कैसे लें', sideTitle: 'दुष्प्रभाव', precTitle: 'सावधानियां',
    tipsTitle: 'स्वास्थ्य सुझाव', footerMsg: '💙 जल्दी ठीक हों!',
    cats: ['हृदय रोग','एंटीबायोटिक','डायबिटीज','दर्द निवारण','मानसिक स्वास्थ्य','एलर्जी','श्वसन','पेट','कोलेस्ट्रॉल','ब्लड थिनर','विटामिन','एंटीवायरल'],
  },
  mr: {
    heroSub: 'FDA डेटाबेसमधून खरी औषध माहिती शोधा, ड्रग इंटरेक्शन तपासा, एक्सपायरी तारखा ट्रॅक करा.',
    searchTitle: 'औषधे शोधा', searchSub: 'OpenFDA डेटाबेसमधून थेट माहिती.',
    intTitle: 'ड्रग इंटरेक्शन चेकर', intSub: 'दोन औषधे एकत्र घेणे सुरक्षित आहे का ते तपासा.',
    intFormTitle: 'इंटरेक्शन तपासा', intD1: 'पहिले औषध', intD2: 'दुसरे औषध', intBtn: 'तपासा →',
    dosTitle: 'बालरोग खुराक कॅल्क्युलेटर', dosSub: 'मुलांसाठी वजन-आधारित खुराक मार्गदर्शक.',
    remTitle: 'औषध स्मरणपत्रे', remSub: 'खुराक चुकू नये म्हणून दैनिक अलार्म सेट करा.',
    remMed: 'औषधाचे नाव', remTime: 'वेळ', remFreq: 'वारंवारता', remAdd: '+ स्मरणपत्र जोडा', remNotif: 'सूचना सक्षम करा',
    expTitle: 'एक्सपायरी ट्रॅकर', expSub: 'औषधांच्या एक्सपायरी तारखा ट्रॅक करा.',
    expAddTitle: 'औषध एक्सपायरी जोडा',
    emTitle: 'वैद्यकीय आणीबाणी?', emSub: 'ओव्हरडोज किंवा तीव्र प्रतिक्रिया झाल्यास तत्काळ कार्यवाही करा.',
    catTitle: 'श्रेणीनुसार शोधा', catSub: 'FDA डेटामधून थेट उपचारात्मक क्षेत्र शोधा.',
    scTitle: 'औषध शोधा', scTagLabel: 'सामान्य औषधे:',
    taken: 'घेतले', notTaken: 'पूर्वपदावर', del: 'हटवा',
    usesTitle: 'उपयोग', howTitle: 'कसे घ्यावे', sideTitle: 'दुष्परिणाम', precTitle: 'खबरदारी',
    tipsTitle: 'आरोग्य टिप्स', footerMsg: '💙 लवकर बरे व्हा!',
    cats: ['हृदयरोग','अँटीबायोटिक्स','मधुमेह','वेदनाशामक','मानसिक आरोग्य','ऍलर्जी','श्वसन','पोट','कोलेस्टेरॉल','रक्त पातळ करणे','जीवनसत्त्वे','अँटीव्हायरल'],
  }
};

function setLang(l){
  lang = l;
  ['en','hi','mr'].forEach(x => document.getElementById('btn-'+x).classList.toggle('active', x===l));
  applyLang();
}
function t(key){ return (T[lang]||T.en)[key] || (T.en)[key] || key; }
function applyLang(){
  const s = T[lang] || T.en;
  document.getElementById('hero-sub-text').textContent = s.heroSub;
  document.getElementById('sc-title').textContent = s.scTitle;
  document.getElementById('sc-tag-label').textContent = s.scTagLabel;
  document.getElementById('em-title').textContent = s.emTitle;
  document.getElementById('em-sub').textContent = s.emSub;
  document.getElementById('cat-title').textContent = s.catTitle;
  document.getElementById('cat-sub').textContent = s.catSub;
  document.getElementById('search-page-title').textContent = s.searchTitle;
  document.getElementById('search-page-sub').textContent = s.searchSub;
  document.getElementById('int-title').textContent = s.intTitle;
  document.getElementById('int-sub').textContent = s.intSub;
  document.getElementById('int-form-title').textContent = s.intFormTitle;
  document.getElementById('int-d1-label').textContent = s.intD1;
  document.getElementById('int-d2-label').textContent = s.intD2;
  document.getElementById('int-check-btn').textContent = s.intBtn;
  document.getElementById('dos-title').textContent = s.dosTitle;
  document.getElementById('dos-sub').textContent = s.dosSub;
  document.getElementById('rem-title').textContent = s.remTitle;
  document.getElementById('rem-sub').textContent = s.remSub;
  document.getElementById('rem-med-label').textContent = s.remMed;
  document.getElementById('rem-time-label').textContent = s.remTime;
  document.getElementById('rem-freq-label').textContent = s.remFreq;
  document.getElementById('rem-add-btn').textContent = s.remAdd;
  document.getElementById('rem-notif-btn').textContent = s.remNotif;
  document.getElementById('exp-title').textContent = s.expTitle;
  document.getElementById('exp-sub').textContent = s.expSub;
  document.getElementById('exp-add-title').textContent = s.expAddTitle;
  // category names
  s.cats.forEach((c, i) => {
    const el = document.getElementById('c'+(i+1));
    if(el) el.textContent = c;
  });
}

