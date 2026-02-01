import React from 'react';
import { Header } from './Header';
import { Calendar } from '../Calendar/Calendar';
import { TodoList } from '../TodoList/TodoList';
import styles from './MainLayout.module.css';

export const MainLayout: React.FC = () => {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <section className={styles.calendarSection}>
          <div className={styles.calendarWrapper}>
            <Calendar />
          </div>
        </section>
        <section className={styles.todosSection}>
          <TodoList />
        </section>
      </main>
    </div>
  );
};
