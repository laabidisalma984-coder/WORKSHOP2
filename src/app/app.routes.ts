import { Routes } from '@angular/router';
import { authGuard, dejaCnxGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/tableau-de-bord', pathMatch: 'full' },

  // Patient routes
  { path: 'patients', loadComponent: () => import('./features/patients/components/patient-list/patient-list.component').then(m => m.PatientListComponent) },
  { path: 'patients/nouveau', loadComponent: () => import('./features/patients/components/patient-form/patient-form.component').then(m => m.PatientFormComponent) },
  { path: 'patients/:id', loadComponent: () => import('./features/patients/components/patient-detail/patient-detail.component').then(m => m.PatientDetailComponent) },
  { path: 'patients/:id/modifier', loadComponent: () => import('./features/patients/components/patient-form/patient-form.component').then(m => m.PatientFormComponent) },
  { path: 'patients/:id/dossier', loadComponent: () => import('./features/patients/components/patient-dossier/patient-dossier.component').then(m => m.PatientDossierComponent) },

  // Dashboard
  { path: 'tableau-de-bord', loadComponent: () => import('./features/tableau-bord/tableau-bord.component').then(m => m.TableauDeBordComponent) },

  // Connexion
  { path: 'connexion', loadComponent: () => import('./features/auth/connexion.component').then(m => m.ConnexionComponent), canActivate: [dejaCnxGuard] },

  // Admin routes (protected)
  {
    path: 'admin',
    loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent),
    canActivate: [authGuard, roleGuard],
    data: { rolesRequis: ['admin'] }
  },

  // 404 - doit etre la derniere
  { path: '**', loadComponent: () => import('./shared/components/page-not-found/page-not-found.component').then(m => m.PageNotFoundComponent) }
];
