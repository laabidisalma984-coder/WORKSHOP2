export type NiveauUrgence = 'vert' | 'jaune' | 'orange' | 'rouge';
export type Sexe = 'M' | 'F';
export type GroupeSanguin = 'O-' | 'O+' | 'A-' | 'A+' | 'B-' | 'B+' | 'AB-' | 'AB+';
export type StatutPatient = 'actif' | 'inactif' | 'decede';

export interface Adresse {
  ligne1: string;
  ligne2?: string;
  codePostal: string;
  ville: string;
  pays: string;
}

export interface Allergie {
  substance: string;
  reaction: string;
  severite: 'legere' | 'moderee' | 'severe' | 'critique';
  dateDeclaration: Date;
}

export interface ConstantesVitales {
  tensionSystolique: number;
  tensionDiastolique: number;
  saturationO2: number;
  frequenceCardiaque: number;
  temperature: number;
  dateReleve: Date;
}

export interface Patient {
  id: string;
  ins: string;  // Identité Nationale de Santé
  nom: string;
  prenom: string;
  dateNaissance: Date;
  sexe: Sexe;
  email?: string;
  telephone: string;
  adresse: Adresse;
  groupeSanguin?: GroupeSanguin;
  medecinTraitantId: string;
  statut: StatutPatient;
  niveauUrgence: NiveauUrgence;
  antecedents: string[];
  allergies: Allergie[];
  traitementEnCours: string[];
  dernieresConstantes?: ConstantesVitales;
  derniereConsultation?: Date;
  dateCreation: Date;
  dateDerniereModification: Date;
}

// FHIR Types
export interface FhirPatient {
  id: string;
  resourceType: string;
  identifier?: Array<{ system: string; value: string }>;
  name?: Array<{ family: string; given: string[] }>;
  birthDate: string;
  gender: 'male' | 'female' | 'other';
  telecom?: Array<{ system: string; value: string }>;
  address?: FhirAdresse[];
}

export interface FhirAdresse {
  use?: string;
  line?: string[];
  city?: string;
  postalCode?: string;
  country?: string;
}

export interface FhirObservation {
  id: string;
  status: string;
  code: any;
  valueQuantity: any;
  effectiveDateTime: string;
}

export interface FhirBundle<T> {
  entry: Array<{ resource: T }>;
}

export interface Consultation {
  id: string;
  patientId: string;
  dateConsultation: Date;
  diagnostic: string;
  observations: string;
  codesCIM10: string[];
}
