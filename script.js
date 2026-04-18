let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-100 p-2 rounded-lg";

    li.innerHTML = `
      <span class="${todo.completed ? 'line-through text-gray-500' : ''}">
        ${todo.text}
      </span>
      <div class="flex gap-2">
        <button onclick="toggleTodo(${index})"
          class="text-green-500">✔</button>
        <button onclick="deleteTodo(${index})"
          class="text-red-500">✖</button>
      </div>
    `;

    list.appendChild(li);
  });
}

function addTodo() {
  const input = document.getElementById("todoInput");
  const text = input.value.trim();

  if (text === "") return;

  todos.push({ text, completed: false });
  input.value = "";

  saveTodos();
  renderTodos();
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

// Initial load
renderTodos();