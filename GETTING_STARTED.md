# 🚀 Guide de Démarrage - SGP Medical

## Projet Complet : Angular Medical Application

Ce projet implémente **tous les modules du cours Angular 101 - Santé Numérique** :
- Module 4: Templates & Liaison de Données
- Module 5: Directives Intégrées & Personnalisées
- Module 6: Services & Injection de Dépendances
- Module 7: Routage Angular
- Module 8: Formulaires Réactifs
- Module 9: HTTP Client & FHIR (structure prête)
- Module 10: Bonnes Pratiques & Sécurité

## ✅ Installation Rapide

### 1. Prérequis
```bash
# Check Node.js version (18+ requis)
node --version

# Check npm version
npm --version
```

### 2. Installation des dépendances
```bash
cd "c:\Users\SALMA\OneDrive\Desktop\PROJET ANG 2"
npm install
```

### 3. Lancer l'application
```bash
npm start
```

L'app sera disponible à: **http://localhost:4200**

### 4. Connexion par défaut
- **Email**: any@example.com
- **Mot de passe**: n'importe quel
- **Rôle**: Admin (par défaut)

---

## 📂 Structure des fichiers créés

### Core - Services & Sécurité
```
src/app/core/
├── services/
│   ├── auth.service.ts ..................... Authentification & tokens JWT
│   ├── audit.service.ts .................... Journalisation RGPD/HDS
│   └── patient.service.ts .................. Gestion d'état avec BehaviorSubject
├── guards/
│   ├── auth.guard.ts ....................... Protection des routes
│   └── role.guard.ts ....................... Contrôle d'accès RBAC
└── interceptors/
    └── auth.interceptor.ts ................. Injection du JWT sur les requêtes
```

### Shared - Composants réutilisables
```
src/app/shared/
├── components/
│   ├── navigation/ ......................... Barre de navigation avec menu
│   └── page-not-found/ ..................... Page erreur 404
├── pipes/
│   ├── age.pipe.ts ......................... Calcul d'âge à partir date naissance
│   ├── ins-format.pipe.ts .................. Formatage de l'INS (Identité Nationale Santé)
│   └── cim10.pipe.ts ....................... Décryptage codes médicaux CIM-10
├── directives/
│   └── sensitive-data.directive.ts ......... Masquage des données sensibles
└── models/
    └── patient.model.ts .................... Types TypeScript pour Patient & FHIR
```

### Features - Modules métier
```
src/app/features/
├── auth/
│   └── connexion.component.ts ............. Formulaire de connexion
├── patients/
│   ├── components/
│   │   ├── patient-list/ .................. Liste avec tri/filtrage
│   │   ├── patient-form/ .................. Formulaire réactif création/édition
│   │   ├── patient-detail/ ................ Détails & données sensibles masquées
│   │   └── patient-dossier/ ............... Dossier médical complet avec onglets
│   └── services/
│       └── patient.service.ts
├── tableau-bord/
│   └── tableau-bord.component.ts .......... Dashboard avec statistiques
└── admin/
    └── admin.component.ts ................. Panel d'administration
```

### Configuration
```
├── package.json ........................... Dépendances npm
├── tsconfig.json .......................... Configuration TypeScript strict
├── tsconfig.app.json ...................... Config build
├── angular.json ........................... Config Angular CLI
├── .gitignore ............................. Fichiers à ignorer Git
├── main.ts ............................... Point d'entrée Angular
├── app.routes.ts .......................... Configuration du routage
├── app.component.ts ....................... Composant racine
├── index.html ............................. Page HTML principale
├── styles.css ............................. Styles globaux
└── README.md ............................. Documentation complète
```

---

## 🎯 Démos des Modules

### Module 4: Data Binding - 4 types

**Fichiers concernés**: `patient-list.component.ts`, `patient-detail.component.ts`

```html
<!-- 1. INTERPOLATION (TS → HTML) -->
<h1>{{ patient.prenom }} {{ patient.nom }}</h1>
<td>{{ patient.dateNaissance | age }} ans</td>

<!-- 2. PROPERTY BINDING (TS → HTML) -->
<img [src]="patient.photoUrl" [alt]="patient.nom">
<button [disabled]="!peutModifier">Modifier</button>

<!-- 3. EVENT BINDING (HTML → TS) -->
<button (click)="deconnecter()">Déconnexion</button>

<!-- 4. TWO-WAY BINDING (Bidirectionnel) -->
<input [(ngModel)]="consultation.diagnostic">
```

