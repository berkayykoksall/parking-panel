document.addEventListener('contextmenu', event => event.preventDefault());

const STREET_DISTRICT_MAP = {
  'senora way': 'Grand Senora Desert',
  'milton road': 'Vinewood Hills',
  'hawick avenue': 'Hawick',
  'elgin avenue': 'Pillbox Hill',
  'vespucci boulevard': 'Vespucci Canals',
  'spanish avenue': 'West Vinewood'
};

const PARK_VIOLATION_OPTIONS = [
  { id: 'v1', name: 'Kayıtsız Taşıt', impound: true },
  { id: 'v2', name: 'Sigorta Ödememek', impound: true },
  { id: 'v3', name: 'Yangın Musluğu/Kırmızı Şerit', impound: true },
  { id: 'v4', name: 'Karşı Trafik Yönü', impound: true },
  { id: 'v5', name: 'Tünel İçi', impound: true },
  { id: 'v6', name: 'Otoyol', impound: true },
  { id: 'v7', name: 'Köprü', impound: true },
  { id: 'v8', name: 'Trafik Akışı Engeli', impound: true },
  { id: 'v9', name: 'Şerit Kapatma', impound: true },
  { id: 'v10', name: 'Ara Yol Engeli', impound: true },
  { id: 'v11', name: 'Park Yeri Engeli', impound: true },
  { id: 'v12', name: 'Özel Yol Girişi', impound: true },
  { id: 'v13', name: 'Acil Ambulans Alanı', impound: true },
  { id: 'v14', name: 'Demiryolu Yakını', impound: true },
  { id: 'v15', name: 'Hava Aracı Pistleri', impound: true },
  { id: 'v16', name: 'Yaya Geçidi', impound: true },
  { id: 'v17', name: 'Kaldırım', impound: true },
  { id: 'v18', name: 'Yaya Trafiği Engeli', impound: true },
  { id: 'v19', name: 'Banka Girişi', impound: true },
  { id: 'v20', name: 'Elektrikli Şarj Yeri', impound: true },
  { id: 'v21', name: 'Çift Park Yeri', impound: true },
  { id: 'v22', name: 'Motosiklet İhlali', impound: true },
  { id: 'v23', name: 'Otobüs Durağı / Engelli Park Yeri', impound: true },
  { id: 'v24', name: 'Kırmızı Kaldırım', impound: false }
];

const LAPD_PHONETIC = {
  'A': 'Adam', 'B': 'Boy', 'C': 'Charles', 'D': 'David', 'E': 'Edward',
  'F': 'Frank', 'G': 'George', 'H': 'Henry', 'I': 'Ida', 'J': 'John',
  'K': 'King', 'L': 'Lincoln', 'M': 'Mary', 'N': 'Nora', 'O': 'Ocean',
  'P': 'Paul', 'Q': 'Queen', 'R': 'Robert', 'S': 'Sam', 'T': 'Tom',
  'U': 'Union', 'V': 'Victor', 'W': 'William', 'X': 'X-Ray', 'Y': 'Young',
  'Z': 'Zebra', '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
  '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
};

const SAN_ANDREAS_PENAL_CODES = [
  { code: 'IC 418-1', name: 'IC 418. Hatalı Park (1. İhlal - $1,000)', fine: 1000, impound: 1, rawName: 'IC 418. Hatalı Park' },
  { code: 'IC 407-a', name: 'IC 407. Sigortasız Taşıt (a) Sürüş - $5,000', fine: 5000, impound: 1, rawName: 'IC 407. Sigortasız Taşıt' },
  { code: 'IC 406-a', name: 'IC 406. Kayıtsız Taşıt (a) Sürüş - $5,000', fine: 5000, impound: 1, rawName: 'IC 406. Kayıtsız Taşıt' }
];

let vehicleModels = JSON.parse(localStorage.getItem('pe_models_custom')) || ['Pfister Comet S2 Cabrio', 'Vapid Stanier', 'Bravado Buffalo'];
let selectedViolations = [];
let selectedPenalCodes = [];
let photoUrls = [];
let records = JSON.parse(localStorage.getItem('pe_records')) || [];
let isManualEdited = false;
let isMotorcycle = false;
let commandPrefix = '/me';
let htwCommandPrefix = '/me';

function playRadioBeepSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1100, ctx.currentTime);
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.06);
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  const now = new Date();
  const formattedDate = now.toLocaleDateString('tr-TR') + ' ' + now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  const dtEl = document.getElementById('recordDateTime');
  if (dtEl) dtEl.value = formattedDate;

  renderViolationGrid();
  renderDataLists();
  renderPenalCodeDatalist();
  setupEventListeners();
  setupTabs();
  updateFormOutput();
  renderRecordsTable();
});

function renderViolationGrid() {
  const gridBox = document.getElementById('violationGrid');
  if (!gridBox) return;
  gridBox.innerHTML = '';

  PARK_VIOLATION_OPTIONS.forEach(opt => {
    const card = document.createElement('div');
    card.className = `violation-card ${opt.impound ? 'impound-item' : ''}`;
    if (selectedViolations.includes(opt.name)) card.classList.add('active');

    const iconHtml = opt.impound ? ' 🪝' : '';
    card.innerHTML = `<input type="checkbox" ${selectedViolations.includes(opt.name) ? 'checked' : ''}> ${opt.name}${iconHtml}`;

    card.addEventListener('click', (e) => {
      e.preventDefault();
      if (selectedViolations.includes(opt.name)) {
        selectedViolations = selectedViolations.filter(v => v !== opt.name);
      } else {
        selectedViolations.push(opt.name);
      }
      renderViolationGrid();
      renderTags();
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });

    gridBox.appendChild(card);
  });
}

function setupTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      const targetContent = document.getElementById(tabId);
      if (targetContent) targetContent.classList.add('active');
      playRadioBeepSound();
    });
  });
}

function renderDataLists() {
  const modelDatalist = document.getElementById('modelDataList');
  if (modelDatalist) {
    modelDatalist.innerHTML = '';
    vehicleModels.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      modelDatalist.appendChild(opt);
    });
  }
}

function renderPenalCodeDatalist() {
  const datalist = document.getElementById('penalCodeDataList');
  if (datalist) {
    datalist.innerHTML = '';
    SAN_ANDREAS_PENAL_CODES.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.name;
      datalist.appendChild(opt);
    });
  }
}

