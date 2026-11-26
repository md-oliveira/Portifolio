import { useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';
import styles from './ContactSection.module.css';

export function ContactSection() {
  const footerRef = useRef<HTMLElement>(null);
  const visible = useReveal(footerRef, 0.08);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contato"
      ref={footerRef}
      className={`${styles.footer} reveal`}
      data-visible={visible ? 'true' : 'false'}
      aria-labelledby="contato-heading"
    >
      <div className="container">
        <div className={styles.topGrid}>
          <div>
            <span className="section-eyebrow">Contato direto</span>
            <h2 id="contato-heading" className={styles.heading}>
              Vamos conversar sobre arquitetura, integração ou sistemas críticos
            </h2>
            <p className={styles.lead}>
              Disponível para conversar sobre projetos técnicos, sustentação de
              ambientes, integrações corporativas e desenvolvimento full stack.
            </p>
            <div className={styles.primaryActions}>
              <a
                href={`mailto:${PROFILE.email}`}
                className={styles.mailBtn}
              >
                <span>Enviar e-mail</span>
                <ArrowUpRightIcon />
              </a>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'E-mail copiado' : 'Copiar e-mail'}</span>
              </button>
            </div>
          </div>

          <div className={styles.channelsPanel}>
            <ul className={styles.channelsList} aria-label="Canais de contato">
              <li className={styles.channelRow}>
                <span className={styles.channelKey}>E-mail</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={styles.channelLink}
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRightIcon />
                </a>
              </li>
              <li className={styles.channelRow}>
                <span className={styles.channelKey}>GitHub</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelLink}
                >
                  <span>{PROFILE.githubHandle}</span>
                  <ArrowUpRightIcon />
                </a>
              </li>
              <li className={styles.channelRow}>
                <span className={styles.channelKey}>Telefone</span>
                <a href={PROFILE.phoneHref} className={styles.channelLink}>
                  <span>{PROFILE.phoneDisplay}</span>
                  <ArrowUpRightIcon />
                </a>
              </li>
              <li className={styles.channelRow}>
                <span className={styles.channelKey}>Localização</span>
                <span className={styles.channelValue}>{PROFILE.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <section aria-labelledby="formacao-heading">
            <h3 id="formacao-heading" className={styles.eduTitle}>
              Formação
            </h3>
            <ul className={styles.eduList}>
              {PROFILE.education.map((item) => (
                <li key={item.course} className={styles.eduItem}>
                  <span className={styles.eduCourse}>{item.course}</span>
                  {' — '}
                  <span>{item.institution}</span>
                  {item.status && (
                    <span className={styles.eduStatus}>({item.status})</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <p className={styles.colophon}>
            {PROFILE.name} · {PROFILE.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
