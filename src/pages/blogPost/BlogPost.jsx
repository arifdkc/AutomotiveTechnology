import Article from '../../components/article/Article';

// src/content/blogs altındaki Markdown yazıların ortak sayfası
const BlogPost = ({ page }) => <Article page={page} html={page.html} />;

export default BlogPost;
