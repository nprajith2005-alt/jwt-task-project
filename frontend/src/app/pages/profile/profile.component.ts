import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="profile-page fade-in">
      <div class="profile-header">
        <h1>My Profile</h1>
        <p class="subtitle">Manage account details and password configuration</p>
      </div>

      <div class="profile-layout">
        <!-- Account Info Form Card -->
        <div class="glass-card profile-card">
          <div class="card-title-group">
            <h3>Edit Account Details</h3>
            <p>Update your personal information and email credentials.</p>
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

          <form #profileForm="ngForm" (ngSubmit)="onSubmit(profileForm)" novalidate>
            <div class="form-group">
              <label class="form-label" for="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                [(ngModel)]="profileData.name"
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
                [(ngModel)]="profileData.email"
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

            <hr class="form-divider" />

            <div class="form-group">
              <label class="form-label" for="password">New Password (Leave blank to keep current)</label>
              <input
                type="password"
                id="password"
                name="password"
                [(ngModel)]="profileData.password"
                #passwordInput="ngModel"
                minlength="6"
                class="form-input"
                placeholder="Enter Your Password Here!"
                [ngClass]="{ 'input-error': passwordInput.invalid && (passwordInput.dirty || passwordInput.touched) }"
              />
              <span *ngIf="passwordInput.invalid && (passwordInput.dirty || passwordInput.touched)" class="validation-message">
                Password must be at least 6 characters.
              </span>
            </div>

            <div class="form-actions">
              <button type="submit" [disabled]="profileForm.invalid || isLoading" class="btn btn-primary">
                <span *ngIf="isLoading" class="spinner"></span>
                {{ isLoading ? 'Saving Changes...' : 'Update Profile' }}
              </button>
            </div>
          </form>
        </div>

        <!-- Session Status Side Panel -->
        <div class="glass-card side-card">
          <h4>Account Metadata</h4>
          <p class="meta-desc">Account registration details and authorization flags</p>
          
          <div class="meta-list">
            <div class="meta-row">
              <span class="meta-label">Assigned Role:</span>
              <span class="badge" [ngClass]="userRole === 'Admin' ? 'badge-admin' : 'badge-user'">
                {{ userRole }}
              </span>
            </div>
            <div class="meta-row" *ngIf="createdAt">
              <span class="meta-label">Member Since:</span>
              <span class="meta-val">{{ createdAt | date:'mediumDate' }}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Session Status:</span>
              <span class="meta-val active-status">
                <span class="pulse-indicator"></span> Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 1.5rem;
    }
    .profile-header {
      margin-bottom: 2.5rem;
      text-align: left;
    }
    .profile-header h1 {
      font-size: 2.25rem;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, #fff 0%, #a5b4fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .profile-layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }
    @media (max-width: 900px) {
      .profile-layout {
        grid-template-columns: 1fr;
      }
    }
    .profile-card {
      text-align: left;
    }
    .card-title-group {
      margin-bottom: 2rem;
    }
    .card-title-group h3 {
      font-size: 1.35rem;
      margin-bottom: 0.35rem;
    }
    .card-title-group p {
      color: var(--text-secondary);
      font-size: 0.9rem;
    }
    .form-divider {
      border: 0;
      height: 1px;
      background: var(--border-color);
      margin: 2rem 0;
    }
    .form-actions {
      display: flex;
      justify-content: flex-start;
      margin-top: 2rem;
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
      margin-right: 0.5rem;
      display: inline-block;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .side-card {
      text-align: left;
      align-self: start;
    }
    .side-card h4 {
      font-size: 1.1rem;
      margin-bottom: 0.35rem;
    }
    .meta-desc {
      font-size: 0.825rem;
      color: var(--text-secondary);
      margin-bottom: 1.5rem;
    }
    .meta-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .meta-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.875rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.04);
    }
    .meta-row:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .meta-label {
      color: var(--text-secondary);
      font-weight: 500;
    }
    .meta-val {
      color: var(--text-primary);
      font-weight: 600;
    }
    .active-status {
      color: var(--success);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .pulse-indicator {
      width: 8px;
      height: 8px;
      background: var(--success);
      border-radius: 50%;
      display: inline-block;
      animation: pulse 1.8s infinite;
      box-shadow: 0 0 6px var(--success);
    }
    @keyframes pulse {
      0% { transform: scale(0.9); opacity: 0.7; }
      50% { transform: scale(1.15); opacity: 1; box-shadow: 0 0 10px var(--success); }
      100% { transform: scale(0.9); opacity: 0.7; }
    }
  `]
})
export class ProfileComponent implements OnInit {
  profileData = { name: '', email: '', password: '' };
  userRole = '';
  createdAt = '';
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.userService.getProfile().subscribe({
      next: (profile) => {
        this.profileData.name = profile.name;
        this.profileData.email = profile.email;
        this.profileData.password = '';
        this.userRole = profile.role;
        this.createdAt = profile.createdAt;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to retrieve profile credentials.';
      }
    });
  }

  onSubmit(form: any): void {
    if (form.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const payload: any = {
      name: this.profileData.name,
      email: this.profileData.email
    };
    if (this.profileData.password) {
      payload.password = this.profileData.password;
    }

    this.userService.updateProfile(payload).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Profile updated successfully!';
        
        const storedUserStr = localStorage.getItem('user');
        if (storedUserStr) {
          const userObj = JSON.parse(storedUserStr);
          userObj.name = res.user.name;
          userObj.email = res.user.email;
          localStorage.setItem('user', JSON.stringify(userObj));
          
          this.authService.login({ email: '', password: '' });
          (this.authService as any).currentUserSubject.next(userObj);
        }
        
        this.profileData.password = ''; 
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to save updates.';
      }
    });
  }
}
