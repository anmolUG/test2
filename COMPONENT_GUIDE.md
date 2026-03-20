# FitFlow - Component Documentation & Usage Guide

## Table of Contents

1. [UI Components](#ui-components)
2. [Layout Components](#layout-components)
3. [Feature Components](#feature-components)
4. [Patterns & Best Practices](#patterns--best-practices)

---

## UI Components

### Button

Versatile button component with multiple variants and sizes.

**Variants**: `primary`, `secondary`, `outline`, `ghost`, `accent`  
**Sizes**: `sm`, `md`, `lg`

```jsx
import { Button } from './components/ui';

// Primary button
<Button>Click me</Button>

// With icon
<Button variant="primary" size="lg">
  <ArrowRight className="w-5 h-5" />
  Get Started
</Button>

// Outline style
<Button variant="outline" size="md">Learn More</Button>

// Ghost button (minimal)
<Button variant="ghost">Cancel</Button>

// Full width
<Button className="w-full">Submit</Button>

// Disabled state
<Button disabled>Disabled</Button>
```

**Props**:

- `children`: React node
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `className`: Additional Tailwind classes
- Standard HTML button props (onClick, disabled, etc.)

---

### Card

Flexible container component with hover effects.

**Features**: Shadow, border, hover animation, click handler

```jsx
import { Card } from './components/ui';

// Basic card
<Card>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>

// With hover effect and click handler
<Card hoverable onClick={() => console.log('clicked')}>
  <h3>Clickable Card</h3>
</Card>

// Non-hoverable card
<Card hoverable={false} className="bg-blue-50">
  <h3>Static Card</h3>
</Card>
```

**Props**:

- `children`: React node
- `hoverable`: boolean (default: true)
- `onClick`: Function (optional)
- `className`: Additional Tailwind classes

---

### Badge

Small label component for categorization and status display.

**Variants**: `default`, `secondary`, `accent`, `success`, `warning`, `danger`  
**Sizes**: `sm`, `md`, `lg`

```jsx
import { Badge } from './components/ui';

// Default
<Badge>New</Badge>

// Success (green)
<Badge variant="success">Active</Badge>

// Warning (yellow)
<Badge variant="warning">Pending</Badge>

// Danger (red)
<Badge variant="danger">Urgent</Badge>

// Size variations
<Badge size="sm">XS</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>
```

**Props**:

- `children`: React node
- `variant`: 'default' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger'
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `className`: Additional Tailwind classes

---

### ProgressBar

Visual progress indicator with optional label.

**Variants**: `primary`, `secondary`, `accent`, `success`, `warning`

```jsx
import { ProgressBar } from './components/ui';

// Basic usage
<ProgressBar value={65} max={100} />

// With label
<ProgressBar value={75} max={100} showLabel={true} />

// Different variant
<ProgressBar value={80} max={100} variant="success" />

// Different heights
<ProgressBar value={50} max={100} height="sm" />  {/* Small */}
<ProgressBar value={50} max={100} height="md" />  {/* Medium */}
<ProgressBar value={50} max={100} height="lg" />  {/* Large */}

// Without animation
<ProgressBar value={50} max={100} animated={false} />
```

**Props**:

- `value`: number (current value)
- `max`: number (max value, default: 100)
- `variant`: 'primary' | 'secondary' | 'accent' | 'success' | 'warning'
- `showLabel`: boolean (default: true)
- `animated`: boolean (default: true)
- `height`: 'sm' | 'md' | 'lg' (default: 'md')
- `className`: Additional Tailwind classes

---

### StatCard

Dashboard stat display with icon, trend, and values.

```jsx
import { StatCard } from './components/ui';
import { Heart, Flame, Zap } from 'lucide-react';

// Basic stat card
<StatCard
  label="Total Workouts"
  value={24}
  icon={Heart}
/>

// With trend indicator
<StatCard
  label="Calories Burned"
  value="8,450"
  subtitle="This week"
  trend="+12%"
  trendDirection="up"
  icon={Flame}
/>

// Downward trend
<StatCard
  label="Resting Heart Rate"
  value={62}
  subtitle="BPM"
  trend="-5 BPM"
  trendDirection="up"  // up is good for heart rate
  icon={Zap}
/>

// Variant styles
<StatCard
  label="Goal Progress"
  value="85%"
  variant="primary"
  icon={TargetIcon}
/>
```

**Props**:

- `icon`: React component (Lucide icon)
- `label`: string
- `value`: string | number
- `subtitle`: string (optional)
- `trend`: string (optional, e.g., "+12%")
- `trendDirection`: 'up' | 'down'
- `variant`: 'default' | 'primary' | 'secondary' | 'accent'
- `className`: Additional Tailwind classes

---

### WorkoutCard

Featured workout display with image, difficulty, and info.

```jsx
import { WorkoutCard } from './components/ui';

// Basic workout card
<WorkoutCard
  title="Full Body HIIT Blast"
  category="Cardio"
  difficulty="advanced"
  duration={30}
  description="High-intensity interval training combining cardio and strength movements."
/>

// Featured workout (larger display)
<WorkoutCard
  title="Lower Body Burn"
  category="Strength"
  difficulty="intermediate"
  duration={35}
  featured={true}
  image="https://..."
/>

// With click handler
<WorkoutCard
  title="Yoga Flow"
  category="Flexibility"
  difficulty="beginner"
  duration={40}
  onClick={() => navigateToWorkout()}
/>
```

**Props**:

- `title`: string
- `category`: string
- `difficulty`: 'beginner' | 'intermediate' | 'advanced'
- `duration`: number (minutes)
- `description`: string (optional)
- `image`: string (optional URL)
- `featured`: boolean (default: false)
- `onClick`: Function (optional)

---

### Input

Text input with label, error handling, and optional icon.

```jsx
import { Input } from './components/ui';
import { Search } from 'lucide-react';

// Basic input
<Input
  label="Email"
  placeholder="Enter email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

// With icon
<Input
  label="Search"
  placeholder="Find workouts..."
  icon={Search}
  value={query}
  onChange={(e) => setQuery(e.target.value)}
/>

// With error state
<Input
  label="Password"
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  error="Password must be 8+ characters"
/>

// With help text
<Input
  label="Username"
  placeholder="Choose username"
  helpText="Only letters and numbers allowed"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>
```

**Props**:

- `label`: string (optional)
- `placeholder`: string
- `value`: string
- `onChange`: Function (required for controlled input)
- `type`: string (default: 'text')
- `error`: string (optional, shows red border)
- `helpText`: string (optional)
- `icon`: React component (optional)
- `className`: Additional Tailwind classes
- Standard HTML input props

---

### Select

Dropdown select component with label and error handling.

```jsx
import { Select } from './components/ui';

// Basic select
<Select
  label="Difficulty"
  options={[
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ]}
  value={difficulty}
  onChange={(e) => setDifficulty(e.target.value)}
/>

// Without label
<Select
  placeholder="Select category"
  options={categories}
  value={category}
  onChange={(e) => setCategory(e.target.value)}
/>

// With error
<Select
  label="Select option"
  options={options}
  value={value}
  onChange={(e) => setValue(e.target.value)}
  error="This field is required"
/>
```

**Props**:

- `label`: string (optional)
- `options`: Array of `{ value: string, label: string }`
- `value`: string
- `onChange`: Function (required for controlled input)
- `placeholder`: string (default: 'Select an option')
- `error`: string (optional)
- `className`: Additional Tailwind classes
- Standard HTML select props

---

## Layout Components

### Navbar

Responsive navigation bar with logo, links, and mobile menu.

```jsx
import { Navbar } from "./components/common";

// The Navbar is used in App.jsx and automatically:
// - Shows active page indicator
// - Toggles mobile menu on small screens
// - Handles navigation with react-router-dom
// - Shows responsive design

// Used in App.jsx:
<Navbar />;
```

**Features**:

- Logo with brand name
- Navigation links with active states
- Mobile hamburger menu
- Sign in button
- Responsive layout
- Sticky positioning

---

### Footer

Comprehensive footer with links, social media, and newsletter.

```jsx
import { Footer } from "./components/common";

// Used in App.jsx:
<Footer />;
```

**Features**:

- Brand section with social links
- Product, Company, and Legal links
- Newsletter signup form
- Bottom copyright and policy links
- Fully responsive

---

## Feature Components

### Home Page Components

#### HeroSection

```jsx
import { HeroSection } from "./components/home";
import { homeData } from "./data/home";

<HeroSection data={homeData.hero} />;
```

#### CategoriesSection

```jsx
<CategoriesSection categories={homeData.categories} />
```

#### BenefitsSection

```jsx
<BenefitsSection benefits={homeData.benefits} />
```

#### TestimonialsSection

```jsx
<TestimonialsSection
  testimonials={homeData.testimonials}
  stats={homeData.stats}
/>
```

#### CTASection

```jsx
<CTASection />
```

### Workouts Page Components

#### WorkoutFilters

```jsx
<WorkoutFilters
  searchQuery={searchQuery}
  onSearchChange={setSearchQuery}
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
  selectedDifficulty={selectedDifficulty}
  onDifficultyChange={setSelectedDifficulty}
  categories={categories}
  difficulties={difficulties}
/>
```

#### FeaturedWorkout

```jsx
<FeaturedWorkout workout={featuredWorkout} />
```

#### WorkoutGrid

```jsx
<WorkoutGrid workouts={workouts} />
```

### Dashboard Components

#### StatsGrid

```jsx
<StatsGrid stats={dashboardData.stats} />
```

#### ActivityChart

```jsx
<ActivityChart data={dashboardData.activityChart} />
```

#### GoalsTracker

```jsx
<GoalsTracker goals={dashboardData.goals} />
```

#### RecentWorkouts

```jsx
<RecentWorkouts workouts={dashboardData.recentWorkouts} />
```

#### HealthSummary

```jsx
<HealthSummary weekStats={dashboardData.weekStats} />
```

---

## Patterns & Best Practices

### 1. Using Controlled Inputs

```jsx
const [email, setEmail] = useState("");

<Input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="Enter email"
/>;
```

### 2. Conditional Rendering

```jsx
// Show card only if data exists
{
  workouts.length > 0 && <WorkoutGrid workouts={workouts} />;
}

// Show different UI based on state
{
  loading ? <Spinner /> : <WorkoutGrid workouts={workouts} />;
}
```

### 3. Filtering with useMemo

```jsx
const filteredWorkouts = useMemo(() => {
  return workouts.filter((workout) => {
    const matchesSearch = workout.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      workout.category.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });
}, [searchQuery, selectedCategory, workouts]);
```

### 4. Responsive Grid

```jsx
<div
  className="
  grid
  grid-cols-1        {/* Mobile: 1 column */}
  md:grid-cols-2     {/* Tablet: 2 columns */}
  lg:grid-cols-3     {/* Desktop: 3 columns */}
  gap-6              {/* Spacing between items */}
"
>
  {items.map((item) => (
    <Item key={item.id} {...item} />
  ))}
</div>
```

### 5. Styling Props Pattern

```jsx
const Component = ({ variant = "primary", size = "md", className = "" }) => {
  const variants = { primary: "...", secondary: "..." };
  const sizes = { sm: "...", md: "...", lg: "..." };

  return (
    <div className={`${variants[variant]} ${sizes[size]} ${className}`}>
      Content
    </div>
  );
};
```

### 6. Component Composition

```jsx
// Combine small components into feature components
export const Dashboard = () => (
  <div>
    <StatsGrid stats={stats} />
    <div className="grid grid-cols-2 gap-6">
      <ActivityChart data={data} />
      <HealthSummary stats={stats} />
    </div>
  </div>
);
```

### 7. Data from Props

```jsx
// Always pass data through props, don't hardcode
const WorkoutCard = ({ title, duration, difficulty }) => (
  <Card>
    <h3>{title}</h3>
    <p>{duration} min</p>
    <Badge>{difficulty}</Badge>
  </Card>
);
```

### 8. Event Handlers

```jsx
// Use proper naming conventions
const handleSearch = (query) => setSearchQuery(query);
const handleFilterChange = (filter) => setFilter(filter);
const handleCardClick = (id) => navigate(`/workout/${id}`);

<Input onChange={(e) => handleSearch(e.target.value)} />
<Card onClick={() => handleCardClick(id)} />
```

---

## Common Use Cases

### Building a Form

```jsx
const [formData, setFormData] = useState({
  name: "",
  email: "",
  difficulty: "",
});

const handleInputChange = (field, value) => {
  setFormData((prev) => ({ ...prev, [field]: value }));
};

return (
  <div className="space-y-4">
    <Input
      label="Name"
      value={formData.name}
      onChange={(e) => handleInputChange("name", e.target.value)}
    />
    <Input
      label="Email"
      type="email"
      value={formData.email}
      onChange={(e) => handleInputChange("email", e.target.value)}
    />
    <Select
      label="Difficulty"
      options={difficulties}
      value={formData.difficulty}
      onChange={(e) => handleInputChange("difficulty", e.target.value)}
    />
    <Button onClick={handleSubmit}>Submit</Button>
  </div>
);
```

### Creating a List with Filtering

```jsx
const [searchQuery, setSearchQuery] = useState("");

const filtered = useMemo(() => {
  return items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
}, [searchQuery, items]);

return (
  <>
    <Input
      placeholder="Search..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
    <div className="grid grid-cols-3 gap-6">
      {filtered.map((item) => (
        <ItemCard key={item.id} {...item} />
      ))}
    </div>
  </>
);
```

### Building a Dashboard Grid

```jsx
return (
  <div className="space-y-8">
    {/* Top stats row */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <StatCard {...stat1} />
      <StatCard {...stat2} />
      <StatCard {...stat3} />
      <StatCard {...stat4} />
    </div>

    {/* Main content grid */}
    <div className="grid grid-cols-3 gap-8">
      <div className="col-span-2">
        <ActivityChart data={data} />
      </div>
      <div>
        <HealthSummary stats={stats} />
      </div>
    </div>
  </div>
);
```

---

## Tips for Production

1. **Add Error Boundaries**: Wrap page components
2. **Add Loading States**: Show spinners while fetching
3. **Validate Input**: Prevent invalid submissions
4. **Handle Errors**: Show user-friendly error messages
5. **Optimize Images**: Use responsive images
6. **Add Analytics**: Track user interactions
7. **Test Responsiveness**: Check all breakpoints
8. **Performance Check**: Use Lighthouse audit

---

**Documentation Version**: 1.0.0  
**Last Updated**: March 2026
