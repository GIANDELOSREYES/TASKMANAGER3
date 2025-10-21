import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskServiceService } from '../services/task-service.service';

@Component({
  selector: 'app-task-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
  task: string = '';

  constructor(private taskService: TaskServiceService){}

  addTask(taskInput: string){
    this.taskService.addTask(taskInput)
  }

  get totalTask(){
    return this.taskService.getTotalTask();
  }

}
