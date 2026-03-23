import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

export type AuditAction =
  | 'CONSULTATION_DOSSIER'
  | 'MODIFICATION_PATIENT'
  | 'CREATION_ORDONNANCE'
  | 'VIEW_SENSITIVE'
  | 'EXPORT_DONNEES'
  | 'SUPPRESSION_DONNEES'
  | 'ACCES_REFUSE'
  | 'CONNEXION'
  | 'DECONNEXION';

export interface AuditLog {
  timestamp: string;
  utilisateurId: string;
  utilisateurRole: string;
  action: AuditAction;
  patientId?: string;
  details?: string;
  adresseIP: string;
}

@Injectable({ providedIn: 'root' })
export class AuditService {
  private readonly auditApiUrl = '/api/audit';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  log(action: AuditAction, patientId?: string, details?: string): void {
    const entree: AuditLog = {
      timestamp: new Date().toISOString(),
      utilisateurId: this.authService.getUtilisateurConnecte()?.id ?? 'inconnu',
      utilisateurRole: this.authService.getRole(),
      action,
      patientId,
      details,
      adresseIP: 'client-side'
    };

    // Envoi non bloquant - ne pas bloquer l'UI pour les logs
    this.http.post<AuditLog>(this.auditApiUrl, entree).subscribe({
      error: err => console.error('Erreur journalisation audit :', err)
    });

    // Log local en developpement
    console.log('[AuditLog]', entree);
  }
}
