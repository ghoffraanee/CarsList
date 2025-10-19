import { Injectable } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { Categorie } from '../model/categorie.model';
@Injectable({
  providedIn: 'root'
})
export class VoitureService {
  categories: Categorie[];
  tab_art: Voiture[];
  
  constructor() {
    this.categories = [
      { codec: 1, nomCat: 'Voitures de sport', description: 'rouge 2 portes' },
      { codec: 2, nomCat: 'Voitures hot gamme', description: 'gold neuve 157km' },
      { codec: 3, nomCat: 'Voitures classiques', description: 'Noir 4 portes' }
    ];
    this.tab_art = [
      { codea: 1, libelle: "Bmw", prix: 139.100, qte: 8, dateAjout: new Date("09/27/2022"),
        categ: { codec: 1, nomCat: 'Voitures de sport', description: 'rouge 2 portes' }
       },
      { codea: 2, libelle: "G-class", prix: 245.900, qte: 11, dateAjout: new Date("09/30/2022") ,
        categ: { codec: 1, nomCat: 'Voitures hot gamme', description: 'gold neuve 157km' }
      },
      { codea: 3, libelle: "Ford", prix: 96.500, qte: 5, dateAjout: new Date("10/02/2022") ,
        categ: { codec: 3, nomCat: 'Voitures classiques', description: 'Noir 4 portes' }
      }
    ];
  }
  listeVoiture(): Voiture[] {
    return this.tab_art;
  }
  ajouterVoiture(art: Voiture) {
    this.tab_art.push(art);
    console.log("Ajout avec succes: " + art.libelle);
  }
  
  supprimerVoiture(art: Voiture) {
    const index = this.tab_art.indexOf(art, 0);
    if (index > -1) {
      this.tab_art.splice(index, 1);
    }
  }

  consulterVoiture(id: number) : Voiture | undefined{
    return this.tab_art.find(tab_art => tab_art.codea === id);
  }

  modifVoiture(nva: Voiture): void {
    let a = -1;
    for (let i of this.tab_art) {
      if (i.codea == nva.codea) {
        a = this.tab_art.indexOf(i); 
      }
    }
  
    if (a !== -1) {
      this.tab_art[a] = nva;
    } else {
      console.log("voiture non trouvé, impossible de le modifier.");
    }
  }
  
  listerCategories(): Categorie[] {
    return this.categories;
  }
  consulterCategorie(codec: number): Categorie | undefined {
    return this.categories.find(categorie => categorie.codec === codec);
  }
}
