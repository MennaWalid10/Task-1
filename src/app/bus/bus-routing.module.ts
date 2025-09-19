import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BusTypesComponent } from './bus-types/bus-types.component';
import { CompanyComponent } from './company/company.component';
import { RouteComponent } from './route/route.component';
import { BusComponent } from './bus/bus.component';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
{ path: '', redirectTo: '/home', pathMatch: 'full' },
{path:'home',component:HomeComponent},
{path:'bus-type', component:BusTypesComponent},
{path:'company',component:CompanyComponent},
{path:'route',component:RouteComponent},
{path:'bus',component:BusComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BusRoutingModule { }
