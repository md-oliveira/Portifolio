import { useRef } from 'react';
import {
  FRONTEND_COMPLEMENTARY,
  SKILL_DOMAINS,
  getBridgeById,
  type BridgeTechId,
  type DomainId,
} from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import { ArrowUpRightIcon, BridgeIcon } from './Icons';
import styles from './DomainLedger.module.css';

interface DomainLedgerProps {
  activeDomainId: DomainId | null;
  onFocusInMap: (domainId: DomainId) => void;
  onFocusBridgeInMap: (bridgeId: BridgeTechId) => void;
}

export function DomainLedger({
  activeDomainId,
  onFocusInMap,
  onFocusBridgeInMap,
}: DomainLedgerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useReveal(sectionRef, 0.05);

  return (
    <section
      id="dominios"
      ref={sectionRef}
      className={`${styles.section} reveal`}
      data-visible={visible ? 'true' : 'false'}
      aria-labelledby="dominios-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <span className="section-eyebrow">Detalhe por domínio</span>
          <h2 id="dominios-heading" className={styles.heading}>
            O que sei fazer, com o quê e que problema isso resolveu
          </h2>
          <p className={styles.subtitle}>
            Cada bloco documenta capacidade técnica aplicada em ambiente real —
            sem linha do tempo de cargos, com o contexto apenas como etiqueta de
            origem.
          </p>
        </div>

        <div className={styles.ledger}>
          {SKILL_DOMAINS.map((domain) => {
            const isActive = activeDomainId === domain.id;

            return (
              <article
                key={domain.id}
                id={`dominio-${domain.id}`}
                className={`${styles.row} ${isActive ? styles.rowActive : ''}`}
              >
                <div className={styles.indexCol}>
                  <div className={styles.indexHeader}>
                    <span className={styles.code}>{domain.code}</span>
                    {domain.isFoundation && (
                      <span className={styles.foundationLabel}>Fundação</span>
                    )}
                  </div>

                  <div
                    className={styles.contextTags}
                    aria-label="Contexto de origem"
                  >
                    {domain.contextTags.map((tag) => (
                      <span key={tag} className={styles.contextTag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={styles.mapBackBtn}
                    onClick={() => onFocusInMap(domain.id)}
                  >
                    <span>Destacar no mapa</span>
                    <ArrowUpRightIcon />
                  </button>
                </div>

                <div className={styles.bodyCol}>
                  <div>
                    <h3 className={styles.domainTitle}>{domain.title}</h3>
                    <p className={styles.summary}>{domain.summary}</p>
                  </div>

                  <div className={styles.specGrid}>
                    <div>
                      <p className={styles.specLabel}>Stack e ferramentas</p>
                      {domain.architectureNote && (
                        <p className={styles.archNote}>
                          {domain.architectureNote}
                        </p>
                      )}
                      <ul className={styles.toolsList}>
                        {domain.tools.map((tool) => (
                          <li key={tool} className={styles.toolChip}>
                            {tool}
                          </li>
                        ))}
                      </ul>

                      {domain.bridgeIds.length > 0 && (
                        <div className={styles.bridgeLinks}>
                          <span className={styles.bridgeLinksLabel}>
                            Pontes no mapa:
                          </span>
                          {domain.bridgeIds.map((bridgeId) => {
                            const bridge = getBridgeById(bridgeId);
                            return (
                              <button
                                key={bridge.id}
                                type="button"
                                className={styles.bridgeInlineBtn}
                                onClick={() => onFocusBridgeInMap(bridge.id)}
                              >
                                <BridgeIcon />
                                <span>{bridge.shortLabel}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div>
                      <p className={styles.specLabel}>
                        Problemas reais resolvidos
                      </p>
                      <ul className={styles.problemsList}>
                        {domain.solvedProblems.map((problem) => (
                          <li key={problem} className={styles.problemItem}>
                            {problem}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Camada complementar de Frontend com destaque intencionalmente contido */}
        <aside
          id="frontend"
          className={styles.complementary}
          aria-labelledby="frontend-heading"
        >
          <div className={styles.complementaryCopy}>
            <p className={styles.complementaryKicker}>
              {FRONTEND_COMPLEMENTARY.subtitle}
            </p>
            <h3 id="frontend-heading" className={styles.complementaryTitle}>
              {FRONTEND_COMPLEMENTARY.title}
            </h3>
            <p className={styles.complementaryDesc}>
              {FRONTEND_COMPLEMENTARY.description}
            </p>
          </div>
          <ul
            className={styles.complementaryTools}
            aria-label="Tecnologias de frontend complementares"
          >
            {FRONTEND_COMPLEMENTARY.tools.map((tool) => (
              <li key={tool} className={styles.complementaryChip}>
                {tool}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
