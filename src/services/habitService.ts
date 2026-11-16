
import { apiRequest } from "./api";
import { Habit, HabitFormData } from "../types/habit";

interface HabitsResponse {
  success: boolean;
  data: Habit[];
}

interface HabitResponse {
  success: boolean;
  data: Habit;
}

export const getHabits = async (
  token: string
): Promise<Habit[]> => {
  const response = await apiRequest<HabitsResponse>(
    "/habits",
    { token }
  );

  return response.data;
};

export const createHabit = async (
  habit: HabitFormData,
  token: string
): Promise<Habit> => {
  const response = await apiRequest<HabitResponse>(
    "/habits",
    {
      method: "POST",
      token,
      body: JSON.stringify(habit),
    }
  );

  return response.data;
};

export const deleteHabit = async (
  id: string,
  token: string
): Promise<void> => {
  await apiRequest<void>(`/habits/${id}`, {
    method: "DELETE",
    token,
  });
};

export async function setHabitCompletion(
  id: string,
  token: string,
  dayKey: string,
  completed: boolean
): Promise<void> {
  const endpoint = `/habit-logs/${id}/complete`;
  if (completed) {
    await apiRequest<void>(`${endpoint}?date=${encodeURIComponent(dayKey)}`, {
      method: "DELETE",
      token,
    });
    return;
  }

  await apiRequest(endpoint, {
    method: "POST",
    token,
    body: JSON.stringify({ dayKey }),
  });
}