**À tester**:
1. Accédez: http://localhost:4200/patients
2. Consultez les âges calculés (interpolation + pipe)
3. Cliquez sur un patient pour détails (property binding des images)
4. Éditez un patient (two-way binding des inputs)

---

### Module 5: Directives

**Fichiers concernés**: `patient-detail.component.ts`, `patient-list.component.ts`

#### Structurelles
```html
<!-- *ngIf -->
<section *ngIf="patient.allergies.length > 0">
  Allergies détectées
</section>

<!-- *ngFor avec trackBy -->
<tr *ngFor="let patient of patients | async; let i = index; trackBy: trackByPatientId">
  {{ i }}. {{ patient.nom }}
</tr>

<!-- *ngSwitch -->
<div [ngSwitch]="patient.niveauUrgence">
  <span *ngSwitchCase="'rouge'">🔴 URGENT</span>
  <span *ngSwitchCase="'orange'">🟠 Urgent</span>
  <span *ngSwitchDefault>🟢 Normal</span>
</div>
```

#### D'Attribut
```html
<!-- ngClass -->
<td [ngClass]="{'alerte-critique': patient.niveauUrgence === 'rouge'}">

<!-- ngStyle -->
<div [ngStyle]="{'color': patient.niveauUrgence === 'rouge' ? 'red' : 'green'}">

<!-- Directive personnalisée - Masquage de données sensibles -->
<span [appSensitiveData]="true" [attr.data-patient-id]="patient.id">
  {{ patient.ins | insFormat }}
</span>
```

**À tester**:
1. Accédez: http://localhost:4200/patients
2. Voyez les badges urgence colorés (ngClass + ngSwitch)
3. Cliquez sur un patient, voyez INS masqué (sensitive-data directive)
4. Cliquez sur l'INS pour l'afficher/le masquer

---

### Module 6: Services & Injection de Dépendances

**Fichiers concernés**:
- `patient.service.ts` - Avec BehaviorSubject
- `auth.service.ts` - Gestion authentification
- `audit.service.ts` - Journalisation RGPD

```typescript
// PatientService avec état réactif
@Injectable({ providedIn: 'root' })
export class PatientService {
  private patientsSubject = new BehaviorSubject<Patient[]>([...]);
  readonly patients$ = this.patientsSubject.asObservable();
  
  // Flux dérivés avec RxJS
  readonly patientsUrgents$ = this.patients$.pipe(
    map(pts => pts.filter(p => p.niveauUrgence === 'rouge')),
    distinctUntilChanged()
  );
}
```

**À tester**:
1. Accédez tableau de bord: http://localhost:4200/tableau-de-bord
2. Créez un nouveau patient (ajout en temps réel)
3. Voyez le compteur de statistiques se mettre à jour

---

### Module 7: Routage Avancé

**Fichiers concernés**: `app.routes.ts`, `auth.guard.ts`, `role.guard.ts`

Routes implémentées:
```typescript
'/tableau-de-bord'           // Accueil
'/patients'                  // Liste
'/patients/nouveau'          // Créer
'/patients/:id'              // Détails
'/patients/:id/modifier'     // Éditer
'/patients/:id/dossier'      // Dossier complet
'/connexion'                 // Auth
'/admin'                     // Protégé (admin only)
'**'                         // 404
```

**À tester**:
1. Naviguez via les liens: http://localhost:4200/patients/xyz
2. Testez protection: http://localhost:4200/admin (accès accordé si admin)
3. Tentez accès sans auth: http://localhost:4200/patients/xyz/modifier

---

### Module 8: Formulaires Réactifs

**Fichiers concernés**: `patient-form.component.ts`

```typescript
patientForm = this.fb.group({
  // Validation simple
  nom: ['', [Validators.required, Validators.pattern(/^[a-zA-ZÀ-ÿ...]$/)]],
  
  // Pattern pour INS (13 chiffres commençant par 1 ou 2)
  ins: ['', [Validators.required, Validators.pattern(/^[12][0-9]{12}$/)]],
  
  // Groupe imbriqué
  adresse: this.fb.group({
    ligne1: ['', Validators.required],
    codePostal: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]]
  }),
  
  // FormArray pour collections dynamiques
  antecedents: this.fb.array([]),
  allergies: this.fb.array([])
});

// Validateur personnalisé
validateurDatePassee = (ctrl: AbstractControl) => {
  return new Date(ctrl.value) < new Date() ? null : { dateAvenir: true };
}
```

