let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    let li = document.createElement("li");
    li.className = "todo-item";

    let span = document.createElement("span");
    span.textContent = todo.text;

    let time = document.createElement("small");
    time.textContent = todo.time;

    let doneBtn = document.createElement("button");
    doneBtn.textContent = "✅";
    doneBtn.onclick = () => toggleDone(index);

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❎";
    deleteBtn.onclick = () => deleteTodo(index);

    li.appendChild(span);
    li.appendChild(time);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);

    if (todo.done) {
      span.style.textDecoration = "line-through";
    }

    list.appendChild(li);
  });
}

function addTodo() {
  const input = document.getElementById("todoInput");
  const text = input.value.trim();

  if (text === "") return;

  const now = new Date();
  const time = now.toLocaleTimeString();

  todos.push({ text, time, done: false });
  localStorage.setItem("todos", JSON.stringify(todos));

  input.value = "";
  renderTodos();
}

function toggleDone(index) {
  todos[index].done = !todos[index].done;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

window.onload = renderTodos;
