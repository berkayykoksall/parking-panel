# RaporFlow 3.2.2 — Son kalite kontrolleri

- Birim testleri: 38/38.
- Chromium uygulama kontrolleri: 74/74 (normal çalışma alanında veri yönetimine erişim dahil).
- Chromium tanıtım kontrolleri: 13/13 (LinkedIn hedefi ve güvenli dış bağlantı öznitelikleri, İngilizce iletişim başlığı, koyu tema görseli dahil).
- Toplam: 125 başarılı test/kontrol. JavaScript sözdizimi kontrolü de başarılı.
- Gerçek HTTP testi: ERR_BLOCKED_BY_ADMINISTRATOR. Canlı yayın, gerçek origin üzerinde kalıcı depolama/CSP ve dış LinkedIn sayfasına erişim doğrulanmadı. GitHub Actions uzakta çalıştırılmadı.

Tarayıcı regresyonu ve ekran görüntüleri belleğe yüklenmiş gerçek uygulama kaynaklarıyla, taklit yerel depolama kullanılarak alındı. Kapsamlı güvenlik veya erişilebilirlik denetimi değildir. Ekran görüntülerinde yalnızca kurgusal veriler kullanıldı. Önceki veriler kendiliğinden silinmez; sıfırlama işlemi mevcut origin üzerinde kullanıcı onayıyla yapılır. Demo ayrı depolama anahtarlarını kullanır. Dinamik İngilizce hata mesajlarının tümü doğrulanmadı.

Ham test sonuçları docs/ dizinindedir.
