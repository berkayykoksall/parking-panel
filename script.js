document.addEventListener('contextmenu', event => event.preventDefault());

const STREET_DISTRICT_MAP = {
  'alta street': 'Pillbox Hill',
  'alta st': 'Pillbox Hill',
  'power street': 'Hawick',
  'adam\'s apple boulevard': 'Pillbox Hill',
  'san andreas avenue': 'Pillbox Hill',
  'integrity way': 'Downtown',
  'swiss street': 'Downtown',
  'elgin avenue': 'Pillbox Hill',
  'strawberry avenue': 'Strawberry',
  'sinner street': 'Strawberry',
  'little bighorn avenue': 'Strawberry',
  'adee street': 'Strawberry',
  'vespucci boulevard': 'Little Seoul',
  'olympic freeway': 'Strawberry',
  'del perro freeway': 'Del Perro',
  'la puerta freeway': 'La Puerta',
  'west eclipse boulevard': 'Vinewood Hills',
  'eclipse boulevard': 'Vinewood',
  'americano way': 'Vinewood Hills',
  'sam austin drive': 'Vinewood Hills',
  'cougar avenue': 'Del Perro',
  'morningwood boulevard': 'Morningwood',
  'perth street': 'Morningwood',
  'prosperity street': 'Vespucci',
  'liberty street': 'Vespucci',
  'boulevard del perro': 'Del Perro',
  'north rockford drive': 'Rockford Hills',
  'marathon avenue': 'Rockford Hills',
  'industry passage': 'Backlot City',
  'movie star way': 'Backlot City',
  'heritage way': 'Rockford Hills',
  'dorset drive': 'Vinewood Hills',
  'mad wayne thunder drive': 'Vinewood Hills',
  'south boulevard del perro': 'Rockford Hills',
  'rockford drive': 'Rockford Hills',
  'portola drive': 'Rockford Hills',
  'eastbourne way': 'Rockford Hills',
  'abe milton parkway': 'Vinewood',
  'carcer way': 'Vinewood',
  'milton road': 'Vinewood Hills',
  'hawick avenue': 'Hawick',
  'san vitus boulevard': 'Vinewood',
  'las lagunas boulevard': 'Vinewood',
  'laguna place': 'Vinewood',
  'occupation avenue': 'Vinewood',
  'clinton avenue': 'Vinewood',
  'mirror park boulevard': 'Mirror Park',
  'york street': 'Mirror Park',
  'tangerine street': 'Mirror Park',
  'bridge street': 'Mirror Park',
  'glory way': 'Mirror Park',
  'popular street': 'La Mesa',
  'nikola avenue': 'Mirror Park',
  'west mirror drive': 'Mirror Park',
  'east mirror drive': 'Mirror Park',
  'mirror place': 'Mirror Park',
  'utopia gardens': 'Mirror Park',
  'innocence boulevard': 'South Los Santos',
  'davis avenue': 'Davis',
  'forum drive': 'Davis',
  'grove street': 'Davis',
  'covenant avenue': 'Davis',
  'brougham avenue': 'Davis',
  'macdonal street': 'South Los Santos',
  'roy lowenstein boulevard': 'South Los Santos',
  'jamestown street': 'South Los Santos',
  'crusade road': 'South Los Santos',
  'capital boulevard': 'East Los Santos',
  'elysian fields freeway': 'Port of Los Santos',
  'el rancho boulevard': 'East Los Santos',
  'orchardville avenue': 'East Los Santos',
  'dry dock street': 'Port of Los Santos',
  'south shambles street': 'Port of Los Santos',
  'chum. street': 'Port of Los Santos',
  'hangar way': 'Port of Los Santos',
  'buccaneer way': 'Port of Los Santos',
  'magellan avenue': 'Vespucci',
  'sandcastle way': 'Vespucci',
  'bay city avenue': 'Vespucci',
  'conquistador street': 'Vespucci',
  'cortes street': 'Vespucci',
  'vitus street': 'Vespucci',
  'palomino avenue': 'Vespucci',
  'imagination court': 'Vespucci',
  'invention court': 'Vespucci',
  'south rockford drive': 'Vespucci',
  'aguja street': 'Vespucci',
  'goma street': 'Vespucci',
  'tug street': 'Vespucci',
  'rub street': 'Vespucci',
  'shank street': 'Little Seoul',
  'dutch london street': 'Port of Los Santos',
  'senora way': 'Grand Senora Desert',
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
  { id: 'v10', name: 'Kırmızı Kaldırım', impound: false, days: 0 }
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
  { code: 'IC 418', name: 'IC 418. Hatalı Park', fine: 1000, impound: 1 },
  { code: 'IC 407', name: 'IC 407. Sigortasız Taşıt Sürüşü', fine: 5000, impound: 1 },
  { code: 'IC 406', name: 'IC 406. Kayıtsız Taşıt Sürüşü', fine: 5000, impound: 1 }
];

let vehicleModels = JSON.parse(localStorage.getItem('pe_models_custom')) || ['Pfister Comet S2 Cabrio', 'Vapid Stanier', 'Bravado Buffalo'];
let selectedViolations = [];
let selectedPenalCodes = []; // { code, name, fine, impound, tier }
let records = JSON.parse(localStorage.getItem('pe_records')) || [];
let isSoundEnabled = true;
let isMotorcycle = false;
let isOfficialMode = true;
let commandPrefix = '/me';
let htwCommandPrefix = '/me';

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
    if (clockEl) clockEl.textContent = `${dateStr} — ${timeStr}`;
  }
  setInterval(updateClock, 1000);
  updateClock();
}

function toTitleCase(str) {
  if (!str) return '';
  return str.toLowerCase().replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });
}

document.addEventListener('DOMContentLoaded', () => {
  startLiveClock();

  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  document.querySelectorAll('input[type="datetime-local"]').forEach(el => el.value = now.toISOString().slice(0, 16));

  renderViolationGrid();
  renderDataLists();
  renderPenalCodeDatalist();
  setupEventListeners();
  setupModuleTabs();
  setupTabs();
  updateResponderOutput();
  updateParkReportOutput();
  updateAccidentReportOutput();
  renderRecordsTable();
});

function handleStreetInput(streetInputId, regionInputId) {
  const streetInput = document.getElementById(streetInputId);
  if (streetInput) {
    streetInput.addEventListener('input', (e) => {
      const formatted = toTitleCase(e.target.value);
      if (e.target.value !== formatted) {
        const start = e.target.selectionStart;
        e.target.value = formatted;
        e.target.setSelectionRange(start, start);
      }

      const val = formatted.toLowerCase().trim();
      if (STREET_DISTRICT_MAP[val]) {
        const regionInput = document.getElementById(regionInputId);
        if (regionInput) regionInput.value = STREET_DISTRICT_MAP[val];
      }
      updateResponderOutput();
      updateAccidentReportOutput();
    });
  }
}

window.fillQuickLocation = function(streetName) {
  const streetInput = document.getElementById('street');
  if (streetInput) {
    const formatted = toTitleCase(streetName);
    streetInput.value = formatted;
    const cleanKey = formatted.toLowerCase().trim();
    if (STREET_DISTRICT_MAP[cleanKey]) {
      const regionInput = document.getElementById('region');
      if (regionInput) regionInput.value = STREET_DISTRICT_MAP[cleanKey];
    }
    updateResponderOutput();
    playRadioBeepSound();
  }
};

