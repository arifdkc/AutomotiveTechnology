// Rota, meta bilgi ve yazı kartlarının tek kaynağı.
// React rotaları, /blogs listesi, ön-render ve sitemap buradan beslenir.
import markdownPosts from 'virtual:markdown-posts';
import { pages, notFoundPage } from './pages';

const markdownPages = markdownPosts.map(({ slug, title, description, date, category, image, html }) => ({
    path: `/blogs/${slug}`,
    component: 'BlogPost',
    title,
    description,
    image,
    html,
    card: { title, excerpt: description, category, date },
}));

export const routes = [...pages, ...markdownPages];

// Yeniden eskiye
export const blogPosts = routes
    .filter((route) => route.card)
    .map(({ path, image, card }) => ({ ...card, image, link: path }))
    .sort((a, b) => b.date.localeCompare(a.date));

export const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

// React Router gibi büyük/küçük harf ayırmaz
export const findPage = (pathname) => {
    const path = normalizePath(pathname).toLowerCase();
    return routes.find((route) => route.path === path) ?? notFoundPage;
};
