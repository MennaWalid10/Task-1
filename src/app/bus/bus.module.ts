import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BusRoutingModule } from './bus-routing.module';
import { BusTypesComponent } from './bus-types/bus-types.component';
import { CompanyComponent } from './company/company.component';
import { RouteComponent } from './route/route.component';
import { BusComponent } from './bus/bus.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from './home/home.component';


@NgModule({
  declarations: [
    BusTypesComponent,
    CompanyComponent,
    RouteComponent,
    BusComponent,
    HomeComponent,
    
    
  ],
  imports: [
    CommonModule,
    BusRoutingModule,
    FormsModule,
    ReactiveFormsModule
    
  ]
})
export class BusModule { }
