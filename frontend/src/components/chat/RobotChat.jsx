import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import RobotHead from './RobotHead.jsx';
import Icon from '../ui/Icon.jsx';
import { useChat } from '../../context/ChatContext.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { faq, starters } from '../../data/faq.js';
import { findAnswer } from '../../utils/chatMatcher.js';
import { SITE } from '../../data/site.js';

let nextId = 1;
const msg = (from, text, action) => ({ id: nextId++, from, text, action });

// Chat con el robot: preguntas para tocar + campo para escribir.
// Responde con el banco de preguntas de data/faq.js.
export default function RobotChat() {
  const { open, openChat, closeChat } = useChat();
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();
  const items = faq[lang] || faq.es;

  const [messages, setMessages] = useState([]);
  const [asked, setAsked] = useState([]); // ids de preguntas ya respondidas
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState('');
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const timer = useRef(null);

  // Saludo la primera vez que se abre (y si se cambia el idioma, se reinicia)
  useEffect(() => {
    setMessages([]);
    setAsked([]);
  }, [lang]);

  useEffect(() => {
    if (open && messages.length === 0) setMessages([msg('bot', t('chat.greeting'))]);
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open, messages.length, t]);

  // Baja solo al último mensaje
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [messages, typing, reduce]);

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeChat();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, closeChat]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // El robot "escribe" un ratito antes de responder
  const reply = (botMessage, askedId) => {
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, botMessage]);
      if (askedId) setAsked((a) => (a.includes(askedId) ? a : [...a, askedId]));
    }, reduce ? 0 : 650);
  };

  const ask = (item) => {
    setMessages((m) => [...m, msg('user', item.question)]);
    reply(msg('bot', item.answer, item.action), item.id);
  };

  const send = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value || typing) return;
    setText('');
    setMessages((m) => [...m, msg('user', value)]);

    const result = findAnswer(value, items);
    if (result.type === 'answer') reply(msg('bot', result.item.answer, result.item.action), result.item.id);
    else if (result.type === 'greeting') reply(msg('bot', t('chat.hello')));
    else if (result.type === 'thanks') reply(msg('bot', t('chat.thanks')));
    else reply(msg('bot', t('chat.fallback'), { label: t('chat.fallbackAction'), href: SITE.dmUrl }));
  };

  // Sugerencias: al principio las de `starters`, después las que todavía no se preguntaron
  const suggestions =
    asked.length === 0
      ? starters.map((id) => items.find((i) => i.id === id)).filter(Boolean)
      : items.filter((i) => !asked.includes(i.id)).slice(0, 3);

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            className="chat-launcher"
            onClick={openChat}
            aria-label={t('chat.open')}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <RobotHead size={38} />
            <span className="chat-launcher__label">{t('chat.launcher')}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            className="chat"
            role="dialog"
            aria-label={t('chat.title')}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="chat__head">
              <span className="chat__avatar">
                <RobotHead size={34} />
              </span>
              <div>
                <p className="chat__title">{t('chat.title')}</p>
                <p className="chat__status">
                  <span className="chat__dot" /> {t('chat.status')}
                </p>
              </div>
              <button type="button" className="chat__close" onClick={closeChat} aria-label={t('chat.close')}>
                <Icon name="close" size={20} />
              </button>
            </header>

            <div className="chat__list" ref={listRef} aria-live="polite" data-lenis-prevent>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  className={`chat__msg chat__msg--${m.from}`}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p>{m.text}</p>
                  {m.action &&
                    (m.action.to ? (
                      <Link className="chat__action" to={m.action.to} onClick={closeChat}>
                        {m.action.label}
                      </Link>
                    ) : (
                      <a className="chat__action" href={m.action.href} target="_blank" rel="noreferrer">
                        {m.action.label}
                      </a>
                    ))}
                </motion.div>
              ))}

              {typing && (
                <div className="chat__msg chat__msg--bot chat__typing" aria-label={t('chat.typing')}>
                  <span />
                  <span />
                  <span />
                </div>
              )}

              {!typing && suggestions.length > 0 && (
                <div className="chat__suggestions">
                  {suggestions.map((item) => (
                    <button key={item.id} type="button" className="chat__chip" onClick={() => ask(item)}>
                      {item.question}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form className="chat__form" onSubmit={send}>
              <input
                ref={inputRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t('chat.placeholder')}
                aria-label={t('chat.placeholder')}
                maxLength={300}
              />
              <button type="submit" className="chat__send" aria-label={t('chat.send')} disabled={!text.trim()}>
                <Icon name="send" size={20} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
