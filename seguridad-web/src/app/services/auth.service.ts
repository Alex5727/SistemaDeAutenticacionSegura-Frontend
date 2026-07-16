import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

          login(correo: string, password: string): boolean {

        if (correo === 'admin@gmail.com' && password === '12345') {

          const token = 'UDYahDKKiLAU_0uRqPY5MDEpF0t5dJk2J-GFHrNc_Qk';

          localStorage.setItem('token', token);
          localStorage.setItem('correo', correo);

          return true;
        }

        return false;
      }

      getCorreo(): string {
        return localStorage.getItem('correo') || '';
      }

      logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('correo');
      }

  isAuthenticated():boolean{

    return !!localStorage.getItem("token");

  }



}