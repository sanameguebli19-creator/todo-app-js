const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Ajouter une tâche
addBtn.addEventListener('click', () => {
  const taskText = input.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.textContent = taskText;

  // Bouton supprimer
  const delBtn = document.createElement('button');
  delBtn.textContent = '✖';
  delBtn.addEventListener('click', () => li.remove());
  li.appendChild(delBtn);

  // Cliquer sur la tâche pour marquer comme faite
  li.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') {
      li.classList.toggle('completed');
    }
  });

  taskList.appendChild(li);
  input.value = '';
});
console.log(e.target.tagName);
