const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const status = document.querySelector('#task-status');
const template = document.querySelector('#task-template');

function updateStatus() {
  const total = list.children.length;
  const completed = list.querySelectorAll('input:checked').length;
  status.textContent = total ? `${completed} of ${total} complete` : 'No tasks yet.';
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

  checkbox.addEventListener('change', updateStatus);
  deleteButton.addEventListener('click', () => {
    const neighbor = task.nextElementSibling || task.previousElementSibling;
    task.remove();
    updateStatus();
    // Keep keyboard focus in the list when possible.
    (neighbor?.querySelector('button') || input).focus();
  });

  list.append(task);
  form.reset();
  updateStatus();
  input.focus();
});
