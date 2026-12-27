import { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import Otto from './pages/otto/otto';
import Wankel from './pages/wankel/wankel';
import Piston_sim from './pages/piston_simulasyonu/piston_simulasyonu';
import Awd from './pages/quattro_vs_xdrive/quattro_vs_xdrive';
import Vocabulary from './pages/vocabulary/vocabulary';
import Home from './pages/home/home';
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Blogs from './pages/blogs/blogs';
import NotFound from './pages/404/404';
import Yakit from './pages/yakıt_tasarufu/yakıt_tasarufu'
import CanBus from './pages/canBus/CanBus';
import CanSimulator from './pages/CanSimulator/CanSimulator';
import Simulasyonlar from './pages/simulasyonlar/simulasyonlar';
import BlogPost from './pages/blogPost/BlogPost';
import { routes, findPage, getTheme } from './content';
import { applyHead } from './content/head';

// src/content/pages.js içindeki "component" adlarının karşılığı
const components = {
  Home, Blogs, Otto, Wankel, Awd, Yakit, CanBus, Vocabulary,
  Simulasyonlar, Piston_sim, CanSimulator, BlogPost,
};

function App() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const page = findPage(pathname);

  useEffect(() => {
    applyHead(page);
  }, [page]);

  // Yeni sayfa baştan açılsın; geri tuşunda tarayıcı eski konumu korur
  useEffect(() => {
    if (navigationType !== 'POP' && !hash) window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return (
    <div className="app-container">
      <Navbar />

      <main className={`theme-${getTheme(page)}`}>
        <Routes>
          {routes.map((page) => {
            const Page = components[page.component];
            return <Route key={page.path} path={page.path} element={<Page page={page} />} />;
          })}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
