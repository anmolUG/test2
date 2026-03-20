export const workouts = [
  {
    id: 1,
    title: "Full Body HIIT Blast",
    category: "Cardio",
    difficulty: "advanced",
    duration: 30,
    description:
      "High-intensity interval training combining cardio and strength movements for maximum calorie burn.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop",
    featured: true,
    caloriesBurn: 450,
    equipment: ["Dumbbells", "Mat"],
  },
  {
    id: 2,
    title: "Upper Body Strength",
    category: "Strength",
    difficulty: "intermediate",
    duration: 45,
    description:
      "Build strong arms, shoulders, and back with targeted strength exercises.",
    image:
      "https://images.unsplash.com/photo-1597902090955-52f191f4e53d?w=500&h=500&fit=crop",
    featured: false,
    caloriesBurn: 320,
    equipment: ["Dumbbells", "Barbell"],
  },
  {
    id: 3,
    title: "Core Power 20",
    category: "Core",
    difficulty: "beginner",
    duration: 20,
    description:
      "Quick and effective core workout that requires no equipment. Perfect for beginners.",
    image:
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=500&h=500&fit=crop",
    featured: false,
    caloriesBurn: 180,
    equipment: ["Mat"],
  },
  {
    id: 4,
    title: "Yoga Flow & Flexibility",
    category: "Flexibility",
    difficulty: "beginner",
    duration: 40,
    description:
      "Improve flexibility and reduce stress with this relaxing yoga flow.",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=500&fit=crop",
    featured: false,
    caloriesBurn: 150,
    equipment: ["Mat"],
  },
  {
    id: 5,
    title: "Running Sprint Training",
    category: "Cardio",
    difficulty: "advanced",
    duration: 25,
    description:
      "Advanced sprint workout to improve speed and endurance. Outdoor recommended.",
    image:
      "https://images.unsplash.com/photo-1552807352-19db29f0281e?w=500&h=500&fit=crop",
    featured: false,
    caloriesBurn: 500,
    equipment: [],
  },
  {
    id: 6,
    title: "Lower Body Burn",
    category: "Strength",
    difficulty: "intermediate",
    duration: 35,
    description:
      "Transform your legs and glutes with this challenging lower body workout.",
    image:
      "https://images.unsplash.com/photo-1549576528-46989c69ebc3?w=500&h=500&fit=crop",
    featured: true,
    caloriesBurn: 380,
    equipment: ["Dumbbells", "Resistance Band"],
  },
  {
    id: 7,
    title: "Swimming Intervals",
    category: "Cardio",
    difficulty: "intermediate",
    duration: 50,
    description: "Full body cardio workout in the pool with interval training.",
    image:
      "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=500&h=500&fit=crop",
    featured: false,
    caloriesBurn: 420,
    equipment: [],
  },
  {
    id: 8,
    title: "Pilates Core Strength",
    category: "Core",
    difficulty: "intermediate",
    duration: 30,
    description:
      "Strengthen your deep core muscles and improve posture with pilates.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=500&fit=crop",
    featured: false,
    caloriesBurn: 200,
    equipment: ["Mat", "Pilates Ball"],
  },
];

export const categories = [
  { id: "all", label: "All Workouts", icon: "🏋️" },
  { id: "cardio", label: "Cardio", icon: "🏃" },
  { id: "strength", label: "Strength", icon: "💪" },
  { id: "flexibility", label: "Flexibility", icon: "🤸" },
  { id: "core", label: "Core", icon: "⚡" },
];

export const difficulties = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];
