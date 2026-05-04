import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User, UsersResponse, UserForm } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private BASE = 'https://reqres.in/api';

  login(email: string, password: string): Observable<{ token: string }> {
    return this.http
      .post<{ token: string }>(`${this.BASE}/login`, { email, password })
      .pipe(tap(res => localStorage.setItem('token', res.token)));
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUsers(page: number): Observable<UsersResponse> {
    return this.http.get<UsersResponse>(`${this.BASE}/users?page=${page}`);
  }

  getUserById(id: number): Observable<{ data: User }> {
    return this.http.get<{ data: User }>(`${this.BASE}/users/${id}`);
  }

  createUser(body: UserForm): Observable<any> {
    return this.http.post(`${this.BASE}/users`, body);
  }

  updateUser(id: number, body: UserForm): Observable<any> {
    return this.http.put(`${this.BASE}/users/${id}`, body);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.BASE}/users/${id}`);
  }
}