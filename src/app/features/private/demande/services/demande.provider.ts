import { Provider } from '@angular/core';
import { DemandeService } from './demande.service';
import { DemandeHttpService } from './demande.http.service';
import { DEMANDE_SERVICE_TOKEN } from './demande.interface';
import { environment } from '../../../../../environments/environment';

export const DEMANDE_SERVICE_PROVIDERS: Provider[] = [
  {
    provide: DEMANDE_SERVICE_TOKEN,
    useClass: environment.strategie === 'http' ? DemandeHttpService : DemandeService
  },
  DemandeService,
  DemandeHttpService
];
