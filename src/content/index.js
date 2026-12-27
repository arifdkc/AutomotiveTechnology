// Rota, meta bilgi ve yazı kartlarının tek kaynağı.
// React rotaları, yazı listeleri, ön-render ve sitemap buradan beslenir.
import markdownPosts from 'virtual:markdown-posts';
import { pages, notFoundPage } from './pages';
import { AUDIENCES } from './blogMeta';

const markdownPages = markdownPosts.map(({ slug, title, description, date, category, audience, image, html, toc }) => ({
    path: `/blogs/${slug}`,
    component: 'BlogPost',
    audience,
    title,
    description,
    image,
    html,
    toc,
    card: { title, excerpt: description, category, date },
}));

export const routes = [...pages, ...markdownPages];

// Yeniden eskiye
export const blogPosts = routes
    .filter((route) => route.card)
    .map(({ path, image, audience, card }) => ({ ...card, image, audience, link: path }))
    .sort((a, b) => b.date.localeCompare(a.date));

export const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

// React Router gibi büyük/küçük harf ayırmaz
export const findPage = (pathname) => {
    const path = normalizePath(pathname).toLowerCase();
    return routes.find((route) => route.path === path) ?? notFoundPage;
};

export const getTheme = (page) => page.theme ?? AUDIENCES[page.audience].theme;
