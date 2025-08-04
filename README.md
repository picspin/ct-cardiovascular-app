# CT Cardiovascular Research - Bilingual Interactive Web App

## 📋 Project Overview

This is an enhanced React web application for presenting the CT cardiovascular research proposal with full bilingual support (English and Chinese). The application features modern glassmorphism design, neumorphic effects, and seamless language switching functionality.

## 🌟 Key Features

### 🌍 **Full Bilingual Support**
- **Instant Language Toggle**: Switch between English and 中文 without page reload
- **Complete Translation**: All content, navigation, buttons, and UI elements in both languages
- **Professional Terminology**: Accurate medical and technical translations
- **Language Persistence**: Remembers user's language preference

### 🎨 **Modern Design**
- **Glassmorphism Effects**: Beautiful translucent elements with blur effects
- **Neumorphic Design**: Soft, tactile interface elements
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Engaging transitions and micro-interactions

### 📱 **Responsive & Accessible**
- **Mobile-First Design**: Optimized for all screen sizes
- **Touch-Friendly**: Large tap targets and gesture support
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels
- **Performance Optimized**: Fast loading and smooth interactions

### 🔒 **Professional Features**
- **Confidential Markings**: Visible watermarks as required
- **Professional Layout**: Clean, medical research presentation format
- **Interactive Elements**: Expandable sections and smooth navigation
- **Print-Friendly**: Optimized for document printing

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
   ```bash
   cd ct-cardiovascular-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files ready for deployment.

## 📁 Project Structure

```
ct-cardiovascular-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.css
│   │   ├── LanguageToggle.js
│   │   ├── LanguageToggle.css
│   │   ├── ContentSection.js
│   │   └── ContentSection.css
│   ├── contexts/
│   │   └── LanguageContext.js
│   ├── data/
│   │   └── contentData.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Component Overview

### **LanguageContext**
- Manages global language state
- Provides translation functions
- Persists language preference in localStorage

### **Header Component**
- Fixed navigation with glassmorphism effects
- Responsive mobile menu
- Language toggle integration
- Section navigation

### **LanguageToggle Component**
- Smooth toggle animation
- Visual indicators for active language
- Accessible button design

### **ContentSection Component**
- Dynamic content rendering based on active section
- Expandable cards for detailed information
- Smooth transitions and animations

## 🌐 Language Support

### **Chinese (中文)**
- Traditional Chinese medical terminology
- Professional research language
- Proper formatting for Chinese text
- Font optimization for Chinese characters

### **English**
- Professional medical English
- Academic research terminology
- Clear, concise presentation
- International standard formatting

## 🎨 Design System

### **Color Palette**
- Primary: Blue gradient (#2563eb to #7c3aed)
- Background: Dark gradient theme
- Text: High contrast white/translucent
- Accents: Complementary gradients

### **Typography**
- Primary Font: Inter (for English)
- Secondary Font: Noto Sans SC (for Chinese)
- Responsive font scaling
- Optimized line heights and spacing

### **Effects**
- Glassmorphism: `backdrop-filter: blur()`
- Neumorphism: Subtle shadows and highlights
- Smooth transitions: `transition: all 0.3s ease`
- Hover animations: Transform and glow effects

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile Large**: 480px - 767px
- **Mobile Small**: Below 480px

## 🔧 Customization

### **Adding New Content**
1. Update `src/data/contentData.js`
2. Add both Chinese and English versions
3. Update navigation in `Header.js`
4. Add rendering logic in `ContentSection.js`

### **Styling Modifications**
- Component-specific styles in respective `.css` files
- Global styles in `App.css` and `index.css`
- CSS custom properties for theme consistency

### **Language Extensions**
- Extend `contentData.js` with new language objects
- Update `LanguageContext.js` for additional language support
- Modify `LanguageToggle.js` for multi-language UI

## 🚀 Deployment Options

### **Netlify**
1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `build`

### **Vercel**
1. Import project from GitHub
2. Framework preset: Create React App
3. Deploy automatically

### **GitHub Pages**
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json: `"homepage": "https://username.github.io/repo-name"`
3. Add scripts: `"predeploy": "npm run build", "deploy": "gh-pages -d build"`
4. Deploy: `npm run deploy`

### **Traditional Web Hosting**
1. Run `npm run build`
2. Upload `build` folder contents to web server
3. Configure server for single-page application routing

## 🔒 Security & Privacy

- No external API calls (self-contained)
- Local storage for language preference only
- No user data collection
- Secure deployment practices recommended

## 🐛 Troubleshooting

### **Common Issues**

1. **Fonts not loading properly**
   - Ensure Google Fonts are accessible
   - Check network connectivity
   - Verify font URLs in index.html

2. **Language toggle not working**
   - Check localStorage permissions
   - Verify LanguageContext provider wrapping
   - Test in incognito mode

3. **Mobile layout issues**
   - Test with Chrome DevTools
   - Verify viewport meta tag
   - Check responsive breakpoints

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📄 License

This project is confidential and proprietary. Unauthorized distribution is prohibited.

## 📞 Support

For technical support or questions about the CT cardiovascular research content, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: January 2024  
**Compatibility**: Modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
