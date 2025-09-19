import { Injectable } from '@angular/core';
import { BusType,company,Route,Bus } from './bus.models';
// import { Route } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class BusService {
  private bustypes:BusType[]=[
    {BusId:'#1i03',BusType:'Type 1',Date: 'Dec 6,2023'},
    {BusId:'#54s2',BusType:'Type 1',Date: 'Dec 6,2023'},
    {BusId:'#26ed',BusType:'Type 1',Date: 'Dec 5,2023'},
    {BusId:'#8u02',BusType:'Type 1',Date:'Dec 6,2023'}
    
  ];
  private companies:company[]=[
    {CompanyId:'#1io3',CompaniesName:'Blue Company',Date:'Dec 6,2023'},
    {CompanyId:'#54s2',CompaniesName:'Pyramakerz',Date:'Dec 6,2023'},
    {CompanyId:'#26nd',CompaniesName:'American',Date:'Dec 5,2023'}
  ];
  private routes:Route[]=[
    {RestrictsId:'#1io3',BusRestrict:'Type 1',Date:'Dec 6,2023'},
    {RestrictsId:'#54s2',BusRestrict:'Type 1',Date:'Dec 6,2023'},
    {RestrictsId:'#26ed',BusRestrict:'Type 1',Date:'Dec 5,2023'}
  ];
  private buses:Bus[]=[
    {BusId:'#1io3',BusName:'Buss Blue',BusType:'Type 1',ActiveBuss:true,Capacity:18,Restrict:true,Driver:'Ahmed',BussCategories:'one way AM',DriveAssistant:'Mona'},
    {BusId:'#54s2',BusName:'Buss Blue',BusType:'Type 1',ActiveBuss:false,Capacity:20,Restrict:false,Driver:'Ahmed',BussCategories:'one way AM',DriveAssistant:'Mona'},
    {BusId:'#26ed',BusName:'Buss Blue',BusType:'Type 1',ActiveBuss:true,Capacity:25,Restrict:true,Driver:'Ahmed',BussCategories:'one way AM',DriveAssistant:'Menna'},
    {BusId:'#8u02',BusName:'Buss Blue',BusType:'Type 1',ActiveBuss:false,Capacity:18,Restrict:false,Driver:'Ahmed',BussCategories:'Two way',DriveAssistant:'Mona'},
    {BusId:'#1io3',BusName:'Buss Blue',BusType:'Type 1',ActiveBuss:true,Capacity:18,Restrict:true,Driver:'Ahmed',BussCategories:'one way AM',DriveAssistant:'Menna'},
    {BusId:'#34sd',BusName:'Buss Blue',BusType:'Type 1',ActiveBuss:false,Capacity:20,Restrict:false,Driver:'Ahmed',BussCategories:'one way AM',DriveAssistant:'Mona'}
  ];
  

  constructor() { }

  getBuses(): Bus[] {
    return this.buses;
  }

  addBus(b: Bus) {
    this.buses.push(b);
  }

  deleteBus(id: string) {
    this.buses = this.buses.filter(x => x.BusId !== id);
  }



getBusTypes(): BusType[] {
    return this.bustypes;
  }

  getBusTypeById(id: string): BusType | undefined {
    return this.bustypes.find(b => b.BusId === id);
  }

  addBusType(bt: BusType) {
    this.bustypes.push(bt);
  }

  // updateBusType(updated: BusType) {
  //   const i = this.bustypes.findIndex(b => b.BusId === updated.BusId);
  //   if (i > -1) this.bustypes[i] = { ...updated };
  // }

  deleteBusType(id: string) {
    this.bustypes = this.bustypes.filter(b => b.BusId !== id);
  }



 getcompanies(): company[] {
    return this.companies;
  }
  getcompanyById(id: string): company | undefined {
    return this.companies.find(b => b.CompanyId === id);
  }

  addcompany(bt: company) {
    this.companies.push(bt);
  }


  deletecompany(id: string) {
    this.companies = this.companies.filter(b => b.CompanyId!== id);
  }
  

  getroutes(): Route[] {
    return this.routes;
  }
  getRouteById(id: string): Route | undefined {
    return this.routes.find(b => b.RestrictsId=== id);
  }

  addRoute(bt: Route) {
    this.routes.push(bt);
  }



  deleteRoute(id: string) {
    this.routes = this.routes.filter(b => b.RestrictsId!== id);
  }
}

