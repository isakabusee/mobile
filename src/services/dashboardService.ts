import { apiRequest } from "./api";
import type { Goal } from "../types/goal";
import type { Habit } from "../types/habit";

export interface DashboardData {
  habits: Habit[];
  goals: Goal[];
  stats: {
    completedHabits: number;
    totalHabits: number;
    habitProgress: number;
    activeGoals: number;
  };
}

interface DashboardResponse {
  success: boolean;
  data: DashboardData;
}

export async function getDashboard(token: string): Promise<DashboardData> {
  const response = await apiRequest<DashboardResponse>("/dashboard", { token });
  return response.data;
}
