'use strict';
/* Presentation-only changes. Normal workspace storage keys remain unchanged. */
const advanced=el('details','advanced-filters');advanced.append(el('summary','','Gelişmiş filtreler'));const advancedGrid=el('div','advanced-grid');const filters=q('#archive .filters');for(const label of [...filters.children].slice(2))advancedGrid.append(label);advanced.append(advancedGrid);filters.append(advanced);
const resetFilters=btn('Filtreleri sıfırla',()=>{for(const id of ['search','fromDate','toDate'])$(id).value='';for(const [id,val] of [['filter','all'],['archiveSort','desc'],['archiveScope','active'],['recordSource','all']])$(id).value=val;archivePage=1;renderArchive();});advancedGrid.append(resetFilters);
function filePicker(input){if(!input)return;const wrapper=el('div','upload-zone'),label=el('label','upload-label'),name=el('span','upload-name','Dosya seçilmedi');label.htmlFor=input.id;label.append(icon('file'),el('strong','','Dosya seç'),name);input.before(wrapper);wrapper.append(input,label);input.classList.add('upload-input');input.addEventListener('change',()=>{name.textContent=input.files[0]?.name||'Dosya seçilmedi';});wrapper.addEventListener('dragover',e=>{if(!input.disabled){e.preventDefault();wrapper.classList.add('drag-active');}});wrapper.addEventListener('dragleave',()=>wrapper.classList.remove('drag-active'));wrapper.addEventListener('drop',e=>{e.preventDefault();wrapper.classList.remove('drag-active');if(input.disabled||e.dataTransfer.files.length!==1)return;input.files=e.dataTransfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));});}
for(const id of ['importFile','fullBackupFile','orgLogo','attachmentInput'])filePicker($(id));
const originalToast32=toast;toast=function(message){const node=$('toast');const error=/hata|reddedildi|geçersiz|başarısız|kaydedilemedi|zorunlu|aşıyor|okunamadı|oluşturulamadı/i.test(message);node.classList.toggle('toast-warning',error);node.setAttribute('role',error?'alert':'status');originalToast32(message);};
const demoLink=el('a','product-link',demoWorkspace?'Kendi çalışma alanım':'Bağımsız demo');demoLink.href=demoWorkspace?'app.html':'app.html?demo=1';q('.sidebar-footer').prepend(demoLink);
const seedDemo32=$('demoLoad').onclick;
if(!demoWorkspace){$('demoLoad').textContent='Bağımsız demoyu aç';$('demoLoad').onclick=()=>{location.href='app.html?demo=1';};demoNotice.querySelector('p').textContent='Kayıtlarınız bu tarayıcıda saklanır. Demo alanı normal çalışma alanından ayrıdır.';}
if(demoWorkspace){document.body.classList.add('demo-workspace');demoNotice.querySelector('strong').textContent='Bağımsız demo alanı';demoNotice.querySelector('p').textContent='Bu alandaki kayıtlar ve ayarlar normal çalışma alanından ayrıdır. Yalnızca kurgusal veri kullanın.';const tag=el('span','demo-tag','DEMO');q('.brand').append(tag);if(!read('seeded',false)&&!recordsReadError){seedDemo32();if(records.length)write('seeded',true);}}

// Clarify normal workspace vs. public demonstration. No automatic deletion.
if(!demoWorkspace){
 demoNotice.querySelector('strong').textContent='Kendi çalışma alanınız';
 demoNotice.querySelector('p').textContent='Önceki yerel kayıtlarınız korunur. Portföy sunumu için bağımsız demoyu açın; eski verileri Veri ve yedekleme bölümünden yönetebilirsiniz.';
 const manageData=btn('Verileri yönet',()=>go('data'));manageData.id='manageLocalData';demoNotice.append(manageData);
}
