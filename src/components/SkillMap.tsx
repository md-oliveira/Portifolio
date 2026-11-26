import { useEffect, useRef, useState } from 'react';
import {
  BRIDGE_TECHNOLOGIES,
  SKILL_DOMAINS,
  getDomainById,
  type BridgeTechId,
  type DomainId,
} from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import { ListIcon, NetworkIcon } from './Icons';
import { SkillInspector, type MapSelection } from './SkillInspector';
import { SkillMapDesktop } from './SkillMapDesktop';
import { SkillMapMobile } from './SkillMapMobile';
import styles from './SkillMap.module.css';

interface SkillMapProps {
  selection: MapSelection;
  onSelectDomain: (id: DomainId) => void;
  onSelectBridge: (id: BridgeTechId) => void;
}

export function SkillMap({
  selection,
  onSelectDomain,
  onSelectBridge,
}: SkillMapProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useReveal(sectionRef);
  const [viewMode, setViewMode] = useState<'schematic' | 'list'>('schematic');
  const [mobileExpanded, setMobileExpanded] = useState<DomainId | null>('backend');

  useEffect(() => {
    if (selection.type === 'domain') {
      setMobileExpanded(selection.id);
    } else {
      setMobileExpanded(null);
    }
  }, [selection]);

  const handleSelectDomain = (id: DomainId) => {
    onSelectDomain(id);
    setMobileExpanded(id);
  };

  const handleToggleMobileDomain = (id: DomainId) => {
    if (mobileExpanded === id) {
      setMobileExpanded(null);
      return;
    }
    setMobileExpanded(id);
    onSelectDomain(id);
  };

  const handleSelectBridge = (id: BridgeTechId) => {
    onSelectBridge(id);
    setMobileExpanded(null);
  };

  const handleClearBridgeFilter = () => {
    onSelectDomain('backend');
    setMobileExpanded('backend');
  };

  return (
    <section
      id="mapa"
      ref={sectionRef}
      className={`${styles.section} reveal`}
      data-visible={visible ? 'true' : 'false'}
      aria-labelledby="mapa-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerCopy}>
            <span className="section-eyebrow">Mapa de habilidades</span>
            <h2 id="mapa-heading" className={styles.heading}>
              Arquitetura de domínios e tecnologias ponte
            </h2>
            <p className={styles.subtitle}>
              Selecione qualquer domínio ou tecnologia no barramento central para
              inspecionar como as stacks se conectam e que problemas reais já
              resolveram.
            </p>
          </div>

          <div
            className={styles.modeToggle}
            role="group"
            aria-label="Modo de visualização do mapa"
          >
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={viewMode === 'schematic'}
              onClick={() => setViewMode('schematic')}
            >
              <NetworkIcon />
              <span>Esquemático</span>
            </button>
            <button
              type="button"
              className={styles.modeBtn}
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              <ListIcon />
              <span>Lista acessível</span>
            </button>
          </div>
        </div>

        {viewMode === 'schematic' ? (
          <>
            <SkillMapDesktop
              selection={selection}
              onSelectDomain={handleSelectDomain}
              onSelectBridge={handleSelectBridge}
            />

            <div className={styles.desktopWrapper}>
              <SkillInspector
                selection={selection}
                onSelectDomain={handleSelectDomain}
                onSelectBridge={handleSelectBridge}
              />
            </div>

            <SkillMapMobile
              selection={selection}
              expandedDomain={mobileExpanded}
              onSelectDomain={handleSelectDomain}
              onSelectBridge={handleSelectBridge}
              onToggleDomain={handleToggleMobileDomain}
              onClearBridgeFilter={handleClearBridgeFilter}
            />
          </>
        ) : (
          <>
            <div className={styles.accessibleGrid}>
              <div className={styles.accessiblePanel}>
                <h3 className={styles.accessibleHeading}>
                  Domínios de capacidade (01 — 09)
                </h3>
                <ul className={styles.accessibleList}>
                  {SKILL_DOMAINS.map((domain) => {
                    const isSelected =
                      selection.type === 'domain' && selection.id === domain.id;
                    return (
                      <li key={domain.id}>
                        <button
                          type="button"
                          className={styles.accessibleItemBtn}
                          aria-pressed={isSelected}
                          aria-controls="skill-inspector"
                          onClick={() => handleSelectDomain(domain.id)}
                        >
                          <div className={styles.accessibleItemRow}>
                            <span className={styles.nodeCode}>{domain.code}</span>
                            <span className={styles.accessibleItemTitle}>
                              {domain.title}
                            </span>
                          </div>
                          <span className={styles.accessibleItemSub}>
                            {domain.tools.join(' · ')}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className={styles.accessiblePanel}>
                <h3 className={styles.accessibleHeading}>
                  Tecnologias ponte entre domínios
                </h3>
                <ul className={styles.accessibleList}>
                  {BRIDGE_TECHNOLOGIES.map((bridge) => {
                    const isSelected =
                      selection.type === 'bridge' && selection.id === bridge.id;
                    const linkedTitles = bridge.domainIds
                      .map((id) => {
                        const d = getDomainById(id);
                        return `${d.code} ${d.shortTitle}`;
                      })
                      .join(', ');

                    return (
                      <li key={bridge.id}>
                        <button
                          type="button"
                          className={styles.accessibleItemBtn}
                          aria-pressed={isSelected}
                          aria-controls="skill-inspector"
                          onClick={() => handleSelectBridge(bridge.id)}
                        >
                          <div className={styles.accessibleItemRow}>
                            <span className={styles.accessibleItemTitle}>
                              {bridge.label}
                            </span>
                            <span className={styles.nodeCode}>
                              {bridge.domainIds.length} domínios
                            </span>
                          </div>
                          <span className={styles.accessibleItemSub}>
                            Conecta: {linkedTitles}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <SkillInspector
              selection={selection}
              onSelectDomain={handleSelectDomain}
              onSelectBridge={handleSelectBridge}
            />
          </>
        )}
      </div>
    </section>
  );
}
