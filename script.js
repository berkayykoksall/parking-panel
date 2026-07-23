// GÜVENLİK VE F12 ENGELEME
document.addEventListener('contextmenu', event => event.preventDefault());

document.onkeydown = function (e) {
  if (e.keyCode == 123) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
  if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
  if (e.ctrlKey && e.keyCode == 'S'.charCodeAt(0)) return false;
};

// LAPD / NATO FONETİK SÖZLÜĞÜ
const LAPD_PHONETIC = {
  'A': 'Adam', 'B': 'Boy', 'C': 'Charles', 'D': 'David', 'E': 'Edward',
  'F': 'Frank', 'G': 'George', 'H': 'Henry', 'I': 'Ida', 'J': 'John',
  'K': 'King', 'L': 'Lincoln', 'M': 'Mary', 'N': 'Nora', 'O': 'Ocean',
  'P': 'Paul', 'Q': 'Queen', 'R': 'Robert', 'S': 'Sam', 'T': 'Tom',
  'U': 'Union', 'V': 'Victor', 'W': 'William', 'X': 'X-Ray', 'Y': 'Young',
  'Z': 'Zebra',
  '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
  '5': '5', '6': '6', '7': '7', '8': '8', '9': '9'
};

// SAN ANDREAS CEZA KANUNU LİSTESİ
const SAN_ANDREAS_PENAL_CODES = [
  { code: 'IC 418-1', name: 'IC 418. Hatalı Park (1. İhlal - $1,000)', fine: 1000, impound: 1, rawName: 'IC 418. Hatalı Park' },
  { code: 'IC 418-2', name: 'IC 418. Hatalı Park (2. İhlal - $2,500)', fine: 2500, impound: 1, rawName: 'IC 418. Hatalı Park' },
  { code: 'IC 418-3', name: 'IC 418. Hatalı Park (3.+ İhlal - $5,000)', fine: 5000, impound: 1, rawName: 'IC 418. Hatalı Park' },
  { code: 'IC 407-a', name: 'IC 407. Sigortasız Taşıt (a) Sürüş - $5,000', fine: 5000, impound: 1, rawName: 'IC 407. Sigortasız Taşıt' },
  { code: 'IC 407-b', name: 'IC 407. Sigortasız Taşıt (b) Park - $5,000', fine: 5000, impound: 1, rawName: 'IC 407. Sigortasız Taşıt' },
  { code: 'IC 406-a', name: 'IC 406. Kayıtsız Taşıt (a) Sürüş - $5,000', fine: 5000, impound: 1, rawName: 'IC 406. Kayıtsız Taşıt' },
  { code: 'IC 406-b', name: 'IC 406. Kayıtsız Taşıt (b) Park - $5,000', fine: 5000, impound: 1, rawName: 'IC 406. Kayıtsız Taşıt' },
  { code: 'IC 101-1', name: 'IC 101. Vergi Kaçakçılığı (1. İhlal - $5,000)', fine: 5000, impound: 0, rawName: 'IC 101. Vergi Kaçakçılığı' },
  { code: 'IC 101-2', name: 'IC 101. Vergi Kaçakçılığı (2. İhlal - $10,000)', fine: 10000, impound: 0, rawName: 'IC 101. Vergi Kaçakçılığı' },
  { code: 'IC 101-3', name: 'IC 101. Vergi Kaçakçılığı (3.+ İhlal - $15,000)', fine: 15000, impound: 0, rawName: 'IC 101. Vergi Kaçakçılığı' },
  { code: 'IC 401', name: 'IC 401. Ehliyetsiz Araç Kullanma - $2,500', fine: 2500, impound: 1, rawName: 'IC 401. Ehliyetsiz Araç Kullanma' },
  { code: 'IC 402', name: 'IC 402. Askıya Alınmış Ehliyetle Sürüş - $5,000', fine: 5000, impound: 2, rawName: 'IC 402. Askıya Alınmış Ehliyetle Sürüş' },
  { code: 'IC 403', name: 'IC 403. Sürücü Lisansı İbraz Etmemek - $1,000', fine: 1000, impound: 0, rawName: 'IC 403. Sürücü Lisansı İbraz Etmemek' },
  { code: 'IC 404', name: 'IC 404. Taşıt Tescil Belgesi İbraz Etmemek - $1,000', fine: 1000, impound: 0, rawName: 'IC 404. Taşıt Tescil Belgesi İbraz Etmemek' },
  { code: 'IC 405', name: 'IC 405. Taşıt Sigorta Belgesi İbraz Etmemek - $1,000', fine: 1000, impound: 0, rawName: 'IC 405. Taşıt Sigorta Belgesi İbraz Etmemek' },
  { code: 'IC 410', name: 'IC 410. Hız İhlali - $2,500', fine: 2500, impound: 0, rawName: 'IC 410. Hız İhlali' },
  { code: 'IC 411', name: 'IC 411. Aşırı Hız İhlali - $8,000', fine: 8000, impound: 0, rawName: 'IC 411. Aşırı Hız İhlali' },
  { code: 'IC 115', name: 'IC 115. Kolluk Kuvvetlerinden Kaçmak - $5,000', fine: 5000, impound: 7, rawName: 'IC 115. Kolluk Kuvvetlerinden Kaçmak' },
  { code: 'IC 419', name: 'IC 419. Dikkatsiz Sürüş - $5,000', fine: 5000, impound: 3, rawName: 'IC 419. Dikkatsiz Sürüş' },
  { code: 'IC 420', name: 'IC 420. Araç Tehlikesi - $10,000', fine: 10000, impound: 3, rawName: 'IC 420. Araç Tehlikesi' }
];

