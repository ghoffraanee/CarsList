import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { VoitureService } from '../services/voiture.service';
import { Router } from '@angular/router';
import { Categorie } from '../model/categorie.model';
@Component({
  selector: 'app-add-voiture',
  templateUrl: './add-voiture.component.html',
  styleUrl: './add-voiture.component.css'
})
export class AddVoitureComponent implements OnInit {
  newVoiture: Voiture = {
    codea: 0,
    libelle: '',
    prix: 0,
    qte: 0,
    dateAjout: new Date(),
    categ: new Categorie(1, 'Voitures classiques', 'Voiture tout-terrain') 
  };
  
  
  categories!: Categorie[];
  newCodec!: number;
  newCateg!: Categorie;
  constructor(
    public voitureService: VoitureService,
    private router: Router) {

  }
  addVoiture(): void {
    console.log(this.newVoiture); // Vérifiez si tous les attributs sont présents ici
    this.voitureService.ajouterVoiture(this.newVoiture);
    this.router.navigate(['/voiture']);
  }
  ngOnInit(): void {
    this.categories = this.voitureService.listerCategories();
  }
}