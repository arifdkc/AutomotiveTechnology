import { Link } from 'react-router-dom';
import Article, { Figure, Points, Section, Table } from '../../components/article/Article';

const Wankel = ({ page }) => (
  <Article page={page}>
    <Section id="wankel-nedir" title="Wankel Motoru Nedir?">
      <p>
        Dairesel hareketin saf güce dönüşümü. Geleneksel pistonların ataletini reddeden, Felix Wankel'in
        mühendislik dehası ve Mazda'nın RX efsanesi.
      </p>
      <p>Wankel motor, geleneksel pistonlu motorlardan farklı olarak dönen üçgen biçimli bir rotorla çalışan içten yanmalı bir motor tipidir.</p>
      <p>Bu motor tipi, daha az hareketli parçaya sahip olduğundan daha pürüzsüz bir çalışma sağlar ve titreşimi azaltır.</p>
      <p>Wankel motor, küçük hacminden yüksek güç üretmesiyle geleneksel motorlardan ayrılır. Buna karşılık yanma odasının geniş yüzeyi ısı kaybını artırır; bu yüzden termal verimliliği pistonlu motorlardan düşüktür.</p>
      <Figure src="/wankel-motor.webp" alt="Atölye tezgâhında, rotoru görünen Wankel motoru">Wankel motorunun gövdesi ve rotoru</Figure>
    </Section>

    <Section id="ana-parcalar" title="Ana Parçalar">
      <h3>Epitrokoid Gövde</h3>
      <p>
        Wankel motorunun kalbi oval değil, matematiksel olarak "Epitrokoid" adı verilen özel bir eğridir.
        Bu geometri, rotorun üç köşesinin de her an gövdeye temas etmesini sağlayarak{' '}
        <strong>değişken hacimli odacıklar</strong> yaratır.
      </p>
      <h3>Eksantrik Mil</h3>
      <p>
        Pistonlu motordaki krank milinin karşılığıdır. Rotorun yörüngesel dönüşünü, şanzımana iletilecek
        dairesel tork hareketine çevirir. Rotor hızı ile mil hızı arasında <strong>1:3 oranı</strong> vardır.
      </p>
      <h3>Apex Keçeleri</h3>
      <p>
        Mühendisliğin en büyük zorluğu. Rotorun üç ucunda bulunan bu parçalar, yanma odasını izole eder.
        Segmanların aksine merkezkaç kuvvetiyle çalışır ve motorun en kritik (ve en zayıf) noktasıdır.
      </p>
    </Section>

    <Section id="cevrim" title="4 Zamanlı Dairesel Çevrim">
      <Figure src="/wankel_asama.webp" alt="Wankel motorunda emme, sıkıştırma, ateşleme ve egzoz sırasında rotorun konumu">
        Soldan sağa: emme, sıkıştırma, ateşleme, egzoz
      </Figure>
      <h3>1. Emme</h3>
      <p>Rotor dönerken hacim genişler, portlar açılır ve vakumla karışım içeri çekilir.</p>
      <h3>2. Sıkıştırma</h3>
      <p>Karışım, gövdenin daralan kısmına taşınır. Hacim küçülür, basınç artar.</p>
      <h3>3. Ateşleme</h3>
      <p>Çift buji ile ateşleme gerçekleşir. Genişleyen gaz rotoru iterek tork üretir.</p>
      <h3>4. Egzoz</h3>
      <p>Rotor dönüşüne devam ederken egzoz portu açılır ve yanmış gazlar tahliye edilir.</p>
    </Section>

    <Section id="karsilastirma" title="Teknik Verimlilik Karşılaştırması">
      <Table
        head={['Parametre', 'Wankel (Rotary) 13B', 'Pistonlu (Otto) 2.0L']}
        rows={[
          ['Güç Yoğunluğu (HP/Litre)', 'Çok Yüksek (~170 HP/L)', 'Ortalama (~80-100 HP/L)'],
          ['Hareketli Parça Sayısı', '3 Ana Parça (2 Rotor + 1 Mil)', '40+ Parça (Piston, Valf, Yay...)'],
          ['Termal Verimlilik', 'Düşük (Isı kaybı yüzey alanı geniş)', 'Yüksek'],
        ]}
      />
    </Section>

    <Section id="terimler" title="İngilizce Terimler">
      <Points items={['Eccentric Shaft: Eksantrik Mil', 'Spark Plug: Buji', 'Stroke: Zaman / Vuruş', 'Efficiency: Verimlilik']} />
      <p>Diğer terimler için <Link to="/vocabulary">Teknoloji Sözlüğü</Link>ne bakabilirsiniz.</p>
    </Section>
  </Article>
);

export default Wankel;
