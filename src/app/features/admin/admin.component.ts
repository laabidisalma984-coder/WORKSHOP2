import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-container">
      <h1>Administration</h1>

      <div class="admin-sections">
        <section class="admin-card">
          <h2>Gestion des utilisateurs</h2>
          <p>Module de gestion des comptes utilisateurs et des rôles.</p>
          <button class="btn btn-primary">Accéder</button>
        </section>

        <section class="admin-card">
          <h2>Journalisation d'accès</h2>
          <p>Logs d'audit complet pour la conformité RGPD/HDS</p>
          <button class="btn btn-primary">Accéder</button>
        </section>

        <section class="admin-card">
          <h2>Configuration système</h2>
          <p>Paramètres généraux et configuration de l'application</p>
          <button class="btn btn-primary">Accéder</button>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .admin-container {
      max-width: 1000px;
      margin: 0 auto;
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .admin-sections {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .admin-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .admin-card h2 {
      color: #34495e;
      margin-top: 0;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
    }

    .btn-primary {
      background-color: #3498db;
      color: white;
    }

    .btn-primary:hover {
      background-color: #2980b9;
    }
  `]
})
export class AdminComponent {}
