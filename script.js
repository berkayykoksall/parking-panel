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
  { id: 'v1', name: 'Kayıtsız Taşıt', impound: true, days: 1 },
  { id: 'v2', name: 'Sigorta Ödememek', impound: true, days: 1 },
  { id: 'v3', name: 'Yangın Musluğu/Kırmızı Şerit', impound: true, days: 1 },
  { id: 'v4', name: 'Karşı Trafik Yönü', impound: true, days: 1 },
  { id: 'v5', name: 'Tünel İçi', impound: true, days: 1 },
  { id: 'v6', name: 'Otoyol', impound: true, days: 1 },
  { id: 'v7', name: 'Köprü', impound: true, days: 1 },
  { id: 'v8', name: 'Trafik Akışı Engeli', impound: true, days: 1 },
  { id: 'v9', name: 'Şerit Kapatma', impound: true, days: 1 },
  { id: 'v10', name: 'Ara Yol Engeli', impound: true, days: 1 },
  { id: 'v11', name: 'Park Yeri Engeli', impound: true, days: 1 },
  { id: 'v12', name: 'Özel Yol Girişi', impound: true, days: 1 },
  { id: 'v13', name: 'Acil Ambulans Alanı', impound: true, days: 1 },
  { id: 'v14', name: 'Demiryolu Yakını', impound: true, days: 1 },
  { id: 'v15', name: 'Hava Aracı Pistleri', impound: true, days: 1 },
  { id: 'v16', name: 'Yaya Geçidi', impound: true, days: 1 },
  { id: 'v17', name: 'Kaldırım', impound: true, days: 1 },
  { id: 'v18', name: 'Yaya Trafiği Engeli', impound: true, days: 1 },
  { id: 'v19', name: 'Banka Girişi', impound: true, days: 1 },
  { id: 'v20', name: 'Elektrikli Şarj Yeri', impound: true, days: 1 },
  { id: 'v21', name: 'Çift Park Yeri', impound: true, days: 1 },
  { id: 'v22', name: 'Motosiklet İhlali', impound: true, days: 1 },
  { id: 'v23', name: 'Otobüs Durağı / Engelli Park Yeri', impound: true, days: 1 },
  { id: 'v24', name: 'Kırmızı Kaldırım', impound: false, days: 0 }
];

const LAPD_PHONETIC = {
  'A': 'Adam', 'B': 'Boy', 'C': 'Charles', 'D': 'David', 'E': 'Edward',
  'F': 'Frank', 'G': 'George', 'H': 'Henry', 'I': 'Ida', 'J': 'John',
  'K': 'King', 'L': 'Lincoln', 'M': 'Mary', 'N': 'Nora', 'O': 'Ocean',
  'P': 'Paul', 'Q': 'Queen', 'R': 'Robert', 'S': 'Sam', 'T': 'Tom',
  'U': 'Union', 'V': 'Victor', 'W': 'William', 'X': 'X-Ray', 'Y': 'Young',
  'Z': 'Zebra', '0': '0', '1': '1', '2': '2', '3': '3', '4': '4'
};

const SAN_ANDREAS_PENAL_CODES = [
  { code: 'IC 418-1', name: 'IC 418. Hatalı Park (1. İhlal - $1,000)', fine: 1000, impound: 1, rawName: 'IC 418. Hatalı Park' },
  { code: 'IC 407-a', name: 'IC 407. Sigortasız Taşıt (a) Sürüş - $5,000', fine: 5000, impound: 1, rawName: 'IC 407. Sigortasız Taşıt' },
  { code: 'IC 406-a', name: 'IC 406. Kayıtsız Taşıt (a) Sürüş - $5,000', fine: 5000, impound: 1, rawName: 'IC 406. Kayıtsız Taşıt' }
];

let selectedViolations = [];
let selectedPenalCodes = [];
let isSoundEnabled = true;
let isMotorcycle = false;

function playRadioBeepSound() {
  if (!isSoundEnabled) return;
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

function startLiveClock() {
  function updateClock() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('tr-TR');
    const timeStr = now.toLocaleTimeString('tr-TR', { hour12: false });
    const clockEl = document.getElementById('liveClockText');
    if (clockEl) clockEl.textContent = `${dateStr} — ${timeStr} (TSİ)`;
  }
  setInterval(updateClock, 1000);
  updateClock();
}

document.addEventListener('DOMContentLoaded', () => {
  startLiveClock();

  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  document.querySelectorAll('input[type="datetime-local"]').forEach(el => el.value = now.toISOString().slice(0, 16));

  renderViolationGrid();
  setupEventListeners();
  setupModuleTabs();
  setupTabs();
  updateResponderOutput();
  updateParkReportOutput();
  updateAccidentReportOutput();
});

