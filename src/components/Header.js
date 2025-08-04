import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageToggle from './LanguageToggle';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = ({ activeSection, onSectionChange }) => {
  const { t, currentLanguage } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { key: 'background', label: t('nav.background') },
    { key: 'methodology', label: t('nav.methodology') },
    { key: 'workflow', label: t('nav.workflow') },
    { key: 'management', label: t('nav.management') },
    { key: 'safety', label: t('nav.safety') },
    { key: 'ethics', label: t('nav.ethics') },
    { key: 'innovation', label: t('nav.innovation') },
    { key: 'outcomes', label: t('nav.outcomes') },
    { key: 'references', label: t('nav.references') }
  ];

  const handleSectionChange = (section) => {
    onSectionChange(section);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="confidential-watermark">
        {t('confidential')}
      </div>

      <div className="header-container">
        <div className="header-content">
          <div className="logo-section">
            <h1 className={`main-title ${currentLanguage === 'zh' ? 'zh-title' : 'en-title'}`}>
              {t('title')}
            </h1>
            <p className="subtitle">{t('subtitle')}</p>
          </div>

          <nav className="desktop-nav">
            {navigationItems.map((item) => (
              <button
                key={item.key}
                className={`nav-item ${activeSection === item.key ? 'active' : ''}`}
                onClick={() => handleSectionChange(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={t('ui.menu')}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          {navigationItems.map((item) => (
            <button
              key={item.key}
              className={`mobile-nav-item ${activeSection === item.key ? 'active' : ''}`}
              onClick={() => handleSectionChange(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <LanguageToggle />
    </header>
  );
};

export default Header;