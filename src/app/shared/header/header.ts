import {Component, inject} from '@angular/core';
import {AuthService} from '../../core/auth/services/auth-service';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import {Role} from '../../core/auth/interfaces/user';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected authService: AuthService = inject(AuthService);
  private router = inject(Router);
  protected Role = Role;

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
