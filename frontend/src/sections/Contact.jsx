import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/ui/Icon.jsx';
import Reveal from '../components/fx/Reveal.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { api } from '../services/api.js';
import { SITE } from '../data/site.js';

const EMPTY = { name: '', contact: '', business: '', message: '' };

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | ok | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.post('/messages', form);
      setStatus('ok');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="contact container">
      <Reveal className="contact__dm">
        <a className="btn btn--blue btn--big" href={SITE.dmUrl} target="_blank" rel="noreferrer">
          <Icon name="instagram" size={22} />
          {t('contact.dm')}
        </a>
        <a className="contact__handle" href={SITE.instagramUrl} target="_blank" rel="noreferrer">
          @{SITE.instagram}
        </a>
      </Reveal>

      <Reveal as="form" delay={0.12} className="contact__form" onSubmit={onSubmit}>
        <h2 className="contact__form-title">{t('contact.formTitle')}</h2>
        <label className="field">
          <span>{t('contact.name')}</span>
          <input name="name" value={form.name} onChange={onChange} required maxLength={100} autoComplete="name" />
        </label>
        <label className="field">
          <span>{t('contact.contact')}</span>
          <input name="contact" value={form.contact} onChange={onChange} required maxLength={150} />
        </label>
        <label className="field">
          <span>{t('contact.business')}</span>
          <input name="business" value={form.business} onChange={onChange} maxLength={150} />
        </label>
        <label className="field">
          <span>{t('contact.message')}</span>
          <textarea name="message" value={form.message} onChange={onChange} required rows={5} maxLength={2000} />
        </label>
        <button className="btn btn--ink" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t('contact.sending') : t('contact.send')}
        </button>
        <p className="contact__legal">
          {t('contact.privacyPre')} <Link to="/privacidad">{t('contact.privacyLink')}</Link>.
        </p>
        {status === 'ok' && <p className="form-status form-status--ok">{t('contact.ok')}</p>}
        {status === 'error' && <p className="form-status form-status--error">{t('contact.error')}</p>}
      </Reveal>
    </div>
  );
}
