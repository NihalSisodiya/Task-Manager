const API_BASE = 'http://localhost:5000/api/tasks';  // Adjust for production
// const token = localStorage.getItem('token');  // Uncomment when auth is implemented

// Fetch and display tasks
async function loadTasks(filter = '') {
  try {
    const url = filter ? `${API_BASE}?status=${filter}` : API_BASE;
    const response = await fetch(url, {
      // headers: { 'Authorization': `Bearer ${token}` }  // Uncomment when auth is implemented
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    const tasks = await response.json();
    if (!Array.isArray(tasks)) {
      throw new Error('Invalid response: Expected an array of tasks');
    }

    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    tasks.forEach(task => {
      const card = document.createElement('div');
      card.className = 'col-md-4 mb-3';
      card.innerHTML = `
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">${task.title}</h5>
            <p class="card-text">${task.description}</p>
            <p class="status-${task.status.toLowerCase().replace(' ', '-')}">Status: ${task.status}</p>
            <button class="btn btn-warning btn-sm" onclick="editTask('${task._id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteTask('${task._id}')">Delete</button>
          </div>
        </div>
      `;
      taskList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading tasks:', error);
    alert('Failed to load tasks. Check console for details. (Is the backend running and auth bypassed?)');
  }
}

// Add task
document.getElementById('taskForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;
  const status = document.getElementById('status').value;

  try {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${token}`  // Uncomment when auth is implemented
      },
      body: JSON.stringify({ title, description, status })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }

    window.location.href = 'index.html';
  } catch (error) {
    console.error('Error adding task:', error);
    alert('Failed to add task. Check console for details.');
  }
});

// Edit task (simple prompt for demo)
function editTask(id) {
  const newTitle = prompt('New Title:');
  if (newTitle) {
    fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${token}`  // Uncomment when auth is implemented
      },
      body: JSON.stringify({ title: newTitle })
    })
      .then(response => {
        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        return response.json();
      })
      .then(() => loadTasks())
      .catch(error => {
        console.error('Error editing task:', error);
        alert('Failed to edit task.');
      });
  }
}

// Delete task
function deleteTask(id) {
  if (confirm('Delete task?')) {
    fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
      // headers: { 'Authorization': `Bearer ${token}` }  // Uncomment when auth is implemented
    })
      .then(response => {
        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        return response.json();
      })
      .then(() => loadTasks())
      .catch(error => {
        console.error('Error deleting task:', error);
        alert('Failed to delete task.');
      });
  }
}

// Filter tasks
function filterTasks() {
  const status = document.getElementById('statusFilter').value;
  loadTasks(status);
}

// Load on page load
if (document.getElementById('taskList')) loadTasks();