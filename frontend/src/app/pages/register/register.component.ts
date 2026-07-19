import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page fade-in">
      <div class="glass-card auth-card">
        <div class="auth-header">
          <h2>Create Account</h2>
          <p>Register a new secure credential profile</p>
        </div>

        <div *ngIf="errorMessage" class="alert alert-danger">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
          </svg>
          {{ errorMessage }}
        </div>

        <div *ngIf="successMessage" class="alert alert-success">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          {{ successMessage }}
        </div>

        <form #registerForm="ngForm" (ngSubmit)="onSubmit(registerForm)" novalidate>
          <div class="form-group">
            <label class="form-label" for="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              [(ngModel)]="user.name"
              #nameInput="ngModel"
              required
              class="form-input"
              placeholder="Enter Your Name Here!"
              [ngClass]="{ 'input-error': nameInput.invalid && (nameInput.dirty || nameInput.touched) }"
            />
            <span *ngIf="nameInput.invalid && (nameInput.dirty || nameInput.touched)" class="validation-message">
              Full name is required.
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              [(ngModel)]="user.email"
              #emailInput="ngModel"
              required
              pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$"
              class="form-input"
              placeholder="Enter Your Mail Here!"
              [ngClass]="{ 'input-error': emailInput.invalid && (emailInput.dirty || emailInput.touched) }"
            />
            <span *ngIf="emailInput.invalid && (emailInput.dirty || emailInput.touched)" class="validation-message">
              Please enter a valid email address.
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="password">Password (min 6 characters)</label>
            <input
              type="password"
              id="password"
              name="password"
              [(ngModel)]="user.password"
              #passwordInput="ngModel"
              required
              minlength="6"
              class="form-input"
              placeholder="Enter Your Password Here!"
              [ngClass]="{ 'input-error': passwordInput.invalid && (passwordInput.dirty || passwordInput.touched) }"
            />
            <span *ngIf="passwordInput.invalid && (passwordInput.dirty || passwordInput.touched)" class="validation-message">
              Password must be at least 6 characters.
            </span>
          </div>

          <div class="form-group">
            <label class="form-label" for="role">Role Permission</label>
            <select
              id="role"
              name="role"
              [(ngModel)]="user.role"
              class="form-select"
            >
              <option value="User">User (Standard Access)</option>
              <option value="Admin">Admin (Full Access)</option>
            </select>
          </div>

          <button type="submit" [disabled]="registerForm.invalid || isLoading" class="btn btn-primary btn-block">
            <span *ngIf="isLoading" class="spinner"></span>
            {{ isLoading ? 'Creating Account...' : 'Register' }}
          </button>
        </form>

        <div class="auth-footer">
          <p>Already have an account? <a routerLink="/login">Sign in here</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 70px);
      padding: 2rem 1rem;
    }
    .auth-card {
      width: 100%;
      max-width: 450px;
      text-align: center;
    }
    .auth-header {
      margin-bottom: 2rem;
    }
    .auth-header h2 {
      font-size: 1.85rem;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, #fff 0%, var(--text-secondary) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .auth-header p {
      color: var(--text-secondary);
      font-size: 0.925rem;
    }
    .btn-block {
      width: 100%;
      margin-top: 1rem;
      display: flex;
      gap: 0.5rem;
    }
    .auth-footer {
      margin-top: 2rem;
      font-size: 0.9rem;
      color: var(--text-secondary);
    }
    .auth-footer a {
      color: var(--primary);
      text-decoration: none;
      font-weight: 500;
    }
    .auth-footer a:hover {
      text-decoration: underline;
    }
    .input-error {
      border-color: var(--error) !important;
    }
    .validation-message {
      font-size: 0.75rem;
      color: var(--error);
      margin-top: 0.25rem;
      display: block;
    }
    .spinner {
      width: 1rem;
      height: 1rem;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class RegisterComponent implements OnInit {
  user = { name: '', email: '', password: '', role: 'User' };
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(form: any): void {
    if (form.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.register(this.user).subscribe({
      next: (res) => {
        this.successMessage = 'Registration successful! Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error occurred during registration.';
      }
    });
  }
}
