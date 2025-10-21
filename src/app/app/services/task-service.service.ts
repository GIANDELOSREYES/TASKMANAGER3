import { Injectable } from '@angular/core';

export interface Task{
  id: number;
  description: string;
  isCompleted: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {
private service: Task[] = [];
currentFilter: 'all' | 'active' | 'completed'='all';

  getService() {
    return this.service;
  }

  addTask(task: string) {

    const newTask = {
      id: this.service.length+1,
      description: task,
      isCompleted: false,
      createdAt: new Date()
    }

    const exists = this.service.find(t => t.description === task);
    if (!exists){
      this.service.push(newTask);
    }else{
      alert("Error: Task already exists!");
    }
    
  }

  getTotalTask() {
    return this.service.length;
  }

  editTask(id:number, newDescription: string){
    const index = this.service.findIndex(taskObject => taskObject.id === id);
    if(index!=-1){
      this.service[index].description = newDescription;
    }else{
      alert("Error: task does not exist.");
    }
  }

  get filteredTasks(){
    if(this.currentFilter==='active'){
      return this.service.filter(task => !task.isCompleted);
    }else if(this.currentFilter==='completed'){
      return this.service.filter(task => task.isCompleted);
    }else{
      return this.service;
    }

  }

  setFilter(filter: 'all'| 'active' | 'completed'){
    this.currentFilter = filter;
  }


}
