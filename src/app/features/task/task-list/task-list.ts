import {Component, DestroyRef, inject, OnInit, signal} from '@angular/core';
import {RouterLink} from '@angular/router';
import {TaskService} from '../services/taskService';
import {Status, Tasks} from '../interfaces/tasks';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {TaskStatusPipe} from '../pipe/task-status-pipe';
import { DatePipe } from '@angular/common';
import {ConfirmPopup} from '../../../shared/confirm-popup/confirm-popup';

@Component({
  selector: 'app-task-list',
  imports: [
    RouterLink,
    TaskStatusPipe,
    DatePipe,
    ConfirmPopup
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  private taskService: TaskService = inject(TaskService)
  private destroyRef = inject(DestroyRef);

  tasks = signal<Tasks[]>([])
  showConfirmPopup = signal(false);
  taskToDelete = signal<Tasks | null>(null);
  selectedFilter = signal<'ALL' | 'PENDING' | 'IN_PROGRESS' | 'DONE'>('ALL');

  ngOnInit() {
    this.getTasks()
  }

  getTasks () {
    this.taskService.getAllTask()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (tasks: Tasks[]) => this.tasks.set(tasks),
        error: () => console.log('error')
      })
  }

  filteredTasks(): Tasks[] {
    const filter = this.selectedFilter();
    const tasks = this.tasks();

    if (filter === 'ALL') {
      return tasks;
    }

    if (filter === 'PENDING') {
      return tasks.filter(task => task.status === Status.PENDING);
    }

    if (filter === 'IN_PROGRESS') {
      return tasks.filter(task => task.status === Status.IN_PROGRESS);
    }

    if (filter === 'DONE') {
      return tasks.filter(task => task.status === Status.DONE);
    }

    return tasks;
  }

  setFilter(filter: 'ALL' | 'PENDING' | 'IN_PROGRESS' | 'DONE'): void {
    this.selectedFilter.set(filter);
  }

  deleteTask(task: Tasks): void {
    this.taskToDelete.set(task);
    this.showConfirmPopup.set(true);
  }

  confirmDelete(): void {
    const task = this.taskToDelete();

    if (!task) return;

    this.taskService.deleteTask(task.id)
      .subscribe(() => {
        this.getTasks();
        this.showConfirmPopup.set(false);
        this.taskToDelete.set(null);
      });
  }

  cancelDelete(): void {
    this.showConfirmPopup.set(false);
    this.taskToDelete.set(null);
  }

  startTask (task: Tasks) {
    this.taskService.updateTask( task.id, {...task, status: Status.IN_PROGRESS})
      .subscribe({
        next: () => this.getTasks(),
        error: () => console.log('error')
      })
  }

  markAsDone (task: Tasks) {
    this.taskService.updateTask( task.id, {...task, status: Status.DONE})
      .subscribe({
        next: () => this.getTasks(),
        error: () => console.log('error')
      })
  }

  isDone(task: Tasks): boolean {
    return task.status === Status.DONE;
  }

  getStatusColor (status: Status | undefined) {
    switch (status) {
      case Status.PENDING: return 'bg-red-100 text-red-800'
      case Status.IN_PROGRESS: return 'bg-amber-100 text-amber-800'
      case Status.DONE: return 'bg-green-100 text-green-800'
      default: return 'bg-red-100 text-red-800'
    }
  }

}
