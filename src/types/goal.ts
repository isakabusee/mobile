
export type GoalCategory =
  | "Career"
  | "Health"
  | "Finance"
  | "Education"
  | "Personal Growth";

export interface Goal {
  _id: string;
  title: string;
  description?: string;
  category: GoalCategory;
  progress: number;
  deadline?: string;
  status: "active" | "completed" | "paused";
}

export interface GoalFormData {
  title: string;
  description?: string;
  category: GoalCategory;
  deadline?: string;
}
