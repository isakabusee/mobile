export interface Habit {
    _id: string;
    title: string;
    description?: string;
    frequency: "daily" | "weekly";
    icon?: string;
    completed: boolean;
    createdAt?: string;
}

export interface HabitFormData {
    title: string;
    description?: string;
    frequency: "daily" | "weekly";
    icon?: string;
}