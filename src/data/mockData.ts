
import { Habit } from "../types/habit";
import { Goal } from "../types/goal";

export const habitsData: Habit[] = [
  {
    _id: "1",
    title: "Read for 30 minutes",
    frequency: "daily",
    icon: "book-outline",
    completed: true,
  },
  {
    _id: "2",
    title: "Exercise",
    frequency: "daily",
    icon: "fitness-outline",
    completed: false,
  },
  {
    _id: "3",
    title: "Learn TypeScript",
    frequency: "daily",
    icon: "code-slash-outline",
    completed: false,
  },
  {
    _id: "4",
    title: "Meditation",
    frequency: "daily",
    icon: "leaf-outline",
    completed: true,
  },
];

export const goalsData: Goal[] = [
  {
    _id: "1",
    title: "Become a Full Stack Developer",
    category: "Career",
    progress: 65,
    deadline: "2026-12-30",
    status: "active",
  },
  {
    _id: "2",
    title: "Read 12 Books",
    category: "Personal Growth",
    progress: 40,
    deadline: "2026-12-31",
    status: "active",
  },
];
