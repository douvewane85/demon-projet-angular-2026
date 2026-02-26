import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IDemandeService } from './demande.interface';
import { DemandRV, DemandRVResponse, DemandRVFilter } from '../models/demande.model';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DemandeHttpService implements IDemandeService {
  private readonly apiUrl = `${environment.apiUrl || 'http://localhost:3000'}/demandes`;

  constructor(private http: HttpClient) {}

  /**
   * Récupère la liste des demandes de RV avec filtrage et pagination
   */
  getDemandes(filters: DemandRVFilter = {}): Observable<DemandRVResponse> {
    let params = new HttpParams();

    // Ajouter les paramètres de pagination
    if (filters.page) {
      params = params.set('_page', filters.page.toString());
    }
    if (filters.limit) {
      params = params.set('_limit', filters.limit.toString());
    }

    // Ajouter les filtres
    if (filters.statut) {
      params = params.set('statut', filters.statut);
    }
    if (filters.specialite) {
      params = params.set('specialite_like', filters.specialite);
    }

    return this.http.get<DemandRV[]>(this.apiUrl, { 
      params,
      observe: 'response'
    }).pipe(
      map(response => {
        const totalItems = parseInt(response.headers.get('X-Total-Count') || '0', 10);
        const page = filters.page || 1;
        const limit = filters.limit || 10;
        const totalPages = Math.ceil(totalItems / limit);

        return {
          data: response.body || [],
          totalPages,
          currentPage: page,
          totalItems
        };
      })
    );
  }

  /**
   * Récupère une demande spécifique par ID
   */
  getDemandeById(id: string): Observable<DemandRV> {
    return this.http.get<DemandRV>(`${this.apiUrl}/${id}`);
  }

  /**
   * Crée une nouvelle demande de RV
   */
  createDemande(demande: Omit<DemandRV, 'id' | 'dateCreation' | 'derniereModification'>): Observable<DemandRV> {
    const newDemande = {
      ...demande,
      dateCreation: new Date().toISOString(),
      derniereModification: new Date().toISOString()
    };

    return this.http.post<DemandRV>(this.apiUrl, newDemande);
  }

  /**
   * Met à jour une demande de RV
   */
  updateDemande(id: string, demande: Partial<DemandRV>): Observable<DemandRV> {
    const updatedDemande = {
      ...demande,
      derniereModification: new Date().toISOString()
    };

    return this.http.put<DemandRV>(`${this.apiUrl}/${id}`, updatedDemande);
  }

  /**
   * Supprime une demande de RV
   */
  deleteDemande(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
