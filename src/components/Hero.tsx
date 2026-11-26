import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/profile';
import { ArrowDownIcon, ArrowUpRightIcon } from './Icons';
import styles from './Hero.module.css';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    let rafId = 0;
    let relX = 0;
    let relY = 0;
    let px = 0;
    let py = 0;

    const commit = () => {
      rafId = 0;
      hero.style.setProperty('--tx', `${(relX * 14).toFixed(1)}px`);
      hero.style.setProperty('--ty', `${(relY * 10).toFixed(1)}px`);
      if (coordRef.current) {
        const fx = String(px).padStart(4, '0');
        const fy = String(py).padStart(4, '0');
        coordRef.current.textContent = `X:${fx} Y:${fy}`;
      }
    };

    const handleMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      px = Math.max(0, Math.round(event.clientX - rect.left));
      py = Math.max(0, Math.round(event.clientY - rect.top));
      relX = (px / Math.max(1, rect.width) - 0.5) * 2;
      relY = (py / Math.max(1, rect.height) - 0.5) * 2;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    const handleLeave = () => {
      relX = 0;
      relY = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    hero.addEventListener('pointermove', handleMove, { passive: true });
    hero.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      hero.removeEventListener('pointermove', handleMove);
      hero.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="topo"
      ref={heroRef}
      className={styles.hero}
      aria-labelledby="hero-name"
    >
      {/* Linhas guias estruturais + diagrama vetorial técnico de fundo */}
      <div className={styles.guides} aria-hidden="true">
        <span className={styles.guideLine} />
        <span className={styles.guideLine} />
        <span className={styles.guideLine} />
      </div>

      <svg
        className={styles.blueprintArt}
        viewBox="0 0 520 340"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M520 44H344L296 92H172"
          stroke="#232C37"
          strokeWidth="1"
        />
        <path
          d="M520 92H388L332 148H218"
          stroke="#2A3644"
          strokeWidth="1"
        />
        <path
          d="M460 0V148L396 212H260"
          stroke="#232C37"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M520 212H396L352 256H140"
          stroke="#E5A93C"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect
          x="166"
          y="86"
          width="12"
          height="12"
          stroke="#32404F"
          strokeWidth="1"
        />
        <circle cx="218" cy="148" r="3" fill="#32404F" />
        <circle cx="396" cy="212" r="3.5" fill="#E5A93C" />
        <circle cx="140" cy="256" r="3" stroke="#E5A93C" strokeWidth="1.2" />
        <path
          d="M396 202V222M386 212H406"
          stroke="#E5A93C"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </svg>

      <div className={`container ${styles.inner}`}>
        {/* Barra superior de especificação técnica */}
        <div className={styles.specRail}>
          <div className={styles.specLeft}>
            <span className={styles.liveDot} aria-hidden="true" />
            <span className={styles.roleLabel}>{PROFILE.role}</span>
          </div>

          <div className={styles.specRight}>
            <span
              ref={coordRef}
              className={styles.coords}
              aria-hidden="true"
            >
              X:0000 Y:0000
            </span>
            <span className={styles.specDivider} aria-hidden="true">
              /
            </span>
            <span>{PROFILE.location}</span>
          </div>
        </div>

        {/* Tipografia monumental com quebra arquitetônica */}
        <div className={styles.titleStage}>
          <h1 id="hero-name" className={styles.name}>
            <span className={styles.nameLinePrimary}>Matheus Daniel</span>
            <span className={styles.nameLineSecondary}>
              <span className={styles.accentBeam} aria-hidden="true" />
              <span>Oliveira Borges</span>
            </span>
          </h1>
        </div>

        {/* Bloco de legenda estilo prancha técnica (sem cards flutuantes) */}
        <div className={styles.titleBlock}>
          <div className={styles.statementCell}>
            <span className={styles.cellTag}>00 // ESCOPO</span>
            <p className={styles.headline}>{PROFILE.headline}</p>
          </div>

          <div className={styles.metaCell}>
            <span className={styles.cellTag}>ACESSO DIRETO</span>
            <div className={styles.metaStack}>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Base</span>
                <span className={styles.metaVal}>{PROFILE.location}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Código</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.metaLink}
                >
                  <span>{PROFILE.githubHandle}</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Canal</span>
                <a href="#contato" className={styles.metaLink}>
                  <span>{PROFILE.email}</span>
                  <ArrowDownIcon />
                </a>
              </div>
            </div>
          </div>

          <a href="#mapa" className={styles.ctaCell}>
            <span className={styles.ctaIndex}>01 // MAPA INTERATIVO</span>
            <span className={styles.ctaTitle}>
              Explorar mapa de habilidades
            </span>
            <span className={styles.ctaArrow} aria-hidden="true">
              <ArrowDownIcon width="20" height="20" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