window.fillAccidentLocation = function(streetName, intersectionName) {
  const accStreet = document.getElementById('accStreet');
  const accIntersection = document.getElementById('accIntersection');
  if (accStreet && accIntersection) {
    accStreet.value = toTitleCase(streetName);
    accIntersection.value = toTitleCase(intersectionName);
    const cleanKey = streetName.toLowerCase().trim();
    if (STREET_DISTRICT_MAP[cleanKey]) {
      const accRegion = document.getElementById('accRegion');
      if (accRegion) accRegion.value = STREET_DISTRICT_MAP[cleanKey];
    }
    updateAccidentReportOutput();
    playRadioBeepSound();
  }
};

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
  handleStreetInput('street', 'region');
  handleStreetInput('accStreet', 'accRegion');

  const btnModeOfficial = document.getElementById('btnModeOfficial');
  const btnModeShort = document.getElementById('btnModeShort');
  if (btnModeOfficial && btnModeShort) {
    btnModeOfficial.addEventListener('click', () => {
      isOfficialMode = true;
      btnModeOfficial.classList.add('active');
      btnModeShort.classList.remove('active');
      updateResponderOutput();
      updateParkReportOutput();
      playRadioBeepSound();
    });
    btnModeShort.addEventListener('click', () => {
      isOfficialMode = false;
      btnModeShort.classList.add('active');
      btnModeOfficial.classList.remove('active');
      updateResponderOutput();
      updateParkReportOutput();
      playRadioBeepSound();
    });
  }

  const soundToggleBtn = document.getElementById('soundToggleBtn');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      isSoundEnabled = !isSoundEnabled;
      soundToggleBtn.textContent = isSoundEnabled ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı';
      playRadioBeepSound();
    });
  }

  const dimmerToggleBtn = document.getElementById('dimmerToggleBtn');
  if (dimmerToggleBtn) {
    dimmerToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dimmer-mode');
      playRadioBeepSound();
    });
  }

  const plateInput = document.getElementById('respPlate');
  if (plateInput) {
    plateInput.addEventListener('input', (e) => {
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      e.target.value = e.target.value.toUpperCase();
      e.target.setSelectionRange(start, start);
      updateResponderOutput();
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

  const copyRespReportBtn = document.getElementById('copyRespReportBtn');
  if (copyRespReportBtn) {
    copyRespReportBtn.addEventListener('click', () => {
      const text = document.getElementById('respReportOutput')?.value;
      if (text) copyToClipboard(text);
    });
  }

  const saveRespRecordBtn = document.getElementById('saveRespRecordBtn');
  if (saveRespRecordBtn) saveRespRecordBtn.addEventListener('click', saveResponderRecord);

  const resetRespFormBtn = document.getElementById('resetRespFormBtn');
  if (resetRespFormBtn) {
    resetRespFormBtn.addEventListener('click', () => {
      document.getElementById('respPlate').value = '';
      document.getElementById('respModel').value = '';
      document.getElementById('respColor').value = '';
      document.getElementById('street').value = '';
      document.getElementById('region').value = '';
      document.getElementById('partnerName').value = '';
      document.getElementById('partnerBadge').value = '';
      selectedViolations = [];
      selectedPenalCodes = [];
      renderViolationGrid();
      renderPenalCodeTags();
      calculateFinesAndImpound();
      updateResponderOutput();
      playRadioBeepSound();
    });
  }

  const copyParkReportBtn = document.getElementById('copyParkReportBtn');
  if (copyParkReportBtn) {
    copyParkReportBtn.addEventListener('click', () => {
      const text = document.getElementById('parkReportOutput')?.value;
      if (text) copyToClipboard(text);
    });
  }

  const saveParkRecordBtn = document.getElementById('saveParkRecordBtn');
  if (saveParkRecordBtn) saveParkRecordBtn.addEventListener('click', saveParkRecord);

  const copyAccReportBtn = document.getElementById('copyAccReportBtn');
  if (copyAccReportBtn) {
    copyAccReportBtn.addEventListener('click', () => {
      const text = document.getElementById('accReportOutput')?.value;
      if (text) copyToClipboard(text);
    });
  }

  const saveAccRecordBtn = document.getElementById('saveAccRecordBtn');
  if (saveAccRecordBtn) saveAccRecordBtn.addEventListener('click', saveAccidentRecord);

  const resetAccFormBtn = document.getElementById('resetAccFormBtn');
  if (resetAccFormBtn) {
    resetAccFormBtn.addEventListener('click', () => {
      document.getElementById('accStreet').value = '';
      document.getElementById('accIntersection').value = '';
      document.getElementById('accRegion').value = '';
      document.getElementById('acc1Plate').value = '';
      document.getElementById('acc1ModelColor').value = '';
      document.getElementById('acc1ViolationBehavior').value = '';
      document.getElementById('acc2Plate').value = '';
      document.getElementById('acc2ModelColor').value = '';
      document.getElementById('accVictimDamage').value = '';
      document.getElementById('accFaultyDamage').value = '';
      document.getElementById('accDetails').value = '';
      updateAccidentReportOutput();
      playRadioBeepSound();
    });
  }

  const searchInput = document.getElementById('searchRecordInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderRecordsTable(e.target.value.toLowerCase().trim());
    });
  }

  const exportJsonBtn = document.getElementById('exportJsonBtn');
  if (exportJsonBtn) {
    exportJsonBtn.addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
      const dlAnchor = document.createElement('a');
      dlAnchor.setAttribute("href", dataStr);
      dlAnchor.setAttribute("download", `peb_records_${Date.now()}.json`);
      document.body.appendChild(dlAnchor);
      dlAnchor.click();
      dlAnchor.remove();
    });
  }

  const importJsonBtn = document.getElementById('importJsonBtn');
  const jsonFileInput = document.getElementById('jsonFileInput');
  if (importJsonBtn && jsonFileInput) {
    importJsonBtn.addEventListener('click', () => jsonFileInput.click());
    jsonFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(evt) {
        try {
          const parsed = JSON.parse(evt.target.result);
          if (Array.isArray(parsed)) {
            records = parsed;
            localStorage.setItem('pe_records', JSON.stringify(records));
            renderRecordsTable();
            alert('Geçmiş kayıtlar başarıyla yüklendi!');
          }
        } catch (err) {
          alert('Geçersiz JSON dosyası!');
        }
      };
      reader.readAsText(file);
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

  const radioButtons = [
    { id: 'btnRadioDispatch', text: `PWHQ otoparkına yönelip çekici talebine yöneliyor. Üniteyi çağrılara kapalı gösterin.` },
    { id: 'btnRadioArrivalAndStart', text: `Çekici talebi konumuna ulaşıldı, araç dışı bildiriyor. İlgili aracın yükleme işlemlerine başlıyor.` },
    { id: 'btnRadioFlatbedFinish', text: `Araç çekim işlemleri tamamlandı. PWHQ'e yönelim sağlıyor.` },
    { id: 'btnRadioPwhqArrived', text: `PWHQ otoparkına varış sağlandı. Araç indirme işlemleri için araç dışı.` }
  ];

  radioButtons.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) {
      el.addEventListener('click', () => {
        document.querySelectorAll('#radioBtnGroup .btn-action').forEach(b => b.classList.remove('last-sent-radio'));
        el.classList.add('last-sent-radio');
        copyToClipboard(`${commandPrefix} ${item.text}`);
      });
    }
  });

  // /vfine İstenen Format: /vfine PARA IC KANUN BAŞLIĞI ($ işaretsiz)
  const btnCopyVfine = document.getElementById('btnCopyVfine');
  if (btnCopyVfine) {
    btnCopyVfine.addEventListener('click', () => {
      if (selectedPenalCodes.length === 0) {
        copyToClipboard(`/vfine 1000 IC 418. Hatalı Park`);
        return;
      }

      const lines = selectedPenalCodes.map(p => `/vfine ${p.fine} ${p.name}`);
      copyToClipboard(lines.join('\n'));
    });
  }

  // "Not Kopyala" yerine: 📋 Dosya/Rapor Özeti Kopyala
  const btnCopyTicketText = document.getElementById('btnCopyTicketText');
  if (btnCopyTicketText) {
    btnCopyTicketText.addEventListener('click', () => {
      const plate = document.getElementById('respPlate')?.value.toUpperCase() || document.getElementById('parkPlate')?.value.toUpperCase() || 'PLAKASIZ';
      const totalFineNum = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
      const totalImpound = selectedPenalCodes.reduce((acc, curr) => acc + (curr.impound || 0), 0);
      const penalNames = selectedPenalCodes.map(p => `${p.name} ($${p.fine.toLocaleString()})`).join(', ') || 'Genel İhlal';
      
      const summaryText = `[PEB DOSYA ÖZETİ] Plaka: ${plate} | Toplam Ceza: $${totalFineNum.toLocaleString()} | Süre: ${totalImpound} Gün | Maddeler: ${penalNames}`;
      copyToClipboard(summaryText);
    });
  }

  const addPenalCodeBtn = document.getElementById('addPenalCodeBtn');
  const penalCodeSearchInput = document.getElementById('penalCodeSearchInput');
  if (addPenalCodeBtn && penalCodeSearchInput) {
    addPenalCodeBtn.addEventListener('click', () => {
      addQuickPenal(penalCodeSearchInput.value);
      penalCodeSearchInput.value = '';
    });
  }
}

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

