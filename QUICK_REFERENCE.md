# FitFlow - Developer Quick Reference

## 🚀 Quick Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter (lint check)
npm run lint
```

---

## 📁 Quick File Reference

### Most Important Files

| File                 | Purpose                         |
| -------------------- | ------------------------------- |
| `src/App.jsx`        | Main app component with routing |
| `src/main.jsx`       | React entry point               |
| `src/index.css`      | Global Tailwind styles          |
| `tailwind.config.js` | Theme customization             |

### Data Files (to modify content)

| File                    | Contains                  |
| ----------------------- | ------------------------- |
| `src/data/home.js`      | Home page data            |
| `src/data/workouts.js`  | Workout entries           |
| `src/data/dashboard.js` | Dashboard stats and goals |

### Page Components (main pages)

| File                          | Route        |
| ----------------------------- | ------------ |
| `src/pages/HomePage.jsx`      | `/`          |
| `src/pages/WorkoutsPage.jsx`  | `/workouts`  |
| `src/pages/DashboardPage.jsx` | `/dashboard` |

---

## 🎨 Color Customization

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {    // Change to your primary color
    600: '#0284c7', // Primary color
  },
  secondary: {  // Change to your secondary color
    600: '#7c3aed',
  },
  accent: {     // Change to your accent color
    500: '#ec4899',
  },
}
```

---

## 🔧 Common Customizations

### Change App Name

1. `package.json` - Change "name" field
2. `index.html` - Change `<title>`
3. `src/components/common/Navbar.jsx` - Update logo text
4. `src/components/common/Footer.jsx` - Update copyright

### Change Colors

1. Edit `tailwind.config.js` colors section
2. Update component variant styles if needed

### Add New Workout

```javascript
// In src/data/workouts.js
export const workouts = [
  {
    id: 9, // New ID
    title: "New Workout",
    category: "Cardio",
    difficulty: "beginner",
    duration: 30,
    description: "...",
    featured: false,
  },
  // ... existing workouts
];
```

### Add New Page

```jsx
// 1. Create src/pages/NewPage.jsx
export const NewPage = () => {
  return <main>New Page</main>;
};

// 2. Update src/App.jsx
import { NewPage } from "./pages";

<Route path="/newpage" element={<NewPage />} />;

// 3. Update src/components/common/Navbar.jsx
const navItems = [{ label: "New", path: "/newpage", icon: Icon }];
```

---

## 📦 Component Imports Cheat Sheet

```jsx
// UI Components
import { Button, Card, Badge, Input, Select, ProgressBar, StatCard, WorkoutCard } from './components/ui';

// Layout Components
import { Navbar, Footer } from './components/common';

// Feature Components
import { HeroSection, CategoriesSection, ... } from './components/home';
import { WorkoutFilters, WorkoutGrid } from './components/workouts';
import { StatsGrid, ActivityChart } from './components/dashboard';

// Icons
import { Heart, ArrowRight, Search } from 'lucide-react';

// Data
import { workouts, categories } from './data/workouts';
import { dashboardData } from './data/dashboard';

// Router
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';

// Charts
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
```

---

## 🎯 Component Quick Reference

### Button

```jsx
<Button variant="primary">Click</Button>
// Variants: primary, secondary, outline, ghost, accent
```

### Card

```jsx
<Card hoverable onClick={handler}>
  Content
</Card>
```

### Badge

```jsx
<Badge variant="success">Active</Badge>
// Variants: default, secondary, accent, success, warning, danger
```

### Input

```jsx
<Input label="Name" value={value} onChange={handler} />
```

### Select

```jsx
<Select
  options={[{ value: "a", label: "Option A" }]}
  value={value}
  onChange={handler}
/>
```

### ProgressBar

```jsx
<ProgressBar value={75} max={100} variant="primary" />
```

---

## 🎨 Tailwind CSS Quick Classes

```jsx
// Layout
className = "flex items-center justify-between";
className = "grid grid-cols-3 gap-6";
className = "space-y-4";

// Sizing
className = "w-full h-screen";
className = "px-4 py-2";

// Colors
className = "bg-primary-600 text-white";
className = "border-2 border-gray-200";

// Typography
className = "text-2xl font-bold";
className = "text-sm text-gray-600";

// Responsive
className = "md:grid-cols-2 lg:grid-cols-3";
className = "hidden md:block";

// Effects
className = "hover:shadow-lg transition-shadow";
className = "rounded-lg shadow-md";
```

---

## 🔗 React Router Quick Reference

