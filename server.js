import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3001;

// Data directory and file
const DATA_DIR = join(__dirname, 'data');
const DATA_FILE = join(DATA_DIR, 'todos.json');

// Ensure data directory exists
if (!existsSync(DATA_DIR)) {
  mkdirSync(DATA_DIR, { recursive: true });
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Initialize data file if it doesn't exist
if (!existsSync(DATA_FILE)) {
  const initialData = {
    todos: [],
    metadata: {
      version: '1.0.0',
      lastUpdated: new Date().toISOString()
    }
  };
  writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
}

// Helper function to read data
const readData = () => {
  try {
    const data = readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data file:', error);
    return {
      todos: [],
      metadata: {
        version: '1.0.0',
        lastUpdated: new Date().toISOString()
      }
    };
  }
};

// Helper function to write data
const writeData = (data) => {
  try {
    data.metadata.lastUpdated = new Date().toISOString();
    const jsonData = JSON.stringify(data, null, 2);

    // Check file size (max 128MB)
    const sizeInBytes = Buffer.byteLength(jsonData, 'utf8');
    const sizeInMB = sizeInBytes / (1024 * 1024);

    if (sizeInMB > 128) {
      throw new Error('Data exceeds 128MB limit');
    }

    writeFileSync(DATA_FILE, jsonData);
    return { success: true };
  } catch (error) {
    console.error('Error writing data file:', error);
    return { success: false, error: error.message };
  }
};

// API Routes
app.get('/api/todos', (req, res) => {
  const data = readData();
  res.json({ todos: data.todos || [] });
});

app.post('/api/todos', (req, res) => {
  const data = readData();
  data.todos = req.body.todos || [];
  const result = writeData(data);

  if (result.success) {
    res.json({ success: true, todos: data.todos });
  } else {
    res.status(500).json({ success: false, error: result.error });
  }
});

app.get('/api/health', (req, res) => {
  const data = readData();
  const stats = existsSync(DATA_FILE) ? {
    exists: true,
    size: Buffer.byteLength(JSON.stringify(data), 'utf8'),
    todoCount: data.todos?.length || 0
  } : { exists: false };
  res.json({ status: 'ok', storage: stats });
});

// Serve static files from dist in production
if (process.env.NODE_ENV === 'production') {
  const distPath = join(__dirname, 'dist');
  app.use(express.static(distPath));

  // SPA fallback - redirect all non-API routes to index.html
  app.use((req, res, next) => {
    // Don't redirect API routes
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(join(distPath, 'index.html'));
  });

  console.log('Static files served from:', distPath);
}

app.listen(PORT, () => {
  console.log(`Todo API server running on http://localhost:${PORT}`);
  console.log(`Data stored in: ${DATA_FILE}`);
  if (process.env.NODE_ENV === 'production') {
    console.log('Production mode: serving frontend at same port');
  }
});
