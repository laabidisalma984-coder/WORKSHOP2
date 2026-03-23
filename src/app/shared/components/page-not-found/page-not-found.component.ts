import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container-404">
      <h1>404 - Page Not Found</h1>
      <p>La page que vous recherchez n'existe pas.</p>
      <a routerLink="/tableau-de-bord" class="btn">Retour au tableau de bord</a>
    </div>
  `,
  styles: [`
    .container-404 {
      text-align: center;
      padding: 50px;
    }
    .btn {
      display: inline-block;
      padding: 10px 20px;
      background-color: #3498db;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      margin-top: 20px;
    }
  `]
})
export class PageNotFoundComponent {}
