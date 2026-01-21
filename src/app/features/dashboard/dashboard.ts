import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {TaskService} from '../task/services/taskService';
import {Tasks, Status} from '../task/interfaces/tasks';
import {AuthService} from '../../core/auth/services/auth-service';
import {CommonModule} from '@angular/common';
import {Role} from '../../core/auth/interfaces/user';

interface DashboardStats {
  totalTasks: number;
  completedTasks: number;
  myTasks: number;
  completionPercentage: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private taskService: TaskService = inject(TaskService);
  protected authService: AuthService = inject(AuthService);
  protected Role = Role;

  stats: WritableSignal<DashboardStats> = signal({
    totalTasks: 0,
    completedTasks: 0,
    myTasks: 0,
    completionPercentage: 0,
  });

  isLoading: WritableSignal<boolean> = signal(true);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.taskService.getAllTask().subscribe({
      next: (tasks: Tasks[]) => {
        console.log('All tasks received:', tasks);
        const currentUser = this.authService.currentUser();
        // Get current user ID safely
        const currentUserId = currentUser?.sub 
        console.log('Current user:', currentUser);
        console.log('Current user ID:', currentUserId);
        
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.status === Status.DONE).length;
        
        // Filter tasks where the user field (assigned user) matches current user ID
        const myTasks = tasks.filter(task => {
          console.log('Task:', task.id, 'User ID:', task.user?.id, 'Matches:', task.user?.id === currentUserId);
          return task.user?.id === currentUserId;
        }).length;
        const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        console.log('Stats:', { totalTasks, completedTasks, myTasks, completionPercentage });

        this.stats.set({
          totalTasks,
          completedTasks,
          myTasks,
          completionPercentage,
        });

        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading dashboard data:', error);
        this.isLoading.set(false);
      },
    });
  }
}
