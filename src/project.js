export class Project {
    tasks = [];
    
    constructor(name = "", id) {
        this.id = id ?? crypto.randomUUID();
        this.name = name;
    }

    addTask(task) {
        this.tasks.push(task);
    }

    removeTask(id) {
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