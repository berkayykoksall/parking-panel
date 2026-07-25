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
  'spanish avenue': 'West Vinewood',
  'milton road': 'Vinewood Hills'
};

const LAPD_PHONETIC = {
  'A': 'Alpha', 'B': 'Boy', 'C': 'Charlie', 'D': 'David', 'E': 'Edward',
  'F': 'Frank', 'G': 'George', 'H': 'Henry', 'I': 'Ida', 'J': 'John',
  'K': 'King', 'L': 'Lincoln', 'M': 'Mary', 'N': 'Nora', 'O': 'Ocean',
  'P': 'Paul', 'Q': 'Queen', 'R': 'Romeo', 'S': 'Sam', 'T': 'Tom',
  'U': 'Uniform', 'V': 'Victor', 'W': 'William', 'X': 'X-Ray', 'Y': 'Young',
  'Z': 'Zebra', '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
  '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
};

const SAN_ANDREAS_PENAL_CODES = [
  { code: 'IC 115', name: '115. Kolluk Kuvvetlerinden Kaçmak', fine: 5000, impound: 10 },
  { code: 'IC 419', name: '419. Dikkatsiz Sürüş', fine: 2000, impound: 3 },
  { code: 'IC 418', name: 'IC 418. Hatalı Park', fine: 1000, impound: 1 },
  { code: 'IC 407', name: 'IC 407. Sigortasız Taşıt Sürüşü', fine: 5000, impound: 1 },
  { code: 'IC 406', name: 'IC 406. Kayıtsız Taşıt Sürüşü', fine: 5000, impound: 1 }
];

let vehicleModels = JSON.parse(localStorage.getItem('pe_models_custom')) || ['Bati 801', 'Pfister Comet S2', 'Vapid Stanier', 'Bravado Buffalo'];
let selectedPenalCodes = []; 
let records = JSON.parse(localStorage.getItem('pe_records')) || [];
let isSoundEnabled = true;
let isMotorcycle = true; 
let isOfficialMode = true; 
let commandPrefix = '/me';
let htwCommandPrefix = '/me';

let sessionStats = { count: 0, fine: 0 };
let vfineQueueIndex = 0;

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
    const hours = now.getHours();
    if (hours >= 0 && hours < 6) {
      document.body.classList.add('dimmer-mode');
    }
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
  resetFormStateCompletely();

  setupEventListeners();
  setupModuleTabs();
  setupTabs();
  renderDataLists();
  renderPenalCodeDatalist();
  
  updateResponderOutput();
  updateAccidentReportOutput();
  renderRecordsTable();
  updateShiftStatsDisplay();
});

function resetFormStateCompletely() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const dtInput = document.getElementById('respDateTime');
  if (dtInput) dtInput.value = now.toISOString().slice(0, 16);

  const accDtInput = document.getElementById('accidentDateTime');
  if (accDtInput) accDtInput.value = now.toISOString().slice(0, 16);

  document.getElementById('respAgencyPersonName').value = '';
  document.getElementById('respAgencyPersonBadge').value = '';
  document.getElementById('partnerName').value = '';
  document.getElementById('partnerBadge').value = '';
  document.getElementById('respPlate').value = '';
  document.getElementById('respModel').value = '';
  document.getElementById('respColor').value = '';
  document.getElementById('street').value = '';
  document.getElementById('region').value = '';
  document.getElementById('respReasons').value = '';
  document.getElementById('respImpoundHQ').value = 'PWHQ';
  document.getElementById('respImpoundDays').value = '10';
  document.getElementById('respDutyType').value = 'Çekici';
  document.getElementById('impoundDaysGroup').style.display = 'none';

  selectedPenalCodes = [];
  renderPenalCodeTags();
  calculateFinesAndImpound();

  const agencyCards = document.querySelectorAll('#agencyGroup .radio-card');
  agencyCards.forEach(c => c.classList.remove('active'));
  const lssdCard = document.querySelector('#agencyGroup input[value="LSSD"]');
  if (lssdCard) {
    lssdCard.checked = true;
    lssdCard.closest('.radio-card').classList.add('active');
    updateAgencyPersonLabel('LSSD');
  }

  const respOut = document.getElementById('respReportOutput');
  if (respOut) {
    respOut.value = '';
    delete respOut.dataset.manualEdited;
  }
}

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

// 1. Kaza Raporu Sekmesi ve Sekme Geçişlerinin Onarımı
function setupModuleTabs() {
  const modBtns = document.querySelectorAll('.mod-tab-btn');
  modBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.mod-content').forEach(c => {
        c.classList.remove('active');
        c.style.display = 'none';
      });

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-mod');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.style.display = 'block';
        targetEl.classList.add('active');
      }
      playRadioBeepSound();
    });
  });
}

function setupTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      tabBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => {
        c.classList.remove('active');
        c.style.display = 'none';
      });

      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      const targetContent = document.getElementById(tabId);
      if (targetContent) {
        targetContent.style.display = 'block';
        targetContent.classList.add('active');
      }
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

  const agencyCards = document.querySelectorAll('#agencyGroup .radio-card');
  agencyCards.forEach(card => {
    card.addEventListener('click', () => {
      agencyCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const radioInput = card.querySelector('input[type="radio"]');
      if (radioInput) {
        radioInput.checked = true;
        updateAgencyPersonLabel(radioInput.value);
      }
      updateResponderOutput();
    });
  });

  const btnModeOfficial = document.getElementById('btnModeOfficial');
  const btnModeShort = document.getElementById('btnModeShort');
  if (btnModeOfficial && btnModeShort) {
    btnModeOfficial.addEventListener('click', () => {
      isOfficialMode = true;
      btnModeOfficial.classList.add('active');
      btnModeShort.classList.remove('active');
      updateResponderOutput();
      updateAccidentReportOutput();
      playRadioBeepSound();
    });
    btnModeShort.addEventListener('click', () => {
      isOfficialMode = false;
      btnModeShort.classList.add('active');
      btnModeOfficial.classList.remove('active');
      updateResponderOutput();
      updateAccidentReportOutput();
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
      e.target.setSelectionRange(start, end);
      updateResponderOutput();
    });
  }

  const respDutyType = document.getElementById('respDutyType');
  const impoundDaysGroup = document.getElementById('impoundDaysGroup');
  if (respDutyType && impoundDaysGroup) {
    respDutyType.addEventListener('change', (e) => {
      if (e.target.value === 'El Koyma (İmpound)') {
        impoundDaysGroup.style.display = 'flex';
      } else {
        impoundDaysGroup.style.display = 'none';
      }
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

  const noPartnerCheck = document.getElementById('noPartnerCheck');
  const partnerFieldsBox = document.getElementById('partnerFieldsBox');
  if (noPartnerCheck && partnerFieldsBox) {
    noPartnerCheck.addEventListener('change', (e) => {
      partnerFieldsBox.style.display = e.target.checked ? 'none' : 'flex';
      updateResponderOutput();
    });
  }

  // 2. Çıktı Üretmeme Sorununun Kesin Çözümü (Tüm Alanlar İçin Event Dinleyicileri)
  const responderInputs = document.querySelectorAll('#mod-responder input, #mod-responder select, #mod-responder textarea');
  responderInputs.forEach(el => {
    el.addEventListener('input', () => {
      removeErrorStyle(el);
      if (el.id === 'respReportOutput') {
        el.dataset.manualEdited = "true";
      } else {
        updateResponderOutput();
      }
    });
    el.addEventListener('change', () => {
      removeErrorStyle(el);
      if (el.id !== 'respReportOutput') {
        updateResponderOutput();
      }
    });
  });

  const accidentInputs = document.querySelectorAll('#mod-accident input, #mod-accident textarea, #mod-accident select');
  accidentInputs.forEach(el => {
    el.addEventListener('input', () => {
      if (el.id === 'accReportOutput') {
        el.dataset.manualEdited = "true";
      } else {
        updateAccidentReportOutput();
      }
    });
    el.addEventListener('change', () => {
      if (el.id !== 'accReportOutput') {
        updateAccidentReportOutput();
      }
    });
  });

  const copyRespReportBtn = document.getElementById('copyRespReportBtn');
  if (copyRespReportBtn) {
    copyRespReportBtn.addEventListener('click', () => {
      if (!validateResponderForm()) return;
      const text = document.getElementById('respReportOutput')?.value;
      if (text) copyToClipboard(text);
    });
  }

  const saveRespRecordBtn = document.getElementById('saveRespRecordBtn');
  if (saveRespRecordBtn) {
    saveRespRecordBtn.addEventListener('click', () => {
      if (!validateResponderForm()) return;
      saveResponderRecord();
    });
  }

  const resetRespFormBtn = document.getElementById('resetRespFormBtn');
  if (resetRespFormBtn) {
    resetRespFormBtn.addEventListener('click', () => {
      resetFormStateCompletely();
      updateResponderOutput();
      playRadioBeepSound();
    });
  }

  const copyAccReportBtn = document.getElementById('copyAccReportBtn');
  if (copyAccReportBtn) {
    copyAccReportBtn.addEventListener('click', () => {
      const text = document.getElementById('accReportOutput')?.value;
      if (text) copyToClipboard(text);
    });
  }

  const saveAccRecordBtn = document.getElementById('saveAccRecordBtn');
  if (saveAccRecordBtn) {
    saveAccRecordBtn.addEventListener('click', saveAccidentRecord);
  }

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
      const accOut = document.getElementById('accReportOutput');
      if (accOut) {
        accOut.value = '';
        delete accOut.dataset.manualEdited;
      }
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

  const btnCopyVfine = document.getElementById('btnCopyVfine');
  if (btnCopyVfine) {
    btnCopyVfine.addEventListener('click', () => {
      if (selectedPenalCodes.length === 0) {
        copyToClipboard(`/vfine 1000 IC 418. Hatalı Park`);
        updateSessionStats(1000);
        return;
      }

      const currentPenal = selectedPenalCodes[vfineQueueIndex];
      const commandText = `/vfine ${currentPenal.fine} ${currentPenal.name}`;
      copyToClipboard(commandText);
      updateSessionStats(currentPenal.fine);

      vfineQueueIndex = (vfineQueueIndex + 1) % selectedPenalCodes.length;
      btnCopyVfine.textContent = `💬 /vfine Kopyala (${vfineQueueIndex + 1}/${selectedPenalCodes.length})`;
    });
  }

  const btnCopyTicketText = document.getElementById('btnCopyTicketText');
  if (btnCopyTicketText) {
    btnCopyTicketText.addEventListener('click', () => {
      const plate = document.getElementById('respPlate')?.value.toUpperCase() || 'PLAKASIZ';
      const totalFineNum = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
      const penalNames = selectedPenalCodes.map(p => `${p.name} ($${p.fine.toLocaleString()})`).join(', ') || 'Genel İhlal';
      
      const summaryText = `[PEB DOSYA ÖZETİ] Plaka: ${plate} | Toplam Ceza: $${totalFineNum.toLocaleString()} | Maddeler: ${penalNames}`;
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

  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.key.toLowerCase() === 'c') {
      e.preventDefault();
      const activeMod = document.querySelector('.mod-content.active');
      const textarea = activeMod?.querySelector('textarea');
      if (textarea && textarea.value) {
        copyToClipboard(textarea.value);
      }
    }
    if (e.altKey && e.key.toLowerCase() === 'v') {
      e.preventDefault();
      if (btnCopyVfine) btnCopyVfine.click();
    }
  });
}

function validateResponderForm() {
  const reqInputs = document.querySelectorAll('#mod-responder .validate-req');
  let isValid = true;

  reqInputs.forEach(input => {
    if (!input.value || !input.value.trim()) {
      isValid = false;
      input.classList.add('input-error');
    } else {
      input.classList.remove('input-error');
    }
  });

  if (!isValid) {
    alert('Lütfen kırmızı çerçeveyle belirtilen zorunlu alanları eksiksiz doldurun!');
  }
  return isValid;
}

function removeErrorStyle(el) {
  if (el.classList.contains('input-error')) {
    el.classList.remove('input-error');
  }
}

function updateAgencyPersonLabel(agencyName) {
  const labelEl = document.getElementById('agencyPersonLabel');
  if (!labelEl) return;
  if (agencyName === 'LSSD') labelEl.textContent = "Çağrıyı Yapan Personel (Örn: Evelyn Spencer) *";
  else if (agencyName === 'LSPD') labelEl.textContent = "Çağrıyı Yapan Personel (Örn: Nicholas Hong) *";
  else labelEl.textContent = "Çağrıyı Yapan Personel Adı Soyadı *";
}

function calculateFinesAndImpound() {
  let totalFine = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
  let totalImpoundDays = selectedPenalCodes.reduce((acc, curr) => acc + (curr.impound || 0), 0);

  const totalFineDisplay = document.getElementById('totalFineDisplay');
  if (totalFineDisplay) totalFineDisplay.textContent = `$${totalFine.toLocaleString()}`;

  const calcImpoundDisplay = document.getElementById('calcImpoundDisplay');
  if (calcImpoundDisplay) calcImpoundDisplay.textContent = `${totalImpoundDays} Gün`;

  const reasonsInput = document.getElementById('respReasons');
  if (reasonsInput && selectedPenalCodes.length > 0) {
    reasonsInput.value = selectedPenalCodes.map(p => p.name).join(' ve ');
    updateResponderOutput();
  }
}

window.addQuickPenal = function(nameVal) {
  if (!nameVal) return;
  let cleanName = nameVal.split('(')[0].trim();
  const foundBase = SAN_ANDREAS_PENAL_CODES.find(p => cleanName.toLowerCase().includes(p.code.toLowerCase()) || p.name.toLowerCase().includes(cleanName.toLowerCase()));
  
  const baseObj = foundBase || { code: 'IC-CUSTOM', name: cleanName, fine: 1000, impound: 1 };
  
  if (selectedPenalCodes.some(p => p.name === baseObj.name)) return;

  const newPenalItem = {
    code: baseObj.code,
    name: baseObj.name,
    fine: baseObj.fine,
    impound: baseObj.impound,
    tier: 1
  };

  selectedPenalCodes.push(newPenalItem);
  vfineQueueIndex = 0;
  renderPenalCodeTags();
  calculateFinesAndImpound();
  updateResponderOutput();
  playRadioBeepSound();
};

window.updatePenalTier = function(code, tierVal) {
  const item = selectedPenalCodes.find(p => p.code === code);
  if (!item) return;

  tierVal = parseInt(tierVal);
  item.tier = tierVal;

  let baseFine = 1000;
  if (item.code === 'IC 407' || item.code === 'IC 406') baseFine = 5000;

  if (tierVal === 1) item.fine = baseFine;
  else if (tierVal === 2) item.fine = baseFine * 2.5; 
  else item.fine = baseFine * 5;

  renderPenalCodeTags();
  calculateFinesAndImpound();
  updateResponderOutput();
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

  const btnCopyVfine = document.getElementById('btnCopyVfine');
  if (btnCopyVfine) {
    btnCopyVfine.textContent = selectedPenalCodes.length > 0 ? `💬 /vfine Kopyala (1/${selectedPenalCodes.length})` : `💬 /vfine Kopyala`;
  }
}

window.removePenalCodeTag = function(code) {
  selectedPenalCodes = selectedPenalCodes.filter(p => p.code !== code);
  vfineQueueIndex = 0;
  renderPenalCodeTags();
  calculateFinesAndImpound();
  updateResponderOutput();
};

function getPhoneticPlate(plateStr) {
  if (!plateStr || plateStr.toUpperCase() === 'PLAKASIZ') return 'Plakasız';
  return plateStr.toUpperCase().split('').map(char => LAPD_PHONETIC[char] || char).join('-');
}

// 4. Görev Türüne Göre Değişken Çıktılar & Otopark / Plaka Kuralları Düzeltilmiş Motoru
function updateResponderOutput() {
  const street = toTitleCase(document.getElementById('street')?.value.trim() || '---');
  const region = toTitleCase(document.getElementById('region')?.value.trim() || '---');
  const agency = document.querySelector('input[name="agency"]:checked')?.value || 'LSSD';
  const responderCode = document.getElementById('responderCode')?.value || 'E56';

  const personName = document.getElementById('respAgencyPersonName')?.value.trim() || '---';
  const personBadge = document.getElementById('respAgencyPersonBadge')?.value.trim() || '---';
  
  let rankTitle = 'Officer';
  if (agency === 'LSSD') rankTitle = 'Deputy';
  else if (agency === 'LSPD') rankTitle = 'Officer';
  else if (agency === 'LSFD') rankTitle = 'Firefighter';
  else rankTitle = 'Yetkili';

  const partnerTitle = document.getElementById('partnerTitle')?.value || 'Parking Officer';
  const partnerName = document.getElementById('partnerName')?.value.trim() || '';
  const partnerBadge = document.getElementById('partnerBadge')?.value.trim() || '';
  const isNoPartner = document.getElementById('noPartnerCheck')?.checked;

  const plate = document.getElementById('respPlate')?.value.trim().toUpperCase() || '---';
  const phoneticPlate = getPhoneticPlate(plate);
  const model = document.getElementById('respModel')?.value.trim() || '---';
  const color = document.getElementById('respColor')?.value.trim() || '';
  const vehicleType = isMotorcycle ? 'motosiklet' : 'araç';
  
  const dutyType = document.getElementById('respDutyType')?.value || 'Çekici';
  const impoundDays = document.getElementById('respImpoundDays')?.value || '10';
  const reasons = document.getElementById('respReasons')?.value.trim() || 'Genel İhlal';
  
  let rawHQ = document.getElementById('respImpoundHQ')?.value.trim() || 'PWHQ';
  let cleanHQ = rawHQ.replace(/otoparkına|otoparkina|otoparka/gi, '').trim();
  let formattedHQ = cleanHQ ? `${cleanHQ} otoparkına` : 'PWHQ otoparkına';

  let partnerSentence = "";
  if (!isNoPartner && partnerName && partnerBadge) {
    partnerSentence = ` Ekip partnerim ${partnerBadge} seri numaralı ${partnerTitle} ${partnerName} ile birlikte bölgeye ulaşılarak talep doğrulanmıştır.`;
  }

  let text = "";
  const outputArea = document.getElementById('respReportOutput');

  if (isOfficialMode) {
    if (dutyType === 'El Koyma (İmpound)') {
      let persStr = (personName && personBadge) ? ` Bölgede bulunan ${personBadge} seri numaralı ${rankTitle} ${personName} ile temas kurularak talep doğrulanmıştır.` : '';
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} Araç, ${reasons} suçları tespit edildiğinden yasal işlem kapsamında ${impoundDays} gün süreyle muhafaza altına alınmış olup, ${phoneticPlate} plakalı araç ${formattedHQ} çekilmiştir.`;
    } else if (dutyType === 'Bakım') {
      let persStr = (personName && personBadge) ? ` Bölgede bulunan ${personBadge} seri numaralı ${rankTitle} ${personName} ile temas kurularak talep doğrulanmıştır.` : '';
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} ${color} renk ${model} model ve ${phoneticPlate} plakalı ${vehicleType} bakım ve onarım işlemleri için yetkili teknik merkeze nakledilmiştir.`;
    } else if (dutyType === 'Hizmet Durdurma') {
      let persStr = (personName && personBadge) ? ` Bölgede bulunan ${personBadge} seri numaralı ${rankTitle} ${personName} ile temas kurularak talep doğrulanmıştır.` : '';
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} İlgili mevzuat ve ${reasons} gerekçesiyle ${phoneticPlate} plakalı ${vehicleType} seferden alıkonulmuştur.`;
    } else {
      let persStr = (personName && personBadge) ? ` Bölgede bulunan ${personBadge} seri numaralı ${rankTitle} ${personName} ile temas kurularak talep doğrulanmıştır.` : '';
      let vehDesc = `${color ? color + ' renk ' : ''}${model ? model + ' model ve ' : ''}${phoneticPlate} plakalı ${vehicleType}`;
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} ${vehDesc} ${reasons} nedeniyle ${formattedHQ} çekilmiştir.`;
    }
  } else {
    text = `${street}, ${region} bölgesi (${agency}): ${responderCode} ile yanıtlandı. ${phoneticPlate} (${model}) - ${dutyType} -> ${formattedHQ} nakledildi.`;
  }
  
  if (outputArea && (!outputArea.dataset.manualEdited || outputArea.value === '')) {
    outputArea.value = text;
  }
  updatePhoneticDisplay(plate);
}

