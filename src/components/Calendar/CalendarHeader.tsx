import React from 'react';
import { getMonthName } from '../../utils/dateUtils';
import styles from './CalendarHeader.module.css';

interface CalendarHeaderProps {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  onPrevMonth,
  onNextMonth,
  onToday
}) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  return (
    <div className={styles.header}>
      <button
        className={styles.navButton}
        onClick={onPrevMonth}
        aria-label="上个月"
      >
        ‹
      </button>
      <div className={styles.title}>
        {year}年 {getMonthName(month)}
      </div>
      <button
        className={styles.navButton}
        onClick={onNextMonth}
        aria-label="下个月"
      >
        ›
      </button>
      <button
        className={styles.todayButton}
        onClick={onToday}
      >
        今天
      </button>
    </div>
  );
};
