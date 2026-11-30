# RaporFlow · Rapor Oluşturma Sistemi 3.2.2

Bağımsız web tabanlı saha operasyonu ve belge yönetimi projesi. Geliştirici: Berkay Köksal. Ürün tanıtım sitesi ve çalışma alanı aynı statik web projesinde yer alır.

## Başlangıç

1. ZIP dosyasını ayrı bir klasöre çıkarın. Önceki sürümün tam çalışma alanı yedeğini saklayın.
2. Proje klasöründe terminal açın:

```bash
python -m http.server 8000
```

3. `http://localhost:8000/` adresinde ürün tanıtımını açın. **Kendi çalışma alanımı aç (mevcut yerel kayıtlar)** bağlantısı `app.html` sayfasına götürür. Üst menüdeki **Demoyu aç** düğmesi ayrı demo alanını açar. Önceki sürümü kullandığınız protokol, alan adı ve portu değiştirmeyin; böylece önceki `report-v2:` yerel depolama anahtarları okunabilir. Farklı origin kullanılırsa rapor JSON yedeğini içe aktarın. Normal çalışma alanı kendiliğinden demo verisi yüklemez. **Canlı demoyu incele** düğmesi `app.html?demo=1` adresini açar; bu alanda ilk girişte 120 kurgusal kayıt yüklenir. Demo kayıtları, taslaklar, profiller, ekler, revizyonlar ve ayarlar `raporflow-demo-v32:` anahtarlarıyla ayrılır. Normal çalışma alanındaki `report-v2:` verileri değiştirilmez. Eski demo kayıtları otomatik silinmez. **Veri ve yedekleme → Tüm verileri sil ve sıfırla** seçeneğiyle onay verdikten sonra hem normal hem demo çalışma alanlarının tüm RaporFlow verilerini ve bilinen ilk sürüm anahtarlarını kalıcı olarak silebilirsiniz. Önce diğer RaporFlow sekmelerini kapatın. İşlem mevcut tarayıcı adresiyle sınırlıdır; indirilen yedek dosyaları ve başka adreslerdeki kayıtlar silinmez. Demo yeniden açılırsa 120 yeni kurgusal kayıt oluşturulur. Tanıtım sayfasının güneş/ay düğmesi tema tercihini bağımsız olarak saklar.

## Özellikler

- Özgün RaporFlow logosu, ürün tanıtımı, tutarlı açık/koyu tema, daraltılabilir menü ve responsive çalışma alanı.
- Görev ve kaza raporu oluşturma: dört aşamalı formlar, alan doğrulama, detaylı/özet metin, taslak kaydı ve örnek form.
- Arşiv: arama, tür/tarih/kaynak filtresi, sıralama, sayfalama, düzenleme, çoğaltma, geri alınabilir çöp kutusu. Yapılandırılmış raporların önceki metin ve alanları en fazla 20 revizyon boyunca saklanır. Geçmiş salt okunurdur; eklerin geçmiş sürümleri tutulmaz.
- PDF: doğrudan A4 indirme, seçilebilir/aranabilir metin, Türkçe harfler, otomatik sayfalama, kurum bilgisi, mevcut kurumla eşleşen logo ve imza alanları. Harici PDF servisi veya font dosyası gerekmez. PDF motoru PDF 1.4, standart Helvetica ve Type 3 glifler/Unicode eşlemesi kullanır. Desteklenen Latin karakter seti dışındaki karakterler görünür `[U+...]` biçiminde yazılır. PDF eki içerikleri belgeye gömülmez; adları listelenir. Elektronik imza, PDF/A veya etiketli erişilebilir PDF yoktur. Tarayıcı yazdırma seçeneği ayrı olarak korunmuştur.
- Ekler: PNG, JPEG ve PDF; dosya başına 512 KB, rapor başına en fazla 5 ek ve toplam 1500 KB. Başlık imzası, MIME ve base64 doğrulaması uygulanır; bu antivirüs veya tam dosya içerik analizi değildir. Ekler arşiv kaydına yüklenir, ayrı indirilir ve kaldırılabilir; yerel depolama kotasına tabidir.
- Personel profilleri, işlem şablonları, fonetik plaka ve yapılandırılabilir hizmet bedeli hesaplayıcısı.
- Rapor yedeği (JSON v1/v2) ve CSV aktarımı; tam çalışma alanı yedeği (v3): raporlar, revizyonlar, ekler, personel, şablonlar, tarife, logo, ayarlar, taslaklar, son yedek tarihi ve dil tercihi. Geri yükleme mevcut alanı değiştirir; önce yedek alın. Boyut sınırı 20 MB (tarayıcı depolama kotası daha düşük olabilir). Yazma hatasında önceki anahtarlar geri yüklenmeye çalışılır; atomik veritabanı işlemi değildir. Hatalı eski arşiv okunamazsa üzerine yazma engellenir; ham arşiv indirme seçeneği gösterilir.
- 120 sentetik örnek rapor, 12 personel, 20 başlangıç şablonu. Demo temizliği açıkça demo olarak işaretlenen kayıtları ve önceki demo kimliklerini kaldırır; işlem kalıcıdır. Örnek formla oluşturulan rapor da demo olarak işaretlenir.
- Türkçe/İngilizce ürün sayfası; çalışma alanında temel menüler, formlar, seçenekler ve işlemler İngilizceye çevrilebilir. 3.2 sürümünde aşama etiketleri, erişilebilir adlar, grafik günleri ve çok sayıda dinamik bildirim/doğrulama ile onay metni de çevrilir. Tüm olası hata yolları için tam çeviri kapsamı doğrulanmadı; kayıt içeriği, varsayılan şablon ve tarife verileri ile PDF/rapor metinleri özgün dilinde kalır.

