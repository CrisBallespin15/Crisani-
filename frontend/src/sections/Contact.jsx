import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { LogoRing } from '../components/ui/Logo.jsx';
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
    <section className="section contact" id="contacto">
      <div className="container">
        <SectionHeader kicker={t('contact.kicker')} title={t('contact.title')} subtitle={t('contact.subtitle')} />

        <Reveal className="contact__dm">
          <LogoRing size={90} spin className="contact__ring" />
          <a className="btn btn--primary btn--xl btn--glow" href={SITE.dmUrl} target="_blank" rel="noreferrer">
            <Icon name="instagram" size={24} /> {t('contact.dm')}
          </a>
          <span className="contact__handle">@{SITE.instagram}</span>
        </Reveal>

        <p className="contact__or">{t('contact.or')}</p>

        <Reveal>
          <form className="card contact__form" onSubmit={onSubmit}>
            <div className="form-row">
              <input name="name" placeholder={t('contact.name')} value={form.name} onChange={onChange} required maxLength={100} />
              <input
                name="contact"
                placeholder={t('contact.contact')}
                value={form.contact}
                onChange={onChange}
                required
                maxLength={150}
              />
            </div>
            <input name="business" placeholder={t('contact.business')} value={form.business} onChange={onChange} maxLength={150} />
            <textarea
              name="message"
              placeholder={t('contact.message')}
              value={form.message}
              onChange={onChange}
              required
              rows={5}
              maxLength={2000}
            />
            <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? t('contact.sending') : t('contact.send')}
            </button>

            <AnimatePresence>
              {(status === 'ok' || status === 'error') && (
                <motion.p
                  className={`form-status form-status--${status}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {status === 'ok' ? t('contact.ok') : t('contact.error')}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
