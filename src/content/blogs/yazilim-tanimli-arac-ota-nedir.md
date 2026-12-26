---
title: "Yazılım Tanımlı Araç ve OTA Güncelleme Nedir?"
description: "Yazılım tanımlı araç ve OTA güncelleme nedir, bildirim gelince ne yapmalı, UN R155 ve R156 ne ister? Alan ve bölge mimarisiyle birlikte anlattık."
date: 2026-12-26
category: nedir
image: /ota-kapak.webp
---

## Kısa özet

Telefonunuz güncellendiğinde aynı cihazda yeni bir özellik bulabilirsiniz. Otomobiller de bu yöne gidiyor. Özelliklerinin giderek daha büyük bölümü yazılımla belirlenen araçlara yazılım tanımlı araç deniyor. OTA ise araç yazılımının kablosuz bağlantıyla, servise gitmeden yenilenmesi demek. İki kavram birbirine bağlıdır, ama aynı şey değildir: biri aracın nasıl tasarlandığını, diğeri yazılımın araca nasıl ulaştığını anlatır.

Arada önemli bir fark var. Telefon güncellemesi yarıda kalırsa canınız sıkılır. Araçta ise yazılım, güvenliği ilgilendiren işlevlere dokunabilir. Bu nedenle güncellemenin nasıl hazırlanacağı ve yükleneceği uluslararası kurallarla düzenleniyor.

Bilmeniz gerekenler:

- OTA ile hata giderilebilir, güvenlik açığı kapatılabilir veya yeni özellik eklenebilir.
- Güncelleme sırasında aracı kullanamayabilirsiniz. Yüklemeyi, araca bir süre ihtiyacınız olmayacak bir ana bırakın.
- Yarıda kalan bir güncellemede aracın mutlaka eski sürüme dönmesi beklenmez. Kurala göre güvenli bir duruma geçmesi de kabul edilir.

## Güncelleme bildirimi gelince ne beklemeli?

