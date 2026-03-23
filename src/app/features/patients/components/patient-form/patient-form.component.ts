import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { AuditService } from '../../../../core/services/audit.service';
import { Patient } from '../../../../shared/models/patient.model';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  template: `
    <div class="form-container">
      <h1>{{ modeEdition ? 'Modifier le patient' : 'Nouveau patient' }}</h1>

      <form [formGroup]="patientForm" (ngSubmit)="onSoumettre()" class="patient-form">

        <!-- IDENTITE SECTION -->
        <fieldset class="form-section">
          <legend>Identité</legend>

          <div class="form-row">
            <div class="form-group">
              <label>Nom *</label>
              <input 
                formControlName="nom" 
                type="text" 
                placeholder="Nom de famille"
                class="form-control">
              <div *ngIf="patientForm.get('nom')?.invalid && patientForm.get('nom')?.touched" class="error">
                <span *ngIf="patientForm.get('nom')?.errors?.['required']">Le nom est obligatoire</span>
                <span *ngIf="patientForm.get('nom')?.errors?.['minlength']">Min 2 caractères</span>
              </div>
            </div>

            <div class="form-group">
              <label>Prénom *</label>
              <input 
                formControlName="prenom" 
                type="text" 
                placeholder="Prénom"
                class="form-control">
              <div *ngIf="patientForm.get('prenom')?.invalid && patientForm.get('prenom')?.touched" class="error">
                Prénom requis
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>INS (Identité Nationale de Santé) *</label>
              <input 
                formControlName="ins" 
                type="text" 
                placeholder="1850612075047"
                class="form-control">
              <div *ngIf="patientForm.get('ins')?.invalid && patientForm.get('ins')?.touched" class="error">
                <span *ngIf="patientForm.get('ins')?.errors?.['required']">L'INS est obligatoire</span>
                <span *ngIf="patientForm.get('ins')?.errors?.['pattern']">Format invalide (13 chiffres)</span>
              </div>
            </div>

            <div class="form-group">
              <label>Date de naissance *</label>
              <input 
                formControlName="dateNaissance" 
                type="date"
                class="form-control">
              <div *ngIf="patientForm.get('dateNaissance')?.invalid && patientForm.get('dateNaissance')?.touched" class="error">
                Date requise
              </div>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Sexe *</label>
              <select formControlName="sexe" class="form-control">
                <option value="">Sélectionner</option>
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
              </select>
            </div>

            <div class="form-group">
              <label>Groupe sanguin</label>
              <select formControlName="groupeSanguin" class="form-control">
                <option value="">Sélectionner</option>
                <option value="O-">O-</option>
                <option value="O+">O+</option>
                <option value="A-">A-</option>
                <option value="A+">A+</option>
                <option value="B-">B-</option>
                <option value="B+">B+</option>
                <option value="AB-">AB-</option>
                <option value="AB+">AB+</option>
              </select>
            </div>
          </div>
        </fieldset>

        <!-- COORDONNEES SECTION -->
        <fieldset class="form-section">
          <legend>Coordonnées</legend>

          <div class="form-row">
            <div class="form-group">
              <label>Téléphone *</label>
              <input 
                formControlName="telephone" 
                type="tel" 
                placeholder="06 12 34 56 78"
                class="form-control">
              <div *ngIf="patientForm.get('telephone')?.invalid && patientForm.get('telephone')?.touched" class="error">
                Téléphone invalide
              </div>
            </div>

            <div class="form-group">
              <label>Email</label>
              <input 
                formControlName="email" 
                type="email" 
                placeholder="patient@example.com"
                class="form-control">
              <div *ngIf="patientForm.get('email')?.invalid && patientForm.get('email')?.touched" class="error">
                Email invalide
              </div>
            </div>
          </div>
        </fieldset>

        <!-- ADRESSE SECTION -->
        <fieldset class="form-section" formGroupName="adresse">
          <legend>Adresse</legend>

          <div class="form-group">
            <label>Rue *</label>
            <input 
              formControlName="ligne1" 
              type="text" 
              placeholder="Numéro et nom de rue"
              class="form-control">
          </div>

          <div class="form-group">
            <label>Complément d'adresse</label>
            <input 
              formControlName="ligne2" 
              type="text" 
              placeholder="Appartement, étage..."
              class="form-control">
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Code postal *</label>
              <input 
                formControlName="codePostal" 
                type="text" 
                placeholder="75001"
                class="form-control">
            </div>

            <div class="form-group">
              <label>Ville *</label>
              <input 
                formControlName="ville" 
                type="text" 
                placeholder="Paris"
                class="form-control">
            </div>

            <div class="form-group">
              <label>Pays *</label>
              <input 
                formControlName="pays" 
                type="text" 
                value="France"
                class="form-control">
            </div>
          </div>
        </fieldset>

        <!-- ANTECEDENTS SECTION -->
        <fieldset class="form-section">
          <legend>Antécédents médicaux</legend>
          <div formArrayName="antecedents">
            <div *ngFor="let atcd of antecedents.controls; let i = index" class="array-item">
              <input 
                [formControlName]="i" 
                type="text" 
                placeholder="Ex: Diabète type 2, HTA"
                class="form-control">
              <button type="button" (click)="antecedents.removeAt(i)" class="btn btn-danger">✕</button>
            </div>
          </div>
          <button type="button" (click)="ajouterAntecedent()" class="btn btn-secondary">
            + Ajouter un antécédent
          </button>
        </fieldset>

        <!-- ALLERGIES SECTION -->
        <fieldset class="form-section">
          <legend>Allergies</legend>
          <div formArrayName="allergies">
            <div *ngFor="let alergie of allergies.controls; let i = index" [formGroupName]="i" class="allergies-block">
              <div class="form-row">
                <div class="form-group">
                  <label>Substance *</label>
                  <input 
                    formControlName="substance" 
                    type="text" 
                    placeholder="Pénicilline, Arachides..."
                    class="form-control">
                </div>

                <div class="form-group">
                  <label>Réaction *</label>
                  <input 
                    formControlName="reaction" 
                    type="text" 
                    placeholder="Rash, Œdème..."
                    class="form-control">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Sévérité *</label>
                  <select formControlName="severite" class="form-control">
                    <option value="legere">Légère</option>
                    <option value="moderee">Modérée</option>
                    <option value="severe">Sévère</option>
                    <option value="critique">Critique</option>
                  </select>
                </div>

                <div class="form-group">
                  <button type="button" (click)="allergies.removeAt(i)" class="btn btn-danger">
                    Supprimer cette allergie
                  </button>
                </div>
              </div>
            </div>
          </div>
          <button type="button" (click)="ajouterAllergie()" class="btn btn-secondary">
            + Ajouter une allergie
          </button>
        </fieldset>

        <!-- ACTIONS -->
        <div class="form-actions">
          <button type="submit" [disabled]="patientForm.invalid" class="btn btn-primary">
            {{ modeEdition ? 'Enregistrer les modifications' : 'Créer le patient' }}
          </button>
          <a routerLink="/patients" class="btn btn-secondary">Annuler</a>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    h1 {
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .form-section {
      border: 1px solid #ecf0f1;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 4px;
    }

    legend {
      font-weight: 600;
      color: #34495e;
      padding: 0 10px;
      font-size: 16px;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 15px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    label {
      margin-bottom: 8px;
      font-weight: 500;
      color: #2c3e50;
    }

    .form-control {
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

    .array-item {
      display: flex;
      gap: 10px;
      margin-bottom: 10px;
    }

    .array-item .form-control {
      flex: 1;
    }

    .allergies-block {
      border-left: 3px solid #e74c3c;
      padding-left: 15px;
      padding-bottom: 15px;
      margin-bottom: 15px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      display: inline-block;
      text-decoration: none;
    }

    .btn-primary {
      background-color: #27ae60;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #229954;
    }

    .btn-secondary {
      background-color: #95a5a6;
      color: white;
    }

    .btn-danger {
      background-color: #e74c3c;
      color: white;
      padding: 8px 15px;
      font-size: 12px;
    }

    .btn-danger:hover {
      background-color: #c0392b;
    }

    .btn:disabled {
      background-color: #bdc3c7;
      cursor: not-allowed;
    }

    .form-actions {
      display: flex;
      gap: 10px;
      margin-top: 30px;
      justify-content: flex-end;
    }
  `]
})
export class PatientFormComponent implements OnInit {
  patientForm!: FormGroup;
  modeEdition = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private patientService: PatientService,
    private auditService: AuditService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const patientExistant = id ? this.patientService.getPatientById(id) : null;
    this.modeEdition = !!patientExistant;

