import {
  getBridgeById,
  getDomainById,
  type BridgeTechId,
  type DomainId,
} from '../data/skills';
import { ArrowDownIcon, ArrowUpRightIcon, BridgeIcon } from './Icons';
import styles from './SkillInspector.module.css';

export type MapSelection =
  | { type: 'domain'; id: DomainId }
  | { type: 'bridge'; id: BridgeTechId };

interface SkillInspectorProps {
  id?: string;
  selection: MapSelection;
  onSelectDomain: (id: DomainId) => void;
  onSelectBridge: (id: BridgeTechId) => void;
}

export function SkillInspector({
  id = 'skill-inspector',
  selection,
  onSelectDomain,
  onSelectBridge,
}: SkillInspectorProps) {
  if (selection.type === 'bridge') {
    const bridge = getBridgeById(selection.id);
    const connectedDomains = bridge.domainIds.map((id) => getDomainById(id));

    return (
      <section
        id={id}
        className={styles.panel}
        aria-live="polite"
        aria-label={`Detalhes da tecnologia ponte ${bridge.label}`}
      >
        <div key={`bridge-${bridge.id}`} className={styles.content}>
          <div className={styles.topRow}>
            <div className={styles.metaLeft}>
              <span className={styles.code}>PONTE</span>
              <span className={styles.kindLabel}>
                Tecnologia transversal · {connectedDomains.length} domínios conectados
              </span>
            </div>
          </div>

          <h3 className={styles.title}>{bridge.label}</h3>
          <p className={styles.summary}>{bridge.role}</p>

          <p className={styles.blockLabel}>
            Domínios onde esta tecnologia é aplicada (selecione para abrir)
          </p>
          <div className={styles.connectedDomainsGrid}>
            {connectedDomains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                className={styles.domainJumpCard}
                onClick={() => onSelectDomain(domain.id)}
              >
                <div className={styles.domainJumpHeader}>
                  <span className={styles.domainJumpCode}>{domain.code}</span>
                  <ArrowUpRightIcon />
                </div>
                <span className={styles.domainJumpTitle}>{domain.title}</span>
                <span className={styles.domainJumpProblem}>
                  {domain.solvedProblems[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const domain = getDomainById(selection.id);
  const relatedBridges = domain.bridgeIds.map((id) => getBridgeById(id));

  return (
    <section
      id={id}
      className={styles.panel}
      aria-live="polite"
      aria-label={`Detalhes do domínio ${domain.title}`}
    >
      <div key={`domain-${domain.id}`} className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.metaLeft}>
            <span className={styles.code}>{domain.code}</span>
            <span className={styles.kindLabel}>
              {domain.isFoundation ? 'Domínio de fundação operacional' : 'Domínio técnico'}
            </span>
          </div>
          <div className={styles.tags} aria-label="Contextos de aplicação">
            {domain.contextTags.map((tag) => (
              <span key={tag} className={styles.contextTag}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h3 className={styles.title}>{domain.title}</h3>
        <p className={styles.summary}>{domain.summary}</p>

        <div className={styles.grid}>
          <div>
            <p className={styles.blockLabel}>Ferramentas e stack</p>
            {domain.architectureNote && (
              <p className={styles.archNote}>{domain.architectureNote}</p>
            )}
            <ul className={styles.toolsList}>
              {domain.tools.map((tool) => (
                <li key={tool} className={styles.toolChip}>
                  {tool}
                </li>
              ))}
            </ul>

            {relatedBridges.length > 0 && (
              <div className={styles.bridgesSection}>
                <p className={styles.blockLabel}>
                  Conexões com outros domínios via barramento
                </p>
                <div className={styles.bridgeChips}>
                  {relatedBridges.map((bridge) => (
                    <button
                      key={bridge.id}
                      type="button"
                      className={styles.bridgeBtn}
                      onClick={() => onSelectBridge(bridge.id)}
                    >
                      <BridgeIcon />
                      <span>{bridge.shortLabel}</span>
                      <span className={styles.bridgeCount}>
                        ({bridge.domainIds.length})
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <p className={styles.blockLabel}>Problemas reais resolvidos</p>
            <ul className={styles.problemsList}>
              {domain.solvedProblems.map((problem) => (
                <li key={problem} className={styles.problemItem}>
                  {problem}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.footerRow}>
          <span className={styles.foundationNote}>
            {domain.isFoundation
              ? 'Sustenta a entrega e a operação dos ambientes junto ao desenvolvimento.'
              : relatedBridges.length > 0
                ? 'Clique em uma tecnologia ponte para visualizar todos os domínios conectados.'
                : 'Capacidade operacional autônoma.'}
          </span>
          <a href={`#dominio-${domain.id}`} className={styles.jumpLink}>
            <span>Ir para especificação {domain.code}</span>
            <ArrowDownIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
