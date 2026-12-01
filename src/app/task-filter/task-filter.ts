import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-task-filter',
  styleUrl: './task-filter.css',
  templateUrl: './task-filter.html',
})
export class TaskFilter {

filter: string = '';

@Output() taskFilter = new EventEmitter<string>();

filterTask() {
  this.taskFilter.emit(this.filter);


  }
}
