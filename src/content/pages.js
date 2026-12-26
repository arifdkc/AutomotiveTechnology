// JSX ile yazılmış sayfaların kaydı. Markdown yazılar buraya eklenmez,
// src/content/blogs/<slug>.md dosyasından gelir (bkz. README).
//
// component: App.jsx içindeki bileşen adı
// card: yalnızca /blogs listesinde görünen yazılarda bulunur
export const pages = [
    {
        path: '/',
        component: 'Home',
        title: 'Geleceğin Otomotiv Mimarisi',
        description: 'Elektrikli araç teknolojileri, teknolojik gelişmeler ve araç içi yazılım çözümleri üzerine teknik analizler.',
        image: '/otomotiv_yazilimi.webp',
    },
    {
        path: '/blogs',
        component: 'Blogs',
        title: 'Blog ve Analiz',
        description: 'Elektrikli araçlar, otonom sürüş, bağlantılı araç teknolojileri ve daha fazlası hakkında güncel bilgiler ve analizler.',
    },
    {
        path: '/blogs/quattro-vs-xdrive',
        component: 'Awd',
        title: 'Audi quattro ve BMW xDrive Karşılaştırması',
        description: 'Mekanik kusursuzluk mu, dijital zeka mı? İki efsanevi AWD sisteminin teknik analizi ve karşılaştırması.',
        image: '/audi_and_bmw.webp',
        card: {
            title: 'Audi quattro ve BMW xDrive Karşılaştırması',
            excerpt: 'Audi quattro mu BMW xDrive mi? Hangisi en iyi dört çeker sistemi? ',
            category: 'karşılaştırma',
            date: '2025-06-15',
        },
    },
    {
        path: '/blogs/otto',
        component: 'Otto',
        title: 'Otto Çevrimi ve Çalışma Prensipleri',
        description: 'Otto motor, içten yanmalı motorların en yaygın türlerinden biridir. Silindir içinde yakıt-hava karışımının sıkıştırılması ve ateşlenmesi prensibine dayanır.',
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80',
        card: {
            title: 'Otto motor nedir?',
            excerpt: 'Otto motor, içten yanmalı motorların en yaygın türlerinden biridir. Silindir içinde yakıt-hava karışımının sıkıştırılması ve ateşlenmesi prensibine dayanır.',
            category: 'nedir',
            date: '2025-07-10',
        },
    },
    {
        path: '/blogs/wankel',
        component: 'Wankel',
        title: 'Wankel Motoru Nedir?',
        description: 'Wankel motor, geleneksel pistonlu motorlardan farklı olarak dönen üçgen biçimli bir rotorla çalışan içten yanmalı bir motor tipidir.',
        image: '/wankel-motor.webp',
        card: {
            title: 'wankel motor nedir?',
            excerpt: 'Wankel motor, içten yanmalı motorların farklı bir türüdür. Silindir yerine rotor kullanır.',
            category: 'nedir',
            date: '2025-07-15',
        },
    },
    {
        path: '/blogs/yakit_tasarrufu',
        component: 'Yakit',
        title: 'Yakıt Tasarrufu Rehberi',
        description: 'Aracınızı değil, sürüş tarzınızı değiştirin: Depoyu daha geç boşaltmanın sandığınızdan daha kolay yolları.',
        image: '/tasaruf_img.webp',
        card: {
            title: 'Yakıt Tasarrufu Rehberi',
            excerpt: 'Depoyu Daha Geç Boşaltmanın Sandığınızdan Daha Kolay Yolları',
            category: 'rehber',
            date: '2025-02-13',
        },
    },
    {
        path: '/blogs/can-bus',
        component: 'CanBus',
        title: 'CAN Bus Nedir? Otomobillerde ECU’lar Nasıl Haberleşir?',
        description: 'Modern araçlarda elektronik kontrol ünitelerinin (ECU) birbiriyle nasıl haberleştiğini detaylı ve teknik şekilde inceleyelim.',
        image: '/canbus.webp',
        card: {
            title: 'CAN Bus Nedir? Otomobillerde ECU’lar Nasıl Haberleşir?',
            excerpt: 'Modern araçlarda elektronik kontrol ünitelerinin (ECU) birbiriyle nasıl haberleştiğini detaylı ve teknik şekilde inceleyelim.',
            category: 'nedir',
            date: '2026-03-01',
        },
    },
    {
        path: '/vocabulary',
        component: 'Vocabulary',
        title: 'Teknoloji Sözlüğü',
        description: 'Otomotiv terimleri sözlüğü: motor, şanzıman, fren, elektrikli araç, yazılım ve ADAS terimlerinin İngilizce karşılıkları, kısa açıklamaları ve teknik detayları.',
    },
    {
        path: '/simulasyonlar',
        component: 'Simulasyonlar',
        title: 'Simülasyonlar',
        description: 'Otomotiv teknolojileriyle ilgili etkileşimli simülasyonları keşfedin ve sistemlerin nasıl çalıştığını öğrenin.',
    },
    {
        path: '/simulasyonlar/piston-simulasyonu',
        component: 'Piston_sim',
        title: 'Piston Simülasyonu',
        description: 'Piston simülasyonu, içten yanmalı motorların en temel parçalarından biri olan pistonun hareketini ve çalışma prensibini anlamak için kullanılır.',
        image: '/piston_simulasyon.png',
    },
    {
        path: '/simulasyonlar/can-simulator',
        component: 'CanSimulator',
        title: 'CAN Bus Simülasyonu',
        description: 'Araç içi iletişim ağı olan CAN Bus sisteminin nasıl çalıştığını, veri paketlerinin nasıl iletildiğini ve bileşenlerin etkileşimini gösteren simülasyon.',
        image: '/canbus.webp',
    },
];

export const notFoundPage = {
    component: 'NotFound',
    title: 'Sayfa Bulunamadı',
    description: 'Aradığınız sayfa garajımızda bulunamadı. Silinmiş, taşınmış veya hiç var olmamış olabilir.',
    noindex: true,
};
