# JARVIS MOBILE — İlerleme

## Tamamlandı
- [x] GitHub deposu incelendi.
- [x] Expo + React Native + TypeScript temel iskeleti eklendi.
- [x] EAS development, preview APK ve production profilleri eklendi.
- [x] SQLite yerel veritabanı ve konuşma/hafıza/not/hatırlatıcı tabloları eklendi.
- [x] Koyu temalı JARVIS kontrol paneli eklendi.
- [x] Yerel not oluşturma, listeleme ve silme işlemleri SQLite'a bağlandı.
- [x] Not ekranı için boş durum, giriş doğrulaması ve silme onayı eklendi.
- [x] Cihaz modeli, işletim sistemi, toplam RAM ve desteklenen CPU mimarilerini gösteren analiz bölümü eklendi.
- [x] Android için uygulama bellek sınırı bilgisi eklendi (platform API'si izin verirse).
- [x] Sabit sürüm ve SHA-256 bilgisi doğrulanmış Qwen 3.5 0.8B Q4_0 GGUF katalog kaydı eklendi.
- [x] GGUF dosyasını uygulamanın kalıcı belge alanına indirme, ilerleme gösterme ve SHA-256 doğrulama servisi eklendi.
- [x] Model indirme/silme kontrolleri başlangıç ekranına eklendi.
- [x] Yerel sohbet ekranı eklendi; kullanıcı mesajları SQLite'a kaydediliyor ve son 40 kayıt görüntülenebiliyor.
- [x] Sohbet geçmişini uygulama içinden silme işlemi eklendi.
- [x] Son GitHub Actions çalışmasında TypeScript ve Expo Doctor kontrolleri başarılı oldu.

## Sıradaki işler
- [ ] Cihaz RAM/depolama ölçümü ve model uygunluk testi.
- [x] llama.rn 0.13.0-rc.13 bağımlılığı ve Expo config plugin eklendi (native derleme hâlâ doğrulanmalı).
- [x] CPU öncelikli llama.rn başlatma, model yükleme/boşaltma ve metin üretim servisi eklendi.
- [x] Sohbet ekranı yerel modele bağlandı; token akışı ekrana aktarılıyor ve yanıt SQLite'a kaydediliyor.
- [ ] Expo SDK 54 / React Native 0.81 ile gerçek Android native derlemesini doğrulama.
- [ ] Qwen3.5 0.8B GGUF modelini fiziksel Android cihazda açıp yanıt üretimini doğrulama.
- [ ] Üretimi durdurma ve bellek baskısı / uygulama arka planı yönetimi.
- [x] Android konuşma tanıma için daha kısa sessizlik bitiş ipuçları eklendi (tanıma sağlayıcısına göre etkisi değişebilir).
- [x] Sohbet öncesi gereksiz geçmiş yenileme sorgusu kaldırıldı; bağlam penceresi 12'den 8 mesaja indirildi.
- [x] JARVIS sistem talimatı ve yanıt temizleyicisi Thinking Process / Analysis metnini kullanıcıya göstermemek üzere güçlendirildi.
- [ ] whisper.rn ses tanıma.
- [ ] Piper / Sherpa-ONNX Türkçe seslendirme.
- [ ] Not dışındaki görev, bildirim ve hatırlatıcı arayüzleri.
- [ ] Gerçek Android APK derlemesi ve fiziksel cihaz testleri.
- [ ] iOS imzalama ve cihaz testi.

## Test ve dürüstlük notu
Son doğrulamada GitHub Actions Android release APK derlemesi başarıyla tamamlandı ve 94.6 MB APK artefaktı üretildi. TypeScript/Expo kontrolleri de başarılı. Bu, native paketin derlendiğini kanıtlar; Qwen modelinin Omix X7 üzerinde açıldığını, ses tanımanın gecikmesini veya uzun süreli kararlılığı kanıtlamaz. Android ses tanıma gecikmesi için daha kısa sessizlik bitiş ipuçları eklendi; cihazın konuşma tanıma sağlayıcısı bu ipuçlarını yok sayabilir. Türkçe TTS expo-speech ile bağlıdır. Fiziksel cihaz testi hâlâ gereklidir. Whisper tabanlı yerel STT ve Piper/Sherpa-ONNX TTS henüz bağlı değildir.
