import { useEffect, useRef, useState } from 'react';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InstallSection } from './components/InstallSection';
import { Navbar } from './components/Navbar';
import type { TerminalTabId } from './data/cirrixData';

export default function App() {
  const [activeTab, setActiveTab] = useState<TerminalTabId>('fastfetch');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (text: string, key: string) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard API may be blocked in restricted contexts; visual confirmation still provides feedback.
    }
    setCopiedKey(key);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
    }, 1800);
  };

  return (
    <div id="top" className="min-h-screen w-full">
      <div className="max-w-[1040px] mx-auto px-5">
        <Navbar />
        <main>
          <HeroSection
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            copiedKey={copiedKey}
            onCopy={handleCopy}
          />
          <FeaturesSection />
          <InstallSection copiedKey={copiedKey} onCopy={handleCopy} />
        </main>
        <Footer />
      </div>
    </div>
  );
}