function setupModuleTabs() {
  const modBtns = document.querySelectorAll('.mod-tab-btn');
  modBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      modBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.mod-content').forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-mod');
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.classList.add('active');
      playRadioBeepSound();
    });
  });
}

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
      calculateFinesAndImpound();
      updateParkReportOutput();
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

function setupEventListeners() {
  const btnTypeCar = document.getElementById('btnTypeCar');
  const btnTypeMoto = document.getElementById('btnTypeMoto');

  if (btnTypeCar && btnTypeMoto) {
    btnTypeCar.addEventListener('click', () => {
      isMotorcycle = false;
      btnTypeCar.classList.add('active');
      btnTypeMoto.classList.remove('active');
      document.querySelectorAll('.car-only').forEach(el => el.style.display = 'block');
      document.querySelectorAll('.moto-only').forEach(el => el.style.display = 'none');
      updateResponderOutput();
      playRadioBeepSound();
    });

    btnTypeMoto.addEventListener('click', () => {
      isMotorcycle = true;
      btnTypeMoto.classList.add('active');
      btnTypeCar.classList.remove('active');
      document.querySelectorAll('.car-only').forEach(el => el.style.display = 'none');
      document.querySelectorAll('.moto-only').forEach(el => el.style.display = 'block');
      updateResponderOutput();
      playRadioBeepSound();
    });
  }

  document.querySelectorAll('#mod-responder input, #mod-responder select').forEach(el => {
    el.addEventListener('input', updateResponderOutput);
    el.addEventListener('change', updateResponderOutput);
  });

  document.querySelectorAll('#mod-parking input, #mod-parking select').forEach(el => {
    el.addEventListener('input', updateParkReportOutput);
    el.addEventListener('change', updateParkReportOutput);
  });

  document.querySelectorAll('#mod-accident input, #mod-accident textarea, #mod-accident select').forEach(el => {
    el.addEventListener('input', updateAccidentReportOutput);
    el.addEventListener('change', updateAccidentReportOutput);
  });
}

// ⚖️ TOPLAM İMPOUND SÜRESİ HESAPLAMA (HER İHLAL TOPLANIR)
function calculateFinesAndImpound() {
  let totalFine = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
  let penalImpoundDays = selectedPenalCodes.reduce((acc, curr) => acc + (curr.impound || 0), 0);

  let violationImpoundDays = 0;
  selectedViolations.forEach(vName => {
    const foundOpt = PARK_VIOLATION_OPTIONS.find(o => o.name === vName);
    if (foundOpt && foundOpt.impound) {
      violationImpoundDays += (foundOpt.days || 1);
    }
  });

  const totalImpoundDays = penalImpoundDays + violationImpoundDays;

  const totalFineDisplay = document.getElementById('totalFineDisplay');
  if (totalFineDisplay) totalFineDisplay.textContent = `$${totalFine.toLocaleString()}`;

  const calcImpoundDisplay = document.getElementById('calcImpoundDisplay');
  if (calcImpoundDisplay) calcImpoundDisplay.textContent = `${totalImpoundDays} Gün`;
}

