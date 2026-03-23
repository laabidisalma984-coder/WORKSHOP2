import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../../../shared/models/patient.model';
import { AgePipe } from '../../../../shared/pipes/age.pipe';
import { InsFormatPipe } from '../../../../shared/pipes/ins-format.pipe';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AgePipe, InsFormatPipe],
  template: `
    <div class="patients-container">
      <div class="header">
        <h1>Liste des Patients</h1>
        <a routerLink="/patients/nouveau" class="btn btn-primary">+ Nouveau Patient</a>
      </div>

      <div *ngIf="(patientService.patients$ | async) as patients; else loading" class="patients-list">
        <div *ngIf="patients.length === 0" class="no-data">
          Aucun patient enregistré
        </div>

        <table *ngIf="patients.length > 0" class="table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Age</th>
              <th>INS</th>
              <th>Urgence</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let patient of patients">
              <td>{{ patient.nom }}</td>
              <td>{{ patient.prenom }}</td>
              <td>{{ patient.dateNaissance | age }} ans</td>
              <td>{{ patient.ins | insFormat }}</td>
              <td>
                <span [ngClass]="'badge-' + patient.niveauUrgence">
                  {{ patient.niveauUrgence }}
                </span>
              </td>
              <td>{{ patient.statut }}</td>
              <td>
                <a [routerLink]="['/patients', patient.id]" class="btn btn-sm btn-info">
                  Détails
                </a>
                <a [routerLink]="['/patients', patient.id, 'dossier']" class="btn btn-sm btn-secondary">
                  Dossier
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ng-template #loading>
        <div class="loading">Chargement...</div>
      </ng-template>
    </div>
  `,
  styles: [`
    .patients-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    .btn {
      padding: 10px 20px;
      border-radius: 4px;
      text-decoration: none;
      font-weight: 500;
      display: inline-block;
    }

    .btn-primary {
      background-color: #27ae60;
      color: white;
    }

    .btn-info {
      background-color: #3498db;
      color: white;
      font-size: 12px;
      padding: 5px 10px;
    }

    .btn-secondary {
      background-color: #95a5a6;
      color: white;
      font-size: 12px;
      padding: 5px 10px;
      margin-left: 5px;
    }

    .table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .table th {
      background-color: #34495e;
      color: white;
      padding: 15px;
      text-align: left;
      font-weight: 600;
    }

    .table td {
      padding: 15px;
      border-bottom: 1px solid #ecf0f1;
    }

    .table tr:hover {
      background-color: #f5f5f5;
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

    .badge-jaune {
      background-color: #f39c12;
      color: white;
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 12px;
    }

    .badge-vert {
      background-color: #27ae60;
      color: white;
      padding: 5px 10px;
      border-radius: 20px;
      font-size: 12px;
    }

    .no-data {
      text-align: center;
      padding: 40px;
      color: #7f8c8d;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #3498db;
    }
  `]
})
export class PatientListComponent implements OnInit {
  constructor(public patientService: PatientService) {}

  ngOnInit(): void {
    // Component initialized
  }

  trackByPatientId(index: number, patient: Patient): string {
    return patient.id;
  }
}
