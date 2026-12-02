import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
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
    <section className="block">
      <div className="container container--narrow">
        <Link to="/blog" className="text-link">
          {t('blog.back')}
        </Link>

        {error && <p className="empty">{t('blog.notFound')}</p>}

        {post && (
          
            <article className="post">
              <time>{new Date(post.createdAt).toLocaleDateString(lang === 'es' ? 'es-AR' : 'en-US')}</time>
              <h1 className="page-intro__title">{l(post.title)}</h1>
              {post.author && <p className="post__author">{post.author}</p>}
              {post.cover && <img className="post__cover" src={post.cover} alt="" />}
              {/* El contenido es texto: cada línea en blanco separa un párrafo */}
              {l(post.content)
                .split(/\n\s*\n/)
                .map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
            </article>
          
        )}
      </div>
    </section>
    </Page>
  );
}
