let todos = [];

const input = document.getElementById("input");
const ul = document.getElementById("ul");
const delButtons = document.getElementsByClassName("del-button");
const form = document.getElementById("form");

const initTodos = localStorage.getItem("todos");

if (initTodos !== null) {
  todos = JSON.parse(initTodos);
  todos.forEach((element) => {
    renderTodo(element);
  });
}

function renderTodo(todo) {
  const li = document.createElement("li");
  li.classList = "bg-gray-100 px-3 py-2 rounded-xl flex justify-between";

  const span = document.createElement("span");
  span.classList = "text-gray-700 text-sm";
  span.innerText = todo.text;

  const doneButton = document.createElement("img");
  doneButton.src = "tick.svg";
  doneButton.alt = "Complete";
  doneButton.classList = " w-5 cursor-pointer ";

  const redo = document.createElement("img");
  redo.src = "redo.svg";
  redo.classList = "w-5 cursor-pointer";
  redo.style.visibility = "hidden";

  if (todo.isComplete === true) {
    span.classList.toggle("line-through");
    span.classList.toggle("text-gray-400");

    doneButton.style.visibility = "hidden";
    redo.style.visibility = "visible";
  }

  const delButton = document.createElement("button");
  delButton.classList = "text-red-500 font-bold hover:text-red-600 ";
  delButton.innerText = "✕";

  delButton.addEventListener("click", () => {
    delButton.parentElement.remove();
    todos = todos.filter((value) => value.id !== todo.id);
    localStorage.setItem("todos", JSON.stringify(todos));
  });

  doneButton.addEventListener("click", () => {
    span.classList.toggle("line-through");
    span.classList.toggle("text-gray-400");
    doneButton.style.visibility = "hidden";
    redo.style.visibility = "visible";

    const index = todos.findIndex((value) => value.id === todo.id);
    if (index === -1) {
      return;
    }
    todos[index].isComplete = true;
    localStorage.setItem("todos", JSON.stringify(todos));
  });

  redo.addEventListener("click", () => {
    redo.style.visibility = "hidden";
    doneButton.style.visibility = "visible";
    span.classList.toggle("line-through");
    span.classList.toggle("text-gray-400");

    const todoIndex = todos.findIndex((item) => item.id === todo.id);

    if (todoIndex === -1) return;

    todos[todoIndex].isComplete = false;
    localStorage.setItem("todos", JSON.stringify(todos));
  });

  li.appendChild(span);
  li.appendChild(doneButton);
  li.appendChild(redo);
  li.appendChild(delButton);
  ul.appendChild(li);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const todo = {
    text: input.value,
    isComplete: false,
    id: crypto.randomUUID(),
  };
  renderTodo(todo);

  todos.push(todo);
  input.value = "";

  localStorage.setItem("todos", JSON.stringify(todos));
});
