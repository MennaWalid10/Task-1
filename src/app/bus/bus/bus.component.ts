import { Component } from '@angular/core';
import { Bus } from '../bus.models';
import { BusService } from '../bus.service';
@Component({
  selector: 'app-bus',
  templateUrl: './bus.component.html',
  styleUrls: ['./bus.component.css']
})
export class BusComponent {
newcompany: any;
createcompany() {
throw new Error('Method not implemented.');
}
 buses: Bus[] = [];
 


  constructor(private busService: BusService) {}

  
  ngOnInit() {
    this.load();
    
  }

  load() {
    this.buses = this.busService.getBuses();
  }

  delete(id: string) {
    this.busService.deleteBus(id);
    this.load();
  }

  showInput = false;
newBusType = '';

createBus() {
  const name = this.newBusType.trim();
  if (!name) return;

  const newId = '#bt' + Date.now();
  this.busService.addBus({
  BusId: newId,
  BusName:name,    
  BusType: name,     
  ActiveBuss: true,             
  Capacity: 20,             
  Restrict: false,               
  Driver: 'Ahmed',              
  BussCategories: 'One Way AM',  
  DriveAssistant: 'Mona'  
  });

  this.newBusType = '';
  this.showInput = false;  
  this.load();
}
showForm = false;

onSubmit(form: any) {
  console.log(form.value);
  alert('Bus Created!');

}


}
