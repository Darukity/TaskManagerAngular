import {Component, DestroyRef, inject, Input, OnInit, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink} from '@angular/router';
import {TaskService} from '../services/taskService';
import {Tasks, Status} from '../interfaces/tasks';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {TaskStatusPipe} from '../pipe/task-status-pipe';
import {CommentsList} from '../comments-list/comments-list';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    TaskStatusPipe,
    CommentsList
  ],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail implements OnInit {

  @Input() id!: number;

  private taskService = inject(TaskService);
  private destroyRef = inject(DestroyRef);

  taskSignal = signal<Tasks | null>(null);

  ngOnInit() {
    this.loadTask();
  }

  loadTask() {
    if (!this.id) return;

    this.taskService.getTaskById(this.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: task => this.taskSignal.set(task),
        error: () => {
          console.error('Tâche introuvable');
          this.taskSignal.set(null);
        }
      });
  }

  getStatusColor(status: Status | undefined) {
    switch (status) {
      case Status.PENDING: return 'bg-red-100 text-red-800';
      case Status.IN_PROGRESS: return 'bg-amber-100 text-amber-800';
      case Status.DONE: return 'bg-green-100 text-green-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  }
}