function setupEventListeners() {
  const streetInput = document.getElementById('street');
  if (streetInput) {
    streetInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase().trim();
      if (STREET_DISTRICT_MAP[val]) {
        const regionInput = document.getElementById('region');
        if (regionInput) regionInput.value = STREET_DISTRICT_MAP[val];
      }
    });
  }

  const btnHtwMe = document.getElementById('btnHtwMe');
  const btnHtwAme = document.getElementById('btnHtwAme');
  if (btnHtwMe && btnHtwAme) {
    btnHtwMe.addEventListener('click', () => {
      htwCommandPrefix = '/me';
      btnHtwMe.classList.add('active');
      btnHtwAme.classList.remove('active');
      playRadioBeepSound();
    });
    btnHtwAme.addEventListener('click', () => {
      htwCommandPrefix = '/ame';
      btnHtwAme.classList.add('active');
      btnHtwMe.classList.remove('active');
      playRadioBeepSound();
    });
  }

  const addPhotoBtn = document.getElementById('addPhotoBtn');
  if (addPhotoBtn) {
    addPhotoBtn.addEventListener('click', () => {
      const urlInput = document.getElementById('photoUrlInput');
      const val = urlInput ? urlInput.value.trim() : '';
      if (val && !photoUrls.includes(val)) {
        photoUrls.push(val);
        renderPhotoTags();
        if (urlInput) urlInput.value = '';
        playRadioBeepSound();
      }
    });
  }

  const copyHtmlBtn = document.getElementById('copyHtmlBtn');
  if (copyHtmlBtn) {
    copyHtmlBtn.addEventListener('click', () => {
      const htmlText = document.getElementById('htmlSourceOutput')?.value;
      if (htmlText) copyToClipboard(htmlText);
    });
  }

  const noPartnerCheck = document.getElementById('noPartnerCheck');
  if (noPartnerCheck) {
    noPartnerCheck.addEventListener('change', (e) => {
      const isNoPartner = e.target.checked;
      const partnerTitle = document.getElementById('partnerTitle');
      const partnerName = document.getElementById('partnerName');
      const partnerBadge = document.getElementById('partnerBadge');

      if (isNoPartner) {
        if (partnerTitle) { partnerTitle.value = ''; partnerTitle.disabled = true; }
        if (partnerName) { partnerName.value = ''; partnerName.disabled = true; }
        if (partnerBadge) { partnerBadge.value = ''; partnerBadge.disabled = true; }
      } else {
        if (partnerTitle) partnerTitle.disabled = false;
        if (partnerName) partnerName.disabled = false;
        if (partnerBadge) partnerBadge.disabled = false;
      }
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });
  }

  const btnCopyPlateOnly = document.getElementById('btnCopyPlateOnly');
  if (btnCopyPlateOnly) {
    btnCopyPlateOnly.addEventListener('click', () => {
      const plateInputVal = document.getElementById('vehiclePlate')?.value.trim();
      if (plateInputVal) copyToClipboard(plateInputVal.toUpperCase());
    });
  }

  const restoreLastRecordBtn = document.getElementById('restoreLastRecordBtn');
  if (restoreLastRecordBtn) {
    restoreLastRecordBtn.addEventListener('click', () => {
      if (records.length > 0) {
        const last = records[0];
        const streetEl = document.getElementById('street');
        if (streetEl) streetEl.value = last.street || '';
        const regionEl = document.getElementById('region');
        if (regionEl) regionEl.value = last.region || '';
        const plateEl = document.getElementById('vehiclePlate');
        if (plateEl) plateEl.value = last.plate !== 'PLAKASIZ' ? last.plate : '';
        const modelEl = document.getElementById('vehicleModelInput');
        if (modelEl) modelEl.value = last.model !== 'Bilinmiyor' ? last.model : '';
        isManualEdited = false;
        updateFormOutput();
        playRadioBeepSound();
      }
    });
  }

  const btnTypeCar = document.getElementById('btnTypeCar');
  const btnTypeMoto = document.getElementById('btnTypeMoto');

  if (btnTypeCar && btnTypeMoto) {
    btnTypeCar.addEventListener('click', () => {
      isMotorcycle = false;
      btnTypeCar.classList.add('active');
      btnTypeMoto.classList.remove('active');
      document.querySelectorAll('.car-only').forEach(el => el.style.display = 'block');
      document.querySelectorAll('.moto-only').forEach(el => el.style.display = 'none');
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });

    btnTypeMoto.addEventListener('click', () => {
      isMotorcycle = true;
      btnTypeMoto.classList.add('active');
      btnTypeCar.classList.remove('active');
      document.querySelectorAll('.car-only').forEach(el => el.style.display = 'none');
      document.querySelectorAll('.moto-only').forEach(el => el.style.display = 'block');
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });
  }

  const phoneticBox = document.getElementById('phoneticCopyBox');
  if (phoneticBox) {
    phoneticBox.addEventListener('click', () => {
      const text = getPhoneticPlateVirgul();
      if (text && text !== 'Plaka Girilmedi') copyToClipboard(text);
    });
  }

  document.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', () => { isManualEdited = false; updateFormOutput(); });
    el.addEventListener('change', () => { isManualEdited = false; updateFormOutput(); });
  });

  const copyReportBtn = document.getElementById('copyReportBtn');
  if (copyReportBtn) {
    copyReportBtn.addEventListener('click', () => {
      const reportOutput = document.getElementById('reportOutput');
      if (reportOutput) copyToClipboard(reportOutput.value);
    });
  }

  const saveRecordBtn = document.getElementById('saveRecordBtn');
  if (saveRecordBtn) {
    saveRecordBtn.addEventListener('click', saveRecord);
  }

  const btnRadioDispatch = document.getElementById('btnRadioDispatch');
  if (btnRadioDispatch) {
    btnRadioDispatch.addEventListener('click', () => {
      sendRadioBroadcast('btnRadioDispatch', `PWHQ otoparkına yönelip çekici talebine yöneliyor. Üniteyi çağrılara kapalı gösterin.`);
    });
  }

  const btnRadioArrivalAndStart = document.getElementById('btnRadioArrivalAndStart');
  if (btnRadioArrivalAndStart) {
    btnRadioArrivalAndStart.addEventListener('click', () => {
      sendRadioBroadcast('btnRadioArrivalAndStart', `Çekici talebi konumuna ulaşıldı, araç dışı bildiriyor. İlgili aracın yükleme işlemlerine başlıyor.`);
    });
  }

  const btnRadioFlatbedFinish = document.getElementById('btnRadioFlatbedFinish');
  if (btnRadioFlatbedFinish) {
    btnRadioFlatbedFinish.addEventListener('click', () => {
      sendRadioBroadcast('btnRadioFlatbedFinish', `Araç çekim işlemleri tamamlandı. PWHQ'e yönelim sağlıyor.`);
    });
  }

  const btnRadioPwhqArrived = document.getElementById('btnRadioPwhqArrived');
  if (btnRadioPwhqArrived) {
    btnRadioPwhqArrived.addEventListener('click', () => {
      sendRadioBroadcast('btnRadioPwhqArrived', `PWHQ otoparkına varış sağlandı. Araç indirme işlemleri için araç dışı.`);
    });
  }

  document.querySelectorAll('.btn-emote').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const type = e.target.getAttribute('data-action');
      const rawEmote = getEmoteText(type);
      if (rawEmote) {
        const activePrefix = ['htw_check', 'htw_ticket', 'envelope_place', 'eldiven'].includes(type) ? htwCommandPrefix : commandPrefix;
        copyToClipboard(`${activePrefix} ${rawEmote}`);
      }
    });
  });
}

