import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  correoUsuario = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {

    this.correoUsuario = this.authService.getCorreo();

  }

  logout(): void {

    this.authService.logout();
    this.router.navigate(['/login']);

  }

}