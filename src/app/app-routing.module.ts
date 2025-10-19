import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { VoitureComponent } from './voiture/voiture.component';
import { AddVoitureComponent } from './add-voiture/add-voiture.component';
import { UpdateVoitureComponent } from './update-voiture/update-voiture.component';
const routes: Routes = [
  { path: "voiture", component: VoitureComponent },
  { path: "add-voiture", component: AddVoitureComponent },
  { path: 'update-voiture/:codea', component: UpdateVoitureComponent },
  { path: "", redirectTo: "voiture", pathMatch: "full" }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
