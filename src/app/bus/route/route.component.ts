import { Component } from '@angular/core';
import { Route } from '../bus.models';
import { BusService } from '../bus.service';
@Component({
  selector: 'app-route',
  templateUrl: './route.component.html',
  styleUrls: ['./route.component.css']
})
export class RouteComponent {
routes: Route[] = [];
   constructor(private busService: BusService) {}
   ngOnInit() {
    this.load();

  }

  load() {
    this.routes= this.busService.getroutes();
  }
 
 delete(id: string) {
    this.busService.deletecompany(id);
    this.load();
  }

  
    showInput = false;
newRoute= '';

createRoute() {
  const name = this.newRoute.trim();
  if (!name) return;

  const newId = '#bt' + Date.now();
  this.busService.addRoute({
    RestrictsId: newId,
    BusRestrict: name,
    Date: new Date().toISOString().split('T')[0]
  });

  this.newRoute = '';
  this.showInput = false;  
  this.load();
}
}
