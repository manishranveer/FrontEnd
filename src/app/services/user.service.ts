import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { UserData, AuthResponse } from '../models/user-data.model'

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/Users`;

  constructor(private http: HttpClient) {}

  generateUserId(): Observable<UserData> {
    return this.http.get<UserData>(`${this.apiUrl}/create`).pipe(
      catchError(this.handleError)
    );
  }

  getUser(userId: string): Observable<UserData> {
    return this.http.get<UserData>(`${this.apiUrl}/getUser`, {
      params: { userId }
    }).pipe(
      catchError(this.handleError)
    );
  }

  verifyGoogleToken(token: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/google-verify-token`, { token }).pipe(
      catchError(this.handleError)
    );
  }

  updateUser(formData: FormData): Observable<HttpEvent<any>> {
    const req = new HttpRequest('POST', `${this.apiUrl}/updateUser`, formData, {
      reportProgress: true,
      responseType: 'json'
    });
    
    return this.http.request(req).pipe(
      catchError(this.handleError)
    );
  }

  searchUsers(query: string, page: number = 1, limit: number = 10): Observable<UserData[]> {
    return this.http.get<UserData[]>(`${this.apiUrl}/search`, {
      params: { query, page: page.toString(), limit: limit.toString() }
    }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any): Observable<never> {
    console.error('User Service Error:', error);
    return throwError(() => new Error(
      error.error?.message || error.message || 'An unexpected error occurred'
    ));
  }
}