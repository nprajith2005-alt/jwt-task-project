import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <a routerLink="/" class="nav-logo">
          <span class="logo-dot"></span>
          SafeLogin
        </a>
        
        <div class="nav-links">
          <ng-container *ngIf="currentUser; else guestLinks">
            <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">Dashboard</a>
            <a routerLink="/profile" routerLinkActive="active" class="nav-link">Profile</a>
            <a *ngIf="isAdmin" routerLink="/admin" routerLinkActive="active" class="nav-link admin-indicator">Admin Panel</a>
            
            <div class="nav-user-info">
              <span class="user-greeting">
                Hi, <strong>{{ currentUser.name }}</strong>
              </span>
              <span class="badge" [ngClass]="currentUser.role === 'Admin' ? 'badge-admin' : 'badge-user'">
                {{ currentUser.role }}
              </span>
            </div>
            
            <button (click)="onLogout()" class="btn btn-secondary btn-sm logout-btn">
              Logout
            </button>
          </ng-container>
          
          <ng-template #guestLinks>
            <a routerLink="/login" routerLinkActive="active" class="nav-link">Login</a>
            <a routerLink="/register" class="btn btn-primary btn-sm register-btn">Register</a>
          </ng-template>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: rgba(10, 11, 16, 0.75);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      position: sticky;
      top: 0;
      z-index: 1000;
      padding: 0.85rem 0;
    }
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .nav-logo {
      font-family: var(--font-display);
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--text-primary);
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      letter-spacing: -0.01em;
    }
    .logo-dot {
      width: 8px;
      height: 8px;
      background: var(--primary);
      border-radius: 50%;
      box-shadow: 0 0 10px var(--primary);
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    .nav-link {
      font-family: var(--font-display);
      font-size: 0.925rem;
      font-weight: 500;
      color: var(--text-secondary);
      text-decoration: none;
      transition: color 0.2s ease;
      position: relative;
      padding: 0.25rem 0;
    }
    .nav-link:hover {
      color: var(--text-primary);
    }
    .nav-link.active {
      color: var(--primary);
    }
    .nav-link.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--primary);
      border-radius: 999px;
      box-shadow: 0 0 8px var(--primary);
    }
    .nav-user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.04);
      padding: 0.35rem 0.75rem;
      border-radius: 30px;
    }
    .user-greeting {
      font-size: 0.85rem;
      color: var(--text-secondary);
    }
    .user-greeting strong {
      color: var(--text-primary);
    }
    .admin-indicator {
      color: #a78bfa !important;
    }
    .admin-indicator.active::after {
      background: #a78bfa !important;
      box-shadow: 0 0 8px #a78bfa !important;
    }
    .logout-btn {
      margin-left: 0.5rem;
    }
    .register-btn {
      padding: 0.5rem 1.25rem;
    }
  `]
})
export class NavbarComponent {
  currentUser: User | null = null;

  constructor(private authService: AuthService, private router: Router) {
    this.authService.currentUser$.subscribe((user) => {
      this.currentUser = user;
    });
  }

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
