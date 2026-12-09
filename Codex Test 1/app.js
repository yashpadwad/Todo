const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const status = document.querySelector('#task-status');
const template = document.querySelector('#task-template');
const filterButtons = document.querySelectorAll('[data-filter]');
let selectedFilter = document.querySelector('[data-filter="all"]');

function updateView() {
  const filter = selectedFilter.dataset.filter;
  const total = list.children.length;
  const completed = list.querySelectorAll('input:checked').length;

  // Keep the rows in place so switching views preserves each checkbox.
  for (const task of list.children) {
    const isComplete = task.querySelector('input').checked;
    task.hidden = filter !== 'all' && isComplete !== (filter === 'completed');
  }

  if (!total) {
    status.textContent = 'No tasks yet.';
  } else if (!list.querySelector('.task:not([hidden])')) {
    status.textContent = `No ${filter} tasks.`;
  } else {
    status.textContent = `${completed} of ${total} complete`;
  }
}

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    selectedFilter.setAttribute('aria-pressed', 'false');
    selectedFilter = button;
    selectedFilter.setAttribute('aria-pressed', 'true');
    updateView();
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Keep the form from reloading the page.
  const title = input.value.trim();

  if (!title) {
    input.value = '';
    form.reportValidity();
    input.focus();
    return;
  }

  // Copy the row from HTML and insert the user's input as plain text.
  const task = template.content.firstElementChild.cloneNode(true);
  const checkbox = task.querySelector('input');
  const deleteButton = task.querySelector('button');
  task.querySelector('.task-title').textContent = title;
  deleteButton.setAttribute('aria-label', `Delete task: ${title}`);

  checkbox.addEventListener('change', () => {
    const hadFocus = task.contains(document.activeElement);
    updateView();
    if (hadFocus && task.hidden) selectedFilter.focus();
  });

  deleteButton.addEventListener('click', () => {
    const visibleTasks = Array.from(list.querySelectorAll('.task:not([hidden])'));
    const index = visibleTasks.indexOf(task);
    const neighbor = visibleTasks[index + 1] || visibleTasks[index - 1];
    task.remove();
    updateView();
    // Keep keyboard focus in the list when possible.
    (neighbor?.querySelector('button') || input).focus();
  });

  list.append(task);
  form.reset();
  updateView();
  input.focus();
});