window.addQuickPenal = function(nameVal) {
  if (!nameVal) return;
  // Temel ismi yakala (Örn: "IC 418. Hatalı Park")
  let cleanName = nameVal.split('(')[0].trim();
  const foundBase = SAN_ANDREAS_PENAL_CODES.find(p => cleanName.toLowerCase().includes(p.code.toLowerCase()));
  
  const baseObj = foundBase || { code: 'IC-CUSTOM', name: cleanName, fine: 1000, impound: 1 };
  
  // Aynı kod zaten eklendiyse ekleme
  if (selectedPenalCodes.some(p => p.name === baseObj.name)) return;

  const newPenalItem = {
    code: baseObj.code,
    name: baseObj.name,
    fine: baseObj.fine,
    impound: baseObj.impound,
    tier: 1
  };

  selectedPenalCodes.push(newPenalItem);
  renderPenalCodeTags();
  calculateFinesAndImpound();
  playRadioBeepSound();
};

// Tek Tuşla İhlal Derecesi (1. İhlal, 2. İhlal vb.) Değiştirme Fonksiyonu
window.updatePenalTier = function(code, tierVal) {
  const item = selectedPenalCodes.find(p => p.code === code);
  if (!item) return;

  tierVal = parseInt(tierVal);
  item.tier = tierVal;

  // Dereceye göre örnek fiyatlandırma çarpanı (1. İhlal: $1000, 2. İhlal: $2500, 3.+ İhlal: $5000 vb.)
  let baseFine = 1000;
  if (item.code === 'IC 407' || item.code === 'IC 406') baseFine = 5000;

  if (tierVal === 1) item.fine = baseFine;
  else if (tierVal === 2) item.fine = baseFine * 2.5;
  else item.fine = baseFine * 5;

  renderPenalCodeTags();
  calculateFinesAndImpound();
  playRadioBeepSound();
};

