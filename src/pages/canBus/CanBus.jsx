import Article, { Callout, Points, Section, Table } from '../../components/article/Article';
import styles from './frame.module.css';

const FRAME = ['Start of Frame', 'Arbitration ID', 'Control Field', 'Data (0-8 byte)', 'CRC', 'ACK', 'End of Frame'];
const DATA_FIELD = 3;

const CanBus = ({ page }) => (
    <Article page={page}>
        <Section id="can-bus-nedir" title="CAN Bus Nedir?">
            <p>
                <strong>CAN (Controller Area Network)</strong>, araç içindeki elektronik kontrol
                ünitelerinin tek bir veri hattı üzerinden güvenli ve gerçek zamanlı haberleşmesini
                sağlayan seri iletişim protokolüdür.
            </p>
            <p>
                Amaç; kablo karmaşasını azaltmak, veri güvenilirliğini artırmak ve sistemler arası hızlı
                iletişim sağlamaktır.
            </p>
        </Section>

        <Section id="neden-gerekli" title="CAN Bus Neden Gerekli?">
            <p>
                Eski araçlarda her sensör doğrudan ilgili ECU’ya bağlıydı. Bu da kilometrelerce kablo
                anlamına geliyordu. CAN Bus bu sorunları ortadan kaldırır:
            </p>
            <Points items={['Daha az kablo', 'Daha düşük maliyet', 'Düşük hata oranı', 'Gerçek zamanlı veri']} />
        </Section>

        <Section id="nasil-calisir" title="Nasıl Çalışır?">
            <h3>Multi-Master Yapı</h3>
            <p>
                CAN sisteminde tüm ECU’lar veri gönderebilir. Merkezi bir master cihaz yoktur. Her birim
                eşittir ve uygun anı bekler.
            </p>
            <h3>Mesaj Tabanlı İletişim</h3>
            <p>
                Cihaz adresi yerine mesaj ID’si vardır. ID değeri mesajın önceliğini belirler, kritik
                sistemler her zaman önceliklidir.
            </p>
        </Section>

        <Section id="frame-yapisi" title="CAN Frame Yapısı">
            <p>Bir CAN mesajı (frame) özel bir yapıya sahiptir:</p>
            <figure>
                <div className={styles.scroll}>
                    <ol className={styles.frame}>
                        {FRAME.map((name, index) => (
                            <li key={name} className={index === DATA_FIELD ? styles.data : undefined}>{name}</li>
                        ))}
                    </ol>
                </div>
                <figcaption>CAN mesajının alanları, gönderim sırasıyla. Kutu genişlikleri ölçekli değildir.</figcaption>
            </figure>
            <h3>Örnek Data</h3>
            <pre><code>{'ID: 0x0CFF0500\nData: 0F A0 00 00 00 00 00 00'}</code></pre>
        </Section>

        <Section id="arbitration" title="Arbitration (Öncelik) Mekanizması">
            <p>
                Aynı anda iki ECU veri gönderirse sistem çarpışmayı otomatik olarak çözer. Düşük ID değerine
                sahip mesaj daha yüksek önceliğe sahiptir ve iletimi kazanır. (Sürekli baskın bit-dominant
                logic)
            </p>
        </Section>

        <Section id="turleri" title="CAN Bus Türleri">
            <Table
                head={['Standart / Tür', 'Maksimum Hız', 'Kullanım Alanı']}
                rows={[
                    ['High-Speed CAN (ISO 11898-2)', '1 Mbps', 'Motor, Şanzıman, ABS'],
                    ['Low-Speed / Fault Tolerant (ISO 11898-3)', '125 kbps', 'Kapı kontrol, Aydınlatma, Konfor'],
                    ['CAN FD (Flexible Data-Rate)', '5 - 8 Mbps+', 'Modern Radar, Kamera Sistemleri'],
                ]}
            />
        </Section>

        <Callout
            title="Mesajları kendiniz gönderin"
            text="CAN Bus simülasyonunda mesajların akışını izleyin."
            to="/simulasyonlar/can-simulator" linkText="Simülasyonu aç"
        />
    </Article>
);

export default CanBus;
