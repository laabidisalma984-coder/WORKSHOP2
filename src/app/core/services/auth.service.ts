import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Utilisateur {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: 'medecin' | 'infirmier' | 'admin' | 'patient';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private utilisateurSubject = new BehaviorSubject<Utilisateur | null>(null);
  private tokenSubject = new BehaviorSubject<string | null>(null);

  readonly utilisateur$ = this.utilisateurSubject.asObservable();

  constructor() {
    // Initialiser avec un utilisateur demo
    this.demoCnnexion();
  }

  // Demo connexion pour les tests
  private demoCnnexion(): void {
    const utilisateur: Utilisateur = {
      id: 'user-001',
      nom: 'Barbaria',
      prenom: 'Sabri',
      email: 'sabri@example.com',
      role: 'admin'
    };
    this.utilisateurSubject.next(utilisateur);
    this.tokenSubject.next('demo-token-12345');
  }

  connexion(email: string, motDePasse: string): Observable<Utilisateur> {
    // Simulation d'une connexion - en production appeler une API
    const utilisateur: Utilisateur = {
      id: 'user-' + Math.random().toString(36).substr(2, 9),
      nom: email.split('@')[0],
      prenom: 'Medecin',
      email,
      role: 'medecin'
    };
    this.utilisateurSubject.next(utilisateur);
    this.tokenSubject.next('token-' + Math.random());
    return new Observable(observer => observer.next(utilisateur));
  }

  deconnecter(): void {
    this.utilisateurSubject.next(null);
    this.tokenSubject.next(null);
  }

  getUtilisateurConnecte(): Utilisateur | null {
    return this.utilisateurSubject.getValue();
  }

  getToken(): string | null {
    return this.tokenSubject.getValue();
  }

  getRole(): string {
    return this.utilisateurSubject.getValue()?.role ?? 'guest';
  }

  estConnecte(): boolean {
    return this.utilisateurSubject.getValue() !== null;
  }

  peutVoirDonneesSensibles(): boolean {
    const role = this.getRole();
    return role === 'medecin' || role === 'admin' || role === 'infirmier';
  }
}
