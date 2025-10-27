import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NorthComponent } from './north/north.component';
import { CentralComponent } from './central/central.component';
import { SouthComponent } from './south/south.component';
import { EastComponent } from './east/east.component';
import { OutlyingComponent} from './outlying/outlying.component';

export const routes: Routes = [
  { path: 'north', component:NorthComponent },
  { path: 'central', component:CentralComponent },
  { path: 'south', component:SouthComponent },
  { path: 'east', component:EastComponent },
  { path: 'outlying', component:OutlyingComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports:[RouterModule]
})
export class AppRoutingModule {}
