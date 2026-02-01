import React from 'react';
import { useCalendar } from '../../hooks/useCalendar';
import { useTodos } from '../../contexts/TodoContext';
import { CalendarHeader } from './CalendarHeader';
import { CalendarGrid } from './CalendarGrid';
import styles from './Calendar.module.css';

export const Calendar: React.FC = () => {
  const {
    currentDate,
    selectedDate,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    selectDate: selectCalendarDate
  } = useCalendar();
  const { setSelectedDate } = useTodos();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handleDateSelect = (date: Date) => {
    selectCalendarDate(date);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    setSelectedDate(`${year}-${month}-${day}`);
  };

  return (
    <div className={styles.calendar}>
      <CalendarHeader
        currentDate={currentDate}
        onPrevMonth={goToPrevMonth}
        onNextMonth={goToNextMonth}
        onToday={goToToday}
      />
      <CalendarGrid
        year={year}
        month={month}
        selectedDate={selectedDate}
        onDateSelect={handleDateSelect}
      />
    </div>
  );
};
