import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { TodoProvider } from './contexts/TodoContext';
import { MainLayout } from './components/Layout/MainLayout';
import './styles/globals.css';
import './styles/variables.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <TodoProvider>
        <MainLayout />
      </TodoProvider>
    </ThemeProvider>
  );
};

export default App;