let vehicleModels = JSON.parse(localStorage.getItem('pe_models_custom')) || ['Pfister Comet S2 Cabrio', 'Vapid Stanier', 'Bravado Buffalo', 'Grotti Carbonizzare'];
let violationsList = JSON.parse(localStorage.getItem('pe_violations_custom')) || [];
let selectedViolations = [];
let selectedPenalCodes = [];
let records = JSON.parse(localStorage.getItem('pe_records')) || [];
let isManualEdited = false;
let isMotorcycle = false;
let commandPrefix = '/me';
let autoReasonTag = '';
let reportMode = 'official';

function playRadioBeepSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(1200, ctx.currentTime);
    gain1.gain.setValueAtTime(0.04, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.08);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(850, ctx.currentTime + 0.02);
    gain2.gain.setValueAtTime(0.03, ctx.currentTime + 0.02);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime + 0.02);
    osc2.stop(ctx.currentTime + 0.07);
  } catch (e) {}
}

document.addEventListener('DOMContentLoaded', () => {
  renderDataLists();
  renderPenalCodeDatalist();
  setupEventListeners();
  setupHotkeys();
  setupTabs();
  syncIncidentReasonWithTags();
  updateFormOutput();
  renderRecordsTable();
});

function setupHotkeys() {
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    if (e.altKey) {
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        const reportOutput = document.getElementById('reportOutput');
        if (reportOutput) copyToClipboard(reportOutput.value);
      } else if (e.key === '1') {
        e.preventDefault();
        copyToClipboard(`PWHQ otoparkına yönelip çekici talebine yöneliyor. Üniteyi çağrılara kapalı gösterin.`);
      } else if (e.key === '2') {
        e.preventDefault();
        copyToClipboard(`Çekici talebi konumuna ulaşıldı, araç dışı bildiriyor. İlgili aracın yükleme işlemlerine başlıyor.`);
      } else if (e.key === '3') {
        e.preventDefault();
        copyToClipboard(`Araç çekim işlemleri tamamlandı. PWHQ'e yönelim sağlıyor.`);
      } else if (e.key === '4') {
        e.preventDefault();
        copyToClipboard(`PWHQ otoparkına varış sağlandı. Araç indirme işlemleri için araç dışı.`);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        document.getElementById('vehiclePlate')?.focus();
      }
    }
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

  const violationDatalist = document.getElementById('violationDataList');
  if (violationDatalist) {
    violationDatalist.innerHTML = '';
    violationsList.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v;
      violationDatalist.appendChild(opt);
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

function syncIncidentReasonWithTags() {
  const reasonSelect = document.getElementById('incidentReasonSelect');
  if (!reasonSelect) return;

  const val = reasonSelect.value;
  let newTag = '';

  if (val === 'ic418') newTag = 'IC 418. Hatalı Park';
  else if (val === 'ic407') newTag = 'IC 407. Sigortasız Taşıt';
  else if (val === 'ic406') newTag = 'IC 406. Kayıtsız Taşıt';
  else if (val === 'accident') newTag = 'Trafik Kazası Hasarı';

  if (autoReasonTag && selectedViolations.includes(autoReasonTag)) {
    selectedViolations = selectedViolations.filter(t => t !== autoReasonTag);
  }

  if (newTag && !selectedViolations.includes(newTag)) {
    selectedViolations.unshift(newTag);
    autoReasonTag = newTag;
  } else {
    autoReasonTag = '';
  }

  renderTags();
}

function setupEventListeners() {
  // TEK TIKLA SADECE PLAKAYI KOPYALA (ÖNERİ 3)
  const btnCopyPlateOnly = document.getElementById('btnCopyPlateOnly');
  if (btnCopyPlateOnly) {
    btnCopyPlateOnly.addEventListener('click', () => {
      const plateInputVal = document.getElementById('vehiclePlate')?.value.trim();
      if (plateInputVal) copyToClipboard(plateInputVal.toUpperCase());
    });
  }

  // MODEL HAFIZASINI TEMİZLEME (ÖNERİ 2)
  const clearModelsBtn = document.getElementById('clearModelsBtn');
  if (clearModelsBtn) {
    clearModelsBtn.addEventListener('click', () => {
      if (confirm('Açılır listedeki tüm özel kaydedilen araç modelleri temizlensin mi?')) {
        vehicleModels = ['Pfister Comet S2 Cabrio', 'Vapid Stanier', 'Bravado Buffalo'];
        localStorage.setItem('pe_models_custom', JSON.stringify(vehicleModels));
        renderDataLists();
        playRadioBeepSound();
      }
    });
  }

  // SON KAYDI FORMA GERİ YÜKLE (ÖNERİ 1)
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
      } else {
        alert('Henüz geçmişte kaydedilmiş bir rapor yok.');
      }
    });
  }

  const btnOfficial = document.getElementById('btnModeOfficial');
  const btnShort = document.getElementById('btnModeShort');

  if (btnOfficial && btnShort) {
    btnOfficial.addEventListener('click', () => {
      reportMode = 'official';
      btnOfficial.classList.add('active');
      btnShort.classList.remove('active');
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });

    btnShort.addEventListener('click', () => {
      reportMode = 'short';
      btnShort.classList.add('active');
      btnOfficial.classList.remove('active');
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });
  }

  const modelInput = document.getElementById('vehicleModelInput');
  if (modelInput) {
    modelInput.addEventListener('change', (e) => {
      const val = e.target.value.trim();
      if (val && !vehicleModels.includes(val)) {
        vehicleModels.push(val);
        localStorage.setItem('pe_models_custom', JSON.stringify(vehicleModels));
        renderDataLists();
      }
    });
  }

  const plateInput = document.getElementById('vehiclePlate');
  if (plateInput) {
    plateInput.addEventListener('input', (e) => {
      const inputVal = e.target.value.trim().toUpperCase();
      if (inputVal.length >= 3) {
        const found = records.find(r => r.plate.toUpperCase() === inputVal);
        if (found && found.model && found.model !== 'Bilinmiyor') {
          const modelInputEl = document.getElementById('vehicleModelInput');
          if (modelInputEl && !modelInputEl.value) {
            modelInputEl.value = found.model;
          }
        }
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

  const incidentReasonSelect = document.getElementById('incidentReasonSelect');
  if (incidentReasonSelect) {
    incidentReasonSelect.addEventListener('change', () => {
      syncIncidentReasonWithTags();
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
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

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      playRadioBeepSound();
    });
  }

  const noPlateCheck = document.getElementById('noPlateCheck');
  if (noPlateCheck) {
    noPlateCheck.addEventListener('change', (e) => {
      const plateInputEl = document.getElementById('vehiclePlate');
      if (plateInputEl) {
        if (e.target.checked) {
          plateInputEl.value = '';
          plateInputEl.disabled = true;
          plateInputEl.placeholder = 'PLAKASI YOK';
        } else {
          plateInputEl.disabled = false;
          plateInputEl.placeholder = 'Örn: MGO989';
        }
      }
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });
  }

  setupRadioGroup('dutyTypeGroup');
  setupRadioGroup('agencyGroup');

  const saveModelBtn = document.getElementById('saveModelBtn');
  if (saveModelBtn) {
    saveModelBtn.addEventListener('click', () => {
      const input = document.getElementById('vehicleModelInput');
      const val = input ? input.value.trim() : '';
      if (val && !vehicleModels.includes(val)) {
        vehicleModels.push(val);
        localStorage.setItem('pe_models_custom', JSON.stringify(vehicleModels));
        renderDataLists();
        playRadioBeepSound();
      }
    });
  }

  const addViolationBtn = document.getElementById('addViolationBtn');
  if (addViolationBtn) {
    addViolationBtn.addEventListener('click', () => {
      const input = document.getElementById('violationInput');
      const val = input ? input.value.trim() : '';
      if (val) {
        if (!violationsList.includes(val)) {
          violationsList.push(val);
          localStorage.setItem('pe_violations_custom', JSON.stringify(violationsList));
          renderDataLists();
        }
        if (!selectedViolations.includes(val)) {
          selectedViolations.push(val);
          renderTags();
          isManualEdited = false;
          updateFormOutput();
        }
        if (input) input.value = '';
        playRadioBeepSound();
      }
    });
  }

  const addPenalCodeBtn = document.getElementById('addPenalCodeBtn');
  if (addPenalCodeBtn) {
    addPenalCodeBtn.addEventListener('click', () => {
      const input = document.getElementById('penalCodeSearchInput');
      const val = input ? input.value.trim() : '';
      addPenalByName(val);
      if (input) input.value = '';
      playRadioBeepSound();
    });
  }

  const btnCopyVfine = document.getElementById('btnCopyVfine');
  if (btnCopyVfine) {
    btnCopyVfine.addEventListener('click', () => {
      const totalFine = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
      const names = selectedPenalCodes.map(p => p.rawName || p.name).join(' | ');
      if (selectedPenalCodes.length > 0) {
        copyToClipboard(`/vfine ${totalFine} ${names}`);
      } else {
        copyToClipboard(`/vfine 1000 IC 418. Hatalı Park`);
      }
    });
  }

  const btnCopyTicketText = document.getElementById('btnCopyTicketText');
  if (btnCopyTicketText) {
    btnCopyTicketText.addEventListener('click', () => {
      const noPlate = document.getElementById('noPlateCheck');
      const isNoPlate = noPlate ? noPlate.checked : false;
      const plateVal = document.getElementById('vehiclePlate')?.value.trim() || 'XX-XX';
      const plate = isNoPlate ? 'PLAKASIZ' : plateVal;
      const totalFine = selectedPenalCodes.reduce((acc, curr) => acc + curr.fine, 0);
      const names = selectedPenalCodes.map(p => p.rawName || p.name).join(', ');
      copyToClipboard(`[CEZA BİLETİ] Plaka: ${plate} | İşlenen İhlaller: ${names || 'IC 418. Hatalı Park'} | Toplam Tutar: $${totalFine}`);
    });
  }

  document.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', () => {
      isManualEdited = false;
      updateFormOutput();
    });
    el.addEventListener('change', () => {
      isManualEdited = false;
      updateFormOutput();
    });
  });

  const reportOutput = document.getElementById('reportOutput');
  if (reportOutput) {
    reportOutput.addEventListener('input', () => {
      isManualEdited = true;
    });
  }

  const copyReportBtn = document.getElementById('copyReportBtn');
  if (copyReportBtn) {
    copyReportBtn.addEventListener('click', () => {
      if (reportOutput) copyToClipboard(reportOutput.value);
    });
  }

  const saveRecordBtn = document.getElementById('saveRecordBtn');
  if (saveRecordBtn) {
    saveRecordBtn.addEventListener('click', saveRecord);
  }

  const searchRecordInput = document.getElementById('searchRecordInput');
  if (searchRecordInput) {
    searchRecordInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      renderRecordsTable(query);
    });
  }

  // RESMİ EVRAK BASTIR
  const printReportBtn = document.getElementById('printReportBtn');
  if (printReportBtn) {
    printReportBtn.addEventListener('click', () => {
      const reportText = document.getElementById('reportOutput')?.value || '';
      const now = new Date();
      const formattedDate = now.toLocaleDateString('tr-TR');
      const formattedTime = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      const randomRefCode = 'LS-PEB-' + Math.floor(100000 + Math.random() * 900000);

      const printWindow = window.open('', '_blank');
      printWindow.document.write(`
        <html>
          <head>
            <title>OFFICIAL INCIDENT REPORT - LOS SANTOS CITY GOVERNMENT</title>
            <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Great+Vibes&family=Merriweather:wght@300;400;700&display=swap" rel="stylesheet">
            <style>
              @page { size: A4 portrait; margin: 12mm; }
              * { box-sizing: border-box; }
              body {
                font-family: 'Merriweather', 'Times New Roman', serif;
                padding: 0;
                margin: 0;
                color: #0f172a;
                background-color: #fff;
              }
              .document-border {
                border: 3px double #0f172a;
                padding: 30px;
                min-height: 95vh;
                position: relative;
                background: #fff;
              }
              .watermark-svg {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 320px;
                height: 320px;
                opacity: 0.05;
                pointer-events: none;
                z-index: 0;
              }
              .header {
                text-align: center;
                border-bottom: 2px solid #0f172a;
                padding-bottom: 16px;
                margin-bottom: 20px;
                position: relative;
                z-index: 1;
              }
              .header-badge {
                width: 65px;
                height: 65px;
                margin: 0 auto 10px auto;
              }
              .header h1 {
                margin: 0;
                font-size: 16pt;
                font-family: 'Cinzel', serif;
                letter-spacing: 2px;
                color: #0f172a;
                text-transform: uppercase;
              }
              .header h2 {
                margin: 4px 0 0 0;
                font-size: 10.5pt;
                font-family: 'Merriweather', serif;
                font-weight: 700;
                color: #334155;
              }
              .header p {
                margin: 3px 0 0 0;
                font-size: 8.5pt;
                font-weight: 700;
                color: #64748b;
                letter-spacing: 1.5px;
              }
              .meta-bar {
                display: flex;
                justify-content: space-between;
                font-size: 9pt;
                color: #475569;
                border-bottom: 1px solid #e2e8f0;
                padding-bottom: 8px;
                margin-bottom: 24px;
                position: relative;
                z-index: 1;
              }
              .content {
                font-size: 11pt;
                line-height: 1.8;
                text-align: justify;
                min-height: 250px;
                position: relative;
                z-index: 1;
                color: #1e293b;
              }
              .signature-section {
                margin-top: 50px;
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                position: relative;
                z-index: 1;
              }
              .seal-stamp {
                border: 2px solid #1e3a8a;
                padding: 10px 16px;
                border-radius: 8px;
                text-align: center;
                color: #1e3a8a;
                font-size: 8pt;
                font-weight: bold;
                letter-spacing: 1px;
                background: rgba(30, 58, 138, 0.03);
                box-shadow: inset 0 0 0 1px #1e3a8a;
              }
              .digital-sig-box {
                text-align: right;
              }
              .digital-sig-box .sig-title {
                font-size: 8pt;
                font-weight: bold;
                color: #64748b;
                text-transform: uppercase;
                letter-spacing: 0.5px;
              }
              .digital-sig-box .sig-font {
                font-family: 'Great Vibes', cursive;
                font-size: 24pt;
                color: #0f172a;
                margin: 2px 0;
              }
              .digital-sig-box .sig-status {
                font-size: 8pt;
                color: #16a34a;
                font-weight: bold;
              }
              .footer-note {
                position: absolute;
                bottom: 15px;
                left: 30px;
                right: 30px;
                text-align: center;
                font-size: 7.5pt;
                color: #94a3b8;
                border-top: 1px solid #e2e8f0;
                padding-top: 8px;
              }
            </style>
          </head>
          <body>
            <div class="document-border">
              <svg class="watermark-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="90" fill="none" stroke="#0f172a" stroke-width="4"/>
                <circle cx="100" cy="100" r="80" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4 2"/>
                <polygon points="100,25 108,45 130,45 112,58 118,80 100,66 82,80 88,58 70,45 92,45" fill="#0f172a"/>
                <text x="100" y="115" font-family="'Cinzel', serif" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">LOS SANTOS</text>
                <text x="100" y="130" font-family="'Cinzel', serif" font-size="9" text-anchor="middle" fill="#0f172a">CITY SEAL • 1781</text>
              </svg>

              <div class="header">
                <div class="header-badge">
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="45" fill="#1e3a8a"/>
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#fff" stroke-width="2"/>
                    <polygon points="50,20 54,35 68,35 56,44 60,58 50,49 40,58 44,44 32,35 46,35" fill="#fbbf24"/>
                    <text x="50" y="72" font-family="Arial" font-size="9" font-weight="bold" text-anchor="middle" fill="#fff">PEB</text>
                  </svg>
                </div>
                <h1>LOS SANTOS CITY GOVERNMENT</h1>
                <h2>DEPARTMENT OF PUBLIC WORKS — PARKING ENFORCEMENT BUREAU</h2>
                <p>OFFICIAL INCIDENT REPORT & INCIDENT RECORD</p>
              </div>

              <div class="meta-bar">
                <div><strong>Evrak Referans Kodu:</strong> ${randomRefCode}</div>
                <div><strong>Tarih / Saat:</strong> ${formattedDate} - ${formattedTime}</div>
              </div>

              <div class="content">
                <p>${reportText}</p>
              </div>

              <div class="signature-section">
                <div class="seal-stamp">
                  <div>OFFICIAL GOVERNMENT RECORD</div>
                  <div style="font-size: 7.5pt; margin-top:2px;">ELECTRONICALLY VERIFIED</div>
                  <div style="font-size: 6.5pt; opacity:0.8; margin-top:1px;">CITY OF LOS SANTOS</div>
                </div>

                <div class="digital-sig-box">
                  <div class="sig-title">Elektronik Olarak İmzalanmış ve Onaylanmıştır</div>
                  <div class="sig-font">City of Los Santos</div>
                  <div class="sig-status">✓ DIGITAL SIGNATURE VERIFIED</div>
                </div>
              </div>

              <div class="footer-note">
                This document is an officially generated digital record of the Los Santos City Government - Department of Public Works. Confidential & Official Public Record.
              </div>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => { printWindow.print(); }, 400);
    });
  }

  const resetFormBtn = document.getElementById('resetFormBtn');
  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      document.querySelectorAll('input[type="text"]').forEach(i => i.value = '');
      const holdDays = document.getElementById('holdDays');
      if (holdDays) holdDays.value = '1';
      const partnerTitle = document.getElementById('partnerTitle');
      if (partnerTitle) partnerTitle.value = '';
      
      const noPlateCheck = document.getElementById('noPlateCheck');
      if (noPlateCheck) noPlateCheck.checked = false;
      
      const noPartnerCheck = document.getElementById('noPartnerCheck');
      if (noPartnerCheck) noPartnerCheck.checked = false;

      const vehiclePlate = document.getElementById('vehiclePlate');
      if (vehiclePlate) vehiclePlate.disabled = false;

      if (partnerTitle) partnerTitle.disabled = false;
      const partnerName = document.getElementById('partnerName');
      if (partnerName) partnerName.disabled = false;
      const partnerBadge = document.getElementById('partnerBadge');
      if (partnerBadge) partnerBadge.disabled = false;

      selectedViolations = [];
      selectedPenalCodes = [];
      autoReasonTag = '';
      renderTags();
      renderPenalCodeTags();
      calculateFines();
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });
  }

  // TELSİZ BİLDİRİM ANONSLARI
  const btnRadioDispatch = document.getElementById('btnRadioDispatch');
  if (btnRadioDispatch) {
    btnRadioDispatch.addEventListener('click', () => {
      copyToClipboard(`PWHQ otoparkına yönelip çekici talebine yöneliyor. Üniteyi çağrılara kapalı gösterin.`);
    });
  }

  const btnRadioArrivalAndStart = document.getElementById('btnRadioArrivalAndStart');
  if (btnRadioArrivalAndStart) {
    btnRadioArrivalAndStart.addEventListener('click', () => {
      copyToClipboard(`Çekici talebi konumuna ulaşıldı, araç dışı bildiriyor. İlgili aracın yükleme işlemlerine başlıyor.`);
    });
  }

  const btnRadioFlatbedFinish = document.getElementById('btnRadioFlatbedFinish');
  if (btnRadioFlatbedFinish) {
    btnRadioFlatbedFinish.addEventListener('click', () => {
      copyToClipboard(`Araç çekim işlemleri tamamlandı. PWHQ'e yönelim sağlıyor.`);
    });
  }

  const btnRadioPwhqArrived = document.getElementById('btnRadioPwhqArrived');
  if (btnRadioPwhqArrived) {
    btnRadioPwhqArrived.addEventListener('click', () => {
      copyToClipboard(`PWHQ otoparkına varış sağlandı. Araç indirme işlemleri için araç dışı.`);
    });
  }

  document.querySelectorAll('.btn-emote').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const type = e.target.getAttribute('data-action');
      const rawEmote = getEmoteText(type);
      if (rawEmote) {
        copyToClipboard(`${commandPrefix} ${rawEmote}`);
      }
    });
  });
}