```jsx
// Use in buttons/links
import { Link, useNavigate } from "react-router-dom";

<Link to="/workouts">Go to Workouts</Link>;

const navigate = useNavigate();
<button onClick={() => navigate("/dashboard")}>Dashboard</button>;

// Check current page
import { useLocation } from "react-router-dom";

const location = useLocation();
const isActive = location.pathname === "/workouts"; // true if on /workouts
```

---

## 🎣 React Hooks Cheat Sheet

```jsx
// State
const [value, setValue] = useState("initial");

// Side Effects
useEffect(() => {
  // Run when component mounts or dependencies change
  return () => {
    /* cleanup */
  };
}, [dependency]);

// Optimization
const memoValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);

// Router Navigation
const navigate = useNavigate();
navigate("/path");

// Get Current Location
const location = useLocation();
```

---

## 🚨 Common Issues & Solutions

### Issue: Styles not applying

**Solution**: Make sure you imported Tailwind in `src/index.css` and the CSS is imported in `main.jsx`

### Issue: Component not importing

**Solution**: Check the component exports in `index.js` files in component folders

### Issue: Changes not showing

**Solution**: Hard refresh (Ctrl+Shift+R) or check browser console for errors

### Issue: Route not working

**Solution**: Make sure route is added in `App.jsx` and route path matches exactly

### Issue: Responsive design not working

**Solution**: Check breakpoints in `tailwind.config.js` and use correct class prefixes (sm:, md:, lg:)

---

## 💾 File Naming Conventions

```
Components: PascalCase
  ✅ Button.jsx, CardComponent.jsx

Functions/Data: camelCase
  ✅ handleClick(), fetchData()

CSS Classes/IDs: kebab-case
  ✅ .card-container, #main-nav

Constants: UPPER_CASE
  ✅ MAX_ITEMS = 10
```

---

## 📱 Testing Responsive Design

```bash
# Chrome DevTools
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test at different breakpoints:
   - 375px (Mobile)
   - 768px (Tablet)
   - 1024px+ (Desktop)
```

---

## 🎯 Project Structure Decision Tree

```
Need to add...

├─ New Visual Element
│  └─ → Create in ui/ folder
│
├─ New Feature/Section
│  └─ → Create in feature folder (home/, workouts/, dashboard/)
│
├─ New Full Page
│  └─ → Create in pages/ folder + Add route in App.jsx
│
├─ New Data
│  └─ → Add to appropriate file in data/ folder
│
├─ New Icon
│  └─ → Import from lucide-react
│
└─ New Global Style
   └─ → Add to tailwind.config.js or src/index.css
```

---

## 🔍 Debugging Tips

```jsx
// Log props
console.log("Props:", props);

// Log state changes
console.log("State changed:", value);

// Use React DevTools extension
// Check component tree and props in browser

// Check Tailwind classes
// Inspect element to see applied classes

// Check console for errors and warnings
// F12 → Console tab
```

---

## 📐 Tailwind Spacing Scale

```
Value      Size
0          0px
1          4px    ← Use for tiny gaps
2          8px    ← Use for small gaps
3          12px
4          16px   ← Use for medium gaps
6          24px
8          32px   ← Use for large gaps
12         48px
16         64px   ← Use for section margins
```

---

## 🎨 Tailwind Responsive Breakpoints

```
sm: 640px    (tablets)
md: 768px    (small laptops)
lg: 1024px   (laptops)
xl: 1280px   (large screens)
2xl: 1536px  (extra large)

Usage:
className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
```

---

## 📚 Quick Links

- **Tailwind Docs**: https://tailwindcss.com/docs
- **React Docs**: https://react.dev
- **React Router**: https://reactrouter.com/docs
- **Lucide Icons**: https://lucide.dev
- **Recharts**: https://recharts.org

---

## ✅ Pre-Launch Checklist

- [ ] All pages load without errors
- [ ] Navigation works between pages
- [ ] Filters and search work on Workouts page
- [ ] Charts display on Dashboard
- [ ] Responsive design tested (mobile, tablet, desktop)
- [ ] No console errors
- [ ] All links work
- [ ] Images load properly
- [ ] Mobile menu works
- [ ] Forms submit (or show as needed)

---

## 🚀 Deployment Checklist

- [ ] Run `npm run build`
- [ ] Check `dist/` folder generated
- [ ] Test production build locally: `npm run preview`
- [ ] Set up environment variables if needed
- [ ] Configure deployment platform
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS
- [ ] Set up analytics (optional)
- [ ] Configure CDN for assets (optional)

---

**Last Updated**: March 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅
