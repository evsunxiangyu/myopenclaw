// Todo App - JavaScript

class TodoApp {
    constructor() {
        // 初始化状态
        this.todos = this.loadTodos();
        this.currentFilter = 'all';
        
        // DOM 元素
        this.input = document.getElementById('todo-input');
        this.addBtn = document.getElementById('add-btn');
        this.todoList = document.getElementById('todo-list');
        this.emptyState = document.getElementById('empty-state');
        this.footerActions = document.getElementById('footer-actions');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.themeToggle = document.getElementById('theme-toggle');
        this.clearCompletedBtn = document.getElementById('clear-completed');
        
        // 计数器
        this.countAll = document.getElementById('count-all');
        this.countActive = document.getElementById('count-active');
        this.countCompleted = document.getElementById('count-completed');
        this.itemsLeft = document.getElementById('items-left');
        
        // 初始化
        this.init();
    }
    
    init() {
        // 加载主题
        this.loadTheme();
        
        // 绑定事件
        this.bindEvents();
        
        // 渲染列表
        this.render();
    }
    
    bindEvents() {
        // 添加任务
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
        
        // 过滤器
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentFilter = btn.dataset.filter;
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.render();
            });
        });
        
        // 主题切换
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // 清除已完成
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
    }
    
    // 添加任务
    addTodo() {
        const text = this.input.value.trim();
        if (!text) return;
        
        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.todos.unshift(todo);
        this.saveTodos();
        this.input.value = '';
        this.render();
        
        // 聚焦输入框
        this.input.focus();
    }
    
    // 切换完成状态
    toggleTodo(id) {
        this.todos = this.todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.saveTodos();
        this.render();
    }
    
    // 删除任务
    deleteTodo(id) {
        this.todos = this.todos.filter(todo => todo.id !== id);
        this.saveTodos();
        this.render();
    }
    
    // 清除已完成
    clearCompleted() {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveTodos();
        this.render();
    }
    
    // 获取过滤后的任务
    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    }
    
    // 渲染列表
    render() {
        const filteredTodos = this.getFilteredTodos();
        
        // 清空列表
        this.todoList.innerHTML = '';
        
        // 渲染任务项
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <div class="checkbox" onclick="app.toggleTodo(${todo.id})">
                    <svg viewBox="0 0 24 24" fill="none">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button class="delete-btn" onclick="app.deleteTodo(${todo.id})" aria-label="删除">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;
            this.todoList.appendChild(li);
        });
        
        // 更新计数
        this.updateCounts();
        
        // 显示/隐藏空状态
        if (filteredTodos.length === 0) {
            this.emptyState.classList.add('show');
            this.todoList.style.display = 'none';
        } else {
            this.emptyState.classList.remove('show');
            this.todoList.style.display = 'block';
        }
        
        // 显示/隐藏底部操作栏
        if (this.todos.length > 0) {
            this.footerActions.classList.add('show');
        } else {
            this.footerActions.classList.remove('show');
        }
    }
    
    // 更新计数
    updateCounts() {
        const all = this.todos.length;
        const active = this.todos.filter(t => !t.completed).length;
        const completed = this.todos.filter(t => t.completed).length;
        
        this.countAll.textContent = all;
        this.countActive.textContent = active;
        this.countCompleted.textContent = completed;
        this.itemsLeft.textContent = `${active} 项待完成`;
    }
    
    // 主题切换
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('todo-theme', newTheme);
    }
    
    // 加载主题
    loadTheme() {
        const savedTheme = localStorage.getItem('todo-theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
    }
    
    // 本地存储
    saveTodos() {
        localStorage.setItem('todo-app-todos', JSON.stringify(this.todos));
    }
    
    loadTodos() {
        const saved = localStorage.getItem('todo-app-todos');
        return saved ? JSON.parse(saved) : [];
    }
    
    // HTML 转义
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 启动应用
const app = new TodoApp();
