import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {UsersService} from './users-service';
import {User} from '../../core/auth/interfaces/user';
import {CommonModule} from '@angular/common';
import {ConfirmPopup} from '../../shared/confirm-popup/confirm-popup';

@Component({
  selector: 'app-users-management',
  imports: [CommonModule, ConfirmPopup],
  templateUrl: './users-management.html',
  styleUrl: './users-management.css',
})
export class UsersManagement implements OnInit {
  private usersService: UsersService = inject(UsersService);

  users: WritableSignal<User[]> = signal([]);
  isLoading: WritableSignal<boolean> = signal(true);
  bannedUserIds: WritableSignal<Set<number>> = signal(new Set());
  showConfirmPopup: WritableSignal<boolean> = signal(false);
  userToBan: WritableSignal<User | null> = signal(null);

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.usersService.getAllUsers().subscribe({
      next: (users: User[]) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.isLoading.set(false);
        alert('Erreur lors du chargement des utilisateurs');
      },
    });
  }

  banUser(user: User): void {
    this.userToBan.set(user);
    this.showConfirmPopup.set(true);
  }

  confirmBan(): void {
    const user = this.userToBan();
    if (user) {
      // Add user ID to banned set
      const newBannedSet = new Set(this.bannedUserIds());
      newBannedSet.add(user.id);
      this.bannedUserIds.set(newBannedSet);

      // Show success alert
      alert(`L'utilisateur "${user.username}" a été banni avec succès.`);
    }
    this.showConfirmPopup.set(false);
    this.userToBan.set(null);
  }

  cancelBan(): void {
    this.showConfirmPopup.set(false);
    this.userToBan.set(null);
  }

  isUserBanned(userId: number): boolean {
    return this.bannedUserIds().has(userId);
  }

  getVisibleUsers(): User[] {
    return this.users().filter(user => !this.isUserBanned(user.id));
  }
}