function addQuickPenal(nameVal) {
  addPenalByName(nameVal);
  playRadioBeepSound();
}

function addPenalByName(val) {
  if (!val) return;
  const found = SAN_ANDREAS_PENAL_CODES.find(p => p.name.toLowerCase() === val.toLowerCase() || p.code.toLowerCase() === val.toLowerCase());

  if (found) {
    if (!selectedPenalCodes.some(p => p.code === found.code)) {
      selectedPenalCodes.push(found);
      renderPenalCodeTags();
      calculateFines();
      
      const violationName = found.rawName || found.name;
      if (!selectedViolations.includes(violationName)) {
        selectedViolations.push(violationName);
        renderTags();
        isManualEdited = false;
        updateFormOutput();
      }
    }
  } else {
    const customCode = { code: 'Özel', name: val, fine: 1000, impound: 1, rawName: val };
    selectedPenalCodes.push(customCode);
    renderPenalCodeTags();
    calculateFines();
  }
}

function setupRadioGroup(groupId) {
  const container = document.getElementById(groupId);
  if (!container) return;
  container.querySelectorAll('label').forEach(label => {
    label.addEventListener('click', () => {
      container.querySelectorAll('label').forEach(l => l.classList.remove('active'));
      label.classList.add('active');
      const radio = label.querySelector('input');
      if (radio) radio.checked = true;
      isManualEdited = false;
      updateFormOutput();
      playRadioBeepSound();
    });
  });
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
  if (tagText === autoReasonTag) autoReasonTag = '';
  selectedViolations = selectedViolations.filter(t => t !== tagText);
  renderTags();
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

  if (maxImpound > 0 && !isManualEdited) {
    const holdDays = document.getElementById('holdDays');
    if (holdDays) holdDays.value = maxImpound;
    updateFormOutput();
  }
}

