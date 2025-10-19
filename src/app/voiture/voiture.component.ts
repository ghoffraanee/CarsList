import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { VoitureService } from '../services/voiture.service';
@Component({
  selector: 'app-voiture',
  templateUrl: './voiture.component.html',
  styleUrls: ['./voiture.component.css']
})
export class VoitureComponent implements OnInit {
  tab_art: Voiture[];
  constructor(private voitureService: VoitureService) {
    this.tab_art = voitureService.listeVoiture();
  }
  suppVoiture(art: Voiture) {
    let conf = confirm("etes-vous sur de vouloir supprimer cette voiture?");
    if (conf) {
      this.voitureService.supprimerVoiture(art);
      console.log("suppression avec succes: " + art.libelle);
    }

  }
  editVoiture(id:number){
    this.voitureService.consulterVoiture(id);
    console.log("modification avec succes:"+this.tab_art);
  }
  ngOnInit(): void {
  }
}

