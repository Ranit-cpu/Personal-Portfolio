# Portfolio — React + Vite + Framer Motion

A sleek developer portfolio with dark theme, teal accents, and rich Framer Motion animations.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky nav with mobile menu + scroll shrink
│   ├── Hero.jsx          # Hero with staggered entrance + scroll indicator
│   ├── About.jsx         # Bio + animated stat cards
│   ├── Skills.jsx        # Tech skill groups with tag hover effects
│   ├── Projects.jsx      # Featured + grid project cards
│   ├── Experience.jsx    # Animated timeline
│   ├── Contact.jsx       # Contact links + form with send feedback
│   ├── Footer.jsx
│   └── SectionHeader.jsx # Reusable numbered section header
├── data/
│   └── index.js          # ← Edit your personal content here
├── motion.js             # Shared Framer Motion variants
├── App.jsx
├── main.jsx
└── index.css             # CSS variables + global resets
```

## ✏️ Customization

All content lives in **`src/data/index.js`** — edit your name, projects, skills, and experience there.

### Colors (src/index.css)
```css
--teal: #1ef5be;       /* accent color */
--bg:   #0a0e0d;       /* background */
--white: #e8eeec;      /* text */
```

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| react | ^18 | UI framework |
| vite | ^5 | Build tool |
| framer-motion | ^11 | Animations |
| lucide-react | ^0.263 | Icons |
