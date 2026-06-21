import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject, from, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  private authState = new BehaviorSubject<boolean>(false);
  private userRole = new BehaviorSubject<string | null>(null);
  private currentUser = new BehaviorSubject<any>(null);
  private isReady = new BehaviorSubject<boolean>(false);
  readonly isReady$ = this.isReady.asObservable();

  constructor() {
    this.checkToken();
  }

  async checkToken() {
    const token = await Preferences.get({ key: 'token' });
    const role = await Preferences.get({ key: 'role' });
    const userString = await Preferences.get({ key: 'user_data' });
    
    if (token.value) {
      if (userString.value) {
        try {
          this.currentUser.next(JSON.parse(userString.value));
        } catch (e) {
          console.error('Failed to parse stored user data', e);
        }
      }
      this.userRole.next(role.value);
      this.authState.next(true);
    }

    // Tandai bahwa pengecekan token sudah selesai
    this.isReady.next(true);
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}/login`, credentials).pipe(
      tap(async (res: any) => {
        await Preferences.set({ key: 'token', value: res.token });
        await Preferences.set({ key: 'role', value: res.user.role });
        await Preferences.set({ key: 'user_data', value: JSON.stringify(res.user) });
        
        this.currentUser.next(res.user);
        this.userRole.next(res.user.role);
        this.authState.next(true);
      })
    );
  }

  async logout() {
    await Preferences.clear();
    this.authState.next(false);
    this.userRole.next(null);
    this.currentUser.next(null);
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${environment.apiUrl}/forgot-password`, { email });
  }

  isAuthenticated() {
    return this.authState.asObservable();
  }

  getRole() {
    return this.userRole.asObservable();
  }

  getUser() {
    return this.currentUser.asObservable();
  }

  async updateUserInState(user: any) {
    this.currentUser.next(user);
    await Preferences.set({ key: 'user_data', value: JSON.stringify(user) });
  }

  async getToken() {
    const { value } = await Preferences.get({ key: 'token' });
    return value;
  }
}
