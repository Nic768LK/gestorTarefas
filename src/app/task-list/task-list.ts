import { Component } from '@angular/core';
import { TaskFilter } from '../task-filter/task-filter';

@Component({
  imports: [TaskFilter],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {}
