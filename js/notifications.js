// Notification Module
const Notifications = {
    showToast(message, isError = false) {
        const existingToast = document.querySelector('.toast');
        if(existingToast) existingToast.remove();
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fas ${isError ? 'fa-exclamation-triangle' : 'fa-bell'}"></i> ${message}`;
        document.body.appendChild(toast);
        
        setTimeout(() => { toast.remove(); }, 2800);
    },
    
    checkDeadlines(tasks) {
        const now = new Date();
        tasks.forEach(task => {
            if (task.deadline && task.status !== 'done') {
                const deadlineDate = new Date(task.deadline);
                const diffHours = (deadlineDate - now) / (1000 * 60 * 60);
                if (diffHours <= 24 && diffHours > 0 && !task._notified) {
                    task._notified = true;
                    this.showToast(`⚠️ Deadline soon: "${task.title}" due in ${Math.ceil(diffHours)} hours`);
                }
            }
        });
    }
};