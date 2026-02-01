import React from 'react';
import type { TodoFilter } from '../../types/todo';
import { Priority } from '../../types/todo';
import { PRIORITY_OPTIONS } from '../../constants/priorities';
import styles from './TodoFilter.module.css';

interface TodoFilterProps {
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  completedCount: number;
  onClearCompleted: () => void;
}

export const TodoFilterPanel: React.FC<TodoFilterProps> = ({
  filter,
  onFilterChange,
  completedCount,
  onClearCompleted
}) => {
  return (
    <div className={styles.filter}>
      <div className={styles.group}>
        <span className={styles.label}>状态:</span>
        <div className={styles.buttons}>
          <button
            className={`${styles.filterButton} ${filter.status === 'all' ? styles.active : ''}`}
            onClick={() => onFilterChange({ ...filter, status: 'all' })}
          >
            全部
          </button>
          <button
            className={`${styles.filterButton} ${filter.status === 'active' ? styles.active : ''}`}
            onClick={() => onFilterChange({ ...filter, status: 'active' })}
          >
            进行中
          </button>
          <button
            className={`${styles.filterButton} ${filter.status === 'completed' ? styles.active : ''}`}
            onClick={() => onFilterChange({ ...filter, status: 'completed' })}
          >
            已完成
          </button>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.group}>
          <span className={styles.label}>优先级:</span>
          <div className={styles.buttons}>
            <button
              className={`${styles.filterButton} ${!filter.priority ? styles.active : ''}`}
              onClick={() => onFilterChange({ ...filter, priority: undefined })}
            >
              全部
            </button>
            {PRIORITY_OPTIONS.map(option => (
              <button
                key={option.value}
                className={`${styles.filterButton} ${filter.priority === option.value ? styles.active : ''}`}
                onClick={() => onFilterChange({ ...filter, priority: option.value as Priority })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {completedCount > 0 && (
          <button
            className={styles.clearButton}
            onClick={onClearCompleted}
          >
            清除已完成 ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
};
