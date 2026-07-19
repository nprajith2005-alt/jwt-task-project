import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="unauthorized-page fade-in">
      <div class="glass-card error-card">
        <div class="warning-icon-wrapper">
          <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
        </div>
        
        <h2>Access Denied</h2>
        <p class="error-code">Error 403: Forbidden</p>
        <p class="error-desc">
          You do not have the required administrative clearance to access this resource. 
          This event has been logged.
        </p>

        <div class="action-row">
          <a routerLink="/dashboard" class="btn btn-primary">Return to Dashboard</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .unauthorized-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 70px);
      padding: 2rem 1rem;
    }
    .error-card {
      width: 100%;
      max-width: 480px;
      text-align: center;
      border-color: rgba(239, 68, 68, 0.15);
    }
    .warning-icon-wrapper {
      width: 80px;
      height: 80px;
      background: rgba(239, 68, 68, 0.08);
      border: 1px solid rgba(239, 68, 68, 0.2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--error);
      margin: 0 auto 1.5rem auto;
      box-shadow: 0 0 15px rgba(239, 68, 68, 0.1);
    }
    h2 {
      font-size: 1.75rem;
      margin-bottom: 0.25rem;
    }
    .error-code {
      font-family: var(--font-display);
      font-size: 0.85rem;
      color: var(--error);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-weight: 700;
      margin-bottom: 1.25rem;
    }
    .error-desc {
      color: var(--text-secondary);
      font-size: 0.925rem;
      line-height: 1.5;
      margin-bottom: 2rem;
    }
    .action-row {
      display: flex;
      justify-content: center;
    }
  `]
})
export class UnauthorizedComponent {}
