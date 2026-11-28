import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap } from 'rxjs';

export interface TaskModel {
  id?: string | number;
  title: string;
  description: string;
  dueDate: string;
  status: boolean;
  priority: 'low' | 'medium' | 'high';
}

@Injectable({ providedIn: 'root' })
export class Task {
  private apiUrl = 'http://localhost:3001/tasks';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<TaskModel[]> {
    return this.http.get<TaskModel[]>(this.apiUrl);
  }

  getTask(id: string): Observable<TaskModel> {
    return this.http.get<TaskModel>(`${this.apiUrl}/${id}`);
  }

  addTask(task: TaskModel): Observable<TaskModel> {
    return this.getTasks().pipe(
      switchMap((tasks) => {
        const nextId = tasks.reduce((maxId, item) => {
          const numericId = Number(item.id);
          return Number.isInteger(numericId) && numericId > maxId ? numericId : maxId;
        }, 0) + 1;

        return this.http.post<TaskModel>(this.apiUrl, {
          ...task,
          id: String(nextId)
        });
      })
    );
  }

  updateTask(id: string, task: TaskModel): Observable<TaskModel> {
    return this.http.put<TaskModel>(`${this.apiUrl}/${id}`, task);
  }

  deleteTask(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

export { Task as TaskService };
