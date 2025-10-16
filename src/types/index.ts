export interface Milestone {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  status: "not-started" | "in-progress" | "completed";
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export type MilestoneStatus = Milestone["status"];
