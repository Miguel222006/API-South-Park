import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated = false;

  // Usuarios de ejemplo (en una app real, esto sería una API)
  private users = [
    { username: 'Miguel', password: '123456' },
    { username: 'southpark', password: 'southpark' }
  ];

  constructor() {
    // Verificar si hay sesión guardada
    const session = localStorage.getItem('isLoggedIn');
    this.isAuthenticated = session === 'true';
  }

  login(username: string, password: string): boolean {
    const user = this.users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      this.isAuthenticated = true;
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', username);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthenticated = false;
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated;
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }
}