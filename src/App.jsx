import { useEffect, useState } from 'react';
import { editorialChapters } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { NoiseOverlay } from './components/NoiseOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialChapter } from './components/EditorialChapter';
import { FilmsShowcase } from './components/FilmsShowcase';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { FooterBar } from './components/FooterBar';
import { ContactDrawer } from './components/ContactDrawer';
import { LightboxViewer } from './components/LightboxViewer';

const SECTIONS = [
  { id: 'header', label: 'Home' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'pre-wedding', label: 'Pre-Wedding' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'films', label: 'Films' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
];

export function App() {
  const { activeIndex, scrollProgress } = useActiveSection(SECTIONS);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewerSelection, setViewerSelection] = useState(null);

  useEffect(() => {
    const hasOverlay = contactOpen || menuOpen || Boolean(viewerSelection);
    document.body.classList.toggle('has-overlay', hasOverlay);
    document.body.classList.toggle('has-contact-drawer', contactOpen);
  }, [contactOpen, menuOpen, viewerSelection]);

  function navigateTo(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function openContact(service = '') {
    setPreselectedService(service);
    setMenuOpen(false);
    setContactOpen(true);
  }

  function handleSelectCategoryFromChapter(category) {
    setActiveCategory(category);
    navigateTo('portfolio');
  }

  function openViewer(items, index) {
    setViewerSelection({ items, index });
  }

  return (
    <>
      <a className="skip-link" href="#weddings">
        Skip to portfolio
      </a>

      <NoiseOverlay />

      <Navbar
        sections={SECTIONS}
        activeIndex={activeIndex}
        scrollProgress={scrollProgress}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onOpenContact={openContact}
        onNavigate={navigateTo}
      />

      <main id="main-shell">
        <Hero
          onOpenViewer={openViewer}
          onOpenContact={openContact}
          onNavigate={navigateTo}
        />

        {editorialChapters.map((chapter) => (
          <EditorialChapter
            key={chapter.id}
            chapter={chapter}
            onOpenViewer={openViewer}
            onSelectCategory={handleSelectCategoryFromChapter}
          />
        ))}

        <FilmsShowcase onOpenViewer={openViewer} />

        <PortfolioSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onOpenViewer={openViewer}
        />

        <ServicesSection onEnquireService={openContact} />

        <AboutSection onOpenContact={openContact} onNavigate={navigateTo} />
      </main>

      <FooterBar
        activeSectionLabel={SECTIONS[activeIndex]?.label || 'Home'}
        onOpenContact={openContact}
      />

      <ContactDrawer
        isOpen={contactOpen}
        preselectedService={preselectedService}
        onClose={() => setContactOpen(false)}
      />

      <LightboxViewer
        selection={viewerSelection}
        setSelection={setViewerSelection}
        onEnquire={openContact}
      />
    </>
  );
}
