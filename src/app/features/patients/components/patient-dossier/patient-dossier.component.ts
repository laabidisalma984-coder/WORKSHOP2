import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../../../shared/models/patient.model';

@Component({
  selector: 'app-patient-dossier',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div *ngIf="patient; else notFound" class="dossier-container">
      <div class="header">
        <h1>Dossier Médical - {{ patient.prenom }} {{ patient.nom }}</h1>
        <a [routerLink]="['/patients', patient.id]" class="btn btn-secondary">
          ← Retour détails patient
        </a>
      </div>

      <div class="tabs">
        <button 
          *ngFor="let tab of tabs"
          (click)="ongletActif = tab"
          [class.active]="ongletActif === tab"
          class="tab-button">
          {{ tab }}
        </button>
      </div>

      <div class="dossier-content">
        <!-- CONSULTATIONS -->
        <section *ngIf="ongletActif === 'Consultations'" class="section">
          <h2>Historique des consultations</h2>
          <p>{{ patient.derniereConsultation ? ('Dernière le ' + (patient.derniereConsultation | date:'dd/MM/yyyy')) : 'Aucune consultation enregistrée' }}</p>
        </section>

        <!-- CONSTANTES VITALES -->
        <section *ngIf="ongletActif === 'Constantes'" class="section">
          <h2>Constantes vitales</h2>
          <div *ngIf="patient.dernieresConstantes; else noVitals" class="vitals">
            <div class="vital-item">
              <strong>Tension:</strong> {{ patient.dernieresConstantes.tensionSystolique }}/{{ patient.dernieresConstantes.tensionDiastolique }} mmHg
            </div>
            <div class="vital-item">
              <strong>Sat O2:</strong> {{ patient.dernieresConstantes.saturationO2 }} %
            </div>
            <div class="vital-item">
              <strong>FC:</strong> {{ patient.dernieresConstantes.frequenceCardiaque }} bpm
            </div>
            <div class="vital-item">
              <strong>Température:</strong> {{ patient.dernieresConstantes.temperature }} °C
            </div>
          </div>
          <ng-template #noVitals>
            <p class="info">Aucune constante vitale enregistrée</p>
          </ng-template>
        </section>

        <!-- DIAGNOSTICS -->
        <section *ngIf="ongletActif === 'Diagnostics'" class="section">
          <h2>Diagnostics (CIM-10)</h2>
          <p class="info">Module en développement</p>
        </section>

        <!-- ORDONNANCES -->
        <section *ngIf="ongletActif === 'Ordonnances'" class="section">
          <h2>Ordonnances</h2>
          <p class="info">Module en développement</p>
        </section>

        <!-- DOCUMENTS -->
        <section *ngIf="ongletActif === 'Documents'" class="section">
          <h2>Documents médicaux</h2>
          <p class="info">Module en développement</p>
        </section>
      </div>
    </div>

    <ng-template #notFound>
      <div class="not-found">
        <p>Patient non trouvé</p>
        <a routerLink="/patients" class="btn btn-secondary">Retour à la liste</a>
      </div>
    </ng-template>
  `,
  styles: [`
    .dossier-container {
      max-width: 1000px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #ecf0f1;
    }

    h1 {
      color: #2c3e50;
      margin: 0;
    }

    .tabs {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      border-bottom: 1px solid #bdc3c7;
      flex-wrap: wrap;
    }

    .tab-button {
      padding: 12px 20px;
      border: none;
      background: none;
      cursor: pointer;
      font-weight: 500;
      color: #7f8c8d;
      border-bottom: 3px solid transparent;
      transition: all 0.3s;
    }

    .tab-button:hover {
      color: #3498db;
    }

    .tab-button.active {
      color: #3498db;
      border-bottom-color: #3498db;
    }

    .dossier-content {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .secction h2 {
      color: #34495e;
      margin-top: 0;
    }

    .vital-item {
      padding: 10px;
      background-color: #f5f5f5;
      margin-bottom: 8px;
      border-left: 3px solid #3498db;
    }

    .info {
      color: #7f8c8d;
      font-style: italic;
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

    .btn-secondary {
      background-color: #95a5a6;
      color: white;
    }

    .not-found {
      text-align: center;
      padding: 40px;
    }
  `]
})
export class PatientDossierComponent implements OnInit {
  patient?: Patient;
  ongletActif = 'Consultations';
  tabs = ['Consultations', 'Constantes', 'Diagnostics', 'Ordonnances', 'Documents'];

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id') ?? '';
      this.patient = this.patientService.getPatientById(id);
    });
  }
}
