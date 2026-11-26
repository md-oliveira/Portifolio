import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BRIDGE_TECHNOLOGIES,
  SKILL_DOMAINS,
  type BridgeTechId,
  type DomainId,
  type SkillDomain,
} from '../data/skills';
import { usePointerField } from '../hooks/usePointerField';
import type { MapSelection } from './SkillInspector';
import styles from './SkillMap.module.css';

interface SkillMapDesktopProps {
  selection: MapSelection;
  onSelectDomain: (id: DomainId) => void;
  onSelectBridge: (id: BridgeTechId) => void;
}

interface TraceGeometry {
  key: string;
  domainId: DomainId;
  bridgeId: BridgeTechId;
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function SkillMapDesktop({
  selection,
  onSelectDomain,
  onSelectBridge,
}: SkillMapDesktopProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const domainRefs = useRef<Partial<Record<DomainId, HTMLButtonElement | null>>>({});
  const bridgeRefs = useRef<Partial<Record<BridgeTechId, HTMLButtonElement | null>>>({});

  const [hovered, setHovered] = useState<MapSelection | null>(null);
  const [traces, setTraces] = useState<TraceGeometry[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  usePointerField(stageRef);

  const topDomains = useMemo(
    () =>
      SKILL_DOMAINS.filter((d) => d.band === 'top').sort(
        (a, b) => a.bandOrder - b.bandOrder,
      ),
    [],
  );

  const bottomDomains = useMemo(
    () =>
      SKILL_DOMAINS.filter((d) => d.band === 'bottom').sort(
        (a, b) => a.bandOrder - b.bandOrder,
      ),
    [],
  );

  const sortedBridges = useMemo(
    () => [...BRIDGE_TECHNOLOGIES].sort((a, b) => a.busOrder - b.busOrder),
    [],
  );

  // Calcula geometria exata porta-a-porta apenas em mount/resize (sem layout thrashing)
  const measureTraces = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    if (canvasRect.width === 0 || canvasRect.height === 0) return;

    const computed: TraceGeometry[] = [];

    for (const domain of SKILL_DOMAINS) {
      const domainEl = domainRefs.current[domain.id];
      if (!domainEl) continue;
      const dRect = domainEl.getBoundingClientRect();

      for (const bridgeId of domain.bridgeIds) {
        const bridgeEl = bridgeRefs.current[bridgeId];
        if (!bridgeEl) continue;
        const bRect = bridgeEl.getBoundingClientRect();

        const isTop = domain.band === 'top';
        const x1 = dRect.left - canvasRect.left + dRect.width / 2;
        const y1 = isTop
          ? dRect.bottom - canvasRect.top
          : dRect.top - canvasRect.top;

        const x2 = bRect.left - canvasRect.left + bRect.width / 2;
        const y2 = isTop
          ? bRect.top - canvasRect.top
          : bRect.bottom - canvasRect.top;

        const midY = y1 + (y2 - y1) * 0.5;
        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;

        computed.push({
          key: `${domain.id}-${bridgeId}`,
          domainId: domain.id,
          bridgeId,
          d,
          x1,
          y1,
          x2,
          y2,
        });
      }
    }

    setCanvasSize({
      width: Math.round(canvasRect.width),
      height: Math.round(canvasRect.height),
    });
    setTraces(computed);
  }, []);

  useEffect(() => {
    measureTraces();
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      window.requestAnimationFrame(measureTraces);
    });
    observer.observe(canvas);

