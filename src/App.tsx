import { useCallback, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DomainLedger } from './components/DomainLedger';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import type { MapSelection } from './components/SkillInspector';
import { SkillMap } from './components/SkillMap';
import type { BridgeTechId, DomainId } from './data/skills';

export function App() {
  const [selection, setSelection] = useState<MapSelection>({
    type: 'domain',
    id: 'backend',
  });

  const scrollToMap = useCallback(() => {
    const target = document.getElementById('mapa');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectDomain = useCallback((id: DomainId) => {
    setSelection({ type: 'domain', id });
  }, []);

  const handleSelectBridge = useCallback((id: BridgeTechId) => {
    setSelection({ type: 'bridge', id });
  }, []);

  const handleJumpToBridge = useCallback(
    (id: BridgeTechId) => {
      setSelection({ type: 'bridge', id });
      scrollToMap();
    },
    [scrollToMap],
  );

  const handleFocusDomainInMap = useCallback(
    (id: DomainId) => {
      setSelection({ type: 'domain', id });
      scrollToMap();
    },
    [scrollToMap],
  );

  const activeDomainId = selection.type === 'domain' ? selection.id : null;

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <Hero />

        <SkillMap
          selection={selection}
          onSelectDomain={handleSelectDomain}
          onSelectBridge={handleSelectBridge}
        />

        <DomainLedger
          activeDomainId={activeDomainId}
          onFocusInMap={handleFocusDomainInMap}
          onFocusBridgeInMap={handleJumpToBridge}
        />
      </main>

      <ContactSection />
    </>
  );
}

export default App;
