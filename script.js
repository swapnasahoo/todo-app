const todoList = JSON.parse(localStorage.getItem('todoList')) || [];
const todoNameInput = document.querySelector('.todo-input');
const todoAddButton = document.querySelector('.todo-add-btn');
let html = '';

renderTodo();

todoAddButton.addEventListener('click', () => {
  addTodo();
});

function addTodo() {
  todoList.push(todoNameInput.value);
  todoNameInput.value = '';
  renderTodo();
  localStorage.setItem('todoList', JSON.stringify(todoList));
}

function renderTodo() {
  html = '';

  todoList.forEach((todoName, index) => {
    html += `<div class="todo-container">
  <button class="todo-checkmark">
    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
  </button>

  <p class="todo-name">${todoName}</p>

  <button class="delete-btn" onclick="todoList.splice(${index}, 1); renderTodo(); localStorage.setItem('todoList', JSON.stringify(todoList)); ">
    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" class="delete-icon"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/>
    </svg>
  </button>
</div>
`;
  });
  document.querySelector('.todo-list').innerHTML = html;
}
