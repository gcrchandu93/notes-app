const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesList = document.getElementById('notesList');

// Load notes on page load
document.addEventListener('DOMContentLoaded', loadNotes);

// Add note on button click
addNoteBtn.addEventListener('click', addNote);

// Add note on Enter (Ctrl+Enter for textarea)
noteTitle.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addNote();
});

noteContent.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'Enter') addNote();
});

async function loadNotes() {
  try {
    const response = await fetch('/api/notes');
    const notes = await response.json();
    displayNotes(notes);
  } catch (error) {
    console.error('Error loading notes:', error);
  }
}

function displayNotes(notes) {
  if (notes.length === 0) {
    notesList.innerHTML = '<div class="empty-state"><p>No notes yet. Create your first note!</p></div>';
    return;
  }

  notesList.innerHTML = notes.map(note => `
    <div class="note-card" data-id="${note.id}">
      <h3>${escapeHtml(note.title)}</h3>
      <p>${escapeHtml(note.content)}</p>
      <div class="note-date">
        Created: ${new Date(note.createdAt).toLocaleDateString()} ${new Date(note.createdAt).toLocaleTimeString()}
      </div>
      <div class="note-actions">
        <button class="btn btn-secondary" onclick="editNote('${note.id}')">Edit</button>
        <button class="btn btn-danger" onclick="deleteNote('${note.id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

async function addNote() {
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();

  if (!title || !content) {
    alert('Please enter both title and content');
    return;
  }

  try {
    const response = await fetch('/api/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, content })
    });

    if (response.ok) {
      noteTitle.value = '';
      noteContent.value = '';
      loadNotes();
    } else {
      alert('Error creating note');
    }
  } catch (error) {
    console.error('Error creating note:', error);
    alert('Error creating note');
  }
}

async function deleteNote(id) {
  if (!confirm('Are you sure you want to delete this note?')) {
    return;
  }

  try {
    const response = await fetch(`/api/notes/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      loadNotes();
    } else {
      alert('Error deleting note');
    }
  } catch (error) {
    console.error('Error deleting note:', error);
    alert('Error deleting note');
  }
}

function editNote(id) {
  // Placeholder for edit functionality
  alert('Edit functionality coming soon!');
}

// Helper function to escape HTML special characters
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
