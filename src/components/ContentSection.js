import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ChevronDown, ChevronUp, Heart, Zap, Shield, Target } from 'lucide-react';
import './ContentSection.css';

const ContentSection = ({ activeSection }) => {
  const { t, currentLanguage } = useLanguage();
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (cardId) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const getIconForTechnology = (index) => {
    const icons = [Heart, Zap, Shield];
    const IconComponent = icons[index] || Target;
    return <IconComponent size={24} />;
  };

  const renderBackground = () => (
    <section className="content-section background-section">
      <div className="section-header">
        <h2 className="section-title">{t('sections.background.title')}</h2>
      </div>

      <div className="content-card main-content">
        <p className="content-text">{t('sections.background.content')}</p>
      </div>

      <div className="innovations-section">
        <h3 className="innovations-title">{t('sections.background.innovations.title')}</h3>

        <div className="innovations-grid">
          {t('sections.background.innovations.items').map((item, index) => (
            <div key={index} className="innovation-card">
              <div className="innovation-header">
                <div className="innovation-icon">
                  {getIconForTechnology(index)}
                </div>
                <h4 className="innovation-title">{item.title}</h4>
                <button 
                  className="expand-btn"
                  onClick={() => toggleCard(`innovation-${index}`)}
                  aria-label={expandedCards[`innovation-${index}`] ? t('ui.collapse') : t('ui.expand')}
                >
                  {expandedCards[`innovation-${index}`] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
              </div>

              <div className={`innovation-content ${expandedCards[`innovation-${index}`] ? 'expanded' : ''}`}>
                <p className="innovation-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderMethodology = () => (
    <section className="content-section methodology-section">
      <div className="section-header">
        <h2 className="section-title">{t('sections.methodology.title')}</h2>
        <div className="study-type-badge">
          {t('sections.methodology.type')}
        </div>
      </div>

      <div className="methodology-grid">
        <div className="content-card hypothesis-card">
          <h3 className="card-title">{t('sections.methodology.hypothesis.title')}</h3>
          <p className="content-text">{t('sections.methodology.hypothesis.content')}</p>
        </div>

        <div className="outcomes-section">
          <div className="content-card primary-outcomes">
            <h3 className="card-title">{t('sections.methodology.outcomes.primary.title')}</h3>
            <ul className="outcomes-list">
              {t('sections.methodology.outcomes.primary.items').map((item, index) => (
                <li key={index} className="outcome-item">{item}</li>
              ))}
            </ul>
          </div>

          <div className="content-card secondary-outcomes">
            <h3 className="card-title">{t('sections.methodology.outcomes.secondary.title')}</h3>
            <ul className="outcomes-list">
              {t('sections.methodology.outcomes.secondary.items').map((item, index) => (
                <li key={index} className="outcome-item">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );

  const renderComingSoon = (sectionName) => (
    <section className="content-section coming-soon-section">
      <div className="coming-soon-card">
        <h2 className="section-title">{t(`nav.${sectionName}`)}</h2>
        <p className="coming-soon-text">
          {currentLanguage === 'zh' ? '内容正在完善中...' : 'Content coming soon...'}
        </p>
        <div className="coming-soon-animation">
          <div className="pulse-circle"></div>
          <div className="pulse-circle"></div>
          <div className="pulse-circle"></div>
        </div>
      </div>
    </section>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'background':
        return renderBackground();
      case 'methodology':
        return renderMethodology();
      case 'workflow':
      case 'management':
      case 'safety':
      case 'ethics':
      case 'innovation':
      case 'outcomes':
      case 'references':
        return renderComingSoon(activeSection);
      default:
        return renderBackground();
    }
  };

  return (
    <main className="main-content">
      {renderContent()}
    </main>
  );
};

export default ContentSection;