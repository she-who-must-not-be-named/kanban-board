const tasks = document.querySelectorAll('.task');
const taskContainers = document.querySelectorAll('.tasks');
let draggedTask = null;

tasks.forEach(task => {
    task.addEventListener('dragstart', () => {
        draggedTask = task;
        setTimeout(() => {
            task.classList.add('dragging');
        }, 0);
    });
    task.addEventListener('dragend', () => {
        draggedTask.classList.remove('dragging');
        draggedTask = null;
    });
});

taskContainers.forEach(container => {
    container.addEventListener('dragover', (e) => {
        e.preventDefault();
        container.classList.add('drag-over');
    });
    container.addEventListener('dragleave', () => {
        container.classList.remove('drag-over');
    });
    container.addEventListener('drop', (e) => {
        e.preventDefault();
        container.classList.remove('drag-over');
        if (draggedTask) {
            container.appendChild(draggedTask);
        }
    });
});
