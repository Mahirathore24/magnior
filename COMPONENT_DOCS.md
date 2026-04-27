# 📚 Component Documentation

Complete guide to all components and their usage.

---

## 🎯 Navbar Component

**File**: `src/components/Navbar.jsx`

### Features
- Sticky positioning
- Mobile hamburger menu
- Logo with gradient
- Responsive navigation links
- CTA button

### Props
None (uses React Router)

### Usage
```jsx
import Navbar from './components/Navbar';
// Used automatically in App.jsx
```

### Customization
- Logo text: Update `<span>Agency</span>`
- Links: Modify `navLinks` array
- Colors: Update Tailwind classes
- CTA button: Modify button styling

---

## 📄 Footer Component

**File**: `src/components/Footer.jsx`

### Features
- Company information
- Quick links
- Services links
- Contact information
- Social media area

### Props
None

### Usage
```jsx
import Footer from './components/Footer';
// Used automatically in App.jsx
```

### Sections
1. **Brand**: Logo and description
2. **Quick Links**: Navigation links
3. **Services**: Service offerings
4. **Contact**: Email, phone, location

### Customization
- Update company info
- Modify email/phone
- Change link URLs
- Update social links

---

## 🃏 CaseStudyCard Component

**File**: `src/components/CaseStudyCard.jsx`

### Features
- Card with gradient background
- Hover scale animation
- Tags display
- "View Details" CTA
- Links to case study page

### Props
```javascript
{
  caseStudy: {
    id: 'unique-id',
    title: 'Project Name',
    subtitle: 'Description',
    tags: ['tag1', 'tag2']
  },
  category: 'Digital Marketing' // or 'Web & Software'
}
```

### Usage
```jsx
import CaseStudyCard from '../components/CaseStudyCard';

<CaseStudyCard 
  caseStudy={caseStudyData} 
  category="Digital Marketing" 
/>
```

### Styling
- Glass morphism effect
- Hover shadow and scale
- Gradient backgrounds
- Responsive spacing

---

## 🏠 HomePage Component

**File**: `src/pages/HomePage.jsx`

### Sections
1. **Hero**: Main pitch with CTAs
2. **Categories**: Two premium cards
3. **Stats**: Four statistics boxes

### Features
- Animated hero text
- Gradient accents
- Interactive buttons
- Background elements
- Scroll indicator

### Content Areas
- Hero heading and subheading
- Digital Marketing CTA
- Web & Software CTA
- Category descriptions
- Company statistics

### Customization
- Hero text: Update heading/subheading
- CTA buttons: Change text/links
- Category descriptions: Modify text
- Statistics: Update numbers/labels
- Background elements: Adjust colors

---

## 📱 DigitalMarketingPage Component

**File**: `src/pages/DigitalMarketingPage.jsx`

### Sections
1. **Hero**: Category-specific header
2. **Statistics**: 4 stat boxes
3. **Case Studies**: Grid of 4 cards
4. **CTA**: Call to action section

### Features
- Gradient background
- Responsive grid
- Stats cards with hover
- Case study cards
- Bottom CTA section

### Case Studies Displayed
1. Prestige Group
2. Dyuthi Grafix
3. Swish It
4. HAV'N Interiors

### Customization
- Hero text: Update title/subtitle
- Statistics: Change numbers/labels
- Case studies: Add/remove from data file
- Colors: Modify gradient classes

---

## 💻 WebSoftwarePage Component

**File**: `src/pages/WebSoftwarePage.jsx`

### Sections
1. **Hero**: Category-specific header
2. **Statistics**: 4 stat boxes
3. **Case Studies**: Grid of 25 cards
4. **Category Filter**: 4 category boxes
5. **CTA**: Call to action section

### Features
- Gradient background
- Responsive 3-column grid
- Stats cards
- Category breakdown
- Bottom CTA

### Case Studies
25 projects across:
- E-commerce platforms
- SaaS applications
- Marketplaces
- Enterprise solutions
- Educational platforms

### Customization
- Hero text: Update title/subtitle
- Categories: Modify category boxes
- Statistics: Change numbers
- Case studies: Update data file
- Grid layout: Adjust columns

---

## 📖 CaseStudyDetail Component

**File**: `src/pages/CaseStudyDetail.jsx`

### Sections
1. **Header**: Back button
2. **Hero**: Project title and subtitle
3. **Content Blocks**:
   - Background
   - Challenge
   - Insights (optional)
   - Approach
   - Execution
   - Features (optional)
   - Results
   - Business Impact
4. **Navigation**: Back and home buttons

### Features
- Dynamic content loading
- Icons for sections
- Glass morphism cards
- Smooth scrolling
- Back navigation

### Data Structure
```javascript
{
  id: 'project-id',
  title: 'Project Name',
  category: 'Category',
  subtitle: 'Subtitle',
  background: 'Content',
  problem: 'Content',
  insights: 'Content',
  approach: 'Content',
  execution: 'Content',
  features: ['Feature 1', 'Feature 2'],
  results: ['Result 1', 'Result 2'],
  businessImpact: 'Content',
  tags: ['tag1', 'tag2']
}
```

