export class Project {
    tasks = [];
    
    constructor(name = "") {
        this.name = name;
    }

    addTask(task) {
        this.tasks.push(task);
    }

    removeTask(id) {
        if (!id) return;
        
        const index = this.tasks.findIndex(task => task.id === id);
        if (index === -1) return;
        this.tasks.splice(index, 1);
    }

    getTask(id) {
        return this.tasks.find(task => task.id === id);
    }

    rename(newName) {
        this.name = newName;
    }
}