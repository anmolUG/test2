# FitFlow - Premium Multi-Page React Fitness Application

A production-grade fitness application built with React, React Router, Tailwind CSS, and Recharts. This is a complete, ready-to-use startup-style fitness platform.

## 🎯 Features

### Pages
- **Home**: Hero section, workout categories, benefits, testimonials, and CTA
- **Workouts**: Browse and filter workouts by category, difficulty, and search
- **Dashboard**: Personal stats, goals tracking, activity charts, and recent workouts

### UI Components
- Responsive navbar with active navigation states
- Professional footer with links and newsletter signup
- Card, Button, Badge, ProgressBar components
- StatCard for metrics display
- WorkoutCard with featured support
- Input and Select form components
- Chart visualizations with Recharts

### Functionality
- Search workouts by title, description, or category
- Filter by category and difficulty level
- Real-time filtering with visual feedback
- Responsive design for mobile, tablet, and desktop
- Smooth animations and hover effects
- Professional color system and typography

## 📁 Project Structure

```
multipagetest2/
├── src/
│   ├── components/
│   │   ├── ui/                    # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── ProgressBar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── WorkoutCard.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   └── index.js
│   │   ├── common/                # Layout components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── index.js
│   │   ├── home/                  # Home page components
│   │   │   ├── HeroSection.jsx
│   │   │   ├── CategoriesSection.jsx
│   │   │   ├── BenefitsSection.jsx
│   │   │   ├── TestimonialsSection.jsx
│   │   │   ├── CTASection.jsx
│   │   │   └── index.js
│   │   ├── workouts/              # Workouts page components
│   │   │   ├── WorkoutFilters.jsx
│   │   │   ├── FeaturedWorkout.jsx
│   │   │   ├── WorkoutGrid.jsx
│   │   │   └── index.js
│   │   └── dashboard/             # Dashboard page components
│   │       ├── StatsGrid.jsx
│   │       ├── GoalsTracker.jsx
│   │       ├── ActivityChart.jsx
│   │       ├── RecentWorkouts.jsx
│   │       ├── HealthSummary.jsx
│   │       └── index.js
│   ├── pages/                     # Page components
│   │   ├── HomePage.jsx
│   │   ├── WorkoutsPage.jsx
│   │   ├── DashboardPage.jsx
│   │   └── index.js
│   ├── data/                      # Mock data
│   │   ├── home.js
│   │   ├── workouts.js
│   │   └── dashboard.js
│   ├── hooks/                     # Custom hooks (future expansion)
│   ├── utils/                     # Utility functions (future expansion)
│   ├── App.jsx                    # Main app with routing
│   ├── main.jsx                   # React entry point
│   ├── index.css                  # Global Tailwind styles
│   └── App.css                    # Removed old styles
├── public/                        # Static assets
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── eslint.config.js
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```
   (The `--legacy-peer-deps` flag is needed for React 19 compatibility with some packages)

2. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## 📦 Dependencies

### Core
- **react** ^19.2.4 - UI library
- **react-dom** ^19.2.4 - React DOM rendering
- **react-router-dom** ^6.20.0 - Client-side routing

### UI & Styling
- **tailwindcss** ^3.4.0 - Utility-first CSS framework
- **lucide-react** ^0.294.0 - Beautiful icons
- **recharts** ^2.10.3 - Charting library

### Development
- **vite** ^8.0.1 - Build tool
- **@vitejs/plugin-react** ^6.0.1 - React plugin for Vite
- eslint and related packages for code quality

## 🎨 Design System