document.addEventListener('DOMContentLoaded', () => {
  const respOut = document.getElementById('respReportOutput');
  if (respOut) {
    respOut.addEventListener('input', () => {
      respOut.dataset.manualEdited = "true";
    });
  }
});

function updateAccidentReportOutput() {
  const street = toTitleCase(document.getElementById('accStreet')?.value.trim() || '');
  const intersection = toTitleCase(document.getElementById('accIntersection')?.value.trim() || '');
  const region = toTitleCase(document.getElementById('accRegion')?.value.trim() || '');

  const v1Plate = document.getElementById('acc1Plate')?.value.trim().toUpperCase() || '';
  const v1Model = document.getElementById('acc1ModelColor')?.value.trim() || '';
  const v1Dir = document.getElementById('acc1Direction')?.value || 'Kuzeydoğu';
  const v1Behavior = document.getElementById('acc1ViolationBehavior')?.value.trim() || '';

  const v2Plate = document.getElementById('acc2Plate')?.value.trim().toUpperCase() || '';
  const v2Model = document.getElementById('acc2ModelColor')?.value.trim() || '';
  const v2Dir = document.getElementById('acc2Direction')?.value || 'Güney';

  const victimDamage = document.getElementById('accVictimDamage')?.value.trim() || '';
  const faultyDamage = document.getElementById('accFaultyDamage')?.value.trim() || '';

  const locationStr = intersection ? `${street} / ${intersection} (${region})` : `${street}, ${region}`;

  let vehicle2Str = (v2Plate || v2Model) 
    ? `${v2Dir} yönünde nizami şeridinde seyreden ${v2Plate ? `${v2Plate} plakalı ` : ''}${v2Model || 'taşıt'}`
    : `${v2Dir} yönünde nizami şeridinde ilerleyen taşıt`;

  let text = "";
  if (isOfficialMode) {
    text = `${locationStr} konumunda meydana gelen kazada; ${v1Dir} yönünde seyir halinde olan ${v1Model} model, ${v1Plate} plakalı taşıtın ${v1Behavior} sebebiyle şerit ihlali yaptığı gözlemlenmiştir. İlgili ihlal neticesinde, ${vehicle2Str} ile kaçınılamaz bir temas gerçekleşerek maddi hasarlı trafik kazası meydana gelmiştir.

`;
    text += `Olay mahallinde yapılan incelemede; nizami şeridinde ilerleyen taşıtta ${victimDamage} oluşmuş olup, ihlali gerçekleştiren ${v1Plate} plakalı taşıtta ise ${faultyDamage} tespit edilmiştir.

`;
    text += `Olay mahallinde gerekli emniyet tedbirleri alınmış ve tutanak işlemleri tamamlanmıştır.`;
  } else {
    text = `${locationStr} bölgesinde ${v1Model} (${v1Plate}) taşıtının ${v1Behavior} yapması sonucunda ${vehicle2Str} ile maddi hasarlı trafik kazası meydana gelmiştir. Araçlarda ${victimDamage} ve ${faultyDamage} hasarları tespit edilmiş olup olay yerinde güvenlik önlemleri alınarak tutanak tanzim edilmiştir.`;
  }

  const accOut = document.getElementById('accReportOutput');
  if (accOut && (!accOut.dataset.manualEdited || accOut.value === '')) {
    accOut.value = text;
  }
}

function updatePhoneticDisplay(plateStr) {
  const display = document.getElementById('phoneticPlateDisplay');
  if (!display) return;
  if (!plateStr || plateStr.toUpperCase() === 'PLAKASIZ') {
    display.textContent = 'PLAKASIZ';
    return;
  }
  const phonetic = getPhoneticPlate(plateStr);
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

function updateSessionStats(fineAmount) {
  sessionStats.count++;
  sessionStats.fine += fineAmount;
  const statCount = document.getElementById('statCount');
  const statFine = document.getElementById('statFine');
  if (statCount) statCount.textContent = sessionStats.count;
  if (statFine) statFine.textContent = `$${sessionStats.fine.toLocaleString()}`;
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
  alert('Kaza kaydı başarıyla kaydedildi!');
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