### Customization
- Update content sections
- Add/remove sections
- Change icon usage
- Modify styling

---

## 📊 App Component

**File**: `src/App.jsx`

### Purpose
- Main application wrapper
- React Router setup
- Layout management
- Route definition

### Routes Defined
```
/ → HomePage
/digital-marketing → DigitalMarketingPage
/web-software → WebSoftwarePage
/case-study/:id → CaseStudyDetail
```

### Structure
```jsx
<Router>
  <Navbar />
  <main>
    <Routes>
      {/* Routes here */}
    </Routes>
  </main>
  <Footer />
</Router>
```

---

## 🎨 Styling System

### Tailwind Classes
- `glass`: Glassmorphism effect
- `gradient-text`: Gold gradient text
- `animate-fadeInUp`: Fade in animation
- `animate-slideInRight`: Slide animation

### Custom Animations
- `fadeInUp`: 0.6s fade in with slide
- `slideInRight`: 0.6s slide from left
- `fadeIn`: Basic fade animation

### Color Classes
- `text-light`: Primary text (#F1F5F9)
- `text-muted`: Secondary text (#64748B)
- `text-accent`: Gold text (#D4AF37)
- `bg-primary`: Dark background (#0F172A)
- `bg-secondary`: Lighter dark (#1E293B)

---

## 🔄 Data Flow

### Case Study Data
```
digitalMarketingCaseStudies.js
    ↓
DigitalMarketingPage
    ↓
CaseStudyCard
    ↓
Link to CaseStudyDetail
    ↓
CaseStudyDetail (uses id to fetch data)
```

### Page Flow
```
HomePage
├── Digital Marketing CTA → /digital-marketing
│   ├── Case Study Card 1 → /case-study/id1
│   ├── Case Study Card 2 → /case-study/id2
│   └── Case Study Card 3 → /case-study/id3
└── Web & Software CTA → /web-software
    ├── Case Study Card 1 → /case-study/id1
    ├── Case Study Card 2 → /case-study/id2
    └── ... (25 total)
```

---

## 🎯 Component Usage Patterns

### Page Components
- Import data from `/data` folder
- Map through data to create cards
- Use Link for navigation
- Add sections with glass backgrounds

### Card Components
- Receive data as props
- Link to detail page
- Show preview information
- Hover effects

### Detail Components
- Find data by ID
- Display all sections
- Provide back navigation
- Scroll to top on load

---

## 🛠️ Adding New Components

### New Page Component
```jsx
import React from 'react';

function NewPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section>
        {/* Content */}
      </section>
    </div>
  );
}

export default NewPage;
```

### Add Route
In `App.jsx`:
```jsx
<Route path="/new-page" element={<NewPage />} />
```

### New Reusable Component
```jsx
function NewComponent({ prop1, prop2 }) {
  return (
    <div className="glass rounded-xl p-6">
      {/* Content */}
    </div>
  );
}

export default NewComponent;
```

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (md)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Grid Layouts
- **Mobile**: 1 column
- **Tablet**: 2 columns
- **Desktop**: 3+ columns

---

## 🎬 Animation Usage

### Page Load
```jsx
<div className="animate-fadeInUp">
  Content
</div>
```

### Hover Effects
```jsx
<div className="glass hover:shadow-lg hover:scale-105 transition-all duration-300">
  Content
</div>
```

### Staggered Animation
```jsx
{data.map((item, idx) => (
  <div key={idx} style={{ animationDelay: `${idx * 0.1}s` }}>
    {item}
  </div>
))}
```

---

## 🔍 Debugging

### React DevTools
- Install React Developer Tools extension
- Inspect component tree
- Check props and state
- Profile performance

### Network Tab
- Check CSS/JS loading
- Verify image optimization
- Monitor API calls
- Check caching

### Console
- Check for errors
- Log data flow
- Verify event listeners
- Monitor performance

---

## 📈 Performance Optimization

### Code Splitting
- React Router automatically splits routes
- Pages lazy load on navigation

### Image Optimization
- Using gradients instead of images
- No heavy image assets
- Fast SVG icons from Lucide

### CSS Optimization
- Tailwind CSS purges unused styles
- Production build minified
- No unnecessary classes

---

## 🚀 Best Practices

1. **Keep Components Small**
   - Single responsibility
   - Reusable functionality
   - Easy to maintain

2. **Use Semantic HTML**
   - Proper heading hierarchy
   - Semantic elements (nav, section, etc.)
   - Accessibility friendly

3. **Consistent Styling**
   - Use Tailwind classes
   - Follow color scheme
   - Maintain spacing

4. **Clear Data Structure**
   - Consistent object shapes
   - Required fields
   - Optional fields marked

5. **Documentation**
   - Comment complex code
   - Document data structures
   - Update this guide

---

*Last Updated: 2024*
*Comprehensive component reference for Agency Portfolio*
