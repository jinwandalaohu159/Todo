import React from 'react';
import { formatDate, isToday } from '../../utils/dateUtils';
import { useTodos } from '../../contexts/TodoContext';
import styles from './CalendarDay.module.css';

interface CalendarDayProps {
  date: Date;
  isCurrentMonth: boolean;
  isSelected: boolean;
  onClick: () => void;
}

export const CalendarDay: React.FC<CalendarDayProps> = ({
  date,
  isCurrentMonth,
  isSelected,
  onClick
}) => {
  const { getTodosForDate } = useTodos();
  const dateStr = formatDate(date);
  const dayTodos = getTodosForDate(dateStr) ?? [];
  const hasTodos = dayTodos.length > 0;
  const hasIncompleteTodos = dayTodos.some(t => !t.completed);
  const today = isToday(date);

  return (
    <button
      className={`
        ${styles.day}
        ${!isCurrentMonth ? styles.otherMonth : ''}
        ${isSelected ? styles.selected : ''}
        ${today ? styles.today : ''}
      `}
      onClick={onClick}
    >
      <span className={styles.dayNumber}>{date.getDate()}</span>
      {hasTodos && (
        <div className={`${styles.dot} ${hasIncompleteTodos ? styles.dotIncomplete : styles.dotComplete}`} />
      )}
    </button>
  );
};
