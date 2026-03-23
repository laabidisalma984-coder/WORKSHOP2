import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { AuditService } from '../services/audit.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const audit = inject(AuditService);

  const rolesRequis: string[] = route.data?.['rolesRequis'] ?? [];
  const roleUtilisateur = auth.getRole();

  if (rolesRequis.length === 0 || rolesRequis.includes(roleUtilisateur)) {
    return true;
  }

  // Accès refusé - journaliser la tentative
  audit.log('ACCES_REFUSE', undefined, `Route: ${state.url}, Role: ${roleUtilisateur}, Requis: ${rolesRequis.join(',')}`);

  return router.createUrlTree(['/acces-refuse']);
};
