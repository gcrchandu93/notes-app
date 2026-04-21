const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const NOTES_FILE = path.join(__dirname, 'notes.json');
const TODOS_FILE = path.join(__dirname, 'todos.json');

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Helper function to read notes
function readNotes() {
  if (!fs.existsSync(NOTES_FILE)) {
    return [];
  }
  const data = fs.readFileSync(NOTES_FILE, 'utf-8');
  return data ? JSON.parse(data) : [];
}

// Helper function to write notes
function writeNotes(notes) {
  fs.writeFileSync(NOTES_FILE, JSON.stringify(notes, null, 2));
}

// GET all notes
app.get('/api/notes', (req, res) => {
  const notes = readNotes();
  res.json(notes);
});

// GET a single note by ID
app.get('/api/notes/:id', (req, res) => {
  const notes = readNotes();
  const note = notes.find(n => n.id === req.params.id);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.json(note);
});

// POST create a new note
app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  
  const notes = readNotes();
  const newNote = {
    id: Date.now().toString(),
    title,
    content,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  notes.push(newNote);
  writeNotes(notes);
  res.status(201).json(newNote);
});

// PUT update a note
app.put('/api/notes/:id', (req, res) => {
  const { title, content } = req.body;
  const notes = readNotes();
  const noteIndex = notes.findIndex(n => n.id === req.params.id);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }
  
  notes[noteIndex] = {
    ...notes[noteIndex],
    title: title || notes[noteIndex].title,
    content: content || notes[noteIndex].content,
    updatedAt: new Date()
  };
  
  writeNotes(notes);
  res.json(notes[noteIndex]);
});

// DELETE a note
app.delete('/api/notes/:id', (req, res) => {
  const notes = readNotes();
  const noteIndex = notes.findIndex(n => n.id === req.params.id);
  
  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }
  
  const deletedNote = notes.splice(noteIndex, 1);
  writeNotes(notes);
  res.json(deletedNote[0]);
});

// ── Todos helpers ──────────────────────────────────────────────────────────────

function readTodos() {
  if (!fs.existsSync(TODOS_FILE)) return [];
  const data = fs.readFileSync(TODOS_FILE, 'utf-8');
  return data ? JSON.parse(data) : [];
}

function writeTodos(todos) {
  fs.writeFileSync(TODOS_FILE, JSON.stringify(todos, null, 2));
}

// GET all todos
app.get('/api/todos', (req, res) => {
  res.json(readTodos());
});

// POST create todo
app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'text is required' });
  }
  const todos = readTodos();
  const todo = { id: Date.now().toString(), text: text.trim(), completed: false, createdAt: new Date() };
  todos.push(todo);
  writeTodos(todos);
  res.status(201).json(todo);
});

// PATCH toggle or update text
app.patch('/api/todos/:id', (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' });
  if (typeof req.body.completed === 'boolean') todos[idx].completed = req.body.completed;
  if (req.body.text && req.body.text.trim()) todos[idx].text = req.body.text.trim();
  writeTodos(todos);
  res.json(todos[idx]);
});

// DELETE todo
app.delete('/api/todos/:id', (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' });
  const [deleted] = todos.splice(idx, 1);
  writeTodos(todos);
  res.json(deleted);
});

// Start server
app.listen(PORT, () => {
  console.log(`App running on http://localhost:${PORT}`);
});