function renderPenalCodeTags() {
  const tagsContainer = document.getElementById('selectedPenalCodesTags');
  if (!tagsContainer) return;
  tagsContainer.innerHTML = '';
  
  selectedPenalCodes.forEach(p => {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.innerHTML = `
      <span><b>${p.name}</b> ($${p.fine.toLocaleString()})</span>
      <div style="display:flex; align-items:center; gap:6px;">
        <select onchange="updatePenalTier('${p.code}', this.value)">
          <option value="1" ${p.tier === 1 ? 'selected' : ''}>1. İhlal</option>
          <option value="2" ${p.tier === 2 ? 'selected' : ''}>2. İhlal</option>
          <option value="3" ${p.tier === 3 ? 'selected' : ''}>3.+ İhlal</option>
        </select>
        <span style="cursor:pointer; font-weight:bold; color:#ef4444;" onclick="removePenalCodeTag('${p.code}')">&times;</span>
      </div>
    `;
    tagsContainer.appendChild(tag);
  });
}

window.removePenalCodeTag = function(code) {
  selectedPenalCodes = selectedPenalCodes.filter(p => p.code !== code);
  renderPenalCodeTags();
  calculateFinesAndImpound();
};

function updateResponderOutput() {
  const street = toTitleCase(document.getElementById('street')?.value.trim() || '');
  const region = toTitleCase(document.getElementById('region')?.value.trim() || '');
  const agency = document.querySelector('input[name="agency"]:checked')?.value || 'LSSD';
  const responderCode = document.getElementById('responderCode')?.value || 'E56';

  const partnerName = document.getElementById('partnerName')?.value.trim() || '';
  const partnerBadge = document.getElementById('partnerBadge')?.value.trim() || '';
  const partnerTitle = document.getElementById('partnerTitle')?.value || '';
  const isNoPartner = document.getElementById('noPartnerCheck')?.checked;

  const plate = document.getElementById('respPlate')?.value.trim().toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('respModel')?.value.trim() || '';
  const color = document.getElementById('respColor')?.value.trim() || '';
  const vehicleType = isMotorcycle ? 'motosiklet' : 'araç';

  let partnerStr = (!isNoPartner && partnerName) ? ` Bölgede bulunan ${partnerBadge ? `${partnerBadge} seri numaralı ` : ''}${partnerTitle} ${partnerName} ile temas kurularak talep doğrulanmıştır.` : '';
  let locStr = street && region ? `${street}, ${region} bölgesi için` : `${street || region || 'Bölge'} için`;
  let vehStr = `${color ? `${color} renk ` : ''}${model ? `${model} model ` : ''}${plate} plakalı ${vehicleType}`;

  let text = "";
  if (isOfficialMode) {
    text = `${street} adresinde, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${partnerStr} ${vehStr} trafik kazası sonrası kullanılmaz hale gelmiştir ve PWHQ otoparkına çekilmiştir.`;
  } else {
    text = `${locStr} ${agency} çağrısı ${responderCode} ile yanıtlandı.${partnerStr} ${vehStr} PWHQ otoparkına nakledildi.`;
  }
  
  const respOut = document.getElementById('respReportOutput');
  if (respOut) respOut.value = text;
  updatePhoneticDisplay(plate);
}

