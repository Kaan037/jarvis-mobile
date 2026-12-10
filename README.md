# JARVIS MOBILE

Android ve iOS için çevrimdışı çalışabilen kişisel yapay zekâ asistanı.

## Durum
Proje Expo + React Native + TypeScript temel iskeletiyle başlatıldı. İlk sürümde koyu temalı kontrol paneli ve cihaz üzerinde SQLite veri tabanı bulunur. Yerel LLM, ses tanıma ve seslendirme entegrasyonları henüz tamamlanmamıştır.

## Gereksinimler
- Node.js LTS
- Git
- Android Studio (Android yerel derleme için)
- EAS hesabı (bulut APK derlemesi için)

## Kurulum
1. Depoyu bilgisayarına indir veya klonla.
2. Proje klasöründe `npm install` çalıştır.
3. `npx expo-doctor` ile bağımlılıkları kontrol et.
4. Geliştirme sunucusu için `npx expo start` çalıştır.
5. Native modüller eklendiğinde Android için `npx expo run:android` veya EAS kullan.

## APK oluşturma
EAS CLI kurulduktan ve hesabınla giriş yaptıktan sonra:
```bash
eas build --platform android --profile preview
```
Bu profil kurulabilir APK üretmek üzere ayarlanmıştır. İlk derleme öncesinde EAS proje bağlantısı ve Android paket ayarları kontrol edilmelidir.

## iOS
```bash
eas build --platform ios --profile preview
```
iOS cihazına kurulum için Apple Developer hesabı, imzalama ve cihaz kaydı gerekebilir.

## Gizlilik
Konuşma ve hafıza verileri için SQLite cihaz içi veritabanı kullanılır. Henüz herhangi bir uzak LLM API'si tanımlanmamıştır.

## İlerleme
Ayrıntılı tamamlanan/kalan işler için [PROGRESS.md](./PROGRESS.md) dosyasına bakın.


## Mevcut çalışan özellikler
- İlk kontrol paneli ve cihaz model adının gösterilmesi.
- Yerel SQLite veritabanı.
- Not oluşturma, notları listeleme ve not silme.
- Sohbet mesajlarını cihazda saklama, son mesajları görüntüleme ve sohbet geçmişini silme.
- Qwen 3.5 0.8B GGUF dosyasını indirme, indirme ilerlemesini izleme ve SHA-256 doğrulaması.

Notlar cihazdaki uygulama veritabanına kaydedilir. Uygulama kaldırılırsa veya uygulama verileri temizlenirse bu yerel kayıtlar silinebilir.

## Henüz hazır olmayan özellikler
Gerçek çevrimdışı model çıkarımı, mikrofonla konuşma, Türkçe sesli yanıt, akıllı hatırlatıcı arayüzü ve APK dağıtımı henüz tamamlanmamıştır.

## Cihaz tanılama
Uygulama, Expo Device API üzerinden cihaz modelini, işletim sistemi sürümünü, toplam RAM bilgisini ve desteklenen CPU mimarilerini göstermeye çalışır. Android'de ayrıca uygulamanın Java VM bellek sınırı okunur. Bu değerler cihazın boş RAM miktarı değildir ve tek başına bir GGUF modelinin çalışabilirliğini kanıtlamaz.

## GGUF model indirme
Başlangıç modeli: **Qwen 3.5 0.8B Q4_0** (ggml-org, Apache-2.0). Model dosyası yaklaşık 563 MB'dır. Uygulama, Hugging Face üzerinde sabitlenmiş sürümden indirir ve dosyanın SHA-256 özetini doğrular. Model dosyası uygulamanın kalıcı belge alanında tutulur; uygulama içinden silinebilir.

**Önemli:** Modeli indirmek, onu çalıştırmak anlamına gelmez. llama.rn native çıkarım motoru henüz entegre edilmedi. Sohbet ekranı şimdilik yalnızca mesajları yerel veritabanına kaydeder; yapay zekâ yanıtı üretmez. Model indirmeyi yalnızca kullanıcı başlatır; mobil veri ve depolama kullanımı onay ekranında belirtilir.
