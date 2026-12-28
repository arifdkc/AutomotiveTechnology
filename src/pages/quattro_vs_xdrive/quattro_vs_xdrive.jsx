import Article, { Figure, Points, Section, Table } from '../../components/article/Article';

const QuattroVsXDrive = ({ page }) => (
  <Article page={page}>
    <Section id="iki-karakter" title="İki Farklı Sürüş Karakteri">
      <p>Her iki sistem de aynı hedefe farklı yollardan ulaşmayı amaçlıyor: Mükemmel çekiş gücü.</p>

      <h3>Audi Quattro: "Yola Pençe Atmak"</h3>
      <p>Audi'nin felsefesi güvenlik ve tutunma üzerinedir. Geleneksel Torsen (Torque Sensing) tabanlı
        Quattro, motor gücünü sürekli olarak dört tekerleğe dağıtır. Amaç, aracı "rayda gidiyormuş"
        gibi stabil tutmak ve her türlü hava koşulunda maksimum çekiş (Traction) sağlamaktır.</p>
      <Points items={['Güvenlik Odaklı', 'Zorlu Koşullar', 'Sürekli 4x4']} />
      <Figure src="/2022_Audi_A4.webp" alt="Mavi Audi A4">Audi A4 quattro</Figure>

      <h3>BMW xDrive: "Sürüş Keyfini Korumak"</h3>
      <p>BMW'nin önceliği dinamizmdir. xDrive, normal şartlarda gücün %60'ını arka tekerleklere
        ileterek markanın ikonik "arkadan itiş" (Rear Wheel Drive) hissini korur. Ön tekerleklere
        giden pay, ihtiyaca göre artar veya azalır. Bu, sürücüye kontrol edilebilir bir sportiflik
        sunar.</p>
      <Points items={['Dinamik Performans', 'Sürüş Keyfi', 'Adaptif Dağılım']} />
      <Figure src="/BMW-M3-Competition-xDrive-5.webp" alt="Gri BMW M3">BMW M3 Competition xDrive</Figure>
    </Section>

    <Section id="quattro-mimarisi" title="Audi Quattro Teknik Mimarisi">
      <p><strong>Audi quattro</strong> Audi’nin farklı dönemlerde geliştirdiği bir kalıcı/yarı-kalıcı dört
        çeker ailesidir; mekanik diferansiyel tasarımlar (ör. Torsen, crown-gear) ile elektronik kontrollü
        çok-disk kavramalara kadar değişen uygulamaları vardır. Quattro genelde mekanikçe
        "arka-ağırlıklı/denge" ve yüksek mekanik dayanıklılığa vurgu yapar, motorun konumuna göre
        (boylamasına veya enlemesine) farklı Quattro sistemleri kullanır.</p>

      <h3>Mekanik Diferansiyel</h3>
      <p>Daha fazla mekanik çözüm: tork yönlendirme büyük ölçüde diferansiyel dişlilerinin fiziksel
        davranışıyla olur. Diferansiyel, torku mekanik olarak "daha çok kaymaya sahip olmayan" aksa
        aktarır. Bu, bazı durumlarda daha "öngörülebilir" ve dayanıklı kabul edilir. Ancak kesin tork
        yönlendirmede elektronik kontrollü kavramalara göre daha sınırlı olabilir.</p>
      <Figure src="/torsen_diferansiyel.jpeg" alt="Dişlileri görünen Torsen diferansiyel">Torsen diferansiyel</Figure>

      <h3>Anında Yönlendirme ve Limitler</h3>
      <p>"Anında" yönlendirme sağlar ama mekanik limitler vardır. Torsen'in tork bias oranı (TBR) ve
        tipine göre maksimum aktarılabilecek oran modele göre değişir (ör. 75%, 80% gibi).</p>

      <h3>Yeni Nesil Quattro Ultra</h3>
      <p>Yakıt verimliliği için geliştirilen daha yeni bir sistemdir. Geleneksel Torsen merkez
        diferansiyelini tamamen kaldırır. Bunun yerine, iki adet elektronik kontrollü kavrama kullanır:
        Biri şanzımanın arkasında, diğeri arka diferansiyelin içindedir.</p>

      <h3>Teknolojik İyileştirmeler</h3>
      <p>Sistem, direksiyon açısı, gaz kelebeği konumu gibi verileri saniyede yüzlerce kez izleyerek
        kaymayı tahmin eder. Kayma gerçekleşmeden önce, 250 milisaniyenin altında her iki kavrama da
        kapanmaya başlar ve %70'e kadar torku arka tekerleklere gönderebilir. Yakıt ekonomisini
        iyileştirir ve anlık tepki verme yeteneği sayesinde sürekli AWD hissi verir.</p>

      <h3>Enlemesine Motorlu Sistem (Haldex Tabanlı Quattro)</h3>
      <p>Motorun yanlamasına (enlemesine) monte edildiği modellerde (daha kompakt modeller) kullanılır.
        Öncelikle önden çekişli bir sistemdir. Ön şanzımandan gelen bir tahrik mili, arka aksa tork
        gönderir ve arka diferansiyelin hemen önüne Haldex kavrama ünitesi yerleştirilmiştir. Ön
        tekerlekler tutuş kaybettiğinde, sensörler bunu algılar ve kontrol ünitesi elektrik motorunu
        aktive ederek ıslak çok plakalı kavrama paketini kapatır. Arka aksa kullanılabilir torkun %50'sine
        kadar gönderebilir. Basit, kompakt ve verimlidir. Ancak sürekli AWD değildir.</p>
      <Figure src="/quatro_system.jpg" alt="Haldex kavramalı quattro sisteminin araç üzerindeki yerleşimi">Audi Quattro Haldex Diferansiyel Sistemi</Figure>
    </Section>

    <Section id="xdrive-mimarisi" title="BMW xDrive Teknik Mimarisi">
      <p>BMW xDrive, güç paylaşımlarını ıslak çok-diskli (wet clutch) üniteleri ve elektronik kontrol ile çok hızlı biçimde ayarlar.</p>

      <h3>Transfer Kutusu ve Elektronik Kontrol</h3>
      <p>Transfer kutusunda veya aktarma organlarında elektronik kontrollü çok-disk kavrama (wet clutch)
        kullanır; elektronik beyin (ECU) verilerine göre milisaniyeler içinde önden arkaya/arkadan öne
        tork aktarımı yapabilir. Çoğu xDrive kurulumunda sistem ESC (stability control) ile yakın
        entegrasyondadır; gerektiğinde frenleme ve motor kontrolüyle birlikte çalışır.</p>

      <h3>Esnek ve Hızlı Tork Dağılımı</h3>
      <p>Elektronik kontrollü; daha esnek ve hızlı tork dağılımı sağlar (ayrıca sürüş modlarına bağlı
        değişiklikler kolaydır). Fakat teoride elektronik donanımın/aktüatörün arızalanması durumunda
        sistem farklı davranabilir.</p>

      <h3>Farklı Faktörlerin Entegrasyonu</h3>
      <p>Sistem, tekerlek hızının yanı sıra direksiyon açısı, fren kuvveti ve gaz pedalına uygulanan
        basınç gibi diğer faktörleri de ölçer. Ardından, bu birleşik veri noktalarını kullanarak aracın
        belirli bir durumda mümkün olan en iyi şekilde tepki vermesini sağlar.</p>

      <h3>Değişken Tork Dağılımı</h3>
      <p>Normal şartlar altında xDrive, gücü ön ve arka akslar arasında 40-60 ön-arka oranıyla dağıtır.
        Bu oran, gerçek zamanlı sürüşte yol yüzey koşullarının değişmesine bağlı olarak 50-50'den
        0-100'e kadar değişken hızlarda sürekli değişir.</p>
      <Figure src="/xdrive_system1.jpg" alt="xDrive aktarma organlarının üstten görünümü">BMW xDrive Elektronik Kontrollü Sistem</Figure>
    </Section>

    <Section id="kaputun-altinda" title="Kaputun Altındaki Teknoloji">
      <h3>Quattro: Mekanik Zeka</h3>
      <p>Sistemin kalbi, tamamen mekanik dişlilerden oluşan Torsen Diferansiyeldir. Elektronik
        sensörlere veya işlemcilere ihtiyaç duymaz. Fizik kurallarına göre çalışır; bir aks patinaja
        düştüğünde, tork anında mekanik kilitlenme (Mechanical Locking) ile tutunan aksa aktarılır.</p>

      <h3>xDrive: Dijital Beyin</h3>
      <p>Sistemin beyni, şanzıman çıkışındaki Transfer Kutusu ve içindeki Çok Plakalı Kavramadır
        (Multi-plate Clutch). Bir servo motor, plakaları sıkıştırarak gücü öne iletir. DSC
        sensörlerinden gelen verilerle (direksiyon açısı, gaz pedalı) saniyede yüzlerce kez analiz
        yapar.</p>

      <Table
        head={['', 'Quattro (Torsen)', 'xDrive (ECU)']}
        rows={[
          ['Avantaj', 'Gecikmesiz tepki, aşırı ısınma sorunu yok', 'Proaktif (Öngörülü) müdahale, yakıt verimliliği'],
          ['Dezavantaj', 'Sürtünme kaynaklı yakıt tüketimi', 'Mekanik sistemlere göre daha karmaşık yapı'],
          ['Tork dağılımı', 'Ön %40, arka %60', 'Ön %40, arka %60'],
        ]}
      />
    </Section>

    <Section id="sonuc" title="Sonuç: Hangisi Daha İyi?">
      <p>Kazanan yoktur, <strong>amaca uygunluk</strong> vardır. Eğer zorlu kış şartlarında, dağ
        yollarında mutlak güvenilirlik arıyorsanız Quattro'nun mekanik sağlamlığı rakipsizdir. Ancak
        virajlı yollarda sportif sürüş arıyor ve teknolojinin sınırlarını hissetmek istiyorsanız xDrive
        size daha fazla gülümseme vaat eder.</p>
      <p>Audi Quattro ve BMW xDrive, benzer amaçlarla geliştirilmiş iki dört tekerlekten çekiş sistemidir.
        Ancak aralarındaki temel fark, bu gücü yola <strong>nasıl</strong> ve <strong>hangi
          felsefeyle</strong> aktardıklarıdır. Bu yüzden “en iyi” sistemi seçmek, tamamen kullanım amacına
        bağlıdır.</p>
      <Table
        head={['Önceliğiniz', 'Uygun sistem']}
        rows={[
          ['Maksimum güvenlik ve denge', 'Audi Quattro'],
          ['Zorlu arazi ve ralli tipi kullanım', 'Audi Quattro'],
          ['Sürüş keyfi ve arka itiş karakteri', 'BMW xDrive'],
          ['Modifikasyon ve performans artışı', 'BMW xDrive'],
        ]}
      />
      <p>Sonuç olarak, Quattro daha çok <strong>istikrar ve tutunma</strong> odaklı çalışırken, xDrive
        ise <strong>dinamik sürüş ve eğlence</strong> odaklı geliştirilmiştir. Her iki sistem de kendi
        alanında üst düzey başarı sunar.</p>
      <blockquote>“En iyi çekiş sistemi yoktur, amaca en uygun çekiş sistemi vardır.”</blockquote>
      <Figure src="/audi_and_bmw.webp" alt="Yarısı Audi, yarısı BMW olan bir otomobilin arkadan görünümü">İki Efsanevi Alman Mühendisliği</Figure>
      <h3>Özet Karşılaştırma</h3>
      <Table
        head={['Özellik', 'Audi Quattro', 'BMW xDrive']}
        rows={[
          ['Temel Felsefe', 'Güvenlik ve Tutunma', 'Dinamik ve Sürüş Keyfi'],
          ['Çalışma Prensibi', 'Mekanik (Torsen)', 'Elektronik (Çok Plakalı Kavrama)'],
          ['Tepki Süresi', 'Anlık (Mekanik)', 'Çok Hızlı (Elektronik)'],
          ['Yakıt Verimliliği', 'Orta', 'İyi'],
          ['Bakım Maliyeti', 'Düşük', 'Orta-Yüksek'],
        ]}
      />
    </Section>

    <Section id="elektrikli-awd" title="Geleceğin Teknolojisi: Elektrikli AWD">
      <p>Otomotiv dünyası elektriklendikçe (Audi e-tron ve BMW iX), mekanik şaftlar yerini elektrik
        motorlarına bırakmaktadır. Artık tork dağılımı mekanik dişlilerle değil, milisaniyeler içinde
        yazılım algoritmalarıyla yapılmaktadır.</p>
    </Section>
  </Article>
);

export default QuattroVsXDrive;
