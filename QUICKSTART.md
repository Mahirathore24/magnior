# 🚀 Quick Start Guide - Agency Portfolio

## Installation & Setup

### 1. Prerequisites
Make sure you have Node.js installed:
```bash
node --version  # Should be v14 or higher
npm --version   # Should be v6 or higher
```

### 2. Install Dependencies
```bash
cd "path/to/web & digital"
npm install
```

This will install:
- React & React Router
- Tailwind CSS
- Vite (build tool)
- Lucide Icons
- Framer Motion

### 3. Run Development Server
```bash
npm run dev
```

The application will automatically open at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

Output will be in the `dist` folder.

---

## 📁 File Structure

```
web & digital/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── CaseStudyCard.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── DigitalMarketingPage.jsx
│   │   ├── WebSoftwarePage.jsx
│   │   └── CaseStudyDetail.jsx
│   ├── data/
│   │   ├── digitalMarketingCaseStudies.js
│   │   └── webSoftwareCaseStudies.js
│   ├── App.jsx
│   ├── index.css
│   └── index.js
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── README.md
```

---

## 🎨 Customization Guide

### Change Brand Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#0F172A',      // Dark background
  secondary: '#1E293B',    // Lighter sections
  accent: '#D4AF37',       // Gold/Premium color
  light: '#F1F5F9',        // Text
  muted: '#64748B'         // Secondary text
}
```

### Update Company Logo/Name

In `src/components/Navbar.jsx`:
```jsx
<span className="text-xl font-bold text-light hidden sm:inline">Your Company</span>
```

### Modify Social Links

In `src/components/Footer.jsx`:
```jsx
<a href="https://your-link.com">Your Link</a>
```

### Add More Case Studies

1. **Digital Marketing**: Edit `src/data/digitalMarketingCaseStudies.js`
2. **Web & Software**: Edit `src/data/webSoftwareCaseStudies.js`

Follow this structure:
```javascript
{
  id: 'unique-id',
  title: 'Project Name',
  category: 'Digital Marketing', // or 'Web & Software'
  subtitle: 'Brief subtitle',
  background: 'Full background...',
  problem: 'Problem statement...',
  insights: 'Key insights...',
  approach: 'Strategy approach...',
  execution: 'How it was done...',
  features: ['Feature 1', 'Feature 2'],
  results: ['Result 1', 'Result 2'],
  businessImpact: 'Overall impact...',
  tags: ['Tag1', 'Tag2']
}
```

---

## 🔧 Advanced Customization

### Add Custom Animations

Edit `src/index.css`:
```css
@keyframes myAnimation {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-myAnimation {
  animation: myAnimation 0.6s ease-out;
}
```

### Change Typography

Edit `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Your-Font', 'Poppins', 'sans-serif']
}
```

### Modify Navbar Behavior

Edit `src/components/Navbar.jsx`:
- Change colors
- Update links
- Modify layout
- Adjust mobile breakpoints

---

## 📊 Page Routes

| Route | Page | Purpose |
|-------|------|---------|
| `/` | HomePage | Landing page with hero and categories |
| `/digital-marketing` | DigitalMarketingPage | Digital marketing case studies |
| `/web-software` | WebSoftwarePage | Web & software case studies |
| `/case-study/:id` | CaseStudyDetail | Individual case study details |

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. `npm run build`
2. Drag `dist` folder to Netlify
3. Or connect GitHub repo

### Deploy to GitHub Pages

```bash
npm run build
# Deploy contents of dist/ folder
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3001
```

### Styles Not Loading
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

### Build Fails
```bash
# Clean rebuild
rm -rf dist
npm run build
```

---

## 📱 Mobile Testing

Use the built-in responsive design:
- Open DevTools (F12)
- Toggle device toolbar
- Test all breakpoints

---

## ⚡ Performance Tips

1. **Images**: Keep them optimized (current design uses gradients)
2. **Code**: Tree-shaking removes unused code
3. **Lazy Loading**: React Router automatically code-splits pages
4. **Production Build**: `npm run build` minifies everything

---

## 🎯 Next Steps

1. Customize colors and branding
2. Update company info in Footer
3. Add your case studies data
4. Update metadata in `index.html`
5. Test on mobile devices
6. Deploy to production

---

## 📞 Support

For detailed documentation, see `README.md`

---

**Happy coding! 🎉**
