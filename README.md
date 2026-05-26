# Agency Portfolio Website

A premium, modern agency portfolio website showcasing digital marketing and web & software development case studies.

## 🎯 Features

- **Modern UI Design**: Glassmorphism effects, smooth animations, and premium styling
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Routing**: React Router for smooth navigation between pages
- **29 Case Studies**: Complete portfolio with detailed case study pages
- **Animations**: Fade-in, slide-up, and hover effects for engaging experience
- **Sticky Navbar**: Fixed navigation for easy access
- **SEO Optimized**: Clean structure and meta tags

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation bar
│   ├── Footer.jsx          # Footer with links and contact
│   └── CaseStudyCard.jsx   # Reusable case study card component
├── pages/
│   ├── HomePage.jsx        # Landing page with hero and categories
│   ├── DigitalMarketingPage.jsx    # Digital marketing case studies
│   ├── WebSoftwarePage.jsx         # Web & software case studies
│   └── CaseStudyDetail.jsx         # Individual case study details
├── data/
│   ├── digitalMarketingCaseStudies.js   # Digital marketing data (4 projects)
│   └── webSoftwareCaseStudies.js        # Web & software data (25 projects)
├── App.jsx                 # Main app component with routing
├── index.css              # Global styles and animations
└── index.js               # React entry point
```

## 🎨 Design System

### Colors
- **Primary**: `#0F172A` (Dark background)
- **Secondary**: `#1E293B` (Lighter dark)
- **Accent**: `#D4AF37` (Gold/Premium)
- **Light**: `#F1F5F9` (Text)
- **Muted**: `#64748B` (Secondary text)

### Typography
- **Font Family**: Inter, Poppins
- **Sizes**: Responsive (mobile-first)

### Components
- **Cards**: Glassmorphism with hover effects
- **Buttons**: Primary accent color with transitions
- **Animations**: Custom keyframes for smooth interactions

## 🚀 Getting Started

### Prerequisites
- Node.js 14+
- npm or yarn

### Installation

```bash
# Clone or download the project
cd agency-portfolio

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build
```

### Running

The app will open at `http://localhost:3000`

## 📄 Pages

### 1. **HomePage** (`/`)
- Hero section with main pitch
- Two category cards (Digital Marketing & Web & Software)
- Statistics showcase
- Smooth scroll animations

### 2. **Digital Marketing** (`/digital-marketing`)
- 4 featured case studies:
  - Prestige Group
  - Dyuthi Grafix
  - Swish It
  - HAV'N Interiors
- Category statistics

### 3. **Web & Software** (`/web-software`)
- 25 complete case studies with:
  - E-commerce platforms
  - SaaS applications
  - Enterprise solutions
  - Educational platforms
- Project category breakdown

### 4. **Case Study Detail** (`/case-study/:id`)
- Full project information
- Background & challenge
- Insights & strategy
- Execution & features
- Results & business impact
- Navigation back to category

## 💻 Technology Stack

- **React 18**: Modern component-based UI
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: (Optional) For advanced animations
- **Lucide Icons**: Beautiful icon library
- **Vite**: (Optional) Fast build tool

## 📦 Installation & Setup

```bash
# Install required packages
npm install react-router-dom

# For optional animations
npm install framer-motion

# For icons
npm install lucide-react
```

## 🎬 Animations & Effects

- **Fade In Up**: Initial page load
- **Slide In Right**: Staggered elements
- **Scale On Hover**: Card interactions
- **Smooth Transitions**: Color and transform changes
- **Glassmorphism**: Backdrop blur effects

## 📱 Mobile Responsive

- Mobile-first design approach
- Hamburger menu for mobile navigation
- Optimized grid layouts (1 col mobile, 2-3 cols desktop)
- Touch-friendly button sizes
- Proper spacing and padding

## 🔍 SEO Features

- Semantic HTML structure
- Meta descriptions
- Proper heading hierarchy
- Image alt text support
- Mobile-friendly viewport

## 🛠️ Customization

### Update Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#yourColor',
  accent: '#yourGold'
}
```

### Add More Case Studies
1. Add data to `digitalMarketingCaseStudies.js` or `webSoftwareCaseStudies.js`
2. Follow the existing structure
3. Cards auto-populate from data

### Modify Content
- Edit component JSX directly
- Update text in data files
- Modify styling in Tailwind classes

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy 'dist' folder
```

### GitHub Pages
```bash
npm run build
# Deploy 'build' folder
```

## 📈 Performance Tips

- Images are optimized with gradients (no heavy assets)
- CSS is minified via Tailwind
- JavaScript is lazy-loaded via React Router
- No external libraries for basic features

## 🤝 Contributing

Feel free to customize and extend this template for your needs.

## 📄 License

Free to use and modify for commercial projects.

## 💡 Support

For issues or improvements, refer to the component documentation in each file.

---

**Built with ❤️ for Premium Digital Agencies**
# web-digital
# web-digital
# magnior
# magnior
# magnior
