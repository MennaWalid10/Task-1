import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BusTypesComponent } from './bus/bus-types/bus-types.component';
import { CompanyComponent } from './bus/company/company.component';
import { RouteComponent } from './bus/route/route.component';
import { BusComponent } from './bus/bus/bus.component';
import { HomeComponent } from './bus/home/home.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {path:'home',component:HomeComponent},
  { path: 'bus-types', component: BusTypesComponent },
  { path: 'company', component: CompanyComponent },
  { path: 'route', component: RouteComponent },
  { path: 'bus', component: BusComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
