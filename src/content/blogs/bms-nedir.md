---
title: "BMS Nedir? Elektrikli Araçta Batarya Yönetim Sistemi"
description: "BMS'in ne yaptığını, ekrandaki şarj yüzdesinin nasıl hesaplandığını, hücre dengelemeyi ve SoC, SoH, SoP kavramlarını sade dille anlattık."
date: 2026-12-26
category: nedir
image: /bms-kapak.webp
---

## Kısa özet

Elektrikli araçtaki büyük batarya tek parça değildir, çok sayıda küçük hücreden oluşur. BMS (batarya yönetim sistemi) bu hücrelerin başında duran gözetmendir. Gerilimi, akımı ve sıcaklığı sürekli ölçer, bataryada ne kadar enerji kaldığını hesaplar, bir değer güvenli sınırın dışına çıkarsa devreye girer.

Bir sınıf öğretmenini düşünün. Her öğrenciyi ayrı ayrı izler, geride kalanı fark eder, tehlikeli bir durum görürse dersi durdurur. BMS de hücrelere benzer şekilde yaklaşır: hepsini tek tek takip eder, aralarındaki farkı azaltmaya çalışır, gerektiğinde bataryanın bağlantısını keser.

Bilmeniz gerekenler:

- Ekrandaki şarj yüzdesi doğrudan ölçülmez. BMS'in ölçümlerden çıkardığı bir tahmindir.
- BMS bataryayı aşırı şarjdan, aşırı boşalmadan, yüksek akımdan ve uygunsuz sıcaklıktan korumak için çalışır.
- Bataryayla ilgili bir uyarı görürseniz sistem bir sorun algılamış olabilir. Uyarıyı görmezden gelmeyin, kullanım kılavuzunuza ve yetkili servise başvurun.

## Ekrandaki yüzde nereden geliyor?

