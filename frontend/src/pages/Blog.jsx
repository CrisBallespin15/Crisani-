import { Link } from 'react-router-dom';
import Page from '../components/layout/Page.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useContent } from '../hooks/useContent.js';

export default function Blog() {
  const { t, l, lang } = useLanguage();
  const { data: posts, loading } = useContent('/posts', []);

  return (
    <Page>
    <section className="section">
      <div className="container">
        <SectionHeader kicker={t('blog.kicker')} title={t('blog.title')} subtitle={t('blog.subtitle')} />

        {!loading && posts.length === 0 && <p className="empty">{t('blog.empty')}</p>}

        <div className="blog-grid">
          {posts.map((post, i) => (
            <Reveal key={post._id} delay={i * 0.08}>
              <article className="card card--hover blog-card">
                {post.cover && <img className="blog-card__cover" src={post.cover} alt="" loading="lazy" />}
                <time>{new Date(post.createdAt).toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US')}</time>
                <h3>{l(post.title)}</h3>
                <p>{l(post.excerpt)}</p>
                <Link className="link-arrow" to={`/blog/${post.slug}`}>
                  {t('blog.read')} <Icon name="arrow" size={16} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
    </Page>
  );
}
