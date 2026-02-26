import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { DEMANDE_SERVICE_PROVIDERS } from './features/private/demande/services';
import { AUTH_SERVICE_PROVIDERS } from './core/services';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    ...DEMANDE_SERVICE_PROVIDERS,
    ...AUTH_SERVICE_PROVIDERS,
    importProvidersFrom(HttpClientModule)
  ]
};
