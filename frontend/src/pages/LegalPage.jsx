import { Link } from 'react-router-dom';
import Page from '../components/layout/Page.jsx';
import PageIntro from '../components/ui/PageIntro.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { privacy, terms } from '../data/legal.js';

const DOCS = { privacy, terms };

// Página de texto legal (privacidad o términos). Los textos están en data/legal.js
export default function LegalPage({ doc }) {
  const { lang } = useLanguage();
  const content = DOCS[doc][lang] || DOCS[doc].es;

  return (
    <Page>
      <PageIntro title={content.title} intro={content.intro} />
      <section className="block block--flush">
        <article className="legal container">
          <p className="legal__updated">{content.updated}</p>
          {content.sections.map((section) => (
            <section key={section.h} className="legal__section">
              <h2>{section.h}</h2>
              {section.p?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.list && (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.note && <p className="legal__note">{section.note}</p>}
              {section.link &&
                (section.link.to ? (
                  <Link className="text-link" to={section.link.to}>
                    {section.link.label}
                  </Link>
                ) : (
                  <a className="text-link" href={section.link.href} target="_blank" rel="noreferrer">
                    {section.link.label}
                  </a>
                ))}
            </section>
          ))}
        </article>
      </section>
    </Page>
  );
}
