import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="nav-medical">
      <div class="logo">SGP Medical</div>
      <div class="nav-links">
        <a routerLink="/tableau-de-bord" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
          📊 Tableau de bord
        </a>
        <a routerLink="/patients" routerLinkActive="active">
          👥 Patients
        </a>
        <a *ngIf="isAdmin" routerLink="/admin" routerLinkActive="active">
          ⚙️ Administration
        </a>
      </div>
      <div class="user-info">
        <span>{{ (utilisateur$ | async)?.prenom }} {{ (utilisateur$ | async)?.nom }}</span>
        <button (click)="deconnecter()" class="btn-logout">Déconnexion</button>
      </div>
    </nav>
  `,
  styles: [`
    .nav-medical {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 20px;
      background-color: #2c3e50;
      color: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .logo {
      font-size: 20px;
      font-weight: bold;
      color: #3498db;
    }

    .nav-links {
      display: flex;
      gap: 20px;
    }

    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 8px 15px;
      border-radius: 4px;
      transition: background-color 0.3s;
    }

    .nav-links a:hover,
    .nav-links a.active {
      background-color: #3498db;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .btn-logout {
      background-color: #e74c3c;
      color: white;
      border: none;
      padding: 8px 15px;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.3s;
    }

    .btn-logout:hover {
      background-color: #c0392b;
    }
  `]
})
export class NavigationComponent {
  utilisateur$ = this.authService.utilisateur$;

  get isAdmin(): boolean {
    return this.authService.getRole() === 'admin';
  }

  constructor(private authService: AuthService) {}

  deconnecter(): void {
    this.authService.deconnecter();
  }
}
