import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuardImpl {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    if (this.authService.estConnecte()) {
      return true;
    }
    this.router.navigate(['/connexion']);
    return false;
  }
}

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.estConnecte()) {
    return true;
  }

  router.navigate(['/connexion'], { queryParams: { returnUrl: state.url } });
  return false;
};

export const dejaCnxGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.estConnecte()) {
    router.navigate(['/tableau-de-bord']);
    return false;
  }

  return true;
};
