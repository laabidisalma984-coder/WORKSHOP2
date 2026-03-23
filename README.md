# SGP Medical - Système de Gestion des Patients

Application Angular moderne pour la gestion des dossiers patients avec conformité RGPD/HDS.

## 📋 Vue d'ensemble

SGP Medical est une application web construite avec **Angular 17+** démontrant les meilleures pratiques de développement pour les applications médicales :

- ✅ **Data Binding** (Interpolation, Property Binding, Event Binding, Two-Way Binding)
- ✅ **Directives** (Structurelles et d'Attribut)
- ✅ **Pipes personnalisés** (Âge, INS, CIM-10)
- ✅ **Services** avec gestion d'état (PatientService, AuditService)
- ✅ **Formulaires réactifs** (Patient, Consultations)
- ✅ **Routage avancé** avec protections et layout
- ✅ **Authentification et contrôle d'accès** (RBAC)
- ✅ **Journalisation d'accès** (RGPD/HDS)
- ✅ **Sécurité** (Intercepteurs, Guards, Données sensibles masquées)

## 🚀 Installation

### Prérequis
- Node.js 18+ et npm
- Angular CLI 17+

### Setup
```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm start

# L'app sera accessible à http://localhost:4200
```

### Build pour la production
```bash
npm run build
```

## 📁 Structure du projet

```
src/app/
├── core/                           # Services centralisés et guards
│   ├── services/
│   │   ├── auth.service.ts         # Authentification
│   │   ├── audit.service.ts        # Journalisation RGPD
│   │   └── patient.service.ts      # Gestion des patients
│   ├── guards/
│   │   ├── auth.guard.ts           # Protection des routes
│   │   └── role.guard.ts           # Contrôle d'accès par rôle
│   └── interceptors/
│       └── auth.interceptor.ts     # Injection du JWT

├── shared/                         # Composants partagés
│   ├── components/
│   │   ├── navigation/             # Barre de navigation
│   │   └── page-not-found/         # Erreur 404
│   ├── pipes/
│   │   ├── age.pipe.ts             # Calcul de l'âge
│   │   ├── ins-format.pipe.ts      # Formatage INS
│   │   └── cim10.pipe.ts           # Codes médicaux
│   ├── directives/
│   │   └── sensitive-data.directive.ts  # Masquage des données sensibles
│   └── models/
│       └── patient.model.ts        # Types TypeScript

├── features/
│   ├── auth/
│   │   └── connexion.component.ts  # Connexion utilisateur
│   ├── patients/
│   │   ├── components/
│   │   │   ├── patient-list/       # Liste des patients
│   │   │   ├── patient-form/       # Création/édition
│   │   │   ├── patient-detail/     # Détails patient
│   │   │   └── patient-dossier/    # Dossier médical complet
│   │   └── services/
│   │       └── patient.service.ts
│   ├── tableau-bord/               # Dashboard avec statistiques
│   └── admin/                      # Panel d'administration

├── app.component.ts                # Composant racine
├── app.routes.ts                   # Configuration du routage
└── main.ts                         # Point d'entrée
```

## 🎯 Fonctionnalités principales

### 1. **Gestion des Patients**
- Liste avec filtrage
- Création/édition de patients (formulaires réactifs)
- Détails patients complets
- Dossier médical avec historique

### 2. **Data Binding - Tous les types**
```html
<!-- Interpolation -->
<h1>{{ patient.prenom }} {{ patient.nom }}</h1>

<!-- Property Binding -->
<img [src]="patient.photoUrl" [alt]="patient.nom">
<button [disabled]="!peutModifier">Modifier</button>

<!-- Event Binding -->
<button (click)="ajouterAllergie()">+ Allergie</button>

<!-- Two-Way Binding -->
<input [(ngModel)]="consultation.diagnostic">
```

### 3. **Directives**
```html
<!-- Structurelles -->
<section *ngIf="patient.allergies.length > 0">...</section>
<div *ngFor="let patient of patients">{{ patient.nom }}</div>
<span [ngSwitch]="patient.niveauUrgence">
  <ng-container *ngSwitchCase="'rouge'">URGENT</ng-container>
</span>

<!-- Attribut -->
<td [ngClass]="{'alerte-critique': patient.niveauUrgence === 'rouge'}">
<div [ngStyle]="{'color': getCouleur(patient.urgence)}">
```

### 4. **Pipes personnalisés**
```html
<!-- Age -->
{{ patient.dateNaissance | age }} ans

<!-- INS formaté -->
{{ patient.ins | insFormat }}

<!-- Code CIM-10 -->
<li *ngFor="let code of patient.codesCIM10">{{ code | cim10 }}</li>
```

### 5. **Services avec RxJS**
```typescript
// PatientService avec BehaviorSubject
patients$ = this.patientsSubject.asObservable();

patientsUrgents$ = this.patients$.pipe(
  map(pts => pts.filter(p => p.niveauUrgence === 'rouge')),
  distinctUntilChanged()
);

// Dans les templates
<div *ngFor="let patient of (patients$ | async)"></div>
```

### 6. **Formulaires Réactifs**
```typescript
patientForm = this.fb.group({
  nom: ['', [Validators.required, Validators.minLength(2)]],
  ins: ['', [Validators.required, Validators.pattern(/^[12][0-9]{12}$/)]],
  adresse: this.fb.group({
    ligne1: ['', Validators.required],
    codePostal: ['', Validators.pattern(/^\d{5}$/)]
  }),
  antecedents: this.fb.array([]),
  allergies: this.fb.array([])
});
```

### 7. **Routage avec Guards**
```typescript
const routes: Routes = [
  { path: 'patients', component: PatientListComponent },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard, roleGuard],
    data: { rolesRequis: ['admin'] }
  }
];
```

### 8. **Authentification & Sécurité**
```typescript
// Auth Guard
if (auth.estConnecte()) return true;
router.navigate(['/connexion']);

// Directive pour masquer les données sensibles
<span [appSensitiveData]="true" [attr.data-patient-id]="patient.id">
  {{ patient.ins }}
</span>

// Intercepteur JWT
const reqAvecToken = token
  ? req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    })
  : req;
```

### 9. **Journalisation RGPD/HDS**
```typescript
// Chaque accès au dossier est enregistré
this.auditService.log('CONSULTATION_DOSSIER', patientId);
this.auditService.log('MODIFICATION_PATIENT', patientId);
this.auditService.log('VIEW_SENSITIVE', patientId);
```

## 🔐 Rôles et Permissions

- **Admin**: Accès complet à l'administration
- **Médecin**: Gestion des patients, consultations, ordonnances
- **Infirmier**: Lecture et mise à jour des constantes vitales
- **Patient**: Accès limité à son propre dossier

## 📊 Module 4: Templates & Liaison de Données

Démontre les 4 types de liaisons de données Angular :

| Type | Syntaxe | Direction | Exemple |
|------|---------|-----------|---------|
| Interpolation | `{{ expr }}` | TS → HTML | `{{ patient.nom }}` |
| Property Binding | `[prop]="expr"` | TS → HTML | `[disabled]="!consent"` |
| Event Binding | `(event)="fn()"` | HTML → TS | `(click)="save()"` |
| Two-Way | `[(ngModel)]="prop"` | Bidirectionnel | `[(ngModel)]="diagnostic"` |

## 📋 Module 5: Directives Intégrées & Personnalisées

### Directives Structurelles
- `*ngIf` - Affichage conditionnel
- `*ngFor` - Itération sur listes
- `*ngSwitch` - Sélection multiple

### Directives d'Attribut
- `[ngClass]` - Classes CSS dynamiques
- `[ngStyle]` - Styles dynamiques
- `SensitiveDataDirective` - Masquage de données sensibles

## 🔧 Module 6: Services & Injection de Dépendances

Les services centralisent :
- **PatientService**: État des patients (BehaviorSubject)
- **AuthService**: Gestion de l'authentification
- **AuditService**: Journalisation obligatoire

## 🛣️ Module 7: Routage

Routes principales :
- `/tableau-de-bord` - Dashboard
- `/patients` - Liste des patients
- `/patients/nouveau` - Créer patient
- `/patients/:id` - Détails patient
- `/patients/:id/dossier` - Dossier médical
- `/admin` - Panel admin (protégé)

## 📝 Module 8: Formulaires Réactifs

- Validation personnalisée (dates passées, patterns INS)
- FormArray pour antécédents et allergies
- Groupes imbriqués (adresse)
- Messages d'erreur contextuels

## 🌐 Module 9: HTTP & FHIR (À venir)

Structure prête pour l'intégration FHIR :
```typescript
// Exemple d'intégration future
getConstantesVitales(patientId: string): Observable<ConstantesVitales[]> {
  const params = new HttpParams()
    .set('patient', patientId)
    .set('category', 'vital-signs');
  return this.http.get<FhirBundle>(...);
}
```

## 📚 Bonnes Pratiques Implémentées

✅ **Sécurité**
- Données sensibles masquées
- HTTPS obligatoire (en production)
- JWT pour l'authentification
- Journalisation d'accès RGPD

✅ **Performance**
- OnPush change detection sur composants recevant @Input
- trackBy sur *ngFor
- Lazy loading des modules

✅ **Architecture**
- Composants légers (logique dans les services)
- Réutilisabilité via shared components
- SOLID principles

✅ **RxJS**
- Pas de subscribe manuel (async pipe)
- takeUntilDestroyed() pour les abonnements
- Opérateurs: map, filter, distinctUntilChanged

✅ **TypeScript**
- Types stricts (strict mode)
- Interfaces pour les modèles
- Énumérations pour les constantes

## 🧪 Tests & Démonstration

La démo inclut :
- 2 patients de test dans PatientService
- Authentification simulée (Admin connecté par défaut)
- Données d'exemple pour consultations, allergies, antécédents

## 📖 Documentation & Ressources

- [Angular Documentation](https://angular.dev)
- [HL7 FHIR R4](https://hl7.org/fhir/R4)
- [CNIL - Guide Développeur RGPD](https://cnil.fr/guides)
- [eANS - API Sante.fr](https://esante.gouv.fr)

## 🤝 Contribution

Ce projet est un exemple pédagogique du cours "Angular 101 - Applications Médicales".

## 📄 Licence

Copyright © 2024 - Angular Medical Educational Project
