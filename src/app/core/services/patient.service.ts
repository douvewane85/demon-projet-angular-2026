import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { USERS_LOGIN_MOCK } from '../../mocks/users.mock';
import { Patient } from '../models';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private apiUrl = environment.apiUrl ;

;

  constructor(private http: HttpClient) {}

  /** Crée un patient via l'API si disponible, sinon fallback local */
  createPatient(patient: Partial<Patient>): Observable<Patient> {
      return this.http.post<Patient>(`${this.apiUrl}/patients`, patient);
  }

  /** Récupère la liste des patients via l'API si disponible, sinon fallback local */
  getPatients(): Observable<Patient[]> {
      return this.http.get<Patient[]>(`${this.apiUrl}/patients`).pipe(delay(300));
  
  }
}