## Mimari

HTML5, CSS3, Vanilla JavaScript, LocalStorage, JSON. Çalışma zamanı bağımlılığı yoktur. `index.html` tanıtım; `app.html` çalışma alanı; `core.js` alan mantığı; `script.js`, `enhancements.js`, `professional.js` önceki sürümlerin işlevleri; `v3-core.js` veri doğrulama ve yedekleme; `v3.js` aşamalar, ekler ve belgeler; `quality-v32.js` demo ayrımı, gelişmiş filtreler, dosya yükleme alanları ve bildirimler; `pdf-text.js`, `pdf-widths.js` metin PDF motoru; `language-v322.js` arayüz dil katmanı.

## Kalite kontrolleri

```bash
node --test tests/*.test.cjs
```

Tarayıcı kontrolleri için Python Playwright:

```bash
pip install playwright
python -m playwright install chromium
python tests/browser-smoke.py
python tests/landing-smoke.py
python tests/origin-smoke.py  # gerçek yerel HTTP origin; erişim gerektirir
```

Test ortamında doğrudan HTTP origin erişimi engellendiği için testler kaynakları belleğe yükler, uygulamanın test kopyasından CSP'yi çıkarır ve uygulama yerel depolamasını taklit eder. Gerçek origin ve kalıcılık ayrıca test edilmelidir. GitHub Actions Node ve Playwright smoke testlerini çalıştıracak şekilde yapılandırılmıştır; GitHub üzerinde çalıştırılmamıştır. Ayrıntılar `TEST-RAPORU.md`.

## GitHub Pages

Paket içeriğini bir GitHub deposunun köküne yükleyin. Settings → Pages → Deploy from a branch → main / root seçin. Yayında `index.html` ürün tanıtımı ve `app.html` normal çalışma alanı, `app.html?demo=1` bağımsız demo olur. Gerçek kişi veya kurum bilgilerini demo içeriklerinde kullanmayın. Mevcut sürüm yayınlanmamıştır. Kaynak depodaki `.nojekyll` dosyasını koruyun.

## Sınırlar ve veri güvenliği

Bağımsız yerel portföy uygulamasıdır; sunucu, çok kullanıcılı kimlik doğrulama, merkezi yedekleme veya şifreli depolama içermez. Gerçek hassas kişisel veriler için uygun değildir. Tarayıcı profili, host, protokol veya port değişiminde veriler otomatik taşınmaz. Eski kayıt kimlikleri ve özgün metinleri korunur. Yapılandırılmış verisi olmayan eski raporlar metin olarak görüntülenir, doğrudan düzenlenemez. Birden fazla sekmede eşzamanlı veri değişiklikleri desteklenmez. Yayına almadan önce kendi tarayıcınızda gerçek depolama, CSP, PDF görüntüleyici ve yedek geri yükleme senaryolarını çalıştırın. Resmî bir kamu kurumu uygulaması değildir.

## Ekran görüntüleri (3.2.2)

- [Ürün tanıtımı](docs/Tanitim-Sayfasi.png)
- [Operasyon özeti](docs/Operasyon-Ozeti.png)
- [Aşamalı görev formu](docs/Gorev-Raporu.png)
- [Koyu tema](docs/Koyu-Tema.png)
- [Örnek A4 görev raporu](docs/Ornek-Gorev-Raporu.pdf)
- [Örnek A4 kaza raporu](docs/Ornek-Kaza-Raporu.pdf)

## İletişim / Contact

İhtiyaca özel web sitesi, yönetim paneli ve web uygulaması geliştirme talepleri için: [Berkay Köksal — LinkedIn](https://www.linkedin.com/in/berkayykoksal).

For custom websites, dashboards and web applications, contact the developer via LinkedIn.

Güncel ekran görüntüleri `docs/` klasöründedir; Chromium üzerinde kurgusal demo verileri ve taklit yerel depolama kullanılarak alınmıştır.