// VİRGÜLLÜ FONETİK PLAKA MOTORU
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

// DİNAMİK DİL ŞABLONLU RAPOR MOTORU
function updateFormOutput() {
  if (isManualEdited) return;

  const street = document.getElementById('street')?.value.trim() || '';
  const region = document.getElementById('region')?.value.trim() || '';
  const agency = document.querySelector('input[name="agency"]:checked')?.value || 'LSSD';
  const responderCode = document.getElementById('responderCode')?.value.trim() || '';

  // 1. Konum Cümlesi
  let locationStr = '';
  if (street && region) locationStr = `${street}, ${region} bölgesi için`;
  else if (region) locationStr = `${region} bölgesi için`;
  else if (street) locationStr = `${street} bölgesi için`;
  else locationStr = `Bölge için`;

  // 2. İrtibat Memuru
  const contactBadge = document.getElementById('contactOfficerBadge')?.value.trim() || '';
  const contactName = document.getElementById('contactOfficerName')?.value.trim() || '';
  const contactTitle = (agency === 'LSSD') ? 'Deputy' : 'Officer';
  let contactStr = '';
  if (contactBadge && contactName) {
    contactStr = ` Bölgede bulunan ${contactBadge} seri numaralı ${contactTitle} ${contactName} ile temas kurularak talep doğrulanmıştır.`;
  } else if (contactName) {
    contactStr = ` Bölgede bulunan ${contactTitle} ${contactName} ile temas kurularak talep doğrulanmıştır.`;
  }

  // 3. Partner Bilgileri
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

  // 4. Taşıt Bilgileri
  const color = document.getElementById('vehicleColor')?.value.trim() || '';
  const modelRaw = document.getElementById('vehicleModelInput')?.value.trim() || '';
  const noPlateCheck = document.getElementById('noPlateCheck');
  const isNoPlate = noPlateCheck ? noPlateCheck.checked : false;
  
  const vehicleWordSentenceStart = isMotorcycle ? 'Motosiklet' : 'Araç';
  const vehicleWordSentenceMid = isMotorcycle ? 'motosiklet' : 'araç';

  const colorText = color ? `${color.charAt(0).toUpperCase() + color.slice(1)} renk ` : '';

  let modelText = '';
  if (modelRaw) {
    const modelWords = modelRaw.split(/\s+/);
    if (modelWords.length >= 2) {
      modelText = `${modelWords[0]} marka ${modelWords.slice(1).join(' ')} model `;
    } else {
      modelText = `${modelWords[0]} marka `;
    }
  }

  let plateText = '';
  if (isNoPlate) {
    plateText = 've plakasız ';
  } else {
    const phoneticPlate = getPhoneticPlateVirgul();
    if (phoneticPlate !== 'Plaka Girilmedi') {
      plateText = `ve ${phoneticPlate} plakalı `;
    }
  }

  // 5. Olay / Mazeret Seçimi
  const reasonSelect = document.getElementById('incidentReasonSelect');
  const reasonType = reasonSelect ? reasonSelect.value : 'general';
  let reasonPhrase = '';

  if (reportMode === 'official') {
    switch(reasonType) {
      case 'accident': reasonPhrase = 'trafik kazası sonrası kullanılmaz hale geldiği için'; break;
      case 'ic418': reasonPhrase = 'IC 418. Hatalı Park yasa ihlali nedeniyle'; break;
      case 'ic407': reasonPhrase = 'IC 407. Sigortasız Tescil yasa ihlali nedeniyle'; break;
      case 'ic406': reasonPhrase = 'IC 406. Kayıtsız Tescil yasa ihlali nedeniyle'; break;
      default:
        reasonPhrase = selectedViolations.length > 0 ? `${selectedViolations.join(' ve ')} yasa ihlali nedeniyle` : 'tespit edilen ihlaller doğrultusunda';
        break;
    }
  } else {
    switch(reasonType) {
      case 'accident': reasonPhrase = 'kaza hasarı sebebiyle'; break;
      case 'ic418': reasonPhrase = 'hatalı park tespiti üzerine'; break;
      case 'ic407': reasonPhrase = 'sigortasız tescil tespiti üzerine'; break;
      case 'ic406': reasonPhrase = 'kayıtsız tescil tespiti üzerine'; break;
      default:
        reasonPhrase = selectedViolations.length > 0 ? `${selectedViolations.join(' ve ')} ihlaliyle` : 'ihlal tespitiyle';
        break;
    }
  }

  // 6. Görev Türüne Göre Son Cümle
  const dutyType = document.querySelector('input[name="dutyType"]:checked')?.value || 'Çekici';
  let holdDays = document.getElementById('holdDays')?.value.trim() || '1';
  if (!holdDays || parseInt(holdDays) < 1) holdDays = '1';

  let finalVehicleActionStr = '';
  
  const hasVehicleInfo = color || modelRaw || plateText;
  const vehicleSubject = hasVehicleInfo ? `${colorText}${modelText}${plateText}${vehicleWordSentenceMid}` : vehicleWordSentenceStart;

  if (dutyType === 'El Koyma (Impound)') {
    finalVehicleActionStr = ` ${vehicleSubject} ${reasonPhrase} PWHQ otoparkına çekilip ${holdDays} gün bağlanmıştır.`;
  } else {
    finalVehicleActionStr = ` ${vehicleSubject} ${reasonPhrase} PWHQ otoparkına çekilmiştir.`;
  }

  // Cümle Birleştirme
  const responderStr = responderCode ? ` ${responderCode} olarak` : '';
  const text = `${locationStr} ${agency} tarafından iletilen Responder çağrısı${responderStr} yanıtlanmıştır.${contactStr}${partnerStr}${finalVehicleActionStr}`;

  const reportOutput = document.getElementById('reportOutput');
  if (reportOutput) reportOutput.value = text;
  
  updatePhoneticDisplay();
}

