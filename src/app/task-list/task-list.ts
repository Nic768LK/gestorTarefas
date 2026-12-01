import { Component } from '@angular/core';
import { TaskFilter } from '../task-filter/task-filter';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task';


@Component({
  imports: [TaskFilter, CommonModule, FormsModule, RouterModule],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {

  constructor(private taskService: TaskService) { }

  tasks: Array<Task> = [];

  newTask = new Task();

  ngOnInit() {
      this.tasks = this.taskService.getTasks();

  }

  addTask() {
    this.taskService.addTask(this.newTask);

    this.newTask = new Task();
  }
  
  removeTask(task: Task) {
    this.taskService.removeTask(task);
  }

  updateTask() {
    this.taskService.updateTask();
  }

  filterTasks(filter: string) {
    if (filter !== '') {
      this.tasks = this.tasks.filter(c => c.name.includes(filter));
    }
    else {
      this.tasks = this.taskService.getTasks();
    }

  }
}import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterModule } from '@angular/router';