**À tester**:
1. Accédez: http://localhost:4200/patients/nouveau
2. Testez validations:
   - Laissez des champs vides
   - Entrez INS invalide (e.g., "123")
   - Ajoutez plusieurs antécédents/allergies (+Ajouter bouton)
3. Soumettez - patient créé en temps réel

---

### Module 9: HTTP Client & FHIR (Structure)

**Fichiers concernés**: `patient-api.service.ts` (à créer), `auth.interceptor.ts`

Structure FHIR implémentée:
```typescript
// Types FHIR dans patient.model.ts
export interface FhirPatient { ... }
export interface FhirObservation { ... }
export interface FhirBundle<T> { ... }

// Intercepteur JWT injecte token
const reqAvecToken = req.clone({
  setHeaders: {
    Authorization: `Bearer ${token}`,
    'X-Utilisateur-Id': userId
  }
});
```

---

### Module 10: Bonnes Pratiques

#### Sécurité ✅
- ✅ Données sensibles masquées (INS, téléphone, email)
- ✅ Authentification par JWT
- ✅ Journalisation d'accès (RGPD)
- ✅ Guards pour protéger les routes

#### Performance ✅
- ✅ trackBy sur les listes
- ✅ async pipe au lieu de subscribe
- ✅ OnPush change detection possible

#### Architecture ✅
- ✅ Logique métier dans services
- ✅ Composants légers
- ✅ Réutilisabilité

---

## 🔧 Commandes Utiles

```bash
# Développement
npm start

# Build production
npm run build

# Tests (à implémenter)
npm test

# Lint (à configurer)
npm run lint
```

---

## 📊 Données de Test

2 patients pré-chargés:
1. **Jean Dupont** - 63 ans, O+, Hypertension, Allergie pénicilline
2. **Sophie Martin** - 39 ans, A-, Asthme, URGENCE ROUGE

---

## 🎓 Points d'apprentissage clés

| Module | Concept | Fichier |
|--------|---------|---------|
| 4 | Interpolation + TypeScript | patient-detail.component.ts |
| 4 | Property binding + Pattern | patient-form.component.ts |
| 4 | Event binding + RxJS | patient-list.component.ts |
| 4 | Two-way binding + Formulaires | patient-form.component.ts |
| 5 | *ngIf, *ngFor, *ngSwitch | patient-detail.component.ts |
| 5 | ngClass, ngStyle | patient-list.component.ts |
| 5 | Directive personnalisée | sensitive-data.directive.ts |
| 6 | BehaviorSubject | patient.service.ts |
| 6 | Services injection | *.component.ts |
| 6 | Audit logging | audit.service.ts |
| 7 | Route guards | auth.guard.ts, role.guard.ts |
| 7 | Paramètres :id | patient-detail.component.ts |
| 8 | FormBuilder & FormGroup | patient-form.component.ts |
| 8 | FormArray & validation | patient-form.component.ts |
| 9 | Intercepteur HTTP | auth.interceptor.ts |
| 10 | Conformité RGPD | audit.service.ts |

---

## 🐛 Dépannage

### Port 4200 déjà occupé
```bash
ng serve --port 4201
```

### Module 'rxjs' non trouvé
```bash
npm install rxjs
```

### Erreur TypeScript stricts
- Vérifiez `tsconfig.json` contient `"strict": true`
- Ajoutez des types explicites aux variables

### Composant pas trouvé
- Vérifiez le path d'import
- Vérifiez que le composant est `standalone: true`

---

## 📚 Prochaines Étapes

1. **Ajouter des tests** (Jasmine/Karma)
2. **Intégrer une vraie API FHIR**
3. **Ajouter WebSockets** pour temps réel
4. **Angular Material** pour UI accessible
5. **Certificat SSL** pour HTTPS
6. **Déploiement** sur serveur HDS

---

## 📞 Support

Consultez la documentation complète: [README.md](README.md)

Bonne chance! 🚀
