export type CalendarDay = {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
};

export type CalendarState = {
  currentDate: Date;
  selectedDate: string;
};