function renderPhotoTags() {
  const container = document.getElementById('photoTagsContainer');
  if (!container) return;
  container.innerHTML = '';
  photoUrls.forEach((u, idx) => {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.innerHTML = `Fotoğraf #${idx+1} <span onclick="removePhoto('${u}')">&times;</span>`;
    container.appendChild(tag);
  });
}

window.removePhoto = function(url) {
  photoUrls = photoUrls.filter(p => p !== url);
  renderPhotoTags();
};

function sendRadioBroadcast(btnId, text) {
  const container = document.getElementById('radioBtnGroup');
  if (container) {
    container.querySelectorAll('.btn-action').forEach(b => b.classList.remove('last-sent-radio'));
    const targetBtn = document.getElementById(btnId);
    if (targetBtn) targetBtn.classList.add('last-sent-radio');
  }
  copyToClipboard(text);
}

function addQuickPenal(nameVal) {
  addPenalByName(nameVal);
  playRadioBeepSound();
}

function addPenalByName(val) {
  if (!val) return;
  const found = SAN_ANDREAS_PENAL_CODES.find(p => p.name.toLowerCase() === val.toLowerCase() || p.code.toLowerCase() === val.toLowerCase());
  if (found && !selectedPenalCodes.some(p => p.code === found.code)) {
    selectedPenalCodes.push(found);
    renderPenalCodeTags();
    calculateFines();
  }
}

function renderTags() {
  const tagsContainer = document.getElementById('selectedViolationsTags');
  if (!tagsContainer) return;
  tagsContainer.innerHTML = '';
  selectedViolations.forEach(v => {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.innerHTML = `${v} <span onclick="removeTag('${v}')">&times;</span>`;
    tagsContainer.appendChild(tag);
  });
}

function renderPenalCodeTags() {
  const tagsContainer = document.getElementById('selectedPenalCodesTags');
  if (!tagsContainer) return;
  tagsContainer.innerHTML = '';
  selectedPenalCodes.forEach(p => {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.style.borderColor = 'rgba(5, 150, 105, 0.4)';
    tag.style.color = '#34d399';
    tag.innerHTML = `${p.name} ($${p.fine}) <span onclick="removePenalCodeTag('${p.code}')">&times;</span>`;
    tagsContainer.appendChild(tag);
  });
}

window.removeTag = function(tagText) {
  selectedViolations = selectedViolations.filter(t => t !== tagText);
  renderTags();
  renderViolationGrid();
  isManualEdited = false;
  updateFormOutput();
};