    return () => observer.disconnect();
  }, [measureTraces]);

  const activeFocus = hovered ?? selection;

  const isTraceActive = (trace: TraceGeometry): boolean => {
    if (activeFocus.type === 'domain') {
      return trace.domainId === activeFocus.id;
    }
    return trace.bridgeId === activeFocus.id;
  };

  const getDomainVisualState = (
    domain: SkillDomain,
  ): 'selected' | 'connected' | 'dimmed' | 'idle' => {
    if (activeFocus.type === 'domain') {
      if (domain.id === activeFocus.id) return 'selected';
      const activeDomain = SKILL_DOMAINS.find((d) => d.id === activeFocus.id);
      const sharesBridge =
        activeDomain &&
        domain.bridgeIds.some((b) => activeDomain.bridgeIds.includes(b));
      return sharesBridge ? 'connected' : 'dimmed';
    }

    return domain.bridgeIds.includes(activeFocus.id) ? 'connected' : 'dimmed';
  };

  const getBridgeVisualState = (
    bridgeId: BridgeTechId,
  ): 'selected' | 'connected' | 'dimmed' | 'idle' => {
    if (activeFocus.type === 'bridge') {
      return bridgeId === activeFocus.id ? 'selected' : 'dimmed';
    }
    const activeDomain = SKILL_DOMAINS.find((d) => d.id === activeFocus.id);
    if (!activeDomain) return 'idle';
    return activeDomain.bridgeIds.includes(bridgeId) ? 'connected' : 'dimmed';
  };

  const renderDomainCard = (domain: SkillDomain) => {
    const state = getDomainVisualState(domain);
    const isSelected = selection.type === 'domain' && selection.id === domain.id;

    return (
      <button
        key={domain.id}
        ref={(el) => {
          domainRefs.current[domain.id] = el;
        }}
        type="button"
        className={`${styles.domainNode} ${domain.isFoundation ? styles.domainNodeFoundation : ''}`}
        data-state={state}
        aria-pressed={isSelected}
        aria-controls="skill-inspector"
        onClick={() => onSelectDomain(domain.id)}
        onMouseEnter={() => setHovered({ type: 'domain', id: domain.id })}
        onMouseLeave={() => setHovered(null)}
        onFocus={() => setHovered({ type: 'domain', id: domain.id })}
        onBlur={() => setHovered(null)}
      >
        <div className={styles.nodeTop}>
          <span className={styles.nodeCode}>{domain.code}</span>
          <span className={styles.nodeContext}>{domain.contextTags[0]}</span>
        </div>
        <span className={styles.nodeTitle}>{domain.shortTitle}</span>
        <span className={styles.nodeMeta}>
          {domain.isFoundation
            ? 'Base de deploy'
            : `${domain.bridgeIds.length} ${domain.bridgeIds.length === 1 ? 'conexão' : 'conexões'}`}
        </span>
      </button>
    );
  };

  return (
    <div className={styles.desktopWrapper}>
      <div
        ref={stageRef}
        className={styles.schematicStage}
        role="region"
        aria-label="Diagrama de arquitetura de domínios e tecnologias ponte"
      >
        <div className={styles.stageLegend}>
          <span>TOPOLOGIA DE CAPACIDADES · 9 DOMÍNIOS × 6 PONTES</span>
          <div className={styles.legendItems}>
            <span className={styles.legendItem}>
              <span className={styles.legendLineActive} />
              Fluxo ativo
            </span>
            <span className={styles.legendItem}>
              <span className={styles.legendLineIdle} />
              Conexão cruzada
            </span>
            <span className={styles.legendItem}>
              <span className={styles.legendDot} />
              Porta de integração
            </span>
          </div>
        </div>

        <div ref={canvasRef} className={styles.boardCanvas}>
          {/* Camada de trilhas SVG exatas entre nós e barramento */}
          {canvasSize.width > 0 && (
            <svg
              className={styles.svgOverlay}
              viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
              aria-hidden="true"
            >
              {/* Trilhas inativas primeiro */}
              {traces
                .filter((trace) => !isTraceActive(trace))
                .map((trace) => (
                  <g key={trace.key}>
                    <path d={trace.d} className={styles.traceDimmed} />
                    <circle
                      cx={trace.x1}
                      cy={trace.y1}
                      r="3"
                      className={styles.portDotIdle}
                    />
                    <circle
                      cx={trace.x2}
                      cy={trace.y2}
                      r="3"
                      className={styles.portDotIdle}
                    />
                  </g>
                ))}

              {/* Trilhas ativas por cima com pulso contínuo */}
              {traces
                .filter((trace) => isTraceActive(trace))
                .map((trace) => (
                  <g key={trace.key}>
                    <path d={trace.d} className={styles.traceActive} />
                    <path d={trace.d} className={styles.tracePulse} />
                    <circle
                      cx={trace.x1}
                      cy={trace.y1}
                      r="3.6"
                      className={styles.portDotActive}
                    />
                    <circle
                      cx={trace.x2}
                      cy={trace.y2}
                      r="3.6"
                      className={styles.portDotActive}
                    />
                  </g>
                ))}
            </svg>
          )}

          {/* Banda Superior: Núcleo, Tempo Real, IA, Integrações e Dados */}
          <div className={styles.bandTop}>{topDomains.map(renderDomainCard)}</div>

          {/* Barramento Central: Tecnologias Ponte Multi-Domínio */}
          <div className={styles.bandBusWrap}>
            <div className={styles.busRailLabel}>
              <span>Barramento de tecnologias ponte (uso compartilhado)</span>
            </div>
            <div className={styles.bandBus}>
              {sortedBridges.map((bridge) => {
                const state = getBridgeVisualState(bridge.id);
                const isSelected =
                  selection.type === 'bridge' && selection.id === bridge.id;

                return (
                  <button
                    key={bridge.id}
                    ref={(el) => {
                      bridgeRefs.current[bridge.id] = el;
                    }}
                    type="button"
                    className={styles.bridgeNode}
                    data-state={state}
                    aria-pressed={isSelected}
                    aria-controls="skill-inspector"
                    onClick={() => onSelectBridge(bridge.id)}
                    onMouseEnter={() =>
                      setHovered({ type: 'bridge', id: bridge.id })
                    }
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered({ type: 'bridge', id: bridge.id })}
                    onBlur={() => setHovered(null)}
                  >
                    <span className={styles.bridgeLabel}>{bridge.shortLabel}</span>
                    <span className={styles.bridgeLinks}>
                      {bridge.domainIds.length} domínios
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Banda Inferior: Ensino, Automação, Sistemas Críticos e Infraestrutura */}
          <div className={styles.bandBottom}>
            {bottomDomains.map(renderDomainCard)}
          </div>
        </div>
      </div>
    </div>
  );
}
