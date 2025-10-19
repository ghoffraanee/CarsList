import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { ActivatedRoute } from '@angular/router';
import { VoitureService } from '../services/voiture.service';
import { Router } from '@angular/router';
import { Categorie } from '../model/categorie.model';
@Component({
  selector: 'app-update-voiture',
  templateUrl: './update-voiture.component.html',
  styleUrl: './update-voiture.component.css'
})
export class UpdateVoitureComponent implements OnInit {
  voitureCourant: Voiture = new Voiture();
  categories!: Categorie[];
  codecModifie!: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private voitureService: VoitureService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  modifVoiture(): void {
    if (this.voitureCourant) {
      this.voitureService.modifVoiture(this.voitureCourant);
      this.router.navigate(['/voiture']);
    }
  }
  ngOnInit(): void {
    
    const voitureId = this.activatedRoute.snapshot.params['id'];

    
    const voitureCourant = this.voitureService.consulterVoiture(voitureId);
    if (voitureCourant) {
      this.voitureCourant = voitureCourant;
    } else {
      console.error("voiture non trouvé !");
    }

    this.categories = this.voitureService.listerCategories();
    this.codecModifie = this.voitureCourant.categ?.codec;
  }
}