function updateParkReportOutput() {
  const plate = document.getElementById('parkPlate')?.value.trim().toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('parkModel')?.value.trim() || 'taşıt';
  const location = toTitleCase(document.getElementById('parkLocation')?.value.trim() || 'ilgili adreste');
  const violations = selectedViolations.length > 0 ? selectedViolations.join(', ') : 'hatalı park ihlali';

  let text = "";
  if (isOfficialMode) {
    text = `${location} mevkiinde park halinde bulunan ${plate} plakalı ${model} marka taşıta, ${violations} nedeniyle Park Cezası Makbuzu düzenlenerek araç üzerine bırakılmıştır.`;
  } else {
    text = `${location}: ${plate} (${model}) - ${violations} nedeniyle cezalandırıldı.`;
  }
  
  const parkOut = document.getElementById('parkReportOutput');
  if (parkOut) parkOut.value = text;
}

function updateAccidentReportOutput() {
  const street = toTitleCase(document.getElementById('accStreet')?.value.trim() || 'Elgin Avenue');
  const intersection = toTitleCase(document.getElementById('accIntersection')?.value.trim() || 'Del Perro Freeway');
  const region = toTitleCase(document.getElementById('accRegion')?.value.trim() || 'Hawick');

  const v1Plate = document.getElementById('acc1Plate')?.value.trim().toUpperCase() || 'YYO355';
  const v1Model = document.getElementById('acc1ModelColor')?.value.trim() || 'Kırmızı Weeny Issi Sport Plus';
  const v1Dir = document.getElementById('acc1Direction')?.value || 'Kuzeydoğu';
  const v1Behavior = document.getElementById('acc1ViolationBehavior')?.value.trim() || 'ters şeride giriş yapması';

  const v2Plate = document.getElementById('acc2Plate')?.value.trim().toUpperCase() || '';
  const v2Model = document.getElementById('acc2ModelColor')?.value.trim() || '';
  const v2Dir = document.getElementById('acc2Direction')?.value || 'Güney';

  const victimDamage = document.getElementById('accVictimDamage')?.value.trim() || 'sağ çamurluk kısmında çizilme';
  const faultyDamage = document.getElementById('accFaultyDamage')?.value.trim() || 'ön far alt bölümünde boya sürtünmesi';

  const locationStr = intersection ? `${street} / ${intersection} (${region})` : `${street}, ${region}`;

  let vehicle2Str = (v2Plate || v2Model) 
    ? `${v2Dir} yönünde nizami şeridinde seyreden ${v2Plate ? `${v2Plate} plakalı ` : ''}${v2Model || 'taşıt'}`
    : `${v2Dir} yönünde nizami şeridinde ilerleyen taşıt`;

  let text = `${locationStr} konumunda meydana gelen kazada; ${v1Dir} yönünde seyir halinde olan ${v1Model} model, ${v1Plate} plakalı taşıtın ${v1Behavior} sebebiyle şerit ihlali yaptığı gözlemlenmiştir. İlgili ihlal sonucunda, ${vehicle2Str} ile kaçınılamaz bir temas gerçekleşerek maddi hasarlı trafik kazası meydana gelmiştir.\n\n`;

  text += `Meydana gelen kazada; nizami şeridinde ilerleyen taşıtta ${victimDamage} oluşmuş olup, ihlali gerçekleştiren ${v1Plate} plakalı taşıtta ise ${faultyDamage} tespit edilmiştir.\n\n`;

  text += `Olay yerinde kaza emniyeti sağlanarak yetkili kolluk kuvvetlerine bildirimde bulunulmuş ve tutanak tanzim edilmiştir.`;

  const accOut = document.getElementById('accReportOutput');
  if (accOut) accOut.value = text;
}

function updatePhoneticDisplay(plateStr) {
  const display = document.getElementById('phoneticPlateDisplay');
  if (!display) return;
  if (!plateStr || plateStr === 'PLAKASIZ') {
    display.textContent = 'PLAKASIZ';
    return;
  }
  const phonetic = plateStr.split('').map(char => LAPD_PHONETIC[char] || char).join(', ');
  display.textContent = phonetic;
}

