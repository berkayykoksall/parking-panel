'use strict';
/* v2.2: document presentation and independent, local PDF download. */
function legacyDocumentInfo(r){
 const lines=r.report.split(/\r?\n/),get=pattern=>lines.find(l=>pattern.test(l))?.replace(pattern,'').trim()||'';
 const organization=r.organization||get(/^Kurum:\s*/i), date=get(/^Tarih\s*\/\s*Saat:\s*/i);
 return {organization, date:/^\d{1,2}\.\d{1,2}\.\d{2,4}\s+\d{1,2}:\d{2}$/.test(date)?date:'',demo:r.demo===true||/^(?:#?DEMO-\d+|DEMO21-\d+|RP-DEMO(?:-.*)?)$/i.test(r.id)};
}
const previousDocument=makeDocument;
makeDocument=function(r){
 const info=legacyDocumentInfo(r),doc=previousDocument({...r,organization:info.organization,demo:info.demo});
 if(!r.data){const meta=doc.querySelector('.paper-meta');if(info.date)meta.children[3].textContent=info.date+' (kayıt metninden)';const body=doc.querySelector('.paper-body');const text=body.querySelector('.paper-text');if(text)text.textContent=r.report.replace(/^(?:GÖREV RAPORU|KAZA RAPORU)\s*\r?\n/i,'');body.append(el('p','legacy-note','Bu belge önceki sürümde saklanan özgün rapor metnini içerir. Yapılandırılmış alanlar yalnızca yeni kayıtlar için kullanılabilir.'));}
 if(r.data){for(const dl of doc.querySelectorAll('.paper-body .paper-meta')){for(const dt of [...dl.querySelectorAll('dt')]){if(dt.textContent==='Raporu düzenleyen personel'&&dt.nextElementSibling?.textContent===r.person){dt.nextElementSibling.remove();dt.remove();}}}}
 const title=doc.querySelector('h2');title.after(el('p','paper-note',r.kind==='task'?'Saha operasyonu ve hizmet kayıt belgesi':'Trafik olayı ve hasar gözlem belgesi'));
 const signature=doc.querySelector('.paper-sign');if(signature){signature.children[0].textContent='Düzenleyen personel / İmza';signature.children[1].textContent='Kontrol eden / İmza';}
 return doc;
};
// Make report categories easier to distinguish without altering record data.
const oldTable=table;table=function(target,rows){oldTable(target,rows);qa('.status',$(target)).forEach(s=>{if(s.textContent==='Kaza')s.classList.add('accident');});};
const oldOpen=openRecord;openRecord=function(r){oldOpen(r);$('dialogMeta').textContent=(r.kind==='task'?'Görev raporu':'Kaza raporu')+' · Kayıt: '+C.dateDisplay(r.createdAt)+(legacyDocumentInfo(r).demo?' · Demo kaydı':'');};
// Clear only explicitly identified demo records from all supported versions.
$('clearDemo').onclick=()=>{if(!confirm('Yalnızca demo raporları ve demo personel profilleri silinsin mi? Gerçek kayıtlar korunur.'))return;const next=records.filter(r=>!legacyDocumentInfo(r).demo);if(storeRecords(next)){const people=profiles.filter(p=>!p.id.startsWith('DEMO21-P'));if(write('profiles',people))profiles=people;renderPeople();refreshExtras();toast('Demo kayıtları temizlendi.');}};
// Clarify the current data source and keep the visible archive category styling in sync.
dashboard();renderArchive();
