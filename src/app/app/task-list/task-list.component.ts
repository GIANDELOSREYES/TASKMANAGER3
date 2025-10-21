import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskServiceService } from '../services/task-service.service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  tasks: any[] = [];
  isChecked: boolean = false;
  completedTasks: { [task: string]: boolean } = {};
  editTaskId: number | null = null;
  editedDescription: string = '';


  constructor(private taskService: TaskServiceService){}

  ngOnInit(){
    this.tasks = this.taskService.getService();
  }

  addTask(taskInput: string){
    this.taskService.addTask(taskInput)

  }

  deleteTask(task: Task){
    let index = this.tasks.indexOf(task);
    this.tasks.splice(index,1);
    let indexComplete = this.complete.indexOf(task.description);
    this.complete.splice(indexComplete,1);
    delete this.completedTasks[task.description];
  }

  get totalTask(){
    return this.taskService.getTotalTask();
  }

  complete: string[] = [];

  completeTask(task: string, isChecked: boolean){
    this.completedTasks[task] = isChecked;
    const index = this.tasks.findIndex(t => t.description === task)
    this.tasks[index].isCompleted = isChecked;
    if(this.completedTasks[task]){
      if(!this.complete.includes(task)){
        this.complete.push(task);
      }
    }else{
      if(this.complete.includes(task)){
      const index = this.complete.indexOf(task);
      this.complete.splice(index,1);
      }
    }
    
  }

  get totalComplete(){
    return this.complete.length;
  }

  get remainingTask(){
    const remaining = this.tasks.length - this.complete.length;
    return remaining;
  }

  get filteredTask(){
    return this.taskService.filteredTasks;
  }

  startEdit(task:Task){
    this.editTaskId = task.id;
    this.editedDescription = task.description;
  }

  saveEdit(task:Task){
    if(this.editedDescription !== task.description){
      this.taskService.editTask(task.id, this.editedDescription);
    }
    this.editTaskId = null;
  }

}
