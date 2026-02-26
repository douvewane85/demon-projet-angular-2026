import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IDemandeService, DEMANDE_SERVICE_TOKEN } from '../services';
import { DemandRV, StatutDemande } from '../models/demande.model';

@Component({
  selector: 'app-demande-rv',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './demande-rv.component.html',
  styleUrl: './demande-rv.component.css'
})
export class DemandeRvComponent {
  StatutDemande = StatutDemande;

  constructor(
    @Inject(DEMANDE_SERVICE_TOKEN) private demandeService: IDemandeService
  ) {}
}