    this.patientForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[a-zA-ZÀ-ÿ\s\-']+$/)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      dateNaissance: [null, [Validators.required, this.validateurDatePassee]],
      sexe: ['', Validators.required],
      ins: ['', [Validators.required, Validators.pattern(/^[12][0-9]{12}$/)]],
      telephone: ['', [Validators.required, Validators.pattern(/^0[1-9](\s?\d{2}){4}$/)]],
      email: ['', Validators.email],
      groupeSanguin: [''],
      medecinTraitantId: ['', Validators.required],
      adresse: this.fb.group({
        ligne1: ['', Validators.required],
        ligne2: [''],
        codePostal: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
        ville: ['', Validators.required],
        pays: ['France', Validators.required],
      }),
      antecedents: this.fb.array([]),
      allergies: this.fb.array([]),
    });

    if (patientExistant) {
      this.patientForm.patchValue(patientExistant);
      patientExistant.antecedents.forEach((a: string) => this.ajouterAntecedent(a));
      patientExistant.allergies.forEach((a: any) => this.ajouterAllergie(a));
    }
  }

  get antecedents(): FormArray {
    return this.patientForm.get('antecedents') as FormArray;
  }

  get allergies(): FormArray {
    return this.patientForm.get('allergies') as FormArray;
  }

  ajouterAntecedent(valeur = ''): void {
    this.antecedents.push(this.fb.control(valeur, Validators.required));
  }

  ajouterAllergie(allergie: any = {}): void {
    this.allergies.push(this.fb.group({
      substance: [allergie.substance || '', Validators.required],
      reaction: [allergie.reaction || '', Validators.required],
      severite: [allergie.severite || 'moderee', Validators.required],
      dateDeclaration: [allergie.dateDeclaration || new Date(), Validators.required],
    }));
  }

  validateurDatePassee = (ctrl: AbstractControl) => {
    return new Date(ctrl.value) < new Date() ? null : { dateAvenir: true };
  }

  onSoumettre(): void {
    if (this.patientForm.valid) {
      const patient = this.patientForm.value;
      if (this.modeEdition) {
        const id = this.route.snapshot.paramMap.get('id') ?? '';
        this.patientService.mettreAJourPatient({ ...patient, id });
        this.auditService.log('MODIFICATION_PATIENT', id);
      } else {
        this.patientService.ajouterPatient(patient);
        this.auditService.log('MODIFICATION_PATIENT');
      }
      this.router.navigate(['/patients']);
    } else {
      this.patientForm.markAllAsTouched();
    }
  }
}