### Color Palette
- **Primary**: Sky Blue (#0ea5e9)
- **Secondary**: Purple (#8b5cf6)
- **Accent**: Pink (#ec4899)
- **Neutrals**: Gray scale from #f9fafb to #111827

### Typography
- **Sans**: System UI font stack
- **Headings**: Display sizes (XL, 2XL, 3XL, 4XL)
- **Body**: Regular sizes (XS, SM, Base, LG, XL)

### Spacing
- 8px base unit, scaled to 4px, 8px, 12px, 16px, 20px, 24px, etc.

### Corner Radius
- XS: 4px | SM: 8px | MD: 12px | LG: 16px | XL: 20px | 2XL: 24px

## 🔄 Routing

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomePage | Home page with hero, categories, benefits, testimonials |
| `/workouts` | WorkoutsPage | Browse and filter workouts |
| `/dashboard` | DashboardPage | Personal fitness dashboard |

## 🧩 Component Usage Examples

### Button
```jsx
<Button variant="primary" size="lg">Get Started</Button>
<Button variant="outline" size="md">Learn More</Button>
<Button variant="ghost">Cancel</Button>
```

### Card
```jsx
<Card hoverable onClick={handleClick}>
  {/* Content */}
</Card>
```

### Badge
```jsx
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
```

### ProgressBar
```jsx
<ProgressBar 
  value={75} 
  max={100} 
  variant="primary"
  showLabel={true}
/>
```

### StatCard
```jsx
<StatCard 
  label="Total Workouts"
  value={24}
  trend="+12%"
  trendDirection="up"
  icon={Heart}
/>
```

### WorkoutCard
```jsx
<WorkoutCard 
  title="Full Body HIIT"
  category="Cardio"
  difficulty="advanced"
  duration={30}
  featured={true}
/>
```

## 🎯 Key Features Breakdown

### Home Page
- **Hero Section**: Eye-catching heading with CTA buttons
- **Categories**: 4 workout categories with icons and descriptions
- **Benefits**: 6 key benefits with icons
- **Testimonials**: User testimonials with ratings
- **Stats**: Key metrics (100K+ users, 500+ workouts, etc.)
- **CTA**: Call-to-action section for sign-up

### Workouts Page
- **Filters**: Category, difficulty, and search
- **Featured Workout**: Highlighted featured workout item
- **Workout Grid**: Responsive grid of workout cards
- **Search**: Real-time search across titles and descriptions
- **Active Filters**: Visual feedback for selected filters

### Dashboard Page
- **Stats Grid**: 4 key metrics (workouts, calories, streak, heart rate)
- **Activity Chart**: Weekly activity visualization with Recharts
- **Recent Workouts**: List of recent completed workouts
- **Goals Tracker**: Progress bars for weekly goals
- **Health Summary**: Week overview with key stats

## 📊 Mock Data

All data is stored in `/src/data/`:
- **home.js**: Home page data (hero, categories, benefits, testimonials, stats)
- **workouts.js**: 8 sample workouts with full details
- **dashboard.js**: Dashboard stats, goals, activity chart data, and recent workouts

## 🎬 Animations & Interactions

- Smooth page transitions
- Hover effects on cards and buttons
- Active navigation states
- Loading states (skeleton loaders)
- Progress bar animations
- Scale transforms on button clicks
- Slide and fade animations

## 🔒 Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-first responsive design
- Touch-friendly interface

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl)

## 🚀 Performance Optimizations

- Code splitting with React Router
- Tailwind CSS purging for optimized builds
- Image optimization (responsive images)
- Memoization for frequently updated components
- Efficient re-renders with hooks

## 🔼 Future Enhancements

Consider adding:
- User authentication with JWT
- Database integration (Firebase, Supabase, etc.)
- Video workout library
- Personal progress tracking
- Social features (share workouts, leaderboards)
- Push notifications
- Mobile app (React Native)
- Dark mode support
- Multi-language support
- Payment integration

## 📝 Code Quality

- Functional components only
- Proper prop validation
- Accessible markup (ARIA)
- Clean, modular file structure
- Consistent naming conventions
- Professional error handling
- Optimized imports and exports

## 🔧 Development Tips

1. **Component Creation**: Always use the UI component library for consistency
2. **Styling**: Use Tailwind CSS with the custom theme
3. **Navigation**: Use React Router's `Link` and `useLocation` hook
4. **Data**: Keep data in `/src/data/` files for example/mock data
5. **Icons**: Import from lucide-react for consistency

## 📞 Support

This is a template application. For production use:
- Set up proper authentication
- Connect to a real database
- Implement API endpoints
- Add error boundaries
- Implement analytics
- Set up CI/CD pipeline

## 📄 License

This template is provided as-is for learning and development purposes.

---

**Built with ❤️ using React, Tailwind CSS, and modern web standards.**
