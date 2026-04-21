let todos = [];
let currentFilter = 'all';

async function fetchTodos() {
  const res = await fetch('/api/todos');
  todos = await res.json();
  render();
}

async function addTodo(text) {
  const res = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (res.ok) {
    const todo = await res.json();
    todos.push(todo);
    render();
  }
}

async function toggleTodo(id, completed) {
  const res = await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed }),
  });
  if (res.ok) {
    const updated = await res.json();
    todos = todos.map(t => t.id === id ? updated : t);
    render();
  }
}

async function updateText(id, text) {
  const res = await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  if (res.ok) {
    const updated = await res.json();
    todos = todos.map(t => t.id === id ? updated : t);
    render();
  }
}

async function deleteTodo(id) {
  const res = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
  if (res.ok) {
    todos = todos.filter(t => t.id !== id);
    render();
  }
}

async function clearCompleted() {
  const completed = todos.filter(t => t.completed);
  await Promise.all(completed.map(t => fetch(`/api/todos/${t.id}`, { method: 'DELETE' })));
  todos = todos.filter(t => !t.completed);
  render();
}

function filteredTodos() {
  if (currentFilter === 'active') return todos.filter(t => !t.completed);
  if (currentFilter === 'completed') return todos.filter(t => t.completed);
  return todos;
}

function render() {
  const list = document.getElementById('todoList');
  const emptyState = document.getElementById('emptyState');
  const itemsLeft = document.getElementById('itemsLeft');
  const visible = filteredTodos();

  list.innerHTML = '';

  if (visible.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    visible.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (todo.completed ? ' completed' : '');
      li.dataset.id = todo.id;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'todo-checkbox';
      checkbox.checked = todo.completed;
      checkbox.addEventListener('change', () => toggleTodo(todo.id, checkbox.checked));

      const text = document.createElement('span');
      text.className = 'todo-text';
      text.textContent = todo.text;
      text.title = 'Double-click to edit';
      text.addEventListener('dblclick', () => startEditing(text, todo.id));

      const del = document.createElement('button');
      del.className = 'todo-delete';
      del.innerHTML = '&times;';
      del.title = 'Delete';
      del.addEventListener('click', () => deleteTodo(todo.id));

      li.appendChild(checkbox);
      li.appendChild(text);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  const activeCount = todos.filter(t => !t.completed).length;
  itemsLeft.textContent = `${activeCount} item${activeCount !== 1 ? 's' : ''} left`;
}

function startEditing(span, id) {
  span.contentEditable = 'true';
  span.classList.add('editing');
  span.focus();

  const range = document.createRange();
  range.selectNodeContents(span);
  range.collapse(false);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);

  function finish() {
    span.contentEditable = 'false';
    span.classList.remove('editing');
    const newText = span.textContent.trim();
    if (newText) {
      updateText(id, newText);
    } else {
      deleteTodo(id);
    }
    span.removeEventListener('blur', finish);
    span.removeEventListener('keydown', keyHandler);
  }

  function keyHandler(e) {
    if (e.key === 'Enter') { e.preventDefault(); finish(); }
    if (e.key === 'Escape') {
      span.contentEditable = 'false';
      span.classList.remove('editing');
      fetchTodos();
      span.removeEventListener('blur', finish);
      span.removeEventListener('keydown', keyHandler);
    }
  }

  span.addEventListener('blur', finish);
  span.addEventListener('keydown', keyHandler);
}

// ── Event listeners ──────────────────────────────────────────────────────────

document.getElementById('addBtn').addEventListener('click', () => {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();
  if (text) {
    addTodo(text);
    input.value = '';
  }
});

document.getElementById('todoInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('addBtn').click();
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

document.getElementById('clearCompleted').addEventListener('click', clearCompleted);

fetchTodos();
