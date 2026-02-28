import { Routes } from '@angular/router';
import { AppComponent } from './app';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskDashboardComponent } from './components/task-dashboard/task-dashboard';


export const routes: Routes = [
  { path: '', component: TaskDashboardComponent },
  { path: 'add', component: TaskFormComponent }
];