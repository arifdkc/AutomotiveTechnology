// Sayfa kaydından <head> etiketlerini üretir. Ön-render HTML'e yazar, tarayıcı gezinmede günceller.
export const SITE_URL = 'https://otomotivteknolojileri.com';
const SITE_NAME = 'Otomotiv Teknolojileri';
const DEFAULT_IMAGE = '/otomotiv_yazilimi.webp';

export const getHead = (page) => {
    const title = `${page.title} | ${SITE_NAME}`;
    const url = page.path && SITE_URL + page.path;
    const tags = [
        ['meta', { name: 'description', content: page.description }],
        ['meta', { property: 'og:site_name', content: SITE_NAME }],
        ['meta', { property: 'og:type', content: page.card ? 'article' : 'website' }],
        ['meta', { property: 'og:locale', content: 'tr_TR' }],
        ['meta', { property: 'og:title', content: title }],
        ['meta', { property: 'og:description', content: page.description }],
        ['meta', { property: 'og:image', content: new URL(page.image ?? DEFAULT_IMAGE, SITE_URL).href }],
    ];
    if (url) {
        tags.push(['meta', { property: 'og:url', content: url }], ['link', { rel: 'canonical', href: url }]);
    }
    if (page.noindex) {
        tags.push(['meta', { name: 'robots', content: 'noindex' }]);
    }
    return { title, tags };
};

const escapeHtml = (value) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const renderHead = (page) => {
    const { title, tags } = getHead(page);
    return [
        `<title>${escapeHtml(title)}</title>`,
        ...tags.map(([tag, attrs]) => {
            const attributes = Object.entries(attrs).map(([key, value]) => `${key}="${escapeHtml(value)}"`);
            return `<${tag} data-head ${attributes.join(' ')} />`;
        }),
    ].join('\n  ');
};

export const applyHead = (page) => {
    const { title, tags } = getHead(page);
    document.title = title;
    document.head.querySelectorAll('[data-head]').forEach((element) => element.remove());
    tags.forEach(([tag, attrs]) => {
        const element = document.createElement(tag);
        element.setAttribute('data-head', '');
        Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
        document.head.append(element);
    });
};
