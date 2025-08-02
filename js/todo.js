

document.addEventListener('DOMContentLoaded', function() {
    
    const todoInput = document.getElementById('todoInput');
    const addBtn = document.getElementById('addBtn');
    const todoList = document.getElementById('todoList');
    const taskCount = document.getElementById('taskCount');
    const clearCompleted = document.getElementById('clearCompleted');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
  
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';
    
   
    function init() {
        renderTodos();
        updateTaskCount();
        
        
        addBtn.addEventListener('click', addTodo);
        todoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        });
        
        clearCompleted.addEventListener('click', clearCompletedTodos);
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                
                currentFilter = this.dataset.filter;
                renderTodos();
            });
        });
    }
    
    
    function addTodo() {
        const text = todoInput.value.trim();
        if (text) {
            const newTodo = {
                id: Date.now(),
                text: text,
                completed: false
            };
            
            todos.push(newTodo);
            saveToLocalStorage();
            renderTodos();
            updateTaskCount();
            
            
            todoInput.value = '';
            todoInput.focus();
        }
    }
    
    
    function toggleTodo(id) {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
        
        saveToLocalStorage();
        renderTodos();
        updateTaskCount();
    }
    
  
    function deleteTodo(id) {
        todos = todos.filter(todo => todo.id !== id);
        saveToLocalStorage();
        renderTodos();
        updateTaskCount();
    }
    
   
    function clearCompletedTodos() {
        todos = todos.filter(todo => !todo.completed);
        saveToLocalStorage();
        renderTodos();
        updateTaskCount();
    }
    
   
    function getFilteredTodos() {
        switch (currentFilter) {
            case 'active':
                return todos.filter(todo => !todo.completed);
            case 'completed':
                return todos.filter(todo => todo.completed);
            default:
                return todos;
        }
    }
    
    
    function renderTodos() {
        const filteredTodos = getFilteredTodos();
        
        if (filteredTodos.length === 0) {
            todoList.innerHTML = '<li class="empty-state"><p>No tasks found. Add a new task to get started!</p></li>';
            return;
        }
        
        todoList.innerHTML = '';
        
        filteredTodos.forEach(todo => {
            const todoItem = document.createElement('li');
            todoItem.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            todoItem.innerHTML = `
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} data-id="${todo.id}">
                <span class="todo-text">${todo.text}</span>
                <button class="todo-delete" data-id="${todo.id}">×</button>
            `;
            
            todoList.appendChild(todoItem);
        });
        
        
        document.querySelectorAll('.todo-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const id = parseInt(this.dataset.id);
                toggleTodo(id);
            });
        });
        
        document.querySelectorAll('.todo-delete').forEach(button => {
            button.addEventListener('click', function() {
                const id = parseInt(this.dataset.id);
                deleteTodo(id);
            });
        });
    }
    
   
    function updateTaskCount() {
        const activeTasks = todos.filter(todo => !todo.completed).length;
        taskCount.textContent = `${activeTasks} ${activeTasks === 1 ? 'task' : 'tasks'} left`;
    }
    
   
    function saveToLocalStorage() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }
    
   
    init();
});
