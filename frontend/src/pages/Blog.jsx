import { Link } from 'react-router-dom';
import Page from '../components/layout/Page.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';

export default function Blog() {
  const { t, l, lang } = useLanguage();
  const { data: posts, loading } = useContent('/posts', []);

  return (
    <Page>
      <PageIntro title={t('blog.title')} intro={t('blog.intro')} />
      <section className="block block--flush">
        <div className="container">
          {!loading && posts.length === 0 && <p className="empty">{t('blog.empty')}</p>}
          <ul className="post-list">
            {posts.map((post) => (
              <li key={post._id} className="post-item">
                <time>{new Date(post.createdAt).toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US')}</time>
                <div>
                  <h2 className="post-item__title">
                    <Link to={`/blog/${post.slug}`}>{l(post.title)}</Link>
                  </h2>
                  {l(post.excerpt) && <p>{l(post.excerpt)}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
}
