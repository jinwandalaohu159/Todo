import React, { createContext, useContext, useReducer, useCallback, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { TodoItem, TodoFilter, TodoFormData } from '../types/todo';
import { storageService } from '../utils/storage';

interface TodoState {
  todos: TodoItem[];
  filter: TodoFilter;
  selectedDate: string;
  loading: boolean;
}

type TodoAction =
  | { type: 'SET_TODOS'; payload: TodoItem[] }
  | { type: 'ADD_TODO'; payload: TodoFormData }
  | { type: 'UPDATE_TODO'; payload: { id: string; data: Partial<TodoFormData> } }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'DELETE_TODOS'; payload: string[] }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'SET_FILTER'; payload: TodoFilter }
  | { type: 'SET_SELECTED_DATE'; payload: string }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET_LOADING'; payload: boolean };

interface TodoContextValue {
  todos: TodoItem[];
  filter: TodoFilter;
  selectedDate: string;
  loading: boolean;
  filteredTodos: TodoItem[];
  todosByDate: Record<string, TodoItem[]>;
  addTodo: (data: TodoFormData) => void;
  updateTodo: (id: string, data: Partial<TodoFormData>) => void;
  deleteTodo: (id: string) => void;
  deleteTodos: (ids: string[]) => void;
  toggleTodo: (id: string) => void;
  setFilter: (filter: TodoFilter) => void;
  setSelectedDate: (date: string) => void;
  clearCompleted: () => void;
  getTodosForDate: (date: string) => TodoItem[];
  refreshData: () => Promise<void>;
}

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

const initialState: TodoState = {
  todos: [],
  filter: { status: 'all' },
  selectedDate: new Date().toISOString().split('T')[0],
  loading: true
};

const formatDateKey = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const isDateInRange = (date: string, startDate: string, endDate?: string): boolean => {
  if (endDate) {
    return date >= startDate && date <= endDate;
  }
  return date === startDate;
};

const todoReducer = (state: TodoState, action: TodoAction): TodoState => {
  switch (action.type) {
    case 'SET_TODOS':
      return { ...state, todos: action.payload, loading: false };

    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    case 'ADD_TODO': {
      const { endDate, ...rest } = action.payload;
      const newTodo: TodoItem = {
        id: crypto.randomUUID(),
        ...rest,
        endDate: endDate && endDate > rest.startDate ? endDate : undefined,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const newTodos = [...state.todos, newTodo];
      storageService.saveTodosSync(newTodos);
      return { ...state, todos: newTodos };
    }

    case 'UPDATE_TODO': {
      const newTodos = state.todos.map(t => {
        if (t.id === action.payload.id) {
          const updated = { ...t, ...action.payload.data, updatedAt: new Date().toISOString() };
          const startDate = updated.startDate;
          if (updated.endDate && updated.endDate <= startDate) {
            delete updated.endDate;
          }
          return updated;
        }
        return t;
      });
      storageService.saveTodosSync(newTodos);
      return { ...state, todos: newTodos };
    }

    case 'DELETE_TODO': {
      const newTodos = state.todos.filter(t => t.id !== action.payload);
      storageService.saveTodosSync(newTodos);
      return { ...state, todos: newTodos };
    }

    case 'DELETE_TODOS': {
      const newTodos = state.todos.filter(t => !action.payload.includes(t.id));
      storageService.saveTodosSync(newTodos);
      return { ...state, todos: newTodos };
    }

    case 'TOGGLE_TODO': {
      const newTodos = state.todos.map(t =>
        t.id === action.payload
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      );
      storageService.saveTodosSync(newTodos);
      return { ...state, todos: newTodos };
    }

    case 'SET_FILTER':
      return { ...state, filter: action.payload };

    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };

    case 'CLEAR_COMPLETED': {
      const newTodos = state.todos.filter(t => !t.completed);
      storageService.saveTodosSync(newTodos);
      return { ...state, todos: newTodos };
    }

    default:
      return state;
  }
};

export const TodoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Load data from API on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const todos = await storageService.getTodosAsync();
        dispatch({ type: 'SET_TODOS', payload: todos });
      } catch (error) {
        console.error('Failed to load todos:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };
    loadData();
  }, []);

  const refreshData = useCallback(async () => {
    try {
      const todos = await storageService.getTodosAsync();
      dispatch({ type: 'SET_TODOS', payload: todos });
    } catch (error) {
      console.error('Failed to refresh todos:', error);
    }
  }, []);

  const addTodo = useCallback((data: TodoFormData) => {
    dispatch({ type: 'ADD_TODO', payload: data });
  }, []);

  const updateTodo = useCallback((id: string, data: Partial<TodoFormData>) => {
    dispatch({ type: 'UPDATE_TODO', payload: { id, data } });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  }, []);

  const deleteTodos = useCallback((ids: string[]) => {
    dispatch({ type: 'DELETE_TODOS', payload: ids });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }, []);

  const setFilter = useCallback((filter: TodoFilter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }, []);

  const setSelectedDate = useCallback((date: string) => {
    dispatch({ type: 'SET_SELECTED_DATE', payload: date });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPLETED' });
  }, []);

  const getTodosForDate = useCallback((date: string): TodoItem[] => {
    return state.todos.filter(t => isDateInRange(date, t.startDate, t.endDate));
  }, [state.todos]);

  const filteredTodos = useMemo(() => {
    let result = state.todos ?? [];

    // Filter by date - use filter.date if set, otherwise use selectedDate
    const dateToFilter = state.filter.date ?? state.selectedDate;
    result = result.filter(t => isDateInRange(dateToFilter, t.startDate, t.endDate));

    if (state.filter.priority) {
      result = result.filter(t => t.priority === state.filter.priority);
    }

    if (state.filter.status === 'active') {
      result = result.filter(t => !t.completed);
    } else if (state.filter.status === 'completed') {
      result = result.filter(t => t.completed);
    }

    return result.sort((a, b) => {
      const priorityOrder: Record<string, number> = { urgent: 0, important: 1, normal: 2 };
      const aOrder = priorityOrder[a.priority] ?? 999;
      const bOrder = priorityOrder[b.priority] ?? 999;
      return aOrder - bOrder;
    });
  }, [state.todos, state.filter, state.selectedDate]);

  const todosByDate = useMemo(() => {
    const byDate: Record<string, TodoItem[]> = {};
    (state.todos ?? []).forEach(todo => {
      const start = todo.startDate;
      const end = todo.endDate || start;

      let current = new Date(start);
      const endDate = new Date(end);

      while (current <= endDate) {
        const dateKey = formatDateKey(current);
        if (!byDate[dateKey]) {
          byDate[dateKey] = [];
        }
        byDate[dateKey].push(todo);

        current.setDate(current.getDate() + 1);
      }
    });
    return byDate;
  }, [state.todos]);

  const value: TodoContextValue = {
    todos: state.todos,
    filter: state.filter,
    selectedDate: state.selectedDate,
    loading: state.loading,
    filteredTodos,
    todosByDate,
    addTodo,
    updateTodo,
    deleteTodo,
    deleteTodos,
    toggleTodo,
    setFilter,
    setSelectedDate,
    clearCompleted,
    getTodosForDate,
    refreshData
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodos = (): TodoContextValue => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
};
