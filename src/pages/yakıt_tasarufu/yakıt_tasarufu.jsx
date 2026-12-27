import Article, { Section, Table } from '../../components/article/Article';

const YakitTasarrufu = ({ page }) => (
    <Article page={page}>
        <p>
            Arabanızın çok yakmasından şikayetçiyseniz, çözüm düşündüğünüz kadar pahalı olmayabilir. Çoğu sürücü yakıt tüketimini motor gücü, araç yaşı veya marka ile ilişkilendirir. Oysa gerçek çoğu zaman çok daha basittir.
        </p>
        <p>
            Yakıt tüketimini belirleyen en büyük faktörlerden biri, direksiyon başındaki alışkanlıklarınızdır. Sürüş tarzınızı değiştirerek, aracınızı değiştirmeden bile ciddi tasarruf sağlamak mümkündür.
        </p>
        <blockquote><p>Uzmanlara göre doğru sürüş teknikleri ve düzenli bakım ile yakıt tüketiminde <strong>%30’a varan düşüş</strong> sağlanabilir.</p></blockquote>

        <Section id="yakitinizi-gizlice-tuketen-surus-hatalari" title="Yakıtınızı Gizlice Tüketen Sürüş Hataları">
            <p>
                Birçok sürücü farkında olmadan yakıt tüketimini artıran alışkanlıklar geliştirir. Özellikle şehir içi trafikte yapılan küçük hatalar, uzun vadede ciddi maliyetlere dönüşebilir.
            </p>
        </Section>

        <Section id="yumusak-ve-ongorulu-surus" title="Yumuşak ve Öngörülü Sürüş">
            <p>
                Gaz pedalına sert basmak sadece aracınızı hızlandırmaz. Aynı zamanda motorun kısa sürede daha fazla yakıt tüketmesine neden olur. Ani hızlanmalar ve sert frenler, özellikle şehir içi trafikte yakıt tüketiminin en büyük düşmanıdır.
            </p>
            <p>
                Akıcı ve sakin sürüş, aracın motor yükünü azaltarak daha verimli çalışmasını sağlar. Trafik akışını önceden okumak, takip mesafesini korumak ve ani manevralardan kaçınmak yakıt tasarrufunun temelini oluşturur.
            </p>
            <h3>Avantajları</h3>
            <ul>
                <li>Yakıt tüketiminde %10 – 25 azalma</li>
                <li>Fren ve motor sistemlerinde daha az aşınma</li>
                <li>Daha konforlu sürüş deneyimi</li>
            </ul>
        </Section>

        <Section id="sabit-hizda-surus" title="Sabit Hızda Sürüş">
            <p>
                Uzun yolculuklarda hızınızı sürekli değiştirmek, motorun daha fazla çalışmasına neden olur. Araçlar genellikle 90 – 110 km/s hız aralığında en verimli yakıt tüketim değerlerine ulaşır.
            </p>
            <p>
                Hız sabitleyici (cruise control) sistemi, gaz pedalına uygulanan baskıyı dengede tutarak yakıt tüketimini azaltabilir.
            </p>
            <h3>Avantajları</h3>
            <ul>
                <li>Uzun yolda %5 – 10 yakıt tasarrufu</li>
                <li>Daha az sürüş yorgunluğu</li>
                <li>Daha stabil motor performansı</li>
            </ul>
            <p>Not: Engebeli yollarda cruise control yerine manuel kontrol daha verimli olabilir.</p>
        </Section>

        <Section id="dogru-vites-ve-motor-devri-kullanimi" title="Doğru Vites ve Motor Devri Kullanımı">
            <p>
                Manuel araç kullanıcıları için en kritik konulardan biri vites değişim zamanıdır. Motorun yüksek devirde gereksiz çalışması yakıt tüketimini ciddi şekilde artırabilir.
            </p>
            <p>Genel olarak:</p>
            <ul>
                <li>Benzinli araçlar: 2000 – 2500 devir</li>
                <li>Dizel araçlar: 1500 – 2000 devir</li>
            </ul>
            <p>aralığında vites değişimi yakıt verimliliğini artırır.</p>
            <h3>Avantajları</h3>
            <ul>
                <li>%5 – 8 yakıt tasarrufu</li>
                <li>Motor ömrünün uzaması</li>
                <li>Daha dengeli sürüş performansı</li>
            </ul>
        </Section>

        <Section id="rolantide-beklemek-gercekten-zararli-mi" title="Rölantide Beklemek Gerçekten Zararlı mı?">
            <p>
                Birçok sürücü kısa beklemelerde motoru çalıştırmaya devam eder. Ancak motor rölantideyken de yakıt tüketmeye devam eder.
            </p>
            <p>
                Uzmanlar, 1 dakikadan uzun beklemelerde motorun kapatılmasını önerir. Start-stop sistemine sahip araçlarda bu sistemin aktif kullanılması yakıt tasarrufuna katkı sağlar.
            </p>
            <h3>Avantajları</h3>
            <ul>
                <li>%5 – 10 yakıt tasarrufu</li>
                <li>Daha düşük karbon emisyonu</li>
                <li>Motorun gereksiz çalışmasının önlenmesi</li>
            </ul>
        </Section>

        <Section id="arac-bakimi-yakit-tuketimini-ne-kadar-etkiler" title="Araç Bakımı Yakıt Tüketimini Ne Kadar Etkiler?">
            <p>
                Sürüş alışkanlıkları kadar, aracın bakım durumu da yakıt tüketiminde önemli rol oynar. Bakımsız araçlar fabrika verilerinin çok üzerinde yakıt tüketebilir.
            </p>
            <h3>Motor Yağı ve Motor Verimliliği</h3>
            <p>
                Motor yağı, motor parçaları arasındaki sürtünmeyi azaltarak motorun daha rahat çalışmasını sağlar. Kalitesiz veya eski yağ kullanımı, motorun daha fazla güç harcamasına ve dolayısıyla daha fazla yakıt tüketmesine neden olur.
            </p>
            <p>Tasarruf Potansiyeli: %2 – 5 arası yakıt tasarrufu</p>
            <h3>Hava ve Yakıt Filtresi Kontrolü</h3>
            <p>
                Tıkalı hava filtresi, motora giren oksijen miktarını azaltarak yanma verimini düşürür. Bu durum motorun daha fazla yakıt tüketmesine yol açabilir.
                Yakıt filtresi ise enjektörlerin düzgün çalışmasını sağlayarak motor performansını doğrudan etkiler.
            </p>
            <p>Tasarruf Potansiyeli: %5’e kadar yakıt tasarrufu</p>
            <h3>Bujiler ve Ateşleme Sistemi</h3>
            <p>
                Aşınmış bujiler, yakıtın tam yanmasını engelleyerek performans kaybına ve yakıt tüketiminde artışa neden olabilir.
            </p>
            <p>Tasarruf Potansiyeli: %2 – 4 yakıt tasarrufu</p>
        </Section>

        <Section id="lastik-secimi-ve-yakit-ekonomisi" title="Lastik Seçimi ve Yakıt Ekonomisi">
            <p>
                Birçok sürücünün göz ardı ettiği konulardan biri lastik seçimidir. Oysa lastiklerin yuvarlanma direnci, yakıt tüketimini doğrudan etkiler.
            </p>
            <h3>Düşük Yuvarlanma Dirençli Lastikler</h3>
            <p>
                A veya B sınıfı enerji etiketine sahip lastikler, daha düşük enerji kaybı sağlayarak yakıt tasarrufuna katkıda bulunur.
            </p>
            <h4>Avantajları</h4>
            <ul>
                <li>%5 – 8 yakıt tasarrufu</li>
                <li>Daha düşük karbon salımı</li>
                <li>Motor yükünün azalması</li>
            </ul>
            <h3>Lastik Basıncı Neden Kritik?</h3>
            <p>
                Düşük lastik basıncı, aracın yuvarlanma direncini artırarak motorun daha fazla çalışmasına neden olur. Uzmanlar lastik basıncının ayda en az bir kez kontrol edilmesini önerir.
            </p>
            <p>Tasarruf Potansiyeli: %2 – 4 yakıt tasarrufu</p>
        </Section>

        <Section id="kucuk-degisikliklerle-buyuk-tasarruf-mumkun-mu" title="Küçük Değişikliklerle Büyük Tasarruf Mümkün mü?">
            <p>
                Araştırmalar, sürüş tarzı ve bakım alışkanlıklarının yakıt tüketimi üzerindeki toplam etkisinin oldukça büyük olduğunu gösteriyor.
            </p>
            <Table
                head={['Etken', 'Yakıt tüketimine etkisi']}
                rows={[
                    ['Sürüş Tarzı', '%25'],
                    ['Araç Bakımı', '%20'],
                    ['Lastik Seçimi', '%10'],
                    ['Rota Planlama', '%10'],
                ]}
            />
            <p>Bu faktörlerin birlikte uygulanması, toplam yakıt tüketimini ciddi şekilde azaltabilir.</p>
        </Section>

        <Section id="trafikten-kacinmak-yakit-tasarrufu-saglar-mi" title="Trafikten Kaçınmak Yakıt Tasarrufu Sağlar mı?">
            <p>
                Navigasyon uygulamaları sayesinde yoğun trafikten kaçınmak mümkündür. Sürekli dur-kalk yapılan yollar, motorun en fazla yakıt tükettiği sürüş koşullarını oluşturur.
            </p>
            <h3>Avantajları</h3>
            <ul>
                <li>Daha kısa seyahat süresi</li>
                <li>Daha düşük yakıt tüketimi</li>
                <li>Daha az sürüş stresi</li>
            </ul>
        </Section>

        <Section id="sonuc-ekonomik-surus-bir-aliskanliktir" title="Sonuç: Ekonomik Sürüş Bir Alışkanlıktır">
            <p>
                Yakıt tasarrufu, pahalı ekipmanlar veya araç değişimi gerektirmez. Küçük sürüş alışkanlıkları ve düzenli bakım, uzun vadede ciddi maliyet avantajı sağlar.
            </p>
            <p>
                Sakin sürüş, doğru bakım ve bilinçli kullanım sayesinde hem yakıt tüketimini düşürebilir hem de aracınızın ömrünü uzatabilirsiniz.
            </p>
        </Section>
    </Article>
);

export default YakitTasarrufu;
