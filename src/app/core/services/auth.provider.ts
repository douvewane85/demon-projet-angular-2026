import { Provider } from '@angular/core';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthService } from './auth.service';
import { AuthHttpService } from './auth.http.service';
import { AUTH_SERVICE_TOKEN } from './auth.service.interface';
import { environment } from '../../../environments/environment';

export const AUTH_SERVICE_PROVIDERS: Provider[] = [
  HttpClientModule,
  {
    provide: AUTH_SERVICE_TOKEN,
    useClass: environment.strategie === 'http' ? AuthHttpService : AuthService
  },
  AuthService,
  AuthHttpService
];