Yakıt deposunda seviyeyi görmek kolaydır, çünkü içeride ölçülebilen bir sıvı vardır. Bataryanın içine bakıp kalan enerjiyi aynı rahatlıkla okuyamazsınız. BMS bu yüzden dolaylı bir yol izler: hücrelerden gelen gerilim, akım ve sıcaklık bilgisini kullanarak [şarj durumunu tahmin eder](https://www.mdpi.com/1996-1073/15/12/4227).

Bunu bir banka hesabına benzetebilirsiniz. Başlangıçtaki parayı biliyor, giren ve çıkan tutarları yazıyorsanız bakiyeyi de bilirsiniz. Ama kayıtlarda küçük hatalar varsa hesapladığınız bakiye yavaş yavaş gerçek bakiyeden uzaklaşır. Gösterilen yüzdeye de kesin bir sayım sonucu olarak değil, iyi hesaplanmış bir tahmin olarak bakmak gerekir.

Aynı nedenle iki aracın yüzdesini karşılaştırırken temkinli olun. Yüzde 50 yazısı, bataryanın kendi kapasitesinin yarısını anlatır, kaç kilometre gideceğinizi değil. Biri küçük, diğeri büyük iki şişenin ikisi de yarı dolu olabilir, ama içlerindeki su aynı miktarda değildir. Yola çıkarken yüzdeye bakmak yerine varışta ne kadar pay kalacağını düşünmek daha sağlıklı bir alışkanlıktır.

## Hücreler neden dengelenir?

Aynı pakette yan yana duran hücreler her zaman aynı doluluk seviyesinde olmaz. Biri üst sınıra ulaştığında, diğerlerinde hâlâ yer olsa bile o hücreyi korumak için şarjın durması gerekir. Boşalırken de benzer bir durum yaşanır: ilk boşalan hücre [bütün paketi sınırlar](https://arxiv.org/pdf/2411.05478).

Dengeleme bu farkı küçültür. Böylece paketteki enerjinin daha büyük bölümü kullanılabilir hâle gelir. Bu iş arka planda yürür, sürücünün ayrıca bir şey yapmasını gerektirmez.

## Teknik detay

BMS, İngilizce Battery Management System ifadesinin kısaltmasıdır. Türkçede batarya yönetim sistemi denir.

### Ölçme ve izleme

Sistemin temel girdileri [hücre gerilimi, sıcaklık ve akımdır](https://infineon.com/cms/en/applications/automotive/electric-drive-train/automotive-bms/high-voltage). Yüksek gerilimli paketlerde bunlara yalıtım izleme de eklenir. Amaç, yüksek gerilim devresiyle araç gövdesi arasındaki yalıtımın bozulup bozulmadığını anlamaktır.

BMS, termal kaçağı algılamaya yönelik işlevler de içerebilir. Termal kaçak, bir hücrede ısınmanın kendi kendini besleyerek kontrolden çıkmasıdır. Buradaki kilit kelime algılamadır. Böyle bir olayı fark etmek, onun hiç yaşanmayacağı anlamına gelmez.

### SoC, SoH ve SoP

Bu üç kavram sık karıştırılır. Yine şişe örneğiyle gidelim: SoC şişenin ne kadar dolu olduğunu, SoH şişenin ilk günkü hacmini ne ölçüde koruduğunu, SoP ise şişenin o anda ne kadar hızlı boşaltılabileceğini veya doldurulabileceğini anlatır. Üçü birbirinden ayrı sorulardır. Dolu bir bataryanın sağlık durumu düşük, sağlıklı bir bataryanın şarjı az olabilir.

| Kısaltma | İngilizce açılımı | Türkçesi | Yanıtladığı soru |
| --- | --- | --- | --- |
| SoC | State of Charge | Şarj durumu | Şu anda ne kadar dolu? |
| SoH | State of Health | Sağlık durumu | Yeni hâline göre ne durumda? |
| SoP | State of Power | Güç durumu | Şu anda ne kadar güç verebilir veya alabilir? |

SoC hesabında kullanılan yöntemlerden biri [coulomb sayımıdır](https://www.analog.com/en/resources/technical-articles/a-closer-look-at-state-of-charge-and-state-health-estimation-tech.html). Bataryaya giren ve çıkan akım zaman üzerinden toplanır, sonuç bilinen bir başlangıç değerine eklenir. Yöntemin mantığı basittir, zayıf yanı da aynı yerden gelir: başlangıç değeri yanlışsa sonuç da yanlış olur, akım ölçümündeki küçük sapmalar ise toplandıkça büyür.

### Pasif ve aktif dengeleme

![Solda pasif dengeleme: dolu hücrenin fazla yükü dirençte ısıya dönüşür. Sağda aktif dengeleme: yük, dolu hücreden az dolu hücreye aktarılır.](/bms-dengeleme.webp)

Dengeleme için iki temel yaklaşım vardır. Hangisinin seçileceği [verim ile maliyet arasındaki tercihe](https://iris.polito.it/bitstream/11583/2984791/1/Review%20on%20Battery%20State%20Estimation%20and%20Management%20Solutions.pdf) bağlıdır.

| Özellik | Pasif dengeleme | Aktif dengeleme |
| --- | --- | --- |
| Fazla yüke ne olur? | Dirençte ısıya dönüşür | Başka hücreye aktarılır |
| Devre yapısı | Basit | Karmaşık |
| Maliyet | Düşük | Yüksek |

Su dolu bardaklarla düşünürsek, pasif yöntem fazla suyu lavaboya döker. Aktif yöntem ise suyu dolu bardaktan boş olana taşır. İkincisi kulağa daha mantıklı gelir, ancak taşıma işi için ek donanım ve kontrol gerekir.

### Koruma ve güvenli durum

BMS [aşırı şarj, aşırı deşarj, aşırı akım ve aşırı sıcaklığa](https://www.nxp.com/docs/en/white-paper/SFBPBMSWP.pdf) karşı koruma sağlar. NXP'nin belgesinde bu durumlar için güvenli durum, kontaktörlerin açılması olarak tanımlanır. Kontaktör, yüksek akım taşıyan ve elektrikle kumanda edilen bir anahtardır. Açıldığında batarya devreden ayrılır. Evdeki sigortanın atmasına benzer bir mantık vardır: elektriğin kesilmesi can sıkıcıdır, ama sorunun büyümesine izin vermekten iyidir.

Isıl yönetim de BMS'in ilgi alanındadır. Ölçülen sıcaklıklar, bataryanın ne zaman soğutulacağına veya ısıtılacağına karar vermekte kullanılır.

### İşlevsel güvenlik: ASIL ne anlatır?

ASIL (Automotive Safety Integrity Level), otomotiv güvenlik bütünlüğü seviyesi demektir. A'dan D'ye uzanan ölçekte D en sıkı gereksinimleri ifade eder. [Infineon](https://infineon.com/cms/en/applications/automotive/electric-drive-train/automotive-bms/high-voltage) ve [NXP](https://www.nxp.com/docs/en/white-paper/SFBPBMSWP.pdf) gibi üreticiler, ASIL D'ye kadar destekleyen BMS çözümleri sunuyor. Bu bilgi her araçtaki BMS'in aynı seviyede olduğunu göstermez.

### Araçtaki diğer sistemlerle ilişki

BMS'in ürettiği bilgi, araçtaki başka birimlerin de işine yarar. Kontrol ünitelerinin birbirleriyle nasıl konuştuğunu [CAN bus yazımızda](/blogs/can-bus) okuyabilir, mesajların akışını [CAN simülatöründe](/simulasyonlar/can-simulator) deneyebilirsiniz. Araç yazılımlarının uzaktan nasıl yenilendiğini [OTA yazımızda](/blogs/yazilim-tanimli-arac-ota-nedir), sürüş desteklerini ise [ADAS yazımızda](/blogs/adas-nedir) anlattık.

## Kaynaklar

- [Infineon: Yüksek gerilimli otomotiv BMS](https://infineon.com/cms/en/applications/automotive/electric-drive-train/automotive-bms/high-voltage)
- [NXP: BMS işlevsel güvenlik teknik belgesi (PDF)](https://www.nxp.com/docs/en/white-paper/SFBPBMSWP.pdf)
- [Ashok ve diğerleri, 2022, Energies (MDPI)](https://www.mdpi.com/1996-1073/15/12/4227)
- [Di Luca ve diğerleri, batarya durum tahmini ve yönetimi derlemesi, Politecnico di Torino (PDF)](https://iris.polito.it/bitstream/11583/2984791/1/Review%20on%20Battery%20State%20Estimation%20and%20Management%20Solutions.pdf)
- [Analog Devices: SoC ve SoH tahmin yöntemleri](https://www.analog.com/en/resources/technical-articles/a-closer-look-at-state-of-charge-and-state-health-estimation-tech.html)
- [Hücre dengeleme yöntemleri derlemesi, arXiv 2411.05478 (PDF)](https://arxiv.org/pdf/2411.05478)
