import React from 'react';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>待办事项</h1>
      <p className={styles.subtitle}>高效管理你的每一天</p>
    </header>
  );
};
