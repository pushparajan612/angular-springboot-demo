import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { User } from '../model/user.model';

// Interface for user (avoid "any")
// export interface User {
//   username: string;
//   email?: string;
//   password?: string;
// }

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/users'; 
  private loginUrl = 'http://localhost:8080/api/auth'; 
  private checkUserUrl = 'http://localhost:8080/api/users'; 
  constructor(private http: HttpClient) {}

  // Register new user
  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, user, { withCredentials: true })
      .pipe(catchError(this.handleError));
  }

  // Login existing user
  login(credentials: { username: string; password: string }): Observable<string> {
    return this.http.post(`${this.loginUrl}/login`, credentials, {
        withCredentials: true, 
        responseType: 'text'  // backend returns plain text
      })
      .pipe(catchError(this.handleError));
  }

  checkUserExist(): Observable<boolean> {
  return this.http.get<boolean>(`${this.checkUserUrl}/userExist`,{ withCredentials: true });
}

  // Logout
  logout(): Observable<void> {
    return this.http.post<void>(`${this.loginUrl}/logout`, {}, { withCredentials: true })
      .pipe(catchError(this.handleError));
  }

  getCurrentUser(): Observable<User> {
  return this.http.get<User>(`${this.apiUrl}/currentUser`, { withCredentials: true })
    .pipe(catchError(this.handleError));
}

  // Handle backend errors
  private handleError(error: HttpErrorResponse) {
    console.error('AuthService error:', error);
    return throwError(() => error);
  }
}


