import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './LanguageToggle.css';

const LanguageToggle = () => {
  const { currentLanguage, toggleLanguage, t } = useLanguage();

  return (
    <div className="language-toggle">
      <button 
        className="language-toggle-btn"
        onClick={toggleLanguage}
        aria-label={t('ui.languageToggle')}
        title={t('ui.languageToggle')}
      >
        <div className="toggle-container">
          <span className={`lang-option ${currentLanguage === 'en' ? 'active' : ''}`}>
            EN
          </span>
          <span className={`lang-option ${currentLanguage === 'zh' ? 'active' : ''}`}>
            中文
          </span>
          <div className={`toggle-slider ${currentLanguage === 'zh' ? 'zh-active' : ''}`} />
        </div>
      </button>
    </div>
  );
};

export default LanguageToggle;