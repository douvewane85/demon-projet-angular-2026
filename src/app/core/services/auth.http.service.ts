import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { IAuthService } from './auth.service.interface';
import { LoginRequest, LoginResponse, UserLogin } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class AuthHttpService implements IAuthService {
  private readonly API_URL = `${environment.apiUrl}/auth`;
  private readonly STORAGE_KEY = 'user_auth';
  private readonly TOKEN_KEY = 'auth_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';

  // BehaviorSubject pour gérer l'état de l'utilisateur
  private currentUserSubject = new BehaviorSubject<UserLogin | null>(this.getCurrentUser());
  public currentUser$ = this.currentUserSubject.asObservable();

  // BehaviorSubject pour gérer l'état d'authentification
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.isAuthenticatedSync());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): LoginResponse | null {
    let response: LoginResponse | null = null;
    
    this.http
      .post<LoginResponse>(`${this.API_URL}/login`, credentials)
      .pipe(
        tap((res: LoginResponse) => {
          this.storeUserData(res);
          this.currentUserSubject.next(res.user);
          this.isAuthenticatedSubject.next(true);
          response = res;
        })
      )
      .subscribe({
        error: (err) => {
          console.error('Erreur lors de la connexion:', err);
          response = null;
        }
      });
    
    return response;
  }

  logout(): void {
    this.http.post(`${this.API_URL}/logout`, {}).subscribe({
      next: () => {
        this.clearUserData();
        this.currentUserSubject.next(null);
        this.isAuthenticatedSubject.next(false);
      },
      error: (err) => {
        console.error('Erreur lors de la déconnexion:', err);
        // Nettoyer les données même en cas d'erreur
        this.clearUserData();
        this.currentUserSubject.next(null);
        this.isAuthenticatedSubject.next(false);
      }
    });
  }

  getCurrentUser(): UserLogin | null {
    const userData = localStorage.getItem(this.STORAGE_KEY);
    return userData ? JSON.parse(userData) : null;
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSync();
  }

  private isAuthenticatedSync(): boolean {
    const token = localStorage.getItem(this.TOKEN_KEY);
    return !!token;
  }

  refreshToken(): LoginResponse | null {
    const refreshToken = localStorage.getItem(this.REFRESH_TOKEN_KEY);
    
    if (!refreshToken) {
      console.error('Refresh token non disponible');
      return null;
    }

    let response: LoginResponse | null = null;

    this.http
      .post<LoginResponse>(`${this.API_URL}/refresh`, { refreshToken })
      .pipe(
        tap((res: LoginResponse) => {
          this.storeUserData(res);
          this.currentUserSubject.next(res.user);
          response = res;
        })
      )
      .subscribe({
        error: (err) => {
          console.error('Erreur lors du refresh du token:', err);
          this.logout();
          response = null;
        }
      });

    return response;
  }

  private storeUserData(response: LoginResponse): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(response.user));
    localStorage.setItem(this.TOKEN_KEY, response.token);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, response.refreshToken);
  }

  private clearUserData(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }
}