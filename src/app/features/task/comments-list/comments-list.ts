import {Component, inject, Input, OnInit, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../../core/auth/services/auth-service';

interface Comment {
  author: string;
  message: string;
  date: string;
}

type CommentsStorage = {
  [taskId: number]: Comment[];
};

@Component({
  selector: 'app-comments-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './comments-list.html',
  styleUrl: './comments-list.css'
})
export class CommentsList implements OnInit {

  @Input({ required: true }) taskId!: number;

  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  comments = signal<Comment[]>([]);

  commentForm = this.fb.nonNullable.group({
    message: ['', Validators.required]
  });

  ngOnInit() {
    this.loadComments();
  }

  isLoggedIn(): boolean {
    return this.authService.currentUser() !== null;
  }

  loadComments() {
    const storage = this.getStorage();
    this.comments.set(storage[this.taskId] ?? []);
  }

  submit() {
    if (this.commentForm.invalid) return;

    const user = this.authService.currentUser();
    if (!user) return;

    const newComment: Comment = {
      author: user.username,
      message: this.commentForm.value.message!,
      date: new Date().toISOString()
    };

    const storage = this.getStorage();
    const taskComments = storage[this.taskId] ?? [];

    storage[this.taskId] = [...taskComments, newComment];
    this.saveStorage(storage);

    this.comments.set(storage[this.taskId]);
    this.commentForm.reset();
  }

  private getStorage(): CommentsStorage {
    const raw = localStorage.getItem('task-comments');
    return raw ? JSON.parse(raw) : {};
  }

  private saveStorage(storage: CommentsStorage) {
    localStorage.setItem('task-comments', JSON.stringify(storage));
  }
}
