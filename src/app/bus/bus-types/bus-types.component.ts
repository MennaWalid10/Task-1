import { Component, OnInit } from '@angular/core';
import { BusService } from '../bus.service'; 
import { BusType } from '../bus.models';


@Component({
  selector: 'app-bus-types',
  templateUrl: './bus-types.component.html',
  styleUrls: ['./bus-types.component.css']
})
export class BusTypesComponent implements OnInit{

bustypes:BusType[]=[];
showModal = false;
editing:BusType | null = null;
formName:string='';
constructor(private busService: BusService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.bustypes = this.busService.getBusTypes();
  }

   delete(id: string) {
    this.busService.deleteBusType(id);
    this.load();
  }


  showInput = false;
newBusType: string = '';

createBusType() {
  const name = this.newBusType.trim();
  if (!name) return;

  const newId = '#bt' + Date.now();
  this.busService.addBusType({
    BusId: newId,
    BusType: name,
    Date: new Date().toISOString().split('T')[0]
  });

  this.newBusType = '';
  this.showInput = false;  
  this.load();
}

}
