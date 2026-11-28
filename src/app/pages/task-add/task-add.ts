import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  selector: 'app-task-add',
  styleUrl: './task-add.css',
  templateUrl: './task-add.html',
})
export class TaskAdd {
  taskForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      dueDate: ['', [Validators.required]],
      status: [false],
      priority: ['medium', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.taskService.addTask(this.taskForm.value).subscribe({
      next: () => this.router.navigate(['/tasks'])
    });
  }
}
