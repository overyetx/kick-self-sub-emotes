# Kick Self Sub Emotes

> [Click here for English README](README.md)

Kanalında abonelikler açık olmasa bile abone emote'u yüklemenizi sağlayan Chrome/Chromium eklentisi. Yüklediğiniz emote'ları herhangi bir kanalda kullanabilirsiniz.

## Nasıl Çalışır

Eklenti, emote dashboard'unda Kick'in kanal API yanıtlarını yerel olarak yakalar ve `subscription_enabled` değerini `true` olarak günceller. Hesabınızda herhangi bir değişiklik yapılmaz, harici sunucu kullanılmaz.

## Kurulum

1. [Releases](../../releases) sayfasından `.zip` olarak indirin ve çıkartın **ya da** repoyu klonlayın.
2. `chrome://extensions` adresine gidin ve **Geliştirici modu**nu açın.
3. **Paketlenmemişi yükle** butonuna tıklayın, `manifest.json` dosyasını içeren klasörü seçin.
4. `https://dashboard.kick.com/community/chat/emotes` adresine gidin — eklenti otomatik devreye girer.

## Uyarılar

- Kick.com ile hiçbir şekilde bağlantılı veya onaylı değildir.
- Kullanım tamamen kullanıcının sorumluluğundadır. Hiçbir garanti verilmez.
- Herhangi bir tarayıcı eklenti mağazasında dağıtılamaz. Tek resmi kaynak bu GitHub reposudur.
