import { apiRequest } from "./api";
import type { Goal, GoalFormData } from "../types/goal";

interface GoalsResponse {
  success: boolean;
  data: Goal[];
}

interface GoalResponse {
  success: boolean;
  data: Goal;
}

export async function getGoals(token: string): Promise<Goal[]> {
  const response = await apiRequest<GoalsResponse>("/goals", { token });
  return response.data;
}

export async function createGoal(
  goal: GoalFormData,
  token: string
): Promise<Goal> {
  const response = await apiRequest<GoalResponse>("/goals", {
    method: "POST",
    token,
    body: JSON.stringify(goal),
  });
  return response.data;
}

export async function updateGoal(
  id: string,
  updates: Partial<Goal>,
  token: string
): Promise<Goal> {
  const response = await apiRequest<GoalResponse>(`/goals/${id}`, {
    method: "PATCH",
    token,
    body: JSON.stringify(updates),
  });
  return response.data;
}

export async function deleteGoal(id: string, token: string): Promise<void> {
  await apiRequest<void>(`/goals/${id}`, {
    method: "DELETE",
    token,
  });
}
