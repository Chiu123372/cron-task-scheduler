import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-dashboard',
  standalone: true,
  imports: [CommonModule,MatButtonModule],
   templateUrl: './task-dashboard.html',
   styleUrls: ['./task-dashboard.css']
})
export class TaskDashboardComponent {

   constructor(
    public taskService: TaskService,
    private router: Router
  ) {}

  goToAdd() {
    this.router.navigate(['/add']);
  }

  delete(id: number) {
    this.taskService.deleteTask(id);
  }

  toggle(id: number) {
    this.taskService.toggleStatus(id);
  }
}