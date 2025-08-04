import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import ContentSection from './components/ContentSection';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('background');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for smooth transition
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleSectionChange = (section) => {
    setActiveSection(section);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-animation">
            <div className="loading-circle"></div>
            <div className="loading-circle"></div>
            <div className="loading-circle"></div>
          </div>
          <h2 className="loading-text">Loading CT Cardiovascular Research</h2>
          <p className="loading-subtext">正在加载心血管CT研究...</p>
        </div>
      </div>
    );
  }

  return (
    <LanguageProvider>
      <div className="App">
        <Header 
          activeSection={activeSection} 
          onSectionChange={handleSectionChange} 
        />
        <ContentSection activeSection={activeSection} />
      </div>
    </LanguageProvider>
  );
}

export default App;