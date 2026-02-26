import { Routes } from '@angular/router';
import { PublicComponent } from './public.component';

import { CreatePatientComponent } from './create-patient/create-patient.component';

export const PUBLIC_ROUTES: Routes = [
  {
    path: '',
    component: PublicComponent,
    children: [
      {
        path: 'login',
        loadComponent:() => import('./login/login.component').then(m => m.LoginComponent)
      },
      
      {
        path: 'create-patient',
        component: CreatePatientComponent
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
      }
    ]
  }
];
