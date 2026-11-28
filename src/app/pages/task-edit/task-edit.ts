import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  selector: 'app-task-edit',
  styleUrl: './task-edit.css',
  templateUrl: './task-edit.html',
})
export class TaskEdit {
  taskForm: FormGroup;
  taskId = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required]],
      description: ['', [Validators.required]],
      dueDate: ['', [Validators.required]],
      status: [false],
      priority: ['medium', [Validators.required]]
    });

    this.taskId = this.route.snapshot.paramMap.get('id') ?? '';
    if (this.taskId) {
      this.taskService.getTask(this.taskId).subscribe({
        next: (task) => this.taskForm.patchValue(task)
      });
    }
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.taskService.updateTask(this.taskId, this.taskForm.value).subscribe({
      next: () => this.router.navigate(['/tasks'])
    });
  }
}
