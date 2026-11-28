import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskModel, TaskService } from '../../services/task';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {
  readonly tasks = signal<TaskModel[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  constructor(private taskService: TaskService) {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Không thể tải danh sách công việc.');
        this.loading.set(false);
        console.error(error);
      }
    });
  }

  deleteTask(task: TaskModel): void {
    if (!task.id || !window.confirm(`Bạn có chắc muốn xóa "${task.title}"?`)) {
      return;
    }

    this.taskService.deleteTask(task.id).subscribe({
      next: () => this.loadTasks()
    });
  }
}
