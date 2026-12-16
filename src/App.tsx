import { useEffect, useState } from 'react';
import { Lang } from './data/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WorkSliders } from './components/WorkSliders';
import { CvSection } from './components/CvSection';
import { Contact } from './components/Contact';

export type ThemeMode = 'light' | 'dark';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('sv-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('sv-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <div className="app-shell">
      <Navbar lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Services lang={lang} />
        <WorkSliders lang={lang} />
        <CvSection lang={lang} />
        <Contact lang={lang} />
      </main>
    </div>
  );
}

export default App;
