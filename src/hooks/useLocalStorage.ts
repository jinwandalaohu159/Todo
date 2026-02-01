import { useState, useEffect, useCallback } from 'react';
import { storageService } from '../utils/storage';
import type { TodoItem } from '../types/todo';

export const useLocalStorage = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadedTodos = storageService.getTodos();
    setTodos(loadedTodos);
    setIsLoaded(true);
  }, []);

  const addTodo = useCallback((todo: TodoItem) => {
    setTodos(prev => {
      const newTodos = [...prev, todo];
      storageService.saveTodos(newTodos);
      return newTodos;
    });
  }, []);

  const updateTodo = useCallback((id: string, updates: Partial<TodoItem>) => {
    setTodos(prev => {
      const newTodos = prev.map(t => t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t);
      storageService.saveTodos(newTodos);
      return newTodos;
    });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => {
      const newTodos = prev.filter(t => t.id !== id);
      storageService.saveTodos(newTodos);
      return newTodos;
    });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => {
      const newTodos = prev.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      );
      storageService.saveTodos(newTodos);
      return newTodos;
    });
  }, []);

  return {
    todos,
    isLoaded,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo
  };
};
