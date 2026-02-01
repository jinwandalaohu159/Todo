import React from 'react';
import { generateCalendarGrid, getWeekdayNames, formatDate } from '../../utils/dateUtils';
import { CalendarDay } from './CalendarDay';
import styles from './CalendarGrid.module.css';

interface CalendarGridProps {
  year: number;
  month: number;
  selectedDate: string;
  onDateSelect: (date: Date) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  year,
  month,
  selectedDate,
  onDateSelect
}) => {
  const grid = generateCalendarGrid(year, month);
  const weekdays = getWeekdayNames();

  return (
    <div className={styles.grid}>
      <div className={styles.weekdays}>
        {weekdays.map(day => (
          <div key={day} className={styles.weekday}>
            {day}
          </div>
        ))}
      </div>
      <div className={styles.days}>
        {grid.map((date, index) => {
          const isCurrentMonth = date.getMonth() === month;
          const isSelected = formatDate(date) === selectedDate;

          return (
            <CalendarDay
              key={index}
              date={date}
              isCurrentMonth={isCurrentMonth}
              isSelected={isSelected}
              onClick={() => onDateSelect(date)}
            />
          );
        })}
      </div>
    </div>
  );
};
