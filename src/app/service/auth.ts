import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.everrest.educata.dev/auth';

  signUp(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/sign_up`, userData);
  }

  verifyEmail(emailData: { email: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/verify_email`, emailData);
  }

  signIn(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/sign_in`, credentials);
  }

 getProfile(token: string): Observable<any> {
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
  return this.http.get('https://api.everrest.educata.dev/auth', { headers });
}

updateProfile(token: string, updatedData: any): Observable<any> {
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });
  return this.http.patch('https://api.everrest.educata.dev/auth/update', updatedData, { headers });
}

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