window.removePenalCodeTag = function(code) {
  selectedPenalCodes = selectedPenalCodes.filter(p => p.code !== code);
  renderPenalCodeTags();
  calculateFines();
};

function calculateFines() {
  const totalFine = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
  const maxImpound = selectedPenalCodes.reduce((max, curr) => curr.impound > max ? curr.impound : max, 0);

  const totalFineDisplay = document.getElementById('totalFineDisplay');
  if (totalFineDisplay) totalFineDisplay.textContent = `$${totalFine.toLocaleString()}`;

  const calcImpoundDisplay = document.getElementById('calcImpoundDisplay');
  if (calcImpoundDisplay) calcImpoundDisplay.textContent = `${maxImpound || 1} Gün`;
}

function getPhoneticPlateVirgul() {
  const noPlateCheck = document.getElementById('noPlateCheck');
  if (noPlateCheck && noPlateCheck.checked) return "PLAKASIZ";

  const vehiclePlateInput = document.getElementById('vehiclePlate');
  const plate = vehiclePlateInput ? vehiclePlateInput.value.toUpperCase().replace(/\s+/g, '') : '';
  if (!plate) return "Plaka Girilmedi";

  return plate.split('').map(char => LAPD_PHONETIC[char] || char).join(', ');
}

function updatePhoneticDisplay() {
  const display = document.getElementById('phoneticPlateDisplay');
  if (display) display.textContent = getPhoneticPlateVirgul();
}

/* SADECE PARTNER BİLGİLİ VE YENİ FORMATLI RAPOR MOTORU */
function updateFormOutput() {
  if (isManualEdited) return;

  const street = document.getElementById('street')?.value.trim() || '';
  const region = document.getElementById('region')?.value.trim() || '';
  const agency = document.querySelector('input[name="agency"]:checked')?.value || 'LSSD';
  const responderCode = document.getElementById('responderCode')?.value.trim() || '';

  // 1. Konum
  let locationStr = street && region ? `${street}, ${region} bölgesi için` : (region ? `${region} bölgesi için` : `${street || 'Bölge'} için`);

  // 2. Sadece Ekip Partner Bilgisi
  const noPartnerCheck = document.getElementById('noPartnerCheck');
  const isNoPartner = noPartnerCheck ? noPartnerCheck.checked : false;
  const partnerBadge = document.getElementById('partnerBadge')?.value.trim() || '';
  const partnerTitle = document.getElementById('partnerTitle')?.value || '';
  const partnerName = document.getElementById('partnerName')?.value.trim() || '';

  let partnerStr = '';
  if (!isNoPartner && partnerName) {
    const badgeText = partnerBadge ? `${partnerBadge} seri numaralı ` : '';
    const titleText = partnerTitle ? `${partnerTitle} ` : '';
    partnerStr = ` Ekip partnerim ${badgeText}${titleText}${partnerName} ile birlikte bölgeye intikal edilmiştir.`;
  }

  // 3. Taşıt Bilgisi
  const color = document.getElementById('vehicleColor')?.value.trim() || '';
  const modelRaw = document.getElementById('vehicleModelInput')?.value.trim() || '';
  const noPlateCheck = document.getElementById('noPlateCheck');
  const isNoPlate = noPlateCheck ? noPlateCheck.checked : false;
  const vehicleSubject = isMotorcycle ? 'motosiklet' : 'araç';

  const colorText = color ? `${color} renk ` : '';
  let modelText = modelRaw ? `${modelRaw} model ` : '';
  let plateText = isNoPlate ? 'plakasız ' : (getPhoneticPlateVirgul() !== 'Plaka Girilmedi' ? `${getPhoneticPlateVirgul()} plakalı ` : '');

  // 4. İhlaller
  let reasonPhrase = selectedViolations.length > 0 ? `${selectedViolations.join(' ve ')} ihlali nedeniyle` : 'tespit edilen ihlaller doğrultusunda';

  const dutyType = document.querySelector('input[name="dutyType"]:checked')?.value || 'Çekici';
  let finalVehicleActionStr = ` ${colorText}${modelText}${plateText}${vehicleSubject} ${reasonPhrase} PWHQ otoparkına çekilmiştir.`;

  const responderStr = responderCode ? ` ${responderCode} olarak` : '';
  const text = `${locationStr} ${agency} tarafından iletilen Responder çağrısı${responderStr} yanıtlanmıştır.${partnerStr}${finalVehicleActionStr}`;

  const reportOutput = document.getElementById('reportOutput');
  if (reportOutput) reportOutput.value = text;

  const htmlOutput = document.getElementById('htmlSourceOutput');
  if (htmlOutput) {
    htmlOutput.value = `<div class="report-box"><p class="report-text">${text}</p></div>`;
  }

  updatePhoneticDisplay();
}