// EMOTE METİN MOTORU
function getEmoteText(type) {
  const noPlateCheck = document.getElementById('noPlateCheck');
  const isNoPlate = noPlateCheck ? noPlateCheck.checked : false;
  const plateVal = document.getElementById('vehiclePlate')?.value.trim() || 'girilen plaka';
  const plate = isNoPlate ? 'plakasız taşıta' : `${plateVal} plakalı taşıta`;

  switch(type) {
    case 'htw_check':
      return `belindeki kılıftan HTW el terminalini çıkarır, ekranını aktif ederek ${plate} ait tescil ve ceza kayıtlarını veritabanından sorgular.`;
    case 'htw_ticket':
      return `HTW cihazı üzerindeki entegre termal yazıcıdan çıkan ceza makbuzunu ve dökümü dikkatlice koparır, sarı ceza zarfının içerisine yerleştirip ağzını kapatır.`;
    case 'envelope_place':
      return isMotorcycle 
        ? `elindeki sarı ceza zarfını motosikletin gidon kısmına dikkatlice sıkıştırarak sabitler.` 
        : `aracın ön tarafına adımlayarak cam sileceğini hafifçe kaldırır ve sarı ceza zarfını sileceğin altına sıkıştırıp sabitler.`;
    case 'eldiven':
      return 'kıyafetinin cebinden dayanıklı koruyucu çalışma eldivenlerini çıkarır ve ellerine geçirerek sıkıca oturtur.';

    case 'car_bed_lower':
      return 'çekicinin yan tarafındaki hidrolik kumanda paneline yaklaşır. Kolu geriye çekerek kayar kasayı geriye doğru kaydırır ve zemine paralel açıya getirerek indirir.';
    case 'car_winch_hook':
      return 'aracın tamponındaki koruma kapağına baş parmağı ile baskı uygulayarak çıkarır, çekici dolabından aldığı çekme halkasını yuvasına çevirerek sıkıca kilitler ve vinç kancasını takar.';
    case 'car_dolly_place':
      return 'çekici rampasındaki ekipman bölmesinden kaydırma takozlarını alır, çekim sırasında tekerleklerin ve şasinin zarar görmemesi adına her bir lastiğin altına dikkatlice yerleştirir.';
    case 'car_winch_pull':
      return 'uzaktan kumandalı vinç anahtarının düğmesine basarak elektrikli vinç motorunu çalıştırır. Çelik halat gerilerek aracı yavaşça kayar kasa üzerine çeker.';
    case 'car_straps':
      return 'çekici dolabından gergi kayışlarını alır. Kayışları aracın her bir tekerleğine dolayarak spanzet mekanizmasıyla sıkıca gerer ve platform üzerinde hareketsiz kılar.';
    case 'car_safety_chain':
      return 'çekici kasasının altındaki çelik emniyet zincirlerini alır, aracın aks kısmına bağlayarak taşıma sırasındaki olası kaymaları önlemek adına kilitler.';
    case 'car_bed_raise':
      return 'hidrolik kumanda kollarını çalıştırarak kayar kasayı öne doğru çeker ve yatay pozisyona getirerek kilit pimlerinin yerine oturmasını sağlar.';

    case 'car_unload_straps':
      return 'aracın lastiklerindeki spanzetlerin mekanizmasını gevşeterek söker, kayışları çekici dolabına yerleştirir ve alt emniyet zincirlerini boşa çıkarır.';
    case 'car_unload_lower':
      return 'hidrolik kumanda kollarını kullanarak kayar kasayı geriye doğru açılandırıp zemine sıfır konuma getirir.';
    case 'car_unload_winch':
      return 'vinç motorunu ters yönde çalıştırıp çelik halatı salarak aracın kayar kasa üzerinden zemine yavaşça inmesini sağlar.';
    case 'car_unload_finish':
      return 'lastik altındaki kaydırma takozlarını ve vinç kancasını çıkarıp yerlerine koyar. Kasayı tekrar sürüş konumuna getirip kilitledikten sonra sürücü kabinine geçer.';

    case 'moto_prep':
      return 'çekicinin arka kısmındaki tekerlek yuvası aparatının takılı ve kilitli olduğunu kontrol ederek yükleme açısına getirir.';
    case 'moto_push':
      return 'sırtını motorun selesine vererek yanına konumlanır, bir eliyle tutamaktan diğer eliyle gidondan tutup bacak gücüyle motoru dik konuma getirip platformdaki tekerlek yuvasına oturtur.';
    case 'moto_straps':
      return 'çekici dolabından çatal sabitleyici ile gergi kayışlarını alır; ön tekerlek ile gidon arasındaki boşluğa çatal sabitleyiciyi yerleştirir, kayışları motorun her iki yanına bağlayıp spanzetle sıkarak devrilmesini önler.';

    case 'moto_unload_straps':
      return 'motosikletin her iki yanındaki gergi kayışlarını ve çatal sabitleyiciyi sökerek çekici dolabına koyar.';
    case 'moto_unload_chock':
      return 'ön tekerleği sıkıştıran tekerlek yuvası aparatının kilit mekanizmasını boşa çıkarır.';
    case 'moto_unload_push':
      return 'motosikleti gidonundan sıkıca tutarak dengeler, dikkatli bir şekilde geri iterek platformdan zemine indirir ve yan ayağını açar.';

    default:
      return '';
  }
}

function saveRecord() {
  const noPlateCheck = document.getElementById('noPlateCheck');
  const isNoPlate = noPlateCheck ? noPlateCheck.checked : false;
  const plateInputVal = document.getElementById('vehiclePlate')?.value.trim() || 'Plakasız';
  const plateVal = isNoPlate ? 'PLAKASIZ' : plateInputVal;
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

  const filtered = records.filter(r => 
    r.plate.toLowerCase().includes(filterQuery) || 
    r.model.toLowerCase().includes(filterQuery)
  );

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
        <button onclick="copyToClipboard('${rec.report.replace(/'/g, "\\'")}')" class="btn-secondary" style="padding:3px 8px;">📋</button>
        <button onclick="deleteRecord(${rec.id})" class="btn-secondary" style="padding:3px 8px; background:#dc2626;">🗑️</button>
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