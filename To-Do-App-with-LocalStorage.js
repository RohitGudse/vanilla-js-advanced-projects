let todos = JSON.parse(localStorage.getItem("todos")) || [];
function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
