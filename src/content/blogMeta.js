// Yazı kategorileri: üst bilgide kullanılan değer -> kartta görünen ad
export const CATEGORIES = {
    'nedir': 'Nedir',
    'karşılaştırma': 'Karşılaştırma',
    'haber': 'Haber',
    'rehber': 'Rehber',
};

// Yazının kime yazıldığı görünümünü ve listelendiği sayfayı belirler
export const AUDIENCES = {
    rehber: { name: 'Kullanıcı rehberi', path: '/rehber', theme: 'dark' },
    teknik: { name: 'Teknik makaleler', path: '/teknik', theme: 'light' },
};

const MONTHS = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];

// "2026-03-01" -> "1 Mart 2026" (saat diliminden bağımsız)
export const formatDate = (isoDate) => {
    const [year, month, day] = isoDate.split('-').map(Number);
    return `${day} ${MONTHS[month - 1]} ${year}`;
};
