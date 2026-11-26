import { useEffect, useRef } from 'react';
import styles from './Header.module.css';

export function Header() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#topo" className={styles.brand} aria-label="Voltar ao início">
          <span className={styles.brandMark} aria-hidden="true" />
          <span>md-oliveira</span>
          <span className={styles.brandMuted}>// sistemas</span>
        </a>

        <nav className={styles.nav} aria-label="Navegação principal">
          <a href="#mapa" className={styles.navLink}>
            <span className={styles.navNum}>01</span>
            <span>Mapa</span>
          </a>
          <a href="#dominios" className={styles.navLink}>
            <span className={styles.navNum}>02</span>
            <span>Domínios</span>
          </a>
          <a href="#contato" className={styles.navLink}>
            <span className={styles.navNum}>03</span>
            <span>Contato</span>
          </a>
        </nav>
      </div>

      <div className={styles.progressTrack} aria-hidden="true">
        <div ref={progressRef} className={styles.progressFill} />
      </div>
    </header>
  );
}
