import Article, { Callout, Points, Section, Table } from '../../components/article/Article';
import Engine from '../../components/engine/Engine';

const Otto = ({ page }) => (
  <Article page={page}>
    <Section id="otto-cevrimi" title="Otto Çevrimi Nedir?">
      <p>
        Otto çevrimi, yakıtın yanmasıyla oluşan yüksek basıncın pistonları aşağı-yukarı hareket ettirerek bu
        doğrusal enerjiyi döner torka dönüştürdüğü bir motor türüdür.
      </p>
      <p>
        Bu sistemde amaç; yakıtın yanmasıyla oluşan yüksek basıncın pistonları aşağı-yukarı hareket ettirmesini
        sağlamak ve bu <strong>doğrusal enerjiyi (piston hareketi), krank mili aracılığıyla döner torka
          (tekerlek hareketi) dönüştürmektir.</strong>
      </p>
    </Section>

    <Section id="benzinli-ve-dizel" title="Benzinli ve Dizel Motor Farkları">
      <h3>Benzinli Motorun Çalışma Şekli (Otto Prensibi)</h3>
      <p>
        Benzinli motorlar, <strong>kıvılcım ile ateşleme (Spark Ignition)</strong> yapan içten yanmalı motorlardır.
        Yakıt ve hava karışımı silindir içine alınır, piston tarafından sıkıştırılır ve tepe noktasında{' '}
        <strong>buji</strong> tarafından ateşlenir.
      </p>

      <h3>Dizel Motorun Çalışma Şekli (Dizel Çevrimi)</h3>
      <p>
        Dizel motorlar, <strong>yüksek basınç ile sıkıştırma (Compression Ignition)</strong> prensibiyle çalışır.
        Bu motorlarda buji yoktur. Silindire sadece hava alınır ve çok yüksek oranda sıkıştırılır.
      </p>

      <h3>Özet Karşılaştırma Tablosu</h3>
      <Table
        head={['Özellik', 'Benzinli (Otto)', 'Dizel']}
        rows={[
          ['Ateşleme', 'Buji Kıvılcımı ile', 'Sıkışan havanın ısısıyla'],
          ['Emilen Madde', 'Hava + Yakıt', 'Sadece Hava'],
          ['Sıkıştırma Oranı', 'Düşük (8:1 - 12:1)', 'Yüksek (14:1 - 25:1)'],
        ]}
      />
    </Section>

    <Section id="dort-zaman" title="Dört Zamanlı Çalışma Prensibi">
      <p>
        Günümüz araçlarının çoğu 4 zamanlı prensibe göre çalışır. Aşağıdaki kesitte krank açısını kaydırarak
        her zamanı izleyebilirsiniz:
      </p>
      <Engine />

      <h3>1. Emme Zamanı (Intake)</h3>
      <p>Piston aşağı inerken (Üst Ölü Noktadan Alt Ölü Noktaya) silindir içinde vakum oluşur. Emme supabı açıktır. Benzinli motorlarda hava-yakıt karışımı, dizel motorlarda ise sadece hava silindir içine emilir.</p>

      <h3>2. Sıkıştırma Zamanı (Compression)</h3>
      <p>Emme ve egzoz supapları kapanır. Piston yukarı çıkarak içerideki karışımı veya havayı sıkıştırır. Bu işlem sırasında basınç ve sıcaklık hızla artar. Bu süreç termodinamikte "adyabatik" (ısı alışverişsiz) olarak modellenir.</p>

      <h3>3. Ateşleme ve Genleşme (Ignition & Power)</h3>
      <p><strong>Motorun güç ürettiği tek zamandır.</strong> Piston tepe noktadayken; benzinli motorda buji çakar, dizel motorda yakıt püskürtülür. Oluşan patlama ile piston büyük bir kuvvetle aşağı itilir. Kimyasal enerji hareket enerjisine dönüşür.</p>

      <h3>4. Egzoz Zamanı (Exhaust)</h3>
      <p>Genleşme bittikten sonra piston tekrar yukarı çıkar. Egzoz supabı açılır ve yanmış atık gazlar pistonun itme kuvvetiyle egzoz manifoldundan dışarı atılır. Döngü tamamlanır.</p>
    </Section>

    <Section id="terimler" title="İngilizce Terimler">
      <Points items={[
        'Internal Combustion: İçten Yanmalı', 'Spark Plug: Buji', 'Stroke: Zaman / Vuruş', 'Efficiency: Verimlilik',
      ]} />
    </Section>

    <Callout
      title="Motoru kendiniz çalıştırın"
      text="Piston simülasyonunda krank açısını adım adım ilerletin."
      to="/simulasyonlar/piston-simulasyonu" linkText="Simülasyonu aç"
    />
  </Article>
);

export default Otto;