function addQuickPenal(nameVal) {
  const found = SAN_ANDREAS_PENAL_CODES.find(p => p.name.toLowerCase() === nameVal.toLowerCase() || p.code.toLowerCase() === nameVal.toLowerCase());
  if (found && !selectedPenalCodes.some(p => p.code === found.code)) {
    selectedPenalCodes.push(found);
    renderPenalCodeTags();
    calculateFinesAndImpound();
  }
  playRadioBeepSound();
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

window.removePenalCodeTag = function(code) {
  selectedPenalCodes = selectedPenalCodes.filter(p => p.code !== code);
  renderPenalCodeTags();
  calculateFinesAndImpound();
};

/* 📻 RESPONDER RAPOR MOTORU */
function updateResponderOutput() {
  const street = document.getElementById('street')?.value.trim() || '';
  const region = document.getElementById('region')?.value.trim() || '';
  const agency = document.querySelector('input[name="agency"]:checked')?.value || 'LSSD';
  const responderCode = document.getElementById('responderCode')?.value.trim() || 'E56';

  const partnerName = document.getElementById('partnerName')?.value.trim() || '';
  const partnerBadge = document.getElementById('partnerBadge')?.value.trim() || '';
  const partnerTitle = document.getElementById('partnerTitle')?.value || '';
  const isNoPartner = document.getElementById('noPartnerCheck')?.checked;

  const plate = document.getElementById('respPlate')?.value.trim().toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('respModel')?.value.trim() || '';
  const color = document.getElementById('respColor')?.value.trim() || '';
  const vehicleType = isMotorcycle ? 'motosiklet' : 'araç';

  let partnerStr = (!isNoPartner && partnerName) ? ` Ekip partnerim ${partnerBadge ? `${partnerBadge} seri numaralı ` : ''}${partnerTitle} ${partnerName} ile birlikte bölgeye intikal edilmiştir.` : '';
  let locStr = street && region ? `${street}, ${region} bölgesi için` : `${street || region || 'Bölge'} için`;
  let vehStr = `${color ? `${color} renk ` : ''}${model ? `${model} model ` : ''}${plate} plakalı ${vehicleType}`;

  let text = `${locStr} ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${partnerStr} ${vehStr} tespit edilen ihlaller doğrultusunda PWHQ otoparkına çekilmiştir.`;
  
  const respOut = document.getElementById('respReportOutput');
  if (respOut) respOut.value = text;
}

/* 🅿️ PARK CEZASI MOTORU */
function updateParkReportOutput() {
  const plate = document.getElementById('parkPlate')?.value.trim().toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('parkModel')?.value.trim() || 'taşıt';
  const location = document.getElementById('parkLocation')?.value.trim() || 'ilgili adreste';
  const violations = selectedViolations.length > 0 ? selectedViolations.join(', ') : 'hatalı park ihlali';

  let text = `${location} mevkiinde park halinde bulunan ${plate} plakalı ${model} marka taşıta, ${violations} nedeniyle Park Cezası Makbuzu düzenlenerek araç üzerine bırakılmıştır.`;
  
  const parkOut = document.getElementById('parkReportOutput');
  if (parkOut) parkOut.value = text;
}

/* 🚨 YÖN VE ŞERİT BİLGİLİ DETAYLI 3. ŞAHIS KAZA RAPORU MOTORU */
function updateAccidentReportOutput() {
  const street = document.getElementById('accStreet')?.value.trim() || 'Elgin Avenue';
  const intersection = document.getElementById('accIntersection')?.value.trim() || 'Del Perro Freeway bağlantı noktası';
  const region = document.getElementById('accRegion')?.value.trim() || 'Hawick';

  // İhlal Yapan Araç (Araç 1) ve Yönü
  const v1Plate = document.getElementById('acc1Plate')?.value.trim().toUpperCase() || 'YYO355';
  const v1Model = document.getElementById('acc1ModelColor')?.value.trim() || 'Kırmızı renkli Weeny Issi Sport Plus';
  const v1Dir = document.getElementById('acc1Direction')?.value || 'Kuzeydoğu';
  const v1Behavior = document.getElementById('acc1ViolationBehavior')?.value.trim() || 'otoban çıkışı sırasında ters şeride giriş yapması';

  // Mağdur / Nizami Araç (Araç 2) ve Yönü
  const v2Plate = document.getElementById('acc2Plate')?.value.trim().toUpperCase() || '';
  const v2Model = document.getElementById('acc2ModelColor')?.value.trim() || '';
  const v2Dir = document.getElementById('acc2Direction')?.value || 'Güney';

  // Hasar Bilgileri
  const victimDamage = document.getElementById('accVictimDamage')?.value.trim() || 'sağ çamurluk kısmında çizilme ve kaporta deformasyonu';
  const faultyDamage = document.getElementById('accFaultyDamage')?.value.trim() || 'ön far alt bölümünde boya sürtünmesi ve tampon hasarı';
  const extraDetails = document.getElementById('accDetails')?.value.trim() || '';

  const locationStr = intersection ? `${street} / ${intersection} (${region})` : `${street}, ${region}`;

  let vehicle2Str = (v2Plate || v2Model) 
    ? `${v2Dir} yönünde nizami şeridinde seyreden ${v2Plate ? `${v2Plate} plakalı ` : ''}${v2Model || 'taşıt'}`
    : `${v2Dir} yönünde nizami şeridinde ilerleyen taşıt`;

  let text = `${locationStr} konumunda meydana gelen kazada; ${v1Dir} yönünde seyir halinde olan ${v1Model} model, ${v1Plate} plakalı taşıtın ${v1Behavior} sebebiyle şerit ihlali yaptığı gözlemlenmiştir. İlgili ihlal sonucunda, ${vehicle2Str} ile kaçınılamaz bir temas gerçekleşerek maddi hasarlı trafik kazası meydana gelmiştir.\n\n`;

  text += `Meydana gelen kazada; nizami şeridinde ilerleyen taşıtta ${victimDamage} oluşmuş olup, ihlali gerçekleştiren ${v1Plate} plakalı taşıtta ise ${faultyDamage} tespit edilmiştir.\n\n`;

  text += `Olay yerinde kaza emniyeti sağlanarak yetkili kolluk kuvvetlerine (LSPD) bildirimde bulunulmuş, intikal eden devriye ekipleri tarafından resmi kaza tespit tutanağı tanzim edilmiştir.`;

  if (extraDetails) {
    text += ` Not: ${extraDetails}.`;
  }

  const accOut = document.getElementById('accReportOutput');
  if (accOut) accOut.value = text;
}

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