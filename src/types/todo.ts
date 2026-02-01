export const Priority = {
  URGENT: 'urgent',
  IMPORTANT: 'important',
  NORMAL: 'normal'
} as const;

export type Priority = (typeof Priority)[keyof typeof Priority];

export type TodoItem = {
  id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate?: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TodoFormData = {
  title: string;
  description?: string;
  startDate: string;
  endDate?: string;
  priority: Priority;
};

export type TodoFilter = {
  date?: string;
  priority?: Priority;
  status?: 'all' | 'active' | 'completed';
};
