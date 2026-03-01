import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Backend base URL
  private baseUrl = 'http://localhost:8080/auth';

  constructor(private http: HttpClient) {}

  // Register user
  register(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, user);
  }

  // Login user
  login(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, user);
  }
}