function getEmoteText(type) {
  const noPlateCheck = document.getElementById('noPlateCheck');
  const isNoPlate = noPlateCheck ? noPlateCheck.checked : false;
  const plateVal = document.getElementById('vehiclePlate')?.value.trim() || 'girilen plaka';
  const plate = isNoPlate ? 'plakasız' : plateVal;

  switch(type) {
    case 'htw_check':
      return `belindeki kılıftan HTW el terminalini çıkarır, ekranını aktif ederek ${plate} plakalı taşıta ait geçmiş ceza kayıtlarını veritabanından sorgular.`;
    case 'htw_ticket':
      return `HTW cihazı üzerindeki entegre termal yazıcıdan çıkan ceza makbuzunu ve dökümü dikkatlice koparır, sarı ceza zarfının içerisine yerleştirip ağzını kapatır.`;
    case 'envelope_place':
      return isMotorcycle ? `elindeki sarı ceza zarfını motosikletin gidon kısmına dikkatlice sıkıştırarak sabitler.` : `aracın ön tarafına adımlayarak cam sileceğini hafifçe kaldırır ve sarı ceza zarfını sileceğin altına sıkıştırıp sabitler.`;
    case 'eldiven':
      return 'kıyafetinin cebinden dayanıklı koruyucu çalışma eldivenlerini çıkarır ve ellerine geçirerek sıkıca oturtur.';

    case 'car_bed_lower': return 'çekicinin yan tarafındaki hidrolik kumanda paneline yaklaşır. Kolu geriye çekerek kayar kasayı geriye doğru kaydırır ve zemine paralel açıya getirerek indirir.';
    case 'car_winch_hook': return 'aracın tamponundaki koruma kapağına baş parmağı ile baskı uygulayarak çıkarır, çekici dolabından aldığı çekme halkasını yuvasına çevirerek sıkıca kilitler ve vinç kancasını takar.';
    case 'car_dolly_place': return 'çekici rampasındaki ekipman bölmesinden kaydırma takozlarını alır, çekim sırasında tekerleklerin ve şasinin zarar görmemesi adına her bir lastiğin altına dikkatlice yerleştirir.';
    case 'car_winch_pull': return 'uzaktan kumandalı vinç anahtarının düğmesine basarak elektrikli vinç motorunu çalıştırır. Çelik halat gerilerek aracı yavaşça kayar kasa üzerine çeker.';
    case 'car_straps': return 'çekici dolabından gergi kayışlarını alır. Kayışları aracın her bir tekerleğine dolayarak spanzet mekanizmasıyla sıkıca gerer ve platform üzerinde hareketsiz kılar.';
    case 'car_safety_chain': return 'çekici kasasının altındaki çelik emniyet zincirlerini alır, aracın aks kısmına bağlayarak taşıma sırasındaki olası kaymaları önlemek adına kilitler.';
    case 'car_bed_raise': return 'hidrolik kumanda kollarını çalıştırarak kayar kasayı öne doğru çeker ve yatay pozisyona getirerek kilit pimlerinin yerine oturmasını sağlar.';

    case 'car_unload_straps': return 'aracın lastiklerindeki spanzetlerin mekanizmasını gevşeterek söker, kayışları çekici dolabına yerleştirir ve alt emniyet zincirlerini boşa çıkarır.';
    case 'car_unload_lower': return 'hidrolik kumanda kollarını kullanarak kayar kasayı geriye doğru açılandırıp zemine sıfır konuma getirir.';
    case 'car_unload_winch': return 'vinç motorunu ters yönde çalıştırıp çelik halatı salarak aracın kayar kasa üzerinden zemine yavaşça inmesini sağlar.';
    case 'car_unload_finish': return 'lastik altındaki kaydırma takozlarını ve vinç kancasını çıkarıp yerlerine koyar. Kasayı tekrar sürüş konumuna getirip kilitledikten sonra sürücü kabinine geçer.';

    case 'moto_prep': return 'çekicinin arka kısmındaki tekerlek yuvası aparatının takılı ve kilitli olduğunu kontrol ederek yükleme açısına getirir.';
    case 'moto_push': return 'sırtını motorun selesine vererek yanına konumlanır, bir eliyle tutamaktan diğer eliyle gidondan tutup bacak gücüyle motoru dik konuma getirip platformdaki tekerlek yuvasına oturtur.';
    case 'moto_straps': return 'çekici dolabından çatal sabitleyici ile gergi kayışlarını alır; ön tekerlek ile gidon arasındaki boşluğa çatal sabitleyiciyi yerleştirir, kayışları motorun her iki yanına bağlayıp spanzetle sıkarak devrilmesini önler.';

    case 'moto_unload_straps': return 'motosikletin her iki yanındaki gergi kayışlarını ve çatal sabitleyiciyi sökerek çekici dolabına koyar.';
    case 'moto_unload_chock': return 'ön tekerleği sıkıştıran tekerlek yuvası aparatının kilit mekanizmasını boşa çıkarır.';
    case 'moto_unload_push': return 'motosikleti gidonundan sıkıca tutarak dengeler, dikkatli bir şekilde geri iterek platformdan zemine indirir ve yan ayağını açar.';

    default: return '';
  }
}

