import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './auth.service';

export interface AdminUsersResponse {
  users: User[];
  totalUsers: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersUrl = 'http://localhost:5000/users';
  private adminUrl = 'http://localhost:5000/admin';

  constructor(private http: HttpClient) {}

  getProfile(): Observable<any> {
    return this.http.get(`${this.usersUrl}/profile`);
  }

  updateProfile(profileData: any): Observable<any> {
    return this.http.put(`${this.usersUrl}/profile`, profileData);
  }

  getAllUsers(page: number = 1, limit: number = 5, search: string = ''): Observable<AdminUsersResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<AdminUsersResponse>(`${this.adminUrl}/users`, { params });
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.adminUrl}/users/${id}`);
  }
}
