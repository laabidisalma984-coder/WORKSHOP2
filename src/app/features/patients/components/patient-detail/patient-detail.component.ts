import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { AuditService } from '../../../../core/services/audit.service';
import { Patient } from '../../../../shared/models/patient.model';
import { AgePipe } from '../../../../shared/pipes/age.pipe';
import { InsFormatPipe } from '../../../../shared/pipes/ins-format.pipe';
import { SensitiveDataDirective } from '../../../../shared/directives/sensitive-data.directive';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, AgePipe, InsFormatPipe, SensitiveDataDirective],
  template: `
    <div *ngIf="patient; else notFound" class="patient-detail">
      <div class="header">
        <h1>{{ patient.prenom }} {{ patient.nom }}</h1>
        <div class="actions">
          <a [routerLink]="['/patients', patient.id, 'modifier']" class="btn btn-primary">
            Modifier
          </a>
          <a [routerLink]="['/patients', patient.id, 'dossier']" class="btn btn-secondary">
            Voir dossier complet
          </a>
        </div>
      </div>

      <div class="details-grid">
        <!-- IDENTITE -->
        <section class="detail-card">
          <h2>Identité</h2>
          <div class="detail-row">
            <strong>Âge:</strong> {{ patient.dateNaissance | age }} ans
          </div>
          <div class="detail-row">
            <strong>Sexe:</strong> {{ patient.sexe === 'M' ? 'Masculin' : 'Féminin' }}
          </div>
          <div class="detail-row">
            <strong>INS:</strong> 
            <span [appSensitiveData]="true" [attr.data-patient-id]="patient.id">
              {{ patient.ins | insFormat }}
            </span>
          </div>
          <div class="detail-row">
            <strong>Groupe sanguin:</strong> {{ patient.groupeSanguin || 'Non renseigné' }}
          </div>
        </section>

        <!-- COORDONNEES -->
        <section class="detail-card">
          <h2>Coordonnées</h2>
          <div class="detail-row">
            <strong>Téléphone:</strong>
            <span [appSensitiveData]="true" [attr.data-patient-id]="patient.id">
              {{ patient.telephone }}
            </span>
          </div>
          <div *ngIf="patient.email" class="detail-row">
            <strong>Email:</strong>
            <span [appSensitiveData]="true" [attr.data-patient-id]="patient.id">
              {{ patient.email }}
            </span>
          </div>
        </section>

        <!-- ADRESSE -->
        <section class="detail-card">
          <h2>Adresse</h2>
          <div class="detail-row">
            {{ patient.adresse.ligne1 }}<br>
            <span *ngIf="patient.adresse.ligne2">{{ patient.adresse.ligne2 }}<br></span>
            {{ patient.adresse.codePostal }} {{ patient.adresse.ville }}, {{ patient.adresse.pays }}
          </div>
        </section>

        <!-- STATUT MEDICAL -->
        <section class="detail-card">
          <h2>Statut Médical</h2>
          <div class="detail-row">
            <strong>Urgence:</strong>
            <span [ngClass]="'badge-' + patient.niveauUrgence">
              {{ patient.niveauUrgence }}
            </span>
          </div>
          <div class="detail-row">
            <strong>Statut:</strong> {{ patient.statut }}
          </div>
        </section>

        <!-- ANTECEDENTS -->
        <section class="detail-card" *ngIf="patient.antecedents.length > 0">
          <h2>Antécédents</h2>
          <ul>
            <li *ngFor="let antecedent of patient.antecedents">
              {{ antecedent }}
            </li>
          </ul>
        </section>

        <!-- ALLERGIES -->
        <section class="detail-card" *ngIf="patient.allergies.length > 0">
          <h2>Allergies</h2>
          <div *ngFor="let allergie of patient.allergies" class="allergie-item">
            <strong>{{ allergie.substance }}</strong>
            <div>Réaction: {{ allergie.reaction }}</div>
            <div>Sévérité: 
              <span [ngClass]="'severity-' + allergie.severite">
                {{ allergie.severite }}
              </span>
            </div>
          </div>
        </section>

        <!-- TRAITEMENTS -->
        <section class="detail-card" *ngIf="patient.traitementEnCours.length > 0">
          <h2>Traitements en cours</h2>
          <ul>
            <li *ngFor="let traitement of patient.traitementEnCours">
              {{ traitement }}
            </li>
          </ul>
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
    .patient-detail {
      max-width: 1200px;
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

    .actions {
      display: flex;
      gap: 10px;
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

    .btn-primary {
      background-color: #27ae60;
      color: white;
    }

    .btn-secondary {
      background-color: #95a5a6;
      color: white;
    }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .detail-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .detail-card h2 {
      margin-top: 0;
      color: #34495e;
      font-size: 18px;
      border-bottom: 1px solid #ecf0f1;
      padding-bottom: 10px;
    }

    .detail-row {
      margin-bottom: 10px;
      padding: 8px 0;
    }

    strong {
      color: #2c3e50;
    }

    ul {
      list-style: none;
      padding: 0;
    }

    li {
      padding: 8px;
      background-color: #ecf0f1;
      margin-bottom: 5px;
      border-radius: 4px;
    }

    .allergie-item {
      background-color: #fef5f5;
      padding: 10px;
      border-left: 3px solid #e74c3c;
      margin-bottom: 10px;
      border-radius: 4px;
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

    .severity-critique {
      background-color: #e74c3c;
      color: white;
      padding: 3px 8px;
      border-radius: 3px;
      font-size: 12px;
    }

    .severity-severe {
      background-color: #e67e22;
      color: white;
      padding: 3px 8px;
      border-radius: 3px;
      font-size: 12px;
    }

    .severity-moderee {
      background-color: #f39c12;
      color: white;
      padding: 3px 8px;
      border-radius: 3px;
      font-size: 12px;
    }

    .severity-legere {
      background-color: #27ae60;
      color: white;
      padding: 3px 8px;
      border-radius: 3px;
      font-size: 12px;
    }

    .not-found {
      text-align: center;
      padding: 40px;
    }

    [appSensitiveData] {
      cursor: pointer;
      user-select: none;
    }

    .donnee-masquee {
      letter-spacing: 2px;
    }
  `]
})
export class PatientDetailComponent implements OnInit {
  patient?: Patient;

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private auditService: AuditService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id') ?? '';
      this.patient = this.patientService.getPatientById(id);

      if (this.patient) {
        this.auditService.log('CONSULTATION_DOSSIER', id);
        this.patientService.definirPatientCourant(this.patient);
      }
    });
  }
}
