document.addEventListener('contextmenu', event => event.preventDefault());

// GÖNDERDİĞİN HARİTA PARÇALARINDAKİ TÜM SOKAKLAR VE BÖLGELER EŞLEŞTİRİldİ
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
  'senora way': 'Grand Senora Desert'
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

// TSİ İBARESİZ CANLI SAAT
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

function handleStreetInput(streetInputId, regionInputId) {
  const streetInput = document.getElementById(streetInputId);
  if (streetInput) {
    streetInput.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase().trim();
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
    streetInput.value = streetName.toUpperCase();
    const cleanKey = streetName.toLowerCase().trim();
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
    accStreet.value = streetName;
    accIntersection.value = intersectionName;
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
  handleStreetInput('street', 'region');
  handleStreetInput('accStreet', 'accRegion');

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

function updateResponderOutput() {
  const street = document.getElementById('street')?.value.trim() || '';
  const region = document.getElementById('region')?.value.trim() || '';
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

  let partnerStr = (!isNoPartner && partnerName) ? ` Ekip partnerim ${partnerBadge ? `${partnerBadge} seri numaralı ` : ''}${partnerTitle} ${partnerName} ile birlikte bölgeye intikal edilmiştir.` : '';
  let locStr = street && region ? `${street}, ${region} bölgesi için` : `${street || region || 'Bölge'} için`;
  let vehStr = `${color ? `${color} renk ` : ''}${model ? `${model} model ` : ''}${plate} plakalı ${vehicleType}`;

  let text = `${locStr} ${agency} tarafından iletilen Responder çağrısı ${responderCode} olarak yanıtlanmıştır.${partnerStr} ${vehStr} tespit edilen ihlaller doğrultusunda PWHQ otoparkına çekilmiştir.`;
  
  const respOut = document.getElementById('respReportOutput');
  if (respOut) respOut.value = text;
}

function updateParkReportOutput() {
  const plate = document.getElementById('parkPlate')?.value.trim().toUpperCase() || 'PLAKASIZ';
  const model = document.getElementById('parkModel')?.value.trim() || 'taşıt';
  const location = document.getElementById('parkLocation')?.value.trim() || 'ilgili adreste';
  const violations = selectedViolations.length > 0 ? selectedViolations.join(', ') : 'hatalı park ihlali';

  let text = `${location} mevkiinde park halinde bulunan ${plate} plakalı ${model} marka taşıta, ${violations} nedeniyle Park Cezası Makbuzu düzenlenerek araç üzerine bırakılmıştır.`;
  
  const parkOut = document.getElementById('parkReportOutput');
  if (parkOut) parkOut.value = text;
}

function updateAccidentReportOutput() {
  const street = document.getElementById('accStreet')?.value.trim() || 'Elgin Avenue';
  const intersection = document.getElementById('accIntersection')?.value.trim() || 'Del Perro Freeway';
  const region = document.getElementById('accRegion')?.value.trim() || 'Hawick';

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