function saveRecord() {
  const noPlateCheck = document.getElementById('noPlateCheck');
  const isNoPlate = noPlateCheck ? noPlateCheck.checked : false;
  const plateVal = isNoPlate ? 'PLAKASIZ' : (document.getElementById('vehiclePlate')?.value.trim() || 'Plakasız');
  const modelVal = document.getElementById('vehicleModelInput')?.value.trim() || 'Bilinmiyor';

  if (modelVal && modelVal !== 'Bilinmiyor' && !vehicleModels.includes(modelVal)) {
    vehicleModels.push(modelVal);
    localStorage.setItem('pe_models_custom', JSON.stringify(vehicleModels));
    renderDataLists();
  }

  const record = {
    id: Date.now(),
    plate: plateVal,
    model: modelVal,
    street: document.getElementById('street')?.value.trim() || '',
    region: document.getElementById('region')?.value.trim() || '',
    duty: document.querySelector('input[name="dutyType"]:checked')?.value || 'Çekici',
    agency: document.querySelector('input[name="agency"]:checked')?.value || 'LSSD',
    report: document.getElementById('reportOutput')?.value || ''
  };

  records.unshift(record);
  localStorage.setItem('pe_records', JSON.stringify(records));
  renderRecordsTable();
  playRadioBeepSound();
}

function renderRecordsTable(filterQuery = '') {
  const tbody = document.querySelector('#recordsTable tbody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const filtered = records.filter(r => r.plate.toLowerCase().includes(filterQuery) || r.model.toLowerCase().includes(filterQuery));

  filtered.forEach(rec => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><b>${rec.plate}</b></td>
      <td>${rec.model}</td>
      <td>${rec.duty}</td>
      <td>${rec.agency}</td>
      <td>${rec.region}</td>
      <td><small>${rec.report.substring(0, 45)}...</small></td>
      <td>
        <button onclick="copyToClipboard('${rec.report.replace(/'/g, "\\'")}')" class="btn-secondary" style="padding:3px 7px;">📋</button>
        <button onclick="deleteRecord(${rec.id})" class="btn-secondary" style="padding:3px 7px; background:#dc2626;">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.deleteRecord = function(id) {
  records = records.filter(r => r.id !== id);
  localStorage.setItem('pe_records', JSON.stringify(records));
  renderRecordsTable();
  playRadioBeepSound();
};

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    playRadioBeepSound();
    const toast = document.getElementById('toast');
    if (toast) {
      toast.style.display = 'block';
      setTimeout(() => { toast.style.display = 'none'; }, 2000);
    }
  });
}