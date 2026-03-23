import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <div class="connexion-container">
      <div class="connexion-card">
        <h1>Connexion - SGP Medical</h1>
        <form [formGroup]="formulaire" (ngSubmit)="onSoumettre()">
          <div class="form-group">
            <label>Email</label>
            <input 
              type="email" 
              formControlName="email" 
              placeholder="exemple@sante.fr"
              class="form-control">
            <div *ngIf="formulaire.get('email')?.invalid && formulaire.get('email')?.touched" class="error">
              Email invalide
            </div>
          </div>

          <div class="form-group">
            <label>Mot de passe</label>
            <input 
              type="password" 
              formControlName="motDePasse" 
              placeholder="••••••••"
              class="form-control">
            <div *ngIf="formulaire.get('motDePasse')?.invalid && formulaire.get('motDePasse')?.touched" class="error">
              Le mot de passe est requis
            </div>
          </div>

          <button type="submit" [disabled]="formulaire.invalid" class="btn-connexion">
            Connexion
          </button>
        </form>

        <p class="demo-info">
          Demo: email&#64;example.com / motdepasse
        </p>
      </div>
    </div>
  `,
  styles: [`
    .connexion-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .connexion-card {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      width: 100%;
      max-width: 400px;
    }

    h1 {
      text-align: center;
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #2c3e50;
    }

    .form-control {
      width: 100%;
      padding: 10px;
      border: 1px solid #bdc3c7;
      border-radius: 4px;
      font-size: 14px;
    }

    .form-control:focus {
      outline: none;
      border-color: #3498db;
      box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
    }

    .error {
      color: #e74c3c;
      font-size: 12px;
      margin-top: 5px;
    }

    .btn-connexion {
      width: 100%;
      padding: 12px;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.3s;
    }

    .btn-connexion:hover:not(:disabled) {
      background-color: #2980b9;
    }

    .btn-connexion:disabled {
      background-color: #bdc3c7;
      cursor: not-allowed;
    }

    .demo-info {
      text-align: center;
      margin-top: 20px;
      font-size: 12px;
      color: #7f8c8d;
    }
  `]
})
export class ConnexionComponent {
  formulaire: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.formulaire = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', Validators.required]
    });
  }

  onSoumettre(): void {
    if (this.formulaire.valid) {
      this.authService.connexion(
        this.formulaire.value.email,
        this.formulaire.value.motDePasse
      ).subscribe(() => {
        this.router.navigate(['/tableau-de-bord']);
      });
    }
  }
}
