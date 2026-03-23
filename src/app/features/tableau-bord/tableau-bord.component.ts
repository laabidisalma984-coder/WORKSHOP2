import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PatientService } from '../patients/services/patient.service';

@Component({
  selector: 'app-tableau-de-bord',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <h1>Tableau de bord</h1>

      <!-- STATISTIQUES -->
      <div *ngIf="(patientService.statistiques$ | async) as stats" class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">{{ stats?.total }}</div>
          <div class="stat-label">Patients</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ stats?.urgencesRouge }}</div>
          <div class="stat-label">Urgences Rouges</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ stats?.actifs }}</div>
          <div class="stat-label">Actifs</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ stats?.allergies }}</div>
          <div class="stat-label">Avec Allergies</div>
        </div>
      </div>

      <!-- URGENCES -->
      <section class="section">
        <h2>⚠️ Urgences en cours</h2>
        <div *ngIf="(patientService.patientsUrgents$ | async) as urgents">
          <div *ngIf="urgents.length === 0" class="info-box">
            Aucune urgence en cours
          </div>

          <div *ngFor="let patient of urgents" class="urgent-card">
            <div class="urgent-header">
              <strong>{{ patient.prenom }} {{ patient.nom }}</strong>
              <span [ngClass]="'badge-' + patient.niveauUrgence">
                {{ patient.niveauUrgence }}
              </span>
            </div>
            <div class="urgent-details">
              <div>Âge: <strong>{{ patient.dateNaissance | date: 'y' }}</strong></div>
              <div *ngIf="patient.allergies.length > 0">
                ⚠️ Allergies: {{ getAllergiesText(patient) }}
              </div>
              <a [routerLink]="['/patients', patient.id, 'dossier']" class="btn btn-sm btn-primary">
                Accéder dossier
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- ACTIONS RAPIDES -->
      <section class="section">
        <h2>Actions rapides</h2>
        <div class="quick-actions">
          <a routerLink="/patients" class="btn btn-large btn-primary">
            👥 Voir tous les patients
          </a>
          <a routerLink="/patients/nouveau" class="btn btn-large btn-success">
            ➕ Créer un patient
          </a>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .dashboard {
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 8px;
      text-align: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }

    .stat-value {
      font-size: 32px;
      font-weight: bold;
      margin-bottom: 10px;
    }

    .stat-label {
      font-size: 14px;
      opacity: 0.9;
    }

    .section {
      background: white;
      padding: 20px;
      margin-bottom: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .section h2 {
      color: #34495e;
      margin-top: 0;
      margin-bottom: 20px;
    }

    .info-box {
      background-color: #d5f4e6;
      color: #0e6251;
      padding: 15px;
      border-radius: 4px;
    }

    .urgent-card {
      background-color: #fff5f5;
      border-left: 4px solid #e74c3c;
      padding: 15px;
      margin-bottom: 15px;
      border-radius: 4px;
    }

    .urgent-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .urgent-details {
      font-size: 14px;
      color: #555;
    }

    .badge-rouge {
      background-color: #e74c3c;
      color: white;
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 12px;
    }

    .badge-orange {
      background-color: #e67e22;
      color: white;
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 12px;
    }

    .btn {
      padding: 10px 20px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      display: inline-block;
      border: none;
      cursor: pointer;
    }

    .btn-sm {
      padding: 5px 10px;
      font-size: 12px;
    }

    .btn-primary {
      background-color: #3498db;
      color: white;
    }

    .btn-success {
      background-color: #27ae60;
      color: white;
    }

    .btn-large {
      padding: 15px 30px;
      font-size: 16px;
    }

    .quick-actions {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }
  `]
})
export class TableauDeBordComponent implements OnInit {
  constructor(public patientService: PatientService) {}

  ngOnInit(): void {
    // Component initialized
  }

  getAllergiesText(patient: any): string {
    return patient.allergies.map((a: any) => a.substance).join(', ');
  }
}
