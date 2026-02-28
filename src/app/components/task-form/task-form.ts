import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { TaskService } from '../../services/task';
import * as cronstrue from 'cronstrue';
import { Router } from '@angular/router';
import { Task } from '../../models/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent {
humanReadable = '';
  taskForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {

    // ✅ Initialize form inside constructor
    this.taskForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      cronExpression: ['', Validators.required]
    });

    this.taskForm.get('cronExpression')?.valueChanges.subscribe(value => {
      try {
        this.humanReadable = cronstrue.toString(value || '');
      } catch {
        this.humanReadable = 'Invalid Cron Expression';
      }
    });
  }

 submit() {

    if (this.taskForm.invalid) return;

    const formValue = this.taskForm.value;

    const newTask: Task = {
      id: Date.now(),
      name: formValue.name ?? '',
      description: formValue.description ?? '',
      cronExpression: formValue.cronExpression ?? '',
      humanReadable: `Runs on: ${formValue.cronExpression}`,
      active: true
    };

    this.taskService.addTask(newTask);

    this.taskForm.reset();

    this.router.navigate(['/']); // go back to dashboard
  }

}