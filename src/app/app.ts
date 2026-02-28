import { Component } from '@angular/core';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskDashboardComponent } from './components/task-dashboard/task-dashboard';
import { RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ RouterOutlet,
    TaskFormComponent,
    TaskDashboardComponent
  ],
  templateUrl:'./app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}