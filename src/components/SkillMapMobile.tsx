import {
  BRIDGE_TECHNOLOGIES,
  SKILL_DOMAINS,
  getBridgeById,
  type BridgeTechId,
  type DomainId,
} from '../data/skills';
import { SkillInspector, type MapSelection } from './SkillInspector';
import styles from './SkillMap.module.css';

interface SkillMapMobileProps {
  selection: MapSelection;
  expandedDomain: DomainId | null;
  onSelectDomain: (id: DomainId) => void;
  onSelectBridge: (id: BridgeTechId) => void;
  onToggleDomain: (id: DomainId) => void;
  onClearBridgeFilter: () => void;
}

export function SkillMapMobile({
  selection,
  expandedDomain,
  onSelectDomain,
  onSelectBridge,
  onToggleDomain,
  onClearBridgeFilter,
}: SkillMapMobileProps) {
  const activeBridge =
    selection.type === 'bridge' ? getBridgeById(selection.id) : null;

  return (
    <div className={styles.mobileWrapper}>
      <div className={styles.mobileBusHeader}>
        <span className={styles.mobileBusTitle}>
          Barramento de tecnologias ponte
        </span>
        {activeBridge && (
          <button
            type="button"
            className={styles.mobileResetBtn}
            onClick={onClearBridgeFilter}
          >
            Limpar filtro
          </button>
        )}
      </div>

      {/* Trilho horizontal tátil (>= 44px) de tecnologias que cruzam domínios */}
      <div
        className={styles.mobileBridgeRail}
        role="group"
        aria-label="Filtrar domínios por tecnologia ponte"
      >
        {BRIDGE_TECHNOLOGIES.map((bridge) => {
          const isPressed = activeBridge?.id === bridge.id;
          return (
            <button
              key={bridge.id}
              type="button"
              className={styles.mobileBridgePill}
              aria-pressed={isPressed}
              onClick={() => onSelectBridge(bridge.id)}
            >
              <span>{bridge.shortLabel}</span>
              <span className={styles.mobileBridgeBadge}>
                · {bridge.domainIds.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Resumo da tecnologia ponte selecionada */}
      {activeBridge && (
        <div className={styles.mobileBridgeBanner} role="status" aria-live="polite">
          <p className={styles.mobileBridgeBannerTitle}>
            PONTE ATIVA · {activeBridge.label} ({activeBridge.domainIds.length}{' '}
            domínios iluminados)
          </p>
          <p className={styles.mobileBridgeBannerText}>{activeBridge.role}</p>
        </div>
      )}

      {/* Switchboard vertical com barramento ativo */}
      <ul className={styles.mobileBusList} aria-label="Domínios de habilidade">
        {SKILL_DOMAINS.map((domain) => {
          const isConnectedToBridge = activeBridge
            ? domain.bridgeIds.includes(activeBridge.id)
            : false;
          const isExpanded = expandedDomain === domain.id;
          const isHighlighted = activeBridge ? isConnectedToBridge : isExpanded;
          const isDimmed = Boolean(activeBridge && !isConnectedToBridge);

          return (
            <li
              key={domain.id}
              className={styles.mobileDomainRow}
              data-highlighted={isHighlighted ? 'true' : 'false'}
              data-dimmed={isDimmed ? 'true' : 'false'}
            >
              <span className={styles.mobileBranchDot} aria-hidden="true" />
              <span className={styles.mobileBranchStub} aria-hidden="true" />

              <button
                type="button"
                className={styles.mobileDomainTrigger}
                aria-expanded={isExpanded}
                aria-controls={`mobile-domain-panel-${domain.id}`}
                onClick={() => onToggleDomain(domain.id)}
              >
                <div className={styles.mobileTriggerLeft}>
                  <div className={styles.mobileTriggerMeta}>
                    <span className={styles.nodeCode}>{domain.code}</span>
                    <span className={styles.nodeContext}>
                      {domain.contextTags.join(' · ')}
                    </span>
                  </div>
                  <span className={styles.mobileTriggerTitle}>
                    {domain.title}
                  </span>
                </div>
                <span className={styles.mobileTriggerIndicator} aria-hidden="true">
                  {isExpanded ? '−' : '+'}
                </span>
              </button>

              {isExpanded && (
                <div
                  id={`mobile-domain-panel-${domain.id}`}
                  className={styles.mobileInlineDetail}
                >
                  <SkillInspector
                    id={`mobile-inspector-${domain.id}`}
                    selection={{ type: 'domain', id: domain.id }}
                    onSelectDomain={onSelectDomain}
                    onSelectBridge={onSelectBridge}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
