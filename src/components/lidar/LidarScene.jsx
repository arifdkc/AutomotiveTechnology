import styles from './lidar.module.css';

// Ana sayfadaki yol sahnesi. Nokta bulutu durağan olduğu için ayrı dosyadadır (public/lidar.svg);
// buradaki katmanlar onunla aynı 1440x760 koordinatlarını kullanır.
const LidarScene = ({ lidar, radar, camera }) => (
  <svg
    className={styles.scene}
    viewBox="0 0 1440 760"
    preserveAspectRatio="xMidYMin slice"
    role="img"
    aria-label="Aracın lidar, radar ve kamerayla gördüğü yol"
  >
    {lidar && <image href="/lidar.svg" width="1440" height="760" />}
    {radar && (
      <g>
        <path d="M720 497L603 198L620 198L637 198L653 197L670 197L687 197L703 197L720 197L737 197L753 197L770 197L787 197L803 198L820 198L837 198Z" fill="#ff5a3c" fillOpacity=".2" stroke="#ff5a3c" strokeWidth="2"/>
        <path d="M720 497L292 300L316 297L339 294L362 292L385 290L407 287L429 285L450 284L471 282L492 280L513 279L533 278L554 277L574 276L594 275Z" fill="#ff5a3c" fillOpacity=".2" stroke="#ff5a3c" strokeWidth="2"/>
        <path d="M720 497L846 275L866 276L886 277L907 278L927 279L948 280L969 282L990 284L1011 285L1033 287L1055 290L1078 292L1101 294L1124 297L1148 300Z" fill="#ff5a3c" fillOpacity=".2" stroke="#ff5a3c" strokeWidth="2"/>
      </g>
    )}
    {camera && (
      <g>
        <path d="M814 272V256H830M927 256H943V272M943 351V367H927M830 367H814V351" fill="none" stroke="#fff" strokeWidth="2"/>
        <text x="814" y="247" fill="#fff" fontSize="15" fontWeight="600">Araç</text>
        <path d="M688 218V202H704M742 202H758V218M758 253V269H742M704 269H688V253" fill="none" stroke="#fff" strokeWidth="2"/>
        <text x="688" y="193" fill="#fff" fontSize="15" fontWeight="600">Araç</text>
        <path d="M544 239V223H560M627 223H643V239M643 291V307H627M560 307H544V291" fill="none" stroke="#fff" strokeWidth="2"/>
        <text x="544" y="214" fill="#fff" fontSize="15" fontWeight="600">Araç</text>
        <path d="M998 262V246H1014M1032 246H1048V262M1048 315V331H1032M1014 331H998V315" fill="none" stroke="#fff" strokeWidth="2"/>
        <text x="998" y="237" fill="#fff" fontSize="15" fontWeight="600">Yaya</text>
      </g>
    )}
    <g className={styles.ownCar}>
        <path d="M623 734L651 734L651 693L622 693Z" fill="#59646a"/>
        <path d="M789 734L817 734L818 693L789 693Z" fill="#59646a"/>
        <path d="M613 654L827 654L788 456L652 456Z" fill="#0b0d0e" stroke="#eef1ec" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M659 463L781 463L788 478L652 478Z" fill="#1b2022" stroke="#eef1ec" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M646 525L794 525L781 463L659 463Z" fill="#0b0d0e" stroke="#eef1ec" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M626 620L814 620L794 525L646 525Z" fill="#1b2022" stroke="#eef1ec" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M615 720L825 720L827 654L613 654Z" fill="#0b0d0e" stroke="#eef1ec" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M627 671L662 671" stroke="#ff5a3c" strokeWidth="9" strokeLinecap="round"/>
        <path d="M778 671L813 671" stroke="#ff5a3c" strokeWidth="9" strokeLinecap="round"/>
        <path d="M692 679L748 679L748 697L692 697Z" fill="#eef1ec"/>
    </g>
  </svg>
);

export default LidarScene;
