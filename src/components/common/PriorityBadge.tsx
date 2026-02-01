import React from 'react';
import type { Priority } from '../../types/todo';
import { PRIORITIES } from '../../constants/priorities';
import styles from './PriorityBadge.module.css';

interface PriorityBadgeProps {
  priority: Priority;
  size?: 'sm' | 'md';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, size = 'md' }) => {
  const config = PRIORITIES[priority];

  return (
    <span
      className={`${styles.badge} ${styles[size]}`}
      style={{
        backgroundColor: config.bgColor,
        color: config.color,
        border: `1px solid ${config.borderColor}`
      }}
    >
      {config.label}
    </span>
  );
};
