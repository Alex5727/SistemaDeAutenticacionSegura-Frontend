import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
 login(correo: string, password: string): boolean {

    if (correo === 'admin@test.com' && password === '12345678') {

      const token = 'TOKEN_DE_EJEMPLO';

      localStorage.setItem('token', token);

      return true;
    }

    return false;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
  }

}