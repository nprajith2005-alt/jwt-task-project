import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-page fade-in">
      <div class="admin-header">
        <h1>User Administration</h1>
        <p class="subtitle">Search, query, and manage account credentials globally</p>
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

      <!-- Controls Panel -->
      <div class="glass-card controls-card">
        <div class="search-form">
          <div class="search-input-wrapper">
            <svg class="search-icon" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              [(ngModel)]="searchQuery"
              (keyup.enter)="onSearch()"
              placeholder="Search users by name or email..."
              class="form-input search-input"
            />
          </div>
          <button (click)="onSearch()" class="btn btn-primary">Search</button>
          <button (click)="onReset()" class="btn btn-secondary">Reset</button>
        </div>
      </div>

      <!-- Users Table -->
      <div class="table-outer-wrapper">
        <div *ngIf="isLoading" class="table-loading-overlay">
          <span class="spinner large-spinner"></span>
        </div>

        <div class="table-container">
          <table class="custom-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created Date</th>
                <th style="text-align: right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let u of users" [ngClass]="{ 'self-row': u._id === currentAdminId }">
                <td class="id-cell">{{ u._id }}</td>
                <td>
                  <div class="name-wrapper">
                    <strong>{{ u.name }}</strong>
                    <span *ngIf="u._id === currentAdminId" class="self-tag">(You)</span>
                  </div>
                </td>
                <td>{{ u.email }}</td>
                <td>
                  <span class="badge" [ngClass]="u.role === 'Admin' ? 'badge-admin' : 'badge-user'">
                    {{ u.role }}
                  </span>
                </td>
                <td>{{ u.createdAt | date:'mediumDate' }}</td>
                <td style="text-align: right;">
                  <button
                    *ngIf="u._id !== currentAdminId"
                    (click)="confirmDelete(u)"
                    class="btn btn-danger btn-sm delete-btn"
                  >
                    Delete
                  </button>
                  <span *ngIf="u._id === currentAdminId" class="action-disabled-text">
                    N/A
                  </span>
                </td>
              </tr>
              <tr *ngIf="users.length === 0 && !isLoading">
                <td colspan="6" class="no-records-row">
                  No user profiles found matching the query.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Pagination Footer -->
      <div class="pagination-footer" *ngIf="totalPages > 1">
        <span class="page-count">
          Showing page <strong>{{ currentPage }}</strong> of {{ totalPages }} ({{ totalUsers }} users total)
        </span>
        <div class="page-buttons">
          <button
            [disabled]="currentPage === 1"
            (click)="changePage(currentPage - 1)"
            class="btn btn-secondary btn-sm"
          >
            Prev
          </button>
          
          <button
            *ngFor="let pageNum of pageNumbers"
            (click)="changePage(pageNum)"
            class="btn btn-sm"
            [ngClass]="currentPage === pageNum ? 'btn-primary' : 'btn-secondary'"
          >
            {{ pageNum }}
          </button>

          <button
            [disabled]="currentPage === totalPages"
            (click)="changePage(currentPage + 1)"
            class="btn btn-secondary btn-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>

    <!-- Confirm Modal Overlay -->
    <div class="modal-overlay" *ngIf="showConfirmModal">
      <div class="glass-card modal-card fade-in">
        <h3>Delete User</h3>
        <p class="modal-warning">
          Are you sure you want to permanently delete <strong>{{ selectedUser?.name }}</strong> ({{ selectedUser?.email }})?
        </p>
        <p class="modal-danger-text">This action cannot be undone.</p>
        <div class="modal-actions">
          <button (click)="cancelDelete()" class="btn btn-secondary">Cancel</button>
          <button (click)="executeDelete()" class="btn btn-danger">Confirm Delete</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 1.5rem;
    }
    .admin-header {
      margin-bottom: 2.5rem;
      text-align: left;
    }
    .admin-header h1 {
      font-size: 2.25rem;
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, #fff 0%, #c084fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .controls-card {
      padding: 1.5rem !important;
      margin-bottom: 2rem;
    }
    .search-form {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    .search-input-wrapper {
      position: relative;
      flex-grow: 1;
    }
    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-secondary);
      pointer-events: none;
    }
    .search-input {
      padding-left: 2.75rem !important;
    }
    .table-outer-wrapper {
      position: relative;
      border-radius: 12px;
    }
    .table-loading-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(10, 11, 16, 0.6);
      backdrop-filter: blur(4px);
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
    }
    .spinner {
      width: 1.5rem;
      height: 1.5rem;
      border: 3px solid rgba(255, 255, 255, 0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    .large-spinner {
      width: 3rem;
      height: 3rem;
      border-width: 4px;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .id-cell {
      font-family: monospace;
      font-size: 0.85rem;
      color: var(--text-muted);
    }
    .name-wrapper {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .self-tag {
      font-size: 0.75rem;
      color: #c084fc;
      font-weight: 600;
    }
    .self-row td {
      background: rgba(192, 132, 252, 0.03);
    }
    .no-records-row {
      text-align: center;
      padding: 3rem !important;
      color: var(--text-secondary);
      font-style: italic;
    }
    .action-disabled-text {
      color: var(--text-muted);
      font-size: 0.85rem;
      font-weight: 500;
      padding-right: 0.5rem;
    }
    .pagination-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1.5rem;
      font-size: 0.9rem;
    }
    .page-count {
      color: var(--text-secondary);
    }
    .page-count strong {
      color: var(--text-primary);
    }
    .page-buttons {
      display: flex;
      gap: 0.35rem;
      align-items: center;
    }
    /* Confirm Modal */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.7);
      backdrop-filter: blur(6px);
      z-index: 2000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .modal-card {
      width: 100%;
      max-width: 450px;
      text-align: left;
      border-color: rgba(239, 68, 68, 0.2);
    }
    .modal-card h3 {
      font-size: 1.35rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }
    .modal-warning {
      color: var(--text-secondary);
      font-size: 0.95rem;
      margin-bottom: 0.5rem;
      line-height: 1.4;
    }
    .modal-danger-text {
      color: var(--error);
      font-weight: 600;
      font-size: 0.85rem;
      margin-bottom: 1.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }
  `]
})
export class AdminComponent implements OnInit {
  users: User[] = [];
  currentPage = 1;
  totalPages = 1;
  totalUsers = 0;
  limit = 5;
  searchQuery = '';
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  currentAdminId = '';

  showConfirmModal = false;
  selectedUser: User | null = null;

  constructor(
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const adminUser = this.authService.currentUserValue;
    if (adminUser) {
      this.currentAdminId = adminUser._id;
    }
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userService
      .getAllUsers(this.currentPage, this.limit, this.searchQuery)
      .subscribe({
        next: (res) => {
          this.isLoading = false;
          this.users = res.users;
          this.totalPages = res.totalPages;
          this.totalUsers = res.totalUsers;
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Failed to query users directory.';
        }
      });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.fetchUsers();
  }

  onReset(): void {
    this.searchQuery = '';
    this.currentPage = 1;
    this.fetchUsers();
  }

  changePage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.fetchUsers();
  }

  get pageNumbers(): number[] {
    const pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  confirmDelete(user: User): void {
    this.selectedUser = user;
    this.showConfirmModal = true;
  }

  cancelDelete(): void {
    this.selectedUser = null;
    this.showConfirmModal = false;
  }

  executeDelete(): void {
    if (!this.selectedUser) return;

    const deleteId = this.selectedUser._id;
    const deleteName = this.selectedUser.name;
    this.showConfirmModal = false;
    this.selectedUser = null;

    this.userService.deleteUser(deleteId).subscribe({
      next: (res) => {
        this.successMessage = `User "${deleteName}" was successfully removed.`;
        if (this.users.length === 1 && this.currentPage > 1) {
          this.currentPage--;
        }
        this.fetchUsers();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to remove user account.';
      }
    });
  }
}
