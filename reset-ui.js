'use strict';
const resetPanel=el('article','panel reset-panel');
resetPanel.append(el('h2','','Tüm uygulama verilerini sil'),el('p','hint','Normal ve demo çalışma alanlarındaki raporlar, çöp kutusu, personel, taslaklar, ekler, revizyonlar, şablonlar ve kurum ayarları kalıcı olarak silinir. Önce yedek alın ve diğer RaporFlow sekmelerini kapatın.'));
const resetAllButton=btn('Tüm verileri sil ve sıfırla',()=>{
 const en=document.documentElement.lang==='en';
 if(!confirm(en?'Permanently delete all RaporFlow data in this browser, including both workspaces? This cannot be undone.':'Bu tarayıcıdaki normal ve demo çalışma alanlarına ait tüm RaporFlow verileri kalıcı olarak silinsin mi? Bu işlem geri alınamaz.'))return;
 try{RFReset.resetWorkspace(localStorage);location.replace('app.html');}catch{toast(en?'Reset could not be completed. Check browser storage and try again.':'Sıfırlama tamamlanamadı. Tarayıcı depolamasını kontrol edip yeniden deneyin.');}
},'danger');resetAllButton.id='resetAllData';resetPanel.append(resetAllButton);$('data').append(resetPanel);
