const list = document.getElementById('list');
const message = document.getElementById('message');
const emptyState = document.getElementById('empty-state');
const taskCount = document.getElementById('task-count');

let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
  if (Array.isArray(saved)) {
    tasks = saved.filter((x) => typeof x === 'string' && x.trim().length > 0);
  }
} catch {
  tasks = [];
}

function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = 'message';
  if (type === 'error') {
    message.classList.add('is-error');
  } else if (type === 'success') {
    message.classList.add('is-success');
  }
}

function render() {
  list.replaceChildren();

  const count = tasks.length;
  taskCount.textContent = count === 1 ? '1 task' : `${count} tasks`;
  emptyState.hidden = count > 0;

  tasks.forEach((text, index) => {
    const row = document.createElement('li');
    row.className = 'task-item';

    const label = document.createElement('span');
    label.className = 'task-text';
    label.textContent = text;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete-btn';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${text}`);
    button.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
      showMessage('Task deleted.', 'success');
    };

    row.append(label, button);
    list.append(row);
  });
}

document.getElementById('form').onsubmit = (e) => {
  e.preventDefault();
  const input = document.getElementById('text');
  const text = input.value.trim();

  if (!text) {
    showMessage('Please enter a task before adding. Blank tasks are not allowed.', 'error');
    input.value = '';
    input.focus();
    return;
  }

  tasks.push(text);
  save();
  render();
  input.value = '';
  input.focus();
  showMessage('Task added.', 'success');
};

render();
