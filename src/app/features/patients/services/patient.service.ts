import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, distinctUntilChanged } from 'rxjs/operators';
import { Patient, NiveauUrgence } from '../../../shared/models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private patientsSubject = new BehaviorSubject<Patient[]>([
    // Donnees de test
    {
      id: crypto.randomUUID(),
      ins: '1850612075047',
      nom: 'Dupont',
      prenom: 'Jean',
      dateNaissance: new Date('1960-01-15'),
      sexe: 'M',
      telephone: '0612345678',
      adresse: {
        ligne1: '42 rue de la Paix',
        codePostal: '75001',
        ville: 'Paris',
        pays: 'France'
      },
      groupeSanguin: 'O+',
      medecinTraitantId: 'med-001',
      statut: 'actif',
      niveauUrgence: 'vert',
      antecedents: ['Hypertension', 'Diabète type 2'],
      allergies: [
        {
          substance: 'Pénicilline',
          reaction: 'Rash cutané',
          severite: 'moderee',
          dateDeclaration: new Date()
        }
      ],
      traitementEnCours: ['Lisinopril 10mg', 'Metformine 500mg'],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    },
    {
      id: crypto.randomUUID(),
      ins: '1800215078932',
      nom: 'Martin',
      prenom: 'Sophie',
      dateNaissance: new Date('1985-05-20'),
      sexe: 'F',
      telephone: '0698765432',
      adresse: {
        ligne1: '123 avenue des Champs',
        codePostal: '75008',
        ville: 'Paris',
        pays: 'France'
      },
      groupeSanguin: 'A-',
      medecinTraitantId: 'med-002',
      statut: 'actif',
      niveauUrgence: 'rouge',
      antecedents: ['Asthme'],
      allergies: [],
      traitementEnCours: ['Ventoline'],
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    }
  ]);

  private patientCourantSubject = new BehaviorSubject<Patient | null>(null);
  private chargementSubject = new BehaviorSubject<boolean>(false);

  readonly patients$ = this.patientsSubject.asObservable();
  readonly patientCourant$ = this.patientCourantSubject.asObservable();
  readonly enChargement$ = this.chargementSubject.asObservable();

  readonly patientsUrgents$ = this.patients$.pipe(
    map(pts => pts.filter(p => p.niveauUrgence === 'rouge' || p.niveauUrgence === 'orange')),
    distinctUntilChanged()
  );

  readonly statistiques$ = this.patients$.pipe(
    map(pts => ({
      total: pts.length,
      actifs: pts.filter(p => p.statut === 'actif').length,
      urgencesRouge: pts.filter(p => p.niveauUrgence === 'rouge').length,
      allergies: pts.filter(p => p.allergies.length > 0).length,
    }))
  );

  constructor() {}

  getPatients(): Patient[] {
    return [...this.patientsSubject.getValue()];
  }

  getPatientById(id: string): Patient | undefined {
    return this.patientsSubject.getValue().find(p => p.id === id);
  }

  definirPatientCourant(patient: Patient | null): void {
    this.patientCourantSubject.next(patient);
  }

  ajouterPatient(patient: Omit<Patient, 'id' | 'dateCreation' | 'dateDerniereModification'>): void {
    const nouveau: Patient = {
      ...patient,
      id: crypto.randomUUID(),
      dateCreation: new Date(),
      dateDerniereModification: new Date()
    };
    const current = this.patientsSubject.getValue();
    this.patientsSubject.next([...current, nouveau]);
  }

  mettreAJourPatient(updated: Patient): void {
    const patients = this.patientsSubject.getValue().map(
      p => p.id === updated.id ? { ...updated, dateDerniereModification: new Date() } : p
    );
    this.patientsSubject.next(patients);
    if (this.patientCourantSubject.getValue()?.id === updated.id) {
      this.patientCourantSubject.next(updated);
    }
  }

  modifierNiveauUrgence(id: string, niveau: NiveauUrgence): void {
    const patient = this.getPatientById(id);
    if (patient) this.mettreAJourPatient({ ...patient, niveauUrgence: niveau });
  }

  supprimerPatient(id: string): void {
    const patients = this.patientsSubject.getValue().filter(p => p.id !== id);
    this.patientsSubject.next(patients);
  }
}
