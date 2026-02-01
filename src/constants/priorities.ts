import { Priority } from '../types/todo';

export const PRIORITIES: Record<Priority, { label: string; color: string; bgColor: string; borderColor: string }> = {
  [Priority.URGENT]: {
    label: '紧急',
    color: 'var(--color-priority-urgent)',
    bgColor: 'var(--color-priority-urgent-bg)',
    borderColor: 'var(--color-priority-urgent-border)'
  },
  [Priority.IMPORTANT]: {
    label: '重要',
    color: 'var(--color-priority-important)',
    bgColor: 'var(--color-priority-important-bg)',
    borderColor: 'var(--color-priority-important-border)'
  },
  [Priority.NORMAL]: {
    label: '普通',
    color: 'var(--color-priority-normal)',
    bgColor: 'var(--color-priority-normal-bg)',
    borderColor: 'var(--color-priority-normal-border)'
  }
};

export const PRIORITY_OPTIONS = [
  { value: Priority.URGENT, label: '紧急' },
  { value: Priority.IMPORTANT, label: '重要' },
  { value: Priority.NORMAL, label: '普通' }
];
