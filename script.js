// Step 3: Mock Data & Frontend Logic

// 1. Mock Data Setup (Mirroring the Spreadsheet structure but simplified for frontend)
let mockTasks = [
    {
        task_id: "1772166226783",
        date: new Date().toISOString().split('T')[0],
        title: "호홋 테스트",
        priority: "C", 
        status: "Todo", 
        created_at: new Date().toISOString()
    },
    {
        task_id: "1772166999999",
        date: new Date().toISOString().split('T')[0],
        title: "애플 스타일 UI 셋업",
        priority: "A",
        status: "Done",
        created_at: new Date().toISOString()
    }
];

// DOM Elements
const dateDisplay = document.getElementById('date-display');
const taskList = document.getElementById('task-list');
const addTaskForm = document.getElementById('add-task-form');
const taskInput = document.getElementById('task-input');
const taskPriority = document.getElementById('task-priority');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

// Initialize App
function init() {
    updateDateDisplay();
    renderTasks();
    updateProgress();
}

// Format Date
function updateDateDisplay() {
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    dateDisplay.textContent = today.toLocaleDateString('ko-KR', options);
}

// Render the task list
function renderTasks() {
    taskList.innerHTML = ''; // Clear current list
    
    if (mockTasks.length === 0) {
        const emptyMsg = document.createElement('li');
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.padding = '20px';
        emptyMsg.style.color = 'var(--text-secondary)';
        emptyMsg.style.fontSize = '14px';
        emptyMsg.textContent = '역사에 남을 오늘을 위해 새로운 할 일을 추가해 보세요!';
        taskList.appendChild(emptyMsg);
        return;
    }

    // Sort: Reverse chronological
    const sortedTasks = [...mockTasks].reverse();

    sortedTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.status === 'Done' ? 'completed' : ''}`;
        li.dataset.id = task.task_id;

        const isChecked = task.status === 'Done' ? 'checked' : '';
        const priorityLabels = { 'A': '높음', 'B': '중간', 'C': '낮음' };

        li.innerHTML = `
            <div class="task-checkbox-container">
                <input type="checkbox" class="task-checkbox" ${isChecked} onchange="toggleTaskStatus('${task.task_id}')">
                <div class="task-checkbox-custom"></div>
            </div>
            <div class="task-content">
                <span class="task-title">${task.title}</span>
                <span class="task-priority priority-${task.priority}">우선순위: ${priorityLabels[task.priority] || task.priority}</span>
            </div>
        `;
        
        taskList.appendChild(li);
    });
}

// Handle Add Task
addTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = taskInput.value.trim();
    const priority = taskPriority.value;
    
    if (!title) return;

    const newTask = {
        task_id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        title: title,
        priority: priority,
        status: "Todo",
        created_at: new Date().toISOString()
    };

    // Add to mock data
    mockTasks.push(newTask);
    
    // Reset input
    taskInput.value = '';
    
    // Re-render and update progress
    renderTasks();
    updateProgress();
});

// Toggle Task Status (Todo <-> Done)
window.toggleTaskStatus = function(taskId) {
    const taskIndex = mockTasks.findIndex(t => t.task_id === taskId);
    if (taskIndex > -1) {
        // Toggle status
        const newStatus = mockTasks[taskIndex].status === 'Todo' ? 'Done' : 'Todo';
        mockTasks[taskIndex].status = newStatus;
        
        // DOM update for smooth animation
        const li = document.querySelector(`.task-item[data-id="${taskId}"]`);
        if (li) {
            if (newStatus === 'Done') {
                li.classList.add('completed');
            } else {
                li.classList.remove('completed');
            }
        }
        
        // Update progress bar
        updateProgress();
    }
};

// Update Progress Bar
function updateProgress() {
    const total = mockTasks.length;
    if (total === 0) {
        progressBar.style.width = '0%';
        progressText.textContent = '0%';
        return;
    }
    
    const completed = mockTasks.filter(t => t.status === 'Done').length;
    const percentage = Math.round((completed / total) * 100);
    
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}%`;
}

// Start
init();
