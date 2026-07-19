import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-page fade-in">
      <div class="dashboard-header">
        <h1>Dashboard</h1>
        <p class="subtitle">Secure session management and resource controls</p>
      </div>

      <div class="dashboard-grid">
        <!-- Profile Overview Card -->
        <div class="glass-card welcome-card">
          <div class="card-icon-wrapper">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </div>
          <h3>Welcome Back, {{ user?.name }}</h3>
          <p class="card-desc">Logged in session is secure and active.</p>
          
          <div class="user-details-list">
            <div class="detail-row">
              <span class="detail-label">Identifier:</span>
              <span class="detail-value">{{ user?._id }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Email:</span>
              <span class="detail-value">{{ user?.email }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Role Privilege:</span>
              <span class="badge" [ngClass]="user?.role === 'Admin' ? 'badge-admin' : 'badge-user'">
                {{ user?.role }}
              </span>
            </div>
          </div>

          <div class="card-actions">
            <a routerLink="/profile" class="btn btn-primary">Edit Profile</a>
          </div>
        </div>

        <!-- Role Permissions Info Card -->
        <div class="glass-card info-card">
          <div class="card-icon-wrapper purple-wrapper">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>
          <h3>System Authorization</h3>
          <p class="card-desc">Here are your active access permissions under the current role:</p>
          
          <ul class="permissions-list">
            <li>
              <span class="bullet success-bullet"></span>
              View, edit, and maintain own user profile credentials.
            </li>
            <li>
              <span class="bullet success-bullet"></span>
              Issue API requests authenticated using HTTP Authorization header interceptors.
            </li>
            <li *ngIf="user?.role === 'Admin'">
              <span class="bullet success-bullet"></span>
              <strong>Admin Only:</strong> Query and search global directory of accounts.
            </li>
            <li *ngIf="user?.role === 'Admin'">
              <span class="bullet success-bullet"></span>
              <strong>Admin Only:</strong> Remove standard/administrative user profiles.
            </li>
            <li *ngIf="user?.role !== 'Admin'">
              <span class="bullet locked-bullet"></span>
              <span class="muted-text">Admin panel, user tables, and deletion actions are restricted.</span>
            </li>
          </ul>

          <div class="card-actions" *ngIf="user?.role === 'Admin'">
            <a routerLink="/admin" class="btn btn-secondary purple-glow-btn">Open User Management</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 1.5rem;
    }
    .dashboard-header {
      margin-bottom: 2.5rem;
      text-align: left;
    }
    .dashboard-header h1 {
      font-size: 2.25rem;
      margin-bottom: 0.5rem;
      font-family: var(--font-display);
      background: linear-gradient(135deg, #fff 0%, #a5b4fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .subtitle {
      color: var(--text-secondary);
      font-size: 1rem;
    }
    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
      gap: 2rem;
    }
    @media (max-width: 600px) {
      .dashboard-grid {
        grid-template-columns: 1fr;
      }
    }
    .card-icon-wrapper {
      width: 48px;
      height: 48px;
      background: rgba(99, 102, 241, 0.1);
      border: 1px solid rgba(99, 102, 241, 0.2);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
      margin-bottom: 1.5rem;
    }
    .purple-wrapper {
      background: rgba(139, 92, 246, 0.1);
      border: 1px solid rgba(139, 92, 246, 0.2);
      color: #a78bfa;
    }
    h3 {
      font-size: 1.35rem;
      margin-bottom: 0.5rem;
    }
    .card-desc {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin-bottom: 1.5rem;
    }
    .user-details-list {
      background: rgba(10, 11, 16, 0.3);
      border: 1px solid var(--border-color);
      border-radius: 10px;
      padding: 1.25rem;
      margin-bottom: 1.75rem;
    }
    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.65rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.04);
      font-size: 0.9rem;
    }
    .detail-row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .detail-row:first-child {
      padding-top: 0;
    }
    .detail-label {
      color: var(--text-secondary);
      font-weight: 500;
    }
    .detail-value {
      font-family: var(--font-sans);
      color: var(--text-primary);
      font-weight: 600;
    }
    .card-actions {
      display: flex;
      gap: 1rem;
    }
    .permissions-list {
      list-style: none;
      text-align: left;
      margin-bottom: 1.75rem;
    }
    .permissions-list li {
      font-size: 0.9rem;
      color: var(--text-primary);
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      margin-bottom: 0.85rem;
      line-height: 1.4;
    }
    .bullet {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      margin-top: 0.5rem;
      flex-shrink: 0;
    }
    .success-bullet {
      background: var(--success);
      box-shadow: 0 0 6px var(--success);
    }
    .locked-bullet {
      background: var(--error);
      box-shadow: 0 0 6px var(--error);
    }
    .muted-text {
      color: var(--text-muted);
    }
    .purple-glow-btn:hover {
      border-color: rgba(139, 92, 246, 0.4);
      box-shadow: 0 0 12px rgba(139, 92, 246, 0.2);
    }
  `]
})
export class DashboardComponent implements OnInit {
  user: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
  }
}
