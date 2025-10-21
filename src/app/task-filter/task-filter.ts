import { Component } from '@angular/core';
import { TaskServiceService } from '../app/services/task-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-filter',
  imports: [CommonModule],
  templateUrl: './task-filter.html',
  styleUrl: './task-filter.css'
})
export class TaskFilter {

  currentFilter: "all" | "active" | "completed" = "all";

  constructor(private taskService: TaskServiceService){};

  tasks: any[] = [];

  ngOnInit(){
    this.tasks = this.taskService.getService();
  }

  get filteredTasks(){
    return this.taskService.filteredTasks;
  }

  setFilter(filter: 'all'| 'active' | 'completed'){
    this.taskService.setFilter(filter);
    this.currentFilter = filter;
  }

  get currentlyFilter(){
    return this.currentFilter;
  }

  get totalTasks(){
    return this.taskService.getTotalTask();
  }




}
