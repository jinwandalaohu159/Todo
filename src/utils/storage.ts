import type { TodoItem } from '../types/todo';

// Use relative path - Vite dev server proxies /api to Express server
// In production, serve frontend and backend from same origin
const API_BASE = '/api';
const STORAGE_VERSION = '1.0.0';

interface StorageData {
  todos: TodoItem[];
  metadata: {
    version: string;
    lastUpdated: string;
  };
}

let cache: StorageData | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 1000; // 1 second cache

// Fetch data from API
const fetchFromAPI = async (): Promise<StorageData> => {
  try {
    const response = await fetch(`${API_BASE}/todos`);
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    const result = await response.json();
    return {
      todos: Array.isArray(result.todos) ? result.todos : [],
      metadata: {
        version: STORAGE_VERSION,
        lastUpdated: new Date().toISOString()
      }
    };
  } catch (error) {
    console.error('Error fetching from API:', error);
    // Return cached data if available, otherwise return empty
    if (cache) {
      return cache;
    }
    return {
      todos: [],
      metadata: {
        version: STORAGE_VERSION,
        lastUpdated: new Date().toISOString()
      }
    };
  }
};

// Save data to API
const saveToAPI = async (todos: TodoItem[]): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ todos })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const result = await response.json();
    if (result.success) {
      // Update cache
      cache = {
        todos: result.todos || todos,
        metadata: {
          version: STORAGE_VERSION,
          lastUpdated: new Date().toISOString()
        }
      };
      cacheTimestamp = Date.now();
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error saving to API:', error);
    return false;
  }
};

export const storageService = {
  getTodos(): TodoItem[] {
    // Sync method returns cached data or empty array
    // For fresh data, use getTodosAsync()
    return cache?.todos || [];
  },

  async getTodosAsync(): Promise<TodoItem[]> {
    const now = Date.now();
    if (cache && (now - cacheTimestamp) < CACHE_DURATION) {
      return cache.todos;
    }

    const data = await fetchFromAPI();
    cache = data;
    cacheTimestamp = now;
    return data.todos;
  },

  saveTodos(todos: TodoItem[]): Promise<boolean> {
    return saveToAPI(todos);
  },

  // Legacy sync method (returns immediately, saves in background)
  saveTodosSync(todos: TodoItem[]): void {
    saveToAPI(todos);
    // Update cache immediately for optimistic updates
    cache = {
      todos,
      metadata: {
        version: STORAGE_VERSION,
        lastUpdated: new Date().toISOString()
      }
    };
    cacheTimestamp = Date.now();
  },

  clear(): void {
    cache = null;
    cacheTimestamp = 0;
  }
};
