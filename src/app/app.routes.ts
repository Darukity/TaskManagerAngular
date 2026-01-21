import { Routes } from '@angular/router';
import {Register} from './features/auth/register/register';
import {Login} from './features/auth/login/login';
import {TaskList} from './features/task/task-list/task-list';
import {authGuard} from './core/auth/guards/auth-guard';
import {TaskForm} from './features/task/task-form/task-form';
import {Dashboard} from './features/dashboard/dashboard';
import {UsersManagement} from './features/users/users-management';
import {adminGuard} from './core/auth/guards/admin-guard';
import {TaskDetail} from './features/task/task-detail/task-detail';

export const routes: Routes = [
  {path: 'register', component: Register},
  {path: 'login', component: Login},
  {path: 'dashboard', component: Dashboard, canActivate: [authGuard]},
  {path: 'tasks', component: TaskList, canActivate: [authGuard]},
  {path: 'tasks/:id', component: TaskDetail, canActivate: [authGuard]},
  {path: 'create', component: TaskForm, canActivate: [authGuard]},
  {path: 'users', component: UsersManagement, canActivate: [authGuard, adminGuard]},
  {path: 'edit/:id', component: TaskForm, canActivate: [authGuard]},
  {path: '', redirectTo: '/tasks', pathMatch: 'full'},
];
  