const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

let todos = [];

function loadTodos() 
{
  const saved = localStorage.getItem('todos');
  if (saved) {
    todos = JSON.parse(saved);
  } 
  else {
    todos = [
      { id: 1, text: "Вивчити HTML", checked: true },
      { id: 2, text: "Вивчити CSS", checked: true },
      { id: 3, text: "Вивчити JavaScript", checked: false }
    ];
  }
}

function saveTodos() 
{
  localStorage.setItem('todos', JSON.stringify(todos));
}

function newTodo() 
{
  const text = prompt("Введіть нову справу:");
  if (text) {
    const newId = Date.now();
    todos.push({ id: newId, text: text, checked: false });
    render();
    updateCounter();
    saveTodos();
  }
}

function renderTodo(todo) 
{
  return `
    <li class="list-group-item">
      <input type="checkbox" class="form-check-input me-2" id="${todo.id}" ${todo.checked ? "checked" : ""} onChange="checkTodo(${todo.id})"/>
      <label for="${todo.id}">
        <span class="${todo.checked ? "text-success text-decoration-line-through" : ""}">${todo.text}</span>
      </label>
      <button class="btn btn-danger btn-sm float-end" onClick="deleteTodo(${todo.id})">delete</button>
    </li>
  `;
}

function render() 
{
  list.innerHTML = todos.map(renderTodo).join('');
}

function updateCounter() 
{
  itemCountSpan.textContent = todos.length;
  uncheckedCountSpan.textContent = todos.filter(todo => !todo.checked).length;
}

function deleteTodo(id) 
{
  todos = todos.filter(todo => todo.id !== id);
  render();
  updateCounter();
  saveTodos();
}

function checkTodo(id) 
{
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.checked = !todo.checked;
    render();
    updateCounter();
    saveTodos();
  }
}

document.addEventListener("DOMContentLoaded", () => 
  {
  loadTodos();
  render();
  updateCounter();
});
