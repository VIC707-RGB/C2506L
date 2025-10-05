const form = document.getElementById('todoForm');
const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');
const btn = document.getElementById('submitBtn');

const formEdit = document.getElementById('todoFormEdit');
const inputEdit = document.getElementById('todoInputEdit');
const btnEdit = document.getElementById('submitBtnEdit');

let todos = [];
let editingId = null;
let count = 0;

// form.addEventListener('submit', e => {
//     e.preventDefault(); // tránh reload trang
//     const text = input.value.trim();
//     if (text === '') return;

//     const newTodo = { id: count, text };
//     todos.push(newTodo);
//     renderTodos();
//     input.value = '';
//     count++;
// });

function renderTodos() {
    list.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.textContent = todo.text;
        list.appendChild(li);
    });
}

form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (text === '') return;

    if (editingId) {
        e.preventDefault();
        // Cập nhật
        todos = todos.map(todo => todo.id === editingId ? { ...todo, text } : todo);
        btn.textContent = "Thêm";
        editingId = null;
        renderTodos();
    } else {
        // Thêm mới
        e.preventDefault();
        todos.push({ id: count, text });
        count++;
        renderTodos();
    }

    input.value = '';
    renderTodos();
});

function renderTodos() {
    list.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.innerHTML = `
          <span>${todo.text}</span>
          <div class="actions">
            <button onclick="editTodo(${todo.id})">Sửa</button>
            <button onclick="deleteTodo(${todo.id})">Xóa</button>
          </div>
        `;
        list.appendChild(li);
    });
}

window.deleteTodo = function (id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

window.editTodo = function (id) {
    const todo = todos.find(t => t.id == id);
    inputEdit.value = todo.text;
    editingId = id;
    inputEdit.focus();
}