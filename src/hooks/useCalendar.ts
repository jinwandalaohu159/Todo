import { useState, useCallback } from 'react';
import { addMonths, startOfMonth, formatDate } from '../utils/dateUtils';

export const useCalendar = (initialDate?: Date) => {
  const [currentDate, setCurrentDate] = useState<Date>(initialDate || startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(new Date()));

  const goToPrevMonth = useCallback(() => {
    setCurrentDate(prev => addMonths(prev, -1));
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentDate(prev => addMonths(prev, 1));
  }, []);

  const goToToday = useCallback(() => {
    const today = new Date();
    setCurrentDate(startOfMonth(today));
    setSelectedDate(formatDate(today));
  }, []);

  const selectDate = useCallback((date: Date) => {
    setSelectedDate(formatDate(date));
  }, []);

  return {
    currentDate,
    selectedDate,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    selectDate,
    setCurrentDate,
    setSelectedDate
  };
};
