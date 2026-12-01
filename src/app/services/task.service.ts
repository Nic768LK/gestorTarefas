import { Service } from '@angular/core';
import { Task } from '../models/task';

@Service()
export class TaskService {

    constructor() { }


    private tasks: Array<Task> = [];

    getTasks(): Array<Task> {
        this.tasks = this.getFromLocalStorage();

        return this.tasks;
    }
    getById(id: number): Task | undefined {
        const task = this.tasks.find(c => c.id === id);
        return task;
    }
    addTask(task: Task): void {
        task.id = this.tasks.length + 1;
        this.tasks.push(task);
        this.saveToLocalStorage();
    }
    updateTask() {
        this.saveToLocalStorage();
    }
    removeTask(task: Task): void {
        const index = this.tasks.indexOf(task);
        if (index !== -1) {
            this.tasks.splice(index, 1);

            this.saveToLocalStorage();
        }
        
    }

    private saveToLocalStorage() {
        const tasksJson = JSON.stringify(this.tasks);
        localStorage.setItem('tasks', tasksJson);
    }

    private getFromLocalStorage(): Array<Task> {

        const tasksJson = localStorage.getItem('tasks');

        if (!tasksJson) {
            return new Array<Task>();
        }

        return JSON.parse(tasksJson);
    
}}