function getEmoteText(type) {
  const plate = document.getElementById('respPlate')?.value.trim().toUpperCase() || 'PLAKASIZ';
  switch(type) {
    case 'htw_check': return `belindeki kılıftan HTW el terminalini çıkarır, ekranını aktif ederek ${plate} plakalı taşıta ait geçmiş ceza kayıtlarını veritabanından sorgular.`;
    case 'htw_ticket': return `HTW cihazı üzerindeki entegre termal yazıcıdan çıkan ceza makbuzunu ve dökümü dikkatlice koparır, sarı ceza zarfının içerisine yerleştirip ağzını kapatır.`;
    case 'envelope_place': return isMotorcycle ? `elindeki sarı ceza zarfını motosikletin gidon kısmına dikkatlice sıkıştırarak sabitler.` : `aracın ön tarafına adımlayarak cam sileceğini hafifçe kaldırır ve sarı ceza zarfını sileceğin altına sıkıştırıp sabitler.`;
    case 'eldiven': return 'kıyafetinin cebinden dayanıklı koruyucu çalışma eldivenlerini çıkarır ve ellerine geçirerek sıkıca oturtur.';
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
    case 'moto_unload_straps': return 'motosikletin her iki yanındaki gergi kayışları ve çatal sabitleyiciyi sökerek çekici dolabına koyar.';
    case 'moto_unload_chock': return 'ön tekerleği sıkıştıran tekerlek yuvası aparatının kilit mekanizmasını boşa çıkarır.';
    case 'moto_unload_push': return 'motosikleti gidonundan sıkıca tutarak dengeler, dikkatli bir şekilde geri iterek platformdan zemine indirir ve yan ayağını açar.';
    default: return '';
  }
}

function saveResponderRecord() {
  const plate = document.getElementById('respPlate')?.value.toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('respModel')?.value || 'Bilinmiyor';
  const record = {
    id: Date.now(),
    plate: plate,
    model: model,
    duty: 'Responder Çağrısı',
    agency: document.querySelector('input[name="agency"]:checked')?.value || 'LSSD',
    region: document.getElementById('region')?.value || '',
    report: document.getElementById('respReportOutput')?.value || ''
  };
  records.unshift(record);
  localStorage.setItem('pe_records', JSON.stringify(records));
  renderRecordsTable();
  playRadioBeepSound();
  alert('Responder kaydı başarıyla kaydedildi!');
}

function saveParkRecord() {
  const plate = document.getElementById('parkPlate')?.value.toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('parkModel')?.value || 'Bilinmiyor';
  const record = {
    id: Date.now(),
    plate: plate,
    model: model,
    duty: 'Park Cezası',
    agency: 'PEB',
    region: '-',
    report: document.getElementById('parkReportOutput')?.value || ''
  };
  records.unshift(record);
  localStorage.setItem('pe_records', JSON.stringify(records));
  renderRecordsTable();
  playRadioBeepSound();
  alert('Park cezası kaydı başarıyla kaydedildi!');
}

function saveAccidentRecord() {
  const plate = document.getElementById('acc1Plate')?.value.toUpperCase() || 'YYO355';
  const model = document.getElementById('acc1ModelColor')?.value || 'Kırmızı Weeny';
  const record = {
    id: Date.now(),
    plate: plate,
    model: model,
    duty: 'Kaza Raporu',
    agency: 'PEB',
    region: document.getElementById('accRegion')?.value || '',
    report: document.getElementById('accReportOutput')?.value || ''
  };
  records.unshift(record);
  localStorage.setItem('pe_records', JSON.stringify(records));
  renderRecordsTable();
  playRadioBeepSound();
  alert('Kaza raporu başarıyla kaydedildi!');
}

function renderRecordsTable(filterQuery = '') {
  const tbody = document.querySelector('#recordsTable tbody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const filtered = records.filter(r => r.plate.toLowerCase().includes(filterQuery) || r.model.toLowerCase().includes(filterQuery));

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:16px;">Kayıtlı rapor bulunmuyor.</td></tr>`;
    return;
  }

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
        <button onclick="copyToClipboard('${rec.report.replace(/'/g, "\\'")}')" class="btn-secondary" style="padding:3px 7px;" title="Kopyala">📋</button>
        <button onclick="deleteRecord(${rec.id})" class="btn-secondary" style="padding:3px 7px; background:#dc2626;" title="Sil">🗑️</button>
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