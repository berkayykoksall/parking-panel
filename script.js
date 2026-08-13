document.addEventListener('contextmenu', event => event.preventDefault());

// LAPD KLASİK FONETİK ALFABESİ (HARFLER)
const LAPD_PHONETIC_MAP = {
  'A': 'Adam', 'B': 'Boy', 'C': 'Charlie', 'D': 'David', 'E': 'Edward',
  'F': 'Frank', 'G': 'George', 'H': 'Henry', 'I': 'Ida', 'J': 'John',
  'K': 'King', 'L': 'Lincoln', 'M': 'Mary', 'N': 'Nora', 'O': 'Ocean',
  'P': 'Paul', 'Q': 'Queen', 'R': 'Romeo', 'S': 'Sam', 'T': 'Tom',
  'U': 'Union', 'V': 'Victor', 'W': 'William', 'X': 'X-ray', 'Y': 'Young',
  'Z': 'Zebra',
  '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
  '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
};

// 418 Hatalı Park ($1k, $2.5k, $5k) ve Diğer Yasa Maddeleri
const SAN_ANDREAS_PENAL_CODES = [
  { code: 'IC 418. Hatalı Park', name: '418. Hatalı Park (1. İhlal)', fine: 1000, impound: 1 },
  { code: 'IC 418. Hatalı Park', name: '418. Hatalı Park (2. İhlal)', fine: 2500, impound: 1 }, 
  { code: 'IC 418. Hatalı Park', name: '418. Hatalı Park (3. İhlal)', fine: 5000, impound: 1 }, 
  { code: 'IC 407. Sigortasız Taşıt', name: '407. Sigortasız Taşıt', fine: 5000, impound: 1 },
  { code: 'IC 406. Kayıtsız Taşıt', name: '406. Kayıtsız Taşıt', fine: 5000, impound: 1 },
];

let vehicleModels = JSON.parse(localStorage.getItem('pe_models_custom')) || ['LCC Krust', 'Pegassi Bati 801', 'Pfister Comet S2', 'Vapid Stanier', 'Bravado Buffalo'];
let selectedPenalCodes = []; 
let records = JSON.parse(localStorage.getItem('pe_records')) || [];
let isSoundEnabled = true;
let vehicleTypeSelected = null;
let isOfficialMode = true; 
let pullDirection = 'front'; 
let commandPrefix = '/me';
let htwCommandPrefix = '/me';
let radioPrefix = '/r1';

let sessionStats = { count: 0, fine: 0 };
let vfineQueueIndex = 0;

let currentProfileId = 0;
let autoResetTimer = null;
let autoResetSeconds = 60;

function debounce(func, wait = 80) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

const debouncedUpdateResponder = debounce(() => updateResponderOutput(), 80);
const debouncedUpdateAccident = debounce(() => updateAccidentReportOutput(), 80);

window.setPullDirection = function(dir) {
  pullDirection = dir;
  const btnFront = document.getElementById('btnPullFront');
  const btnRear = document.getElementById('btnPullRear');
  const btnMotoFront = document.getElementById('btnMotoPullFront');
  const btnMotoRear = document.getElementById('btnMotoPullRear');
  
  if (dir === 'front') {
    btnFront?.classList.add('active');
    btnRear?.classList.remove('active');
    btnMotoFront?.classList.add('active');
    btnMotoRear?.classList.remove('active');
  } else {
    btnRear?.classList.add('active');
    btnFront?.classList.remove('active');
    btnMotoRear?.classList.add('active');
    btnMotoFront?.classList.remove('active');
  }
  playRadioBeepSound();
};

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
  const clockEl = document.getElementById('liveClockText');
  function updateClock() {
    const now = new Date();
    const dateStr = now.toLocaleDateString('tr-TR');
    const timeStr = now.toLocaleTimeString('tr-TR', { hour12: false });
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
  
  renderRecordsTable();
  updateShiftStatsDisplay();
  switchProfile(0); // Başlangıçta sıfır (boş) modda açılır
});

function resetFormStateCompletely() {
  clearInterval(autoResetTimer);
  const timerDisplay = document.getElementById('autoResetTimerDisplay');
  if (timerDisplay) timerDisplay.textContent = '';

  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const dtInput = document.getElementById('respDateTime');
  if (dtInput) dtInput.value = now.toISOString().slice(0, 16);

  const accDtInput = document.getElementById('accidentDateTime');
  if (accDtInput) accDtInput.value = now.toISOString().slice(0, 16);

  document.getElementById('respPlate').value = '';
  document.getElementById('respVin').value = '';
  document.getElementById('sahaPlateInput').value = '';
  document.getElementById('respModel').value = '';
  document.getElementById('respColor').value = '';
  document.getElementById('street').value = '';
  document.getElementById('region').value = '';
  document.getElementById('respReasons').value = '';
  document.getElementById('respImpoundHQ').value = 'PWHQ';
  document.getElementById('respImpoundDays').value = '1';
  document.getElementById('respDutyType').value = 'Çekici';
  document.getElementById('impoundDaysGroup').style.display = 'none';

  const noPlateCheck = document.getElementById('noPlateCheck');
  if (noPlateCheck) {
    noPlateCheck.checked = false;
    toggleVinMode(false);
  }

  vehicleTypeSelected = null;
  document.getElementById('btnTypeCar')?.classList.remove('active');
  document.getElementById('btnTypeMoto')?.classList.remove('active');
  const warnBadge = document.getElementById('vehicleTypeWarning');
  if (warnBadge) warnBadge.style.display = 'inline-block';

  const noticeBox = document.getElementById('noVehicleTypeSelectNotice');
  if (noticeBox) noticeBox.style.display = 'block';
  document.querySelectorAll('.car-only').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.moto-only').forEach(el => el.style.display = 'none');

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

  selectedPenalCodes = [];
  renderPenalCodeTags();
  calculateFinesAndImpound();

  const agencyCards = document.querySelectorAll('#agencyGroup .radio-card');
  agencyCards.forEach(c => c.classList.remove('active'));
  const lspdCard = document.querySelector('#agencyGroup input[value="LSPD"]');
  if (lspdCard) {
    lspdCard.checked = true;
    lspdCard.closest('.radio-card').classList.add('active');
  }

  const respOut = document.getElementById('respReportOutput');
  if (respOut) {
    respOut.value = '';
    delete respOut.dataset.manualEdited;
  }
  const accOut = document.getElementById('accReportOutput');
  if (accOut) {
    accOut.value = '';
    delete accOut.dataset.manualEdited;
  }
  updatePhoneticDisplay('');
}

function startAutoResetTimer() {
  clearInterval(autoResetTimer);
  autoResetSeconds = 60;
  const timerDisplay = document.getElementById('autoResetTimerDisplay');

  autoResetTimer = setInterval(() => {
    autoResetSeconds--;
    if (timerDisplay) {
      timerDisplay.textContent = `(${autoResetSeconds}s)`;
    }

    if (autoResetSeconds <= 0) {
      clearInterval(autoResetTimer);
      if (timerDisplay) timerDisplay.textContent = '';
      resetFormStateCompletely();
    }
  }, 1000);
}

window.addAccidentNote = function(noteText) {
  const accDetails = document.getElementById('accDetails');
  if (accDetails) {
    if (accDetails.value.trim() !== '') {
      accDetails.value += ' ' + noteText;
    } else {
      accDetails.value = noteText;
    }
    updateAccidentReportOutput();
    playRadioBeepSound();
  }
};

window.switchProfile = function(profileId) {
  currentProfileId = profileId;
  for (let i = 1; i <= 2; i++) {
    const btn = document.getElementById(`btnProfile${i}`);
    if (btn) btn.classList.toggle('active', i === profileId);
  }
  
  if (profileId === 0) {
    document.getElementById('respAgencyPersonName').value = '';
    document.getElementById('respAgencyPersonBadge').value = '';
    document.getElementById('partnerName').value = '';
    document.getElementById('partnerBadge').value = '';
    updateResponderOutput();
    return;
  }

  const savedData = JSON.parse(localStorage.getItem(`pe_profile_${profileId}`));
  if (savedData) {
    document.getElementById('respAgencyPersonName').value = savedData.personName || '';
    document.getElementById('respAgencyPersonBadge').value = savedData.personBadge || '';
    document.getElementById('partnerName').value = savedData.partnerName || '';
    document.getElementById('partnerBadge').value = savedData.partnerBadge || '';
    if (savedData.partnerTitle) document.getElementById('partnerTitle').value = savedData.partnerTitle;
  }
  updateResponderOutput();
  playRadioBeepSound();
};

window.saveCurrentProfile = function() {
  if (currentProfileId === 0) {
    alert("Lütfen önce kaydedilecek profili (Profil 1 veya Profil 2) seçiniz!");
    return;
  }
  const profileData = {
    personName: document.getElementById('respAgencyPersonName')?.value.trim(),
    personBadge: document.getElementById('respAgencyPersonBadge')?.value.trim(),
    partnerName: document.getElementById('partnerName')?.value.trim(),
    partnerBadge: document.getElementById('partnerBadge')?.value.trim(),
    partnerTitle: document.getElementById('partnerTitle')?.value
  };
  
  localStorage.setItem(`pe_profile_${currentProfileId}`, JSON.stringify(profileData));
  playRadioBeepSound();
  showToastNotification(`Profil ${currentProfileId} bilgileri kaydedildi.`);
};

function handleStreetInput(streetInputId) {
  const streetInput = document.getElementById(streetInputId);
  if (streetInput) {
    streetInput.addEventListener('input', (e) => {
      const formatted = toTitleCase(e.target.value);
      if (e.target.value !== formatted) {
        const start = e.target.selectionStart;
        e.target.value = formatted;
        e.target.setSelectionRange(start, start);
      }
      debouncedUpdateResponder();
      debouncedUpdateAccident();
    });
  }
}

window.fillQuickLocation = function(streetName) {
  const streetInput = document.getElementById('street');
  if (streetInput) {
    const formatted = toTitleCase(streetName);
    streetInput.value = formatted;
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
    updateAccidentReportOutput();
    playRadioBeepSound();
  }
};

function toggleVinMode(isPlakasis) {
  const plateGroup = document.getElementById('plateInputGroup');
  const vinGroup = document.getElementById('vinInputGroup');
  const vinNotice = document.getElementById('vinHintNotice');

  if (isPlakasis) {
    if (plateGroup) plateGroup.style.display = 'none';
    if (vinGroup) vinGroup.style.display = 'flex';
    if (vinNotice) vinNotice.style.display = 'block';
  } else {
    if (plateGroup) plateGroup.style.display = 'flex';
    if (vinGroup) vinGroup.style.display = 'none';
    if (vinNotice) vinNotice.style.display = 'none';
  }
  updateResponderOutput();
}

function setupModuleTabs() {
  const modBtns = document.querySelectorAll('.mod-tab-btn');
  modBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modBtns.forEach(b => b.classList.remove('active'));
      
      const allContents = document.querySelectorAll('.mod-content');
      allContents.forEach(c => {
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

function formatPenalReasonInput(val) {
  if (!val) return '';
  let inputClean = val.trim().toLowerCase();
  
  if (/^\d/.test(inputClean)) return val;

  const found = SAN_ANDREAS_PENAL_CODES.find(p => p.name.toLowerCase().includes(inputClean));
  if (found) {
    return found.name;
  }
  return val;
}

function cleanPenalNameForReport(name) {
  if (!name) return '';
  return name.replace(/418-\d/g, '418').replace(/\s*\(\d+\.\s*İhlal\)/gi, '').trim();
}

function setupEventListeners() {
  handleStreetInput('street');
  handleStreetInput('accStreet');

  const agencyCards = document.querySelectorAll('#agencyGroup .radio-card');
  agencyCards.forEach(card => {
    card.addEventListener('click', () => {
      agencyCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const radioInput = card.querySelector('input[type="radio"]');
      if (radioInput) radioInput.checked = true;
      updateResponderOutput();
    });
  });

  const noPlateCheck = document.getElementById('noPlateCheck');
  if (noPlateCheck) {
    noPlateCheck.addEventListener('change', (e) => {
      toggleVinMode(e.target.checked);
    });
  }

  const noPlateCheckVin = document.getElementById('noPlateCheckVin');
  if (noPlateCheckVin) {
    noPlateCheckVin.addEventListener('change', (e) => {
      if (!e.target.checked) {
        if (noPlateCheck) noPlateCheck.checked = false;
        toggleVinMode(false);
      }
    });
  }

  const sahaPlateInput = document.getElementById('sahaPlateInput');
  if (sahaPlateInput) {
    sahaPlateInput.addEventListener('input', (e) => {
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      e.target.value = e.target.value.toUpperCase();
      e.target.setSelectionRange(start, end);
      updatePhoneticDisplay(e.target.value);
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

  const btnPrefixMe = document.getElementById('btnPrefixMe');
  const btnPrefixAme = document.getElementById('btnPrefixAme');
  if (btnPrefixMe && btnPrefixAme) {
    btnPrefixMe.addEventListener('click', () => {
      commandPrefix = '/me';
      btnPrefixMe.classList.add('active');
      btnPrefixAme.classList.remove('active');
      playRadioBeepSound();
    });
    btnPrefixAme.addEventListener('click', () => {
      commandPrefix = '/ame';
      btnPrefixAme.classList.add('active');
      btnPrefixMe.classList.remove('active');
      playRadioBeepSound();
    });
  }

  document.querySelectorAll('.btn-emote').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetBtn = e.target.closest('.btn-emote');
      if (!targetBtn) return;

      const type = targetBtn.getAttribute('data-action');
      const rawEmote = getEmoteText(type);
      if (rawEmote) {
        copyToClipboard(`${rawEmote}`);
      }
    });
  });

 // TAŞIT TİPİ BUTONLARI (ÇİFT YÖNLÜ SENKRONİZE DİNLENİR)
  const btnTypeCar = document.getElementById('btnTypeCar');
  const btnTypeMoto = document.getElementById('btnTypeMoto');
  const btnTypeCarQuick = document.getElementById('btnTypeCarQuick');
  const btnTypeMotoQuick = document.getElementById('btnTypeMotoQuick');
  const warnBadge = document.getElementById('vehicleTypeWarning');
  const noticeBox = document.getElementById('noVehicleTypeSelectNotice');

  function selectCarType() {
    vehicleTypeSelected = 'car';
    btnTypeCar?.classList.add('active');
    btnTypeCarQuick?.classList.add('active');
    btnTypeMoto?.classList.remove('active');
    btnTypeMotoQuick?.classList.remove('active');

    if (warnBadge) warnBadge.style.display = 'none';
    if (noticeBox) noticeBox.style.display = 'none';
    
    document.querySelectorAll('.car-only').forEach(el => el.style.display = 'block');
    document.querySelectorAll('.moto-only').forEach(el => el.style.display = 'none');
    
    updateResponderOutput();
    playRadioBeepSound();
  }

  function selectMotoType() {
    vehicleTypeSelected = 'moto';
    btnTypeMoto?.classList.add('active');
    btnTypeMotoQuick?.classList.add('active');
    btnTypeCar?.classList.remove('active');
    btnTypeCarQuick?.classList.remove('active');

    if (warnBadge) warnBadge.style.display = 'none';
    if (noticeBox) noticeBox.style.display = 'none';

    document.querySelectorAll('.car-only').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.moto-only').forEach(el => el.style.display = 'block');
    
    updateResponderOutput();
    playRadioBeepSound();
  }

  btnTypeCar?.addEventListener('click', selectCarType);
  btnTypeCarQuick?.addEventListener('click', selectCarType);
  btnTypeMoto?.addEventListener('click', selectMotoType);
  btnTypeMotoQuick?.addEventListener('click', selectMotoType);

  const respReasonsInput = document.getElementById('respReasons');
  if (respReasonsInput) {
    respReasonsInput.addEventListener('blur', (e) => {
      if (e.target.value) {
        e.target.value = formatPenalReasonInput(e.target.value);
        updateResponderOutput();
      }
    });
  }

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

  const plateInput = document.getElementById('respPlate');
  if (plateInput) {
    plateInput.addEventListener('input', (e) => {
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      e.target.value = e.target.value.toUpperCase();
      e.target.setSelectionRange(start, end);
      debouncedUpdateResponder();
    });
  }

  const respVin = document.getElementById('respVin');
  if (respVin) {
    respVin.addEventListener('input', (e) => {
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      e.target.value = e.target.value.toUpperCase();
      e.target.setSelectionRange(start, end);
      debouncedUpdateResponder();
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

  const noPartnerCheck = document.getElementById('noPartnerCheck');
  const partnerFieldsBox = document.getElementById('partnerFieldsBox');
  if (noPartnerCheck && partnerFieldsBox) {
    noPartnerCheck.addEventListener('change', (e) => {
      partnerFieldsBox.style.display = e.target.checked ? 'none' : 'flex';
      updateResponderOutput();
    });
  }

  const responderInputs = document.querySelectorAll('#mod-responder input, #mod-responder select, #mod-responder textarea');
  responderInputs.forEach(el => {
    el.addEventListener('input', () => {
      if (el.id === 'respReportOutput') {
        el.dataset.manualEdited = "true";
      } else {
        debouncedUpdateResponder();
      }
    });
    el.addEventListener('change', () => {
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
        debouncedUpdateAccident();
      }
    });
    el.addEventListener('change', () => {
      if (el.id !== 'accReportOutput') {
        updateAccidentReportOutput();
      }
    });
  });

  const respReportOutput = document.getElementById('respReportOutput');
  if (respReportOutput) {
    respReportOutput.addEventListener('click', () => {
      if (respReportOutput.value.trim() !== '') {
        copyToClipboard(respReportOutput.value);
      }
    });
  }

  const accReportOutput = document.getElementById('accReportOutput');
  if (accReportOutput) {
    accReportOutput.addEventListener('click', () => {
      if (accReportOutput.value.trim() !== '') {
        copyToClipboard(accReportOutput.value);
      }
    });
  }

  const copyRespReportBtn = document.getElementById('copyRespReportBtn');
  if (copyRespReportBtn) {
    copyRespReportBtn.addEventListener('click', () => {
      const text = document.getElementById('respReportOutput')?.value;
      if (text) copyToClipboard(text);
    });
  }

  const saveRespRecordBtn = document.getElementById('saveRespRecordBtn');
  if (saveRespRecordBtn) {
    saveRespRecordBtn.addEventListener('click', () => {
      saveResponderRecord();
    });
  }

  const resetRespFormBtn = document.getElementById('resetRespFormBtn');
  if (resetRespFormBtn) {
    resetRespFormBtn.addEventListener('click', () => {
      resetFormStateCompletely();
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
      resetFormStateCompletely();
      playRadioBeepSound();
    });
  }

  const searchInput = document.getElementById('searchRecordInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderRecordsTable(e.target.value.toLowerCase().trim());
    });
  }

  const radioButtons = [
    { id: 'btnRadioDispatch', text: `PWHQ otoparkına yönelip çekici talebine yöneliyor. Üniteyi çağrılara kapalı gösterin.` },
    { id: 'btnRadioArrivalAndStart', text: `çekici talebi konumuna ulaşıldı araç dışı bildiriyor. İlgili aracın yükleme işlemlerine başlıyor.` },
    { id: 'btnRadioFlatbedFinish', text: `araç çekim işlemleri tamamlandı. PWHQ otoparkına yönelim sağlıyor.` },
    { id: 'btnRadioPwhqArrived', text: `PWHQ otoparkına varış sağlandı. Araç indirme işlemleri için araç dışı.` },
    { id: 'btnRadioBackToPatrol', text: `araç çekim işlemleri sonrası tekrardan sahaya katılıyor. Çağrılara açık gösterin.` }
  ];

  radioButtons.forEach(item => {
    const el = document.getElementById(item.id);
    if (el) {
      el.addEventListener('click', () => {
        document.querySelectorAll('#radioBtnGroup .btn-action').forEach(b => b.classList.remove('last-sent-radio'));
        el.classList.add('last-sent-radio');
        copyToClipboard(`${radioPrefix} ${item.text}`);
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
      // Ceza miktarını ve tam ceza adını /vfine formatına uygun hazırlar
      const commandText = `/vfine ${currentPenal.fine} ${currentPenal.code}`;
      copyToClipboard(commandText);
      updateSessionStats(currentPenal.fine);

      vfineQueueIndex = (vfineQueueIndex + 1) % selectedPenalCodes.length;
      btnCopyVfine.textContent = `💬 /vfine Kopyala (${vfineQueueIndex + 1}/${selectedPenalCodes.length})`;
    });
  }

  const btnCopyTicketText = document.getElementById('btnCopyTicketText');
  if (btnCopyTicketText) {
    btnCopyTicketText.addEventListener('click', () => {
      const isPlakasis = document.getElementById('noPlateCheck')?.checked;
      const sahaPlate = document.getElementById('sahaPlateInput')?.value.toUpperCase();
      const respPlate = document.getElementById('respPlate')?.value.toUpperCase();
      const respVin = document.getElementById('respVin')?.value.toUpperCase();
      
      let identifier = 'PLAKASIZ';
      if (isPlakasis && respVin) {
        identifier = `VIN: ${respVin}`;
      } else {
        identifier = sahaPlate || respPlate || 'PLAKASIZ';
      }
      
      const totalFineNum = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
      const penalNames = selectedPenalCodes.map(p => `${cleanPenalNameForReport(p.name)} ($${p.fine.toLocaleString()})`).join(', ') || 'Genel İhlal';
      
      const summaryText = `[PEB DOSYA ÖZETİ] Kimlik: ${identifier} | Toplam Ceza: $${totalFineNum.toLocaleString()} | Maddeler: ${penalNames}`;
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

  const soundToggleBtn = document.getElementById('soundToggleBtn');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      isSoundEnabled = !isSoundEnabled;
      soundToggleBtn.textContent = isSoundEnabled ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı';
      playRadioBeepSound();
    });
  }
}

function calculateFinesAndImpound() {
  let totalFine = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
  let totalImpoundDays = selectedPenalCodes.reduce((acc, curr) => acc + (curr.impound || 0), 0);

  const totalFineDisplay = document.getElementById('totalFineDisplay');
  if (totalFineDisplay) totalFineDisplay.textContent = `$${totalFine.toLocaleString()}`;

  const calcImpoundDisplay = document.getElementById('calcImpoundDisplay');
  if (calcImpoundDisplay) calcImpoundDisplay.textContent = `${totalImpoundDays} Gün`;

  const respImpoundDaysInput = document.getElementById('respImpoundDays');
  if (respImpoundDaysInput && totalImpoundDays > 0) {
    respImpoundDaysInput.value = totalImpoundDays;
  }

  const reasonsInput = document.getElementById('respReasons');
  if (reasonsInput && selectedPenalCodes.length > 0) {
    reasonsInput.value = selectedPenalCodes.map(p => cleanPenalNameForReport(p.name)).join(' ve ');
    updateResponderOutput();
  }
}

// SAHA YARDIMCISI İÇİN TEK MADDELİ SEÇİM (+ RESPONDER İÇİN ÇOKLU MADDELİ) MOTORU
window.addQuickPenal = function(queryKey) {
  if (!queryKey) return;
  let cleanKey = queryKey.trim().toLowerCase();
  
  const foundBase = SAN_ANDREAS_PENAL_CODES.find(p => 
    p.code.toLowerCase().endsWith(cleanKey) ||
    p.code.toLowerCase().includes(cleanKey) || 
    p.name.toLowerCase().includes(cleanKey)
  );
  
  if (!foundBase) return;

  // /vfine Kopyalama listesi için: Yeni ceza eklendiğinde eski seçimi siler, sadece yenisini tutar
  selectedPenalCodes = [{ ...foundBase }];
  vfineQueueIndex = 0;

  // Saha paneli etiketini ve özet tutarlarını günceller
  renderPenalCodeTags();
  calculateFinesAndImpound();

  // RESPONDER RAPORU İÇİN: Eski maddeleri silmez, yeni maddeleri yanına "ve" ile eklemeye devam eder
  const reasonsInput = document.getElementById('respReasons');
  if (reasonsInput) {
    let currentVal = reasonsInput.value.trim();
    let cleanNewName = cleanPenalNameForReport(foundBase.name);

    if (currentVal && currentVal !== '---') {
      // Eğer aynı madde zaten raporda ekli değilse yanına ekler
      if (!currentVal.includes(cleanNewName)) {
        reasonsInput.value = `${currentVal} ve ${cleanNewName}`;
      }
    } else {
      reasonsInput.value = cleanNewName;
    }
  }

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
        <span style="cursor:pointer; font-weight:bold; color:#ef4444;" onclick="removePenalCodeTag('${p.code}')">&times;</span>
      </div>
    `;
    tagsContainer.appendChild(tag);
  });
}

window.removePenalCodeTag = function(code) {
  selectedPenalCodes = selectedPenalCodes.filter(p => p.code !== code);
  vfineQueueIndex = 0;
  renderPenalCodeTags();
  calculateFinesAndImpound();
  playRadioBeepSound();
};

// HARFLER FONETİK, RAKAMLAR BİTİŞİK BLOK FORMATINDA DÖNÜŞTÜRÜCÜ
function getPhoneticPlate(plateStr) {
  if (!plateStr || plateStr.toUpperCase() === 'PLAKASIZ') return 'Plakasız';
  
  const cleanStr = plateStr.toUpperCase().trim();
  const tokens = [];
  let numBuffer = '';

  for (let i = 0; i < cleanStr.length; i++) {
    const char = cleanStr[i];
    
    // Rakam ise tampona yan yana ekle
    if (/\d/.test(char)) {
      numBuffer += char;
    } else {
      // Önceki birikmiş rakamlar varsa tek bir parça olarak diziye at
      if (numBuffer.length > 0) {
        tokens.push(numBuffer);
        numBuffer = '';
      }
      // Harf ise fonetik ismini ekle
      if (LAPD_PHONETIC_MAP[char]) {
        tokens.push(LAPD_PHONETIC_MAP[char]);
      } else if (char.trim() !== '') {
        tokens.push(char);
      }
    }
  }

  // Sonda kalan birikmiş rakam bloğu varsa ekle
  if (numBuffer.length > 0) {
    tokens.push(numBuffer);
  }

  // Elemanların arasına virgül ve boşluk koyarak birleştir
  return tokens.join(', ');
}

// BİLDİRİMLİ FONETİK KOPYALAYICI
window.copyPhoneticText = function() {
  const display = document.getElementById('phoneticPlateDisplay');
  if (display && display.textContent !== '---') {
    navigator.clipboard.writeText(display.textContent).then(() => {
      playRadioBeepSound();
      showToastNotification("Fonetik okunuş kopyalandı.");
    });
  }
};

function updateResponderOutput() {
  const street = toTitleCase(document.getElementById('street')?.value.trim() || '---');
  const region = toTitleCase(document.getElementById('region')?.value.trim() || '---');
  const agency = document.querySelector('input[name="agency"]:checked')?.value || 'LSPD';
  const responderCode = document.getElementById('responderCode')?.value || 'E41';

  const personName = document.getElementById('respAgencyPersonName')?.value.trim() || '---';
  const personBadge = document.getElementById('respAgencyPersonBadge')?.value.trim() || '---';
  
  let rankTitle = 'Officer';
  if (agency === 'LSSD') rankTitle = 'Deputy';
  else if (agency === 'LSPD') rankTitle = 'Officer';
  else if (agency === 'LSFD') rankTitle = 'Firefighter';
  else rankTitle = 'Yetkili';

  const partnerTitle = document.getElementById('partnerTitle')?.value || 'Parking Officer';
  const partnerName = document.getElementById('partnerName')?.value.trim() || '---';
  const partnerBadge = document.getElementById('partnerBadge')?.value.trim() || '---';
  const isNoPartner = document.getElementById('noPartnerCheck')?.checked;

  const isPlakasis = document.getElementById('noPlateCheck')?.checked;
  const plate = document.getElementById('respPlate')?.value.trim().toUpperCase() || '---';
  const vinNum = document.getElementById('respVin')?.value.trim().toUpperCase() || '---';
  const model = document.getElementById('respModel')?.value.trim() || '---';
  const color = document.getElementById('respColor')?.value.trim() || '';
  
  let vehicleType = 'taşıt';
  if (vehicleTypeSelected === 'car') vehicleType = 'araç';
  else if (vehicleTypeSelected === 'moto') vehicleType = 'motosiklet';

  const dutyType = document.getElementById('respDutyType')?.value || 'Çekici';
  
  let calculatedDays = selectedPenalCodes.reduce((acc, curr) => acc + (curr.impound || 0), 0);
  const impoundDays = calculatedDays > 0 ? calculatedDays : (document.getElementById('respImpoundDays')?.value || '1');
  
  let rawReason = document.getElementById('respReasons')?.value.trim();
  let formattedReason = formatPenalReasonInput(rawReason);
  
  let reasons = selectedPenalCodes.length > 0 
    ? selectedPenalCodes.map(p => cleanPenalNameForReport(p.name)).join(' ve ') 
    : cleanPenalNameForReport(formattedReason || '418. Hatalı Park');

  let rawHQ = document.getElementById('respImpoundHQ')?.value.trim() || 'PWHQ';
  let cleanHQ = rawHQ.replace(/otoparkına|otoparkina|otoparka|otoparkı/gi, '').trim();
  let formattedHQ = cleanHQ ? `${cleanHQ} otoparkına` : 'PWHQ otoparkına';

  let partnerSentence = "";
  if (!isNoPartner) {
    partnerSentence = ` Ekip partnerim ${partnerBadge} seri numaralı ${partnerTitle} ${partnerName} ile birlikte bölgeye ulaşılarak talep doğrulanmıştır.`;
  }

  let colorPrefix = color ? `${color} renkli ` : '';
  let modelStr = model !== '---' ? `${model} model ` : '';
  
  let vehicleIdentifierStr = "";
  if (isPlakasis) {
    vehicleIdentifierStr = `${colorPrefix}${modelStr}ve ${vinNum} şasi numaralı ${vehicleType}`;
  } else {
    const phoneticPlate = getPhoneticPlate(plate);
    vehicleIdentifierStr = `${colorPrefix}${modelStr}ve ${phoneticPlate} plakalı ${vehicleType}`;
  }

  let text = "";
  const outputArea = document.getElementById('respReportOutput');

  if (isOfficialMode) {
    let persStr = ` Bölgede bulunan ${personBadge} seri numaralı ${rankTitle} ${personName} ile temas kurularak talep doğrulanmıştır.`;

    if (dutyType === 'El Koyma (İmpound)') {
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} ${vehicleIdentifierStr} ${reasons} ihlali nedeniyle yasal işlem kapsamında ${impoundDays} gün süreyle muhafaza altına alınmış olup, ${formattedHQ} çekilmiştir.`;
    } else if (dutyType === 'Hizmet Durdurma') {
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} İlgili mevzuat ve ${reasons} ihlali gereğince ${vehicleIdentifierStr}'ın hizmeti durdurulmuştur.`;
    } else if (dutyType === 'Bakım') {
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} ${vehicleIdentifierStr} üzerinde gerekli teknik bakım ve onarım işlemleri gerçekleştirilmiştir.`;
    } else {
      text = `${street}, ${region} bölgesi için ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${persStr}${partnerSentence} ${vehicleIdentifierStr} ${reasons} ihlali nedeniyle ${formattedHQ} çekilmiştir.`;
    }
  } else {
    if (dutyType === 'El Koyma (İmpound)') {
      text = `${street} (${region}) - ${agency} çağrısı (${responderCode}). ${vehicleIdentifierStr}, ${reasons} sebebiyle ${impoundDays} gün süreyle ${formattedHQ} el konuldu.`;
    } else if (dutyType === 'Hizmet Durdurma') {
      text = `${street} (${region}) - ${agency} çağrısı (${responderCode}). ${vehicleIdentifierStr}, ${reasons} sebebiyle hizmetten men edildi.`;
    } else if (dutyType === 'Bakım') {
      text = `${street} (${region}) - ${agency} çağrısı (${responderCode}). ${vehicleIdentifierStr} bakıma alındı.`;
    } else {
      text = `${street} (${region}) - ${agency} çağrısı (${responderCode}). ${vehicleIdentifierStr}, ${reasons} nedeniyle ${formattedHQ} çekildi.`;
    }
  }
  
  if (outputArea && !outputArea.dataset.manualEdited) {
    outputArea.value = text;
  }
}

function updateAccidentReportOutput() {
  const street = toTitleCase(document.getElementById('accStreet')?.value.trim() || '---');
  const intersection = toTitleCase(document.getElementById('accIntersection')?.value.trim() || '');
  const region = toTitleCase(document.getElementById('accRegion')?.value.trim() || '---');

  const v1Plate = document.getElementById('acc1Plate')?.value.trim().toUpperCase() || '---';
  const v1Model = document.getElementById('acc1ModelColor')?.value.trim() || 'Taşıt';
  const v1Dir = document.getElementById('acc1Direction')?.value || 'Kuzeydoğu';
  const v1Behavior = document.getElementById('acc1ViolationBehavior')?.value.trim() || 'şerit ihlali';

  const v2Plate = document.getElementById('acc2Plate')?.value.trim().toUpperCase() || '';
  const v2Model = document.getElementById('acc2ModelColor')?.value.trim() || '';
  const v2Dir = document.getElementById('acc2Direction')?.value || 'Güney';

  const victimDamage = document.getElementById('accVictimDamage')?.value.trim() || 'hasar';
  const faultyDamage = document.getElementById('accFaultyDamage')?.value.trim() || 'hasar';
  
  const accDetails = document.getElementById('accDetails')?.value.trim() || '';

  const locationStr = intersection ? `${street} / ${intersection} (${region})` : `${street}, ${region}`;

  const vehicle1Str = `${v1Dir} yönünde seyir halinde olan ${v1Plate !== '---' ? `${v1Plate} plakalı ` : ''}${v1Model}`;
  const vehicle2Str = (v2Plate || v2Model)
    ? `${v2Dir} yönünde kurallara uygun şeridinde seyreden ${v2Plate ? `${v2Plate} plakalı ` : ''}${v2Model}`
    : `${v2Dir} yönünde kurallara uygun şeridinde seyreden taşıt`;

  let text = "";
  if (isOfficialMode) {
    text = `${locationStr} konumunda meydana gelen kazada ${vehicle1Str} ${v1Behavior} sebebiyle şerit ihlali yapmıştır. İhlal neticesinde, ${vehicle2Str} ile kaçınılamaz temas gerçekleşmiş ve maddi hasarlı trafik kazası meydana gelmiştir.\n\n`;
    text += `Kaza bölgesinde yapılan incelemelerde; ${vehicle2Str} üzerinde ${victimDamage}, ${vehicle1Str} üzerinde ise ${faultyDamage} tespit edilmiştir.\n\n`;
    
    if (accDetails) {
      text += `Ek Notlar: ${accDetails}\n\n`;
    }

    text += `Kaza bölgesinde gerekli güvenlik tedbirleri alınmış, tarafların ifadesi doğrultusunda trafik kaza tutanağı düzenlenerek işlemler tamamlanmıştır.`;
  } else {
    text = `${locationStr} konumunda ${v1Plate} (${v1Model}), ${v1Behavior} yaparak ${v2Plate || 'diğer'} araca çarpmıştır. Araçlarda ${victimDamage} ve ${faultyDamage} hasar oluşmuş, kaza tutanağı tutulmuştur.`;
    if (accDetails) {
      text += ` Not: ${accDetails}`;
    }
  }

  const accOut = document.getElementById('accReportOutput');
  if (accOut && !accOut.dataset.manualEdited) {
    accOut.value = text;
  }
}

function updatePhoneticDisplay(overridePlate) {
  const display = document.getElementById('phoneticPlateDisplay');
  if (!display) return;
  
  let targetPlate = overridePlate;
  if (typeof targetPlate === 'undefined') {
    const sahaPlate = document.getElementById('sahaPlateInput')?.value.trim();
    const respPlate = document.getElementById('respPlate')?.value.trim();
    targetPlate = sahaPlate || respPlate || '';
  }

  if (!targetPlate || targetPlate.toUpperCase() === 'PLAKASIZ' || targetPlate === '---') {
    display.textContent = '---';
    return;
  }
  const phonetic = getPhoneticPlate(targetPlate);
  display.textContent = phonetic;
}

function updateShiftStatsDisplay() {
  const statCount = document.getElementById('statCount');
  const statFine = document.getElementById('statFine');
  if (statCount) statCount.textContent = sessionStats.count;
  if (statFine) statFine.textContent = `$${sessionStats.fine.toLocaleString()}`;
}

// BİREBİR YENİ EMOTE LİSTELERİNE GÖRE HAZIRLANAN OTOMATİK EMOTE MOTORU (id="9k3m7p")
function getEmoteText(type) {
  const sahaPlate = document.getElementById('sahaPlateInput')?.value.trim().toUpperCase();
  const respPlate = document.getElementById('respPlate')?.value.trim().toUpperCase();
  const plate = sahaPlate || respPlate || 'PLAKASIZ';
  
  const isMoto = vehicleTypeSelected === 'moto';

  switch(type) {
    // HTW CİHAZI VE GENEL EMOTELER
    case 'htw_check': 
      return `${htwCommandPrefix} belindeki kılıftan HTW el terminalini çıkarır, ekranını aktif ederek ${plate} plakalı taşıta ait geçmiş ceza kayıtlarını veritabanından sorgular.`;
    case 'htw_ticket': 
      return `${htwCommandPrefix} HTW cihazı üzerindeki entegre termal yazıcıdan çıkan ceza makbuzunu ve dökümü dikkatlice koparır, sarı ceza zarfının içerisine yerleştirip ağzını kapatır.`;
    case 'envelope_place': 
      return isMoto 
        ? `${htwCommandPrefix} elindeki sarı ceza zarfını motosikletin gidon kısmına dikkatlice sıkıştırarak sabitler.` 
        : `${htwCommandPrefix} aracın ön tarafına adımlayarak cam sileceğini hafifçe kaldırır ve sarı ceza zarfını sileceğin altına sıkıştırıp sabitler.`;

    // ================= ARAÇ YÜKLEME ÖNDEN / ARKADAN =================
    case 'car_step_1':
      return `${commandPrefix} kapaklı ekipman bölümünü açar, kalın koruyucu iş eldivenlerini çıkarır ve ellerine takar.`;
    case 'car_step_2':
      return pullDirection === 'front'
        ? `${commandPrefix} aracın ön tamponuna doğru eğilir, çekme halkası kapağına bastırarak kapağı çıkarır. Çekme halkasını kasadan alır, yuvasına yerleştirip saat yönünde çevirerek sabitler.`
        : `${commandPrefix} aracın arka tamponuna doğru eğilir, çekme halkası kapağına bastırarak kapağı çıkarır. Çekme halkasını kasadan alır, yuvasına yerleştirip saat yönünde çevirerek sabitler.`;
    case 'car_step_3':
      return `${commandPrefix} çekicinin arka kısmına yürür, çekme halatındaki çelik kancayı eline alır. Çelik kancayı çekme halkasına takar, emniyet mandalını kapatarak bağlantıyı güvene alır.`;
    case 'car_step_4':
      return pullDirection === 'front'
        ? `${commandPrefix} kaydırma takozlarını kasadan alıp ön tekerleklerin altına yerleştirir, sağlam oturduğunu kontrol eder ardından çekiciye adımlar.`
        : `${commandPrefix} kaydırma takozlarını kasadan alıp arka tekerleklerin altına yerleştirir, sağlam oturduğunu kontrol eder ardından çekiciye adımlar.`;
    case 'car_step_5':
      return `${commandPrefix} çekme motorunu çalıştırır, aracı kontrollü şekilde çekici platformuna alır. Aracın platform üzerindeki konumunu kontrol edip hizasını düzeltir.`;
    case 'car_step_6':
      return `${commandPrefix} gergi kayışlarını kapaklı dolabın içinden alır, ön jantların arasından geçirip kayışları sıkar.`;
    case 'car_step_7':
      return `${commandPrefix} arka jantların arasından geçirip, kayışların gerginliğini eliyle son kez kontrol eder.`;
    case 'car_step_8':
      return `/do Araç çekici platformuna güvenli şekilde sabitlenmiştir.`;

    // ================= MOTOR YÜKLEME ÖN / ARKA =================
    case 'moto_step_1':
      return `${commandPrefix} kapaklı ekipman bölümünü açar, kalın koruyucu iş eldivenlerini çıkarır ve ellerine takar.`;
    case 'moto_step_2':
      return pullDirection === 'front'
        ? `${commandPrefix} motorun ön kısmına doğru eğilir. Ön tekerin hizasını kontrol ederek şase üzerindeki uygun çekme noktasını belirler, gidonun düz konumda olduğundan emin olur.`
        : `${commandPrefix} motorun arka kısmına doğru eğilir. Arka tekerin hizasını kontrol ederek şase üzerindeki uygun çekme noktasını belirler, motorun dik konumda olduğundan emin olur.`;
    case 'moto_step_3':
      return `${commandPrefix} motoru dik konumda tutmak için yan sehpayı kapatır. Çekicinin arka kısmına yürüyerek çekme halatını ve yükleme rampasını hazırlar.`;
    case 'moto_step_4':
      return pullDirection === 'front'
        ? `${commandPrefix} çelik çekme kancasını motorun şasesindeki uygun çekme noktasına takar, emniyet mandalını kapatarak bağlantıyı güvene alır. Yükleme rampasını platforma yerleştirir.`
        : `${commandPrefix} çelik çekme kancasını motorun şasesindeki uygun arka çekme noktasına takar, emniyet mandalını kapatarak bağlantıyı güvene alır. Yükleme rampasını platforma yerleştirir.`;
    case 'moto_step_5':
      return pullDirection === 'front'
        ? `${commandPrefix} çekme motorunu çalıştırır, motosikleti kontrollü şekilde platforma çeker. Motosiklet platforma çıktığında ön tekeri teker yuvasına oturtarak hizasını kontrol eder.`
        : `${commandPrefix} çekme motorunu çalıştırır, motosikleti kontrollü şekilde platforma çeker. Motosiklet platforma çıktığında arka tekerin konumunu kontrol ederek hizasını düzeltir.`;
    case 'moto_step_6':
      return `${commandPrefix} gergi kayışlarını kapaklı dolabın içinden alır, ön amarotisöre çapraz şekilde bağlayıp kayışları sıkar.`;
    case 'moto_step_7':
      return `${commandPrefix} arka şaseye gergi kayışlarını bağlayıp sıkar, motorun dik ve dengeli durduğunu kontrol eder.`;
    case 'moto_step_8':
      return `/do Motor çekici platformuna güvenli ve dengeli şekilde sabitlenmiştir.`;

    // ================= İNDİRME / İMPOUND ADIMLARI =================
    case 'unload_step_1':
      return `${commandPrefix} aracın tekerleklerindeki gergi kayışlarını gevşetir. Kayışları dikkatlice söker.`;
    case 'unload_step_2':
      return `${commandPrefix} çekme motorunun kumandasını eline alır. Aracı yavaşça çekici platformundan aşağı indirir ve kancasını söker.`;

    default:
      return '';
  }
}

function saveResponderRecord() {
  const isPlakasis = document.getElementById('noPlateCheck')?.checked;
  const plate = document.getElementById('respPlate')?.value.toUpperCase() || 'PLAKASIZ';
  const vin = document.getElementById('respVin')?.value.toUpperCase();
  const model = document.getElementById('respModel')?.value || 'Bilinmiyor';
  
  const record = {
    id: Date.now(),
    plate: isPlakasis ? `VIN: ${vin}` : plate,
    model: model,
    duty: 'Responder Çağrısı',
    agency: document.querySelector('input[name="agency"]:checked')?.value || 'LSPD',
    region: document.getElementById('region')?.value || '',
    report: document.getElementById('respReportOutput')?.value || ''
  };
  records.unshift(record);
  localStorage.setItem('pe_records', JSON.stringify(records));
  renderRecordsTable();
  playRadioBeepSound();
  showToastNotification('Responder kaydı başarıyla kaydedildi!');
}

function saveAccidentRecord() {
  const plate = document.getElementById('acc1Plate')?.value.toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('acc1ModelColor')?.value || 'Bilinmiyor';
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
  showToastNotification('Kaza kaydı başarıyla kaydedildi!');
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

function showToastNotification(msg) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2000);
  }
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    playRadioBeepSound();
    showToastNotification("Metin Kopyalandı");
    startAutoResetTimer(); 
  });
}

// KLAVYE KISAYOLLARI DİNLEYİCİSİ (HOTKEYS)
document.addEventListener('keydown', (e) => {
  if (e.altKey) {
    if (e.key.toLowerCase() === 'c') {
      e.preventDefault();
      const activeMod = document.querySelector('.mod-content.active')?.id;
      if (activeMod === 'mod-responder') {
        const text = document.getElementById('respReportOutput')?.value;
        if (text) copyToClipboard(text);
      } else if (activeMod === 'mod-accident') {
        const text = document.getElementById('accReportOutput')?.value;
        if (text) copyToClipboard(text);
      }
    }
    else if (e.key.toLowerCase() === 'v') {
      e.preventDefault();
      document.getElementById('btnCopyVfine')?.click();
    }
    else if (['1', '2', '3', '4', '5'].includes(e.key)) {
      e.preventDefault();
      const radioBtns = ['btnRadioDispatch', 'btnRadioArrivalAndStart', 'btnRadioFlatbedFinish', 'btnRadioPwhqArrived', 'btnRadioBackToPatrol'];
      const targetBtn = document.getElementById(radioBtns[parseInt(e.key) - 1]);
      if (targetBtn) targetBtn.click();
    }
  }
});