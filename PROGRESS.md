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
- [ ] llama.rn sürümünün Expo SDK 54 / React Native 0.81 ile native derleme doğrulaması.
- [ ] Qwen3.5 mimarisinin seçilen llama.cpp sürümünde desteklendiğinin doğrulanması.
- [ ] llama.rn native entegrasyonu, model yükleme/boşaltma ve hata yönetimi.
- [ ] Sohbet ekranına gerçek akışlı model üretimi ve üretimi durdurma eklenmesi.
- [ ] whisper.rn ses tanıma.
- [ ] Piper / Sherpa-ONNX Türkçe seslendirme.
- [ ] Not dışındaki görev, bildirim ve hatırlatıcı arayüzleri.
- [ ] Gerçek Android APK derlemesi ve fiziksel cihaz testleri.
- [ ] iOS imzalama ve cihaz testi.

## Test ve dürüstlük notu
Son GitHub Actions çalışmasında npm kurulumu, TypeScript kontrolü ve Expo Doctor başarılı oldu. Henüz Android APK üretilmedi ve fiziksel cihazda test yapılmadı. Yerel LLM, Whisper ve TTS henüz uygulamaya bağlanmadı.