Önce bildirimi okuyun. [UN R156](https://eur-lex.europa.eu/eli/reg/2021/388/oj), kullanıcının güncelleme hakkında bilgilendirilmesini istiyor. Yani neyin değişeceğini merak etmekte haklısınız.

Sonra zamanı seçin. Aracı güvenli bir yere park edin, üreticinin şarj veya akü seviyesiyle ilgili uyarısını dikkate alın. İşlem bitmeden aracı kullanmaya çalışmayın. Yükleme sürerken sürüşün güvenli olmayabileceği durumlarda, kural aracın sürülmesinin engellenmesini öngörüyor. Aracın o sırada hareket etmemesi bu yüzden arıza anlamına gelmeyebilir.

Güncelleme tamamlanmazsa ekrandaki yönergeyi izleyin. Uyarı kaybolmuyorsa yetkili servise danışın.

Bitince değişiklik notlarına bir kez daha göz atın. Menülerin yeri, bir uyarının sesi veya bir ayarın varsayılan değeri değişmiş olabilir. Bunu trafikte fark etmektense park hâlindeyken öğrenmek daha iyidir. Aracı ailede başka kullananlar varsa onlara da haber verin.

## Her bağlantılı araç yazılım tanımlı mı?

Hayır. İnternete bağlanan bir ekran, tek başına aracı yazılım tanımlı yapmaz. Belirleyici olan, aracın işlevlerinin ne ölçüde yazılımla tanımlandığı ve sonradan değiştirilebildiğidir. Araç alırken de "OTA var mı?" sorusuyla yetinmeyin. Hangi işlevlerin güncellendiğini sorun: yalnızca harita ve eğlence ekranı mı, yoksa aracın diğer sistemleri de mi?

## Teknik detay

| Kısaltma | İngilizce açılımı | Türkçesi |
| --- | --- | --- |
| SDV | Software-Defined Vehicle | Yazılım tanımlı araç |
| OTA | Over-the-Air | Kablosuz (uzaktan) güncelleme |
| ECU | Electronic Control Unit | Elektronik kontrol ünitesi |
| SUMS | Software Update Management System | Yazılım güncelleme yönetim sistemi |
| RXSWIN | RX Software Identification Number | İlgili BM kuralına bağlı yazılım kimlik numarası |

### SDV'yi farklı kılan ne?

Geleneksel yaklaşımda işlevler, kendilerine ayrılmış kontrol ünitelerinde çalışır. [Bosch'un tanımına](https://www.bosch-semiconductors.com/glossary/software-defined-vehicle/) göre SDV'de yazılım uygulamaları standartlaştırılmış bilgi işlem platformlarında yürür, yazılım ile donanımın geliştirilmesi birbirinden ayrılır. [Uluslararası Enerji Ajansı](https://www.iea.org/reports/vehicle-software-and-software-defined-vehicles) da SDV'yi, işlevlerinin artan bir bölümü yazılımla belirlenen araç olarak ele alıyor.

OTA bu yapının tamamı değil, araç satıldıktan sonra yazılımı değiştirebilmenin yoludur. Ajans, OTA'nın hata giderme, performans iyileştirme, siber güvenlik yaması yükleme ve özellik ekleme amacıyla kullanıldığını belirtiyor.

### Alan mimarisinden bölgesel mimariye

![Solda alan mimarisi: kontrol üniteleri işlevlerine göre gruplanır. Sağda bölgesel mimari: üniteler araçtaki konumlarına göre gruplanır.](/alan-bolge-mimarisi.webp)

[Texas Instruments'ın teknik belgesine](https://ti.com/lit/spry345) göre alan mimarisi üniteleri işleve göre, bölgesel mimari ise araçtaki konuma göre gruplar. Bir evi düşünün. İlkinde bütün lambalar tek panoya, bütün prizler başka panoya bağlıdır. İkincisinde her odanın kendi panosu vardır ve odadaki her şey oraya gider. Odaya yeni bir lamba eklemek istediğinizde kabloyu evin öbür ucuna kadar çekmezsiniz. Bölgesel yaklaşımın kablolamayı azaltabilmesinin ardındaki fikir budur.

| Ölçüt | Alan (domain) mimarisi | Bölgesel (zonal) mimari |
| --- | --- | --- |
| Gruplama | İşleve göre | Konuma göre |
| Örnek grup | Güç aktarma | Aracın sol ön bölümü |
| Kablolama | Aynı işlevin parçaları araca dağılmışsa hatlar uzar | Yakındaki parçalar aynı noktada toplanır, kablolama azalabilir |

Mimari değişse de birimlerin konuşması gerekir. Araç içi haberleşmenin temelini [CAN bus yazımızda](/blogs/can-bus) anlattık, mesajları [CAN simülatöründe](/simulasyonlar/can-simulator) deneyebilirsiniz.

### UN R156 ne istiyor?

R156, her araçta OTA bulunmasını şart koşan bir kural değildir. Yazılım güncellemelerinin nasıl yönetileceğini düzenler. [Kural metninde](https://eur-lex.europa.eu/eli/reg/2021/388/oj) öne çıkan başlıklar şöyle:

- Üreticinin bir SUMS işletmesi ve onayla ilgili yazılımın RXSWIN ile tanımlanabilmesi.
- Güncelleme başarısız olursa önceki sürüme dönülmesi ya da aracın güvenli duruma geçirilmesi.
- İşlemi tamamlamaya yetecek güç bulunması.
- Kullanıcının bilgilendirilmesi.
- Sürüş sırasında güvenli olmayabilecek güncellemelerde aracın sürülmesinin engellenmesi.

İkinci maddedeki "ya da" önemlidir. Kural tek bir çözüm dayatmaz. Üretici önceki sürüme dönmeyi seçebilir veya aracı güvenli duruma alacak başka bir yol tasarlayabilir. Son madde de her güncellemede aracın kilitleneceği anlamına gelmez, koşul güvenlikle ilgilidir.

### R155 ve R156 takvimi

R155 aracın siber güvenliğini, R156 yazılım güncellemelerini konu alır. AB'deki [siber güvenlik tarihleri](https://www.legislation.gov.uk/eur/2019/2144/annex/II/adopted?view=plain+extent&timeline=false) ile [2022/2236 sayılı düzenlemedeki](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32022R2236) R156 tarihleri şöyle:

| Tarih | R155 (siber güvenlik) | R156 (yazılım güncelleme) |
| --- | --- | --- |
| Temmuz 2022 | Yeni tipler | |
| 7 Temmuz 2024 | Tüm yeni araçlar | Tüm yeni tipler |
| 7 Temmuz 2026 | | Tüm yeni tamamlanmış araçlar |
| 7 Temmuz 2029 | | Sonradan tamamlanan araçlar |

Tablo genel takvimi gösterir, küçük seri üretimde tarihler farklı olabilir. R156 tarafında bir ayrıntı daha var: tescilden sonra aracın onaylı özelliklerini etkileyen yazılım güncellemesi yapan üreticiler için şartlar daha erken başladı. Bu durumda kural yeni tiplerde Temmuz 2022'den, tüm yeni araçlarda 7 Temmuz 2024'ten beri uygulanıyor.

Sonradan tamamlanan araç, yapımı birden fazla aşamada biten araçtır. Şasi üzerine kasa eklenen bir ticari araç buna örnektir.

Türkiye için [basında yer alan yönetmelik metnine](https://www.hukukihaber.net/motorlu-araclar-ve-romorklari-ile-bunlarin-aksam-sistem-ve-ayri-teknik-unitelerinin-tip-onayi-ve-piyasa-gozetimi-ve-denetimi-hakkinda-yonetmelik-ab2018858te-degisiklik-1/amp) göre, 24 Haziran 2026 tarihli ve 33290 sayılı Resmî Gazete'deki değişiklikle, tam araç olarak üretilen M ve N sınıfı araçlarda yazılım güncellemesi şartları 7 Temmuz 2026'dan itibaren aranıyor. Resmî işlem yapacaksanız düzenlemenin kendi metnini esas alın.

Yazılımla yakından ilgili iki konuyu daha okumak isterseniz [ADAS](/blogs/adas-nedir) ve [BMS](/blogs/bms-nedir) yazılarımıza bakabilirsiniz.

## Kaynaklar

- [Bosch Semiconductors: Software-defined vehicle](https://www.bosch-semiconductors.com/glossary/software-defined-vehicle/)
- [IEA: Vehicle software and software-defined vehicles](https://www.iea.org/reports/vehicle-software-and-software-defined-vehicles)
- [Texas Instruments: SPRY345 teknik belgesi](https://ti.com/lit/spry345)
- [UN R156 metni, AB Resmî Gazetesi 2021/388](https://eur-lex.europa.eu/eli/reg/2021/388/oj)
- [(AB) 2022/2236 (PDF)](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32022R2236)
- [VCA: Siber güvenlik ve yazılım güncelleme tarihleri](https://www.vehicle-certification-agency.gov.uk/?p=8716)
- [Hukuki Haber: Tip onayı yönetmeliği değişikliği (ikincil kaynak)](https://www.hukukihaber.net/motorlu-araclar-ve-romorklari-ile-bunlarin-aksam-sistem-ve-ayri-teknik-unitelerinin-tip-onayi-ve-piyasa-gozetimi-ve-denetimi-hakkinda-yonetmelik-ab2018858te-degisiklik-1/amp)
- [(AB) 2019/2144 sayılı tüzük, Ek II](https://www.legislation.gov.uk/eur/2019/2144/annex/II/adopted?view=plain+extent&timeline=false)
