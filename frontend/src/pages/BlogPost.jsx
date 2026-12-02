import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/ui/Reveal.jsx';
import Page from '../components/layout/Page.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { api } from '../services/api.js';

export default function BlogPost() {
  const { slug } = useParams();
  const { t, l, lang } = useLanguage();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get(`/posts/slug/${slug}`)
      .then(setPost)
      .catch(() => setError(true));
  }, [slug]);

  return (
    <Page>
    <section className="section">
      <div className="container container--narrow">
        <Link to="/blog" className="link-arrow">
          {t('blog.back')}
        </Link>

        {error && <p className="empty">{t('blog.notFound')}</p>}

        {post && (
          <Reveal>
            <article className="post">
              <time>{new Date(post.createdAt).toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US')}</time>
              <h1 className="section-title">{l(post.title)}</h1>
              {post.author && <p className="post__author">{post.author}</p>}
              {post.cover && <img className="post__cover" src={post.cover} alt="" />}
              {/* El contenido es texto: cada línea en blanco separa un párrafo */}
              {l(post.content)
                .split(/\n\s*\n/)
                .map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
            </article>
          </Reveal>
        )}
      </div>
    </section>
    </Page>
  );
}
