import { Component } from '@angular/core';
import { company } from '../bus.models';
import { BusService } from '../bus.service';
@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.css']
})
export class CompanyComponent {
  companies: company[] = [];
   constructor(private busService: BusService) {}
   ngOnInit() {
    this.load();

  }

  load() {
    this.companies= this.busService.getcompanies();
  }
 
 delete(id: string) {
    this.busService.deletecompany(id);
    this.load();
  }

    showInput = false;
newcompany= '';

createcompany() {
  const name = this.newcompany.trim();
  if (!name) return;

  const newId = '#bt' + Date.now();
  this.busService.addcompany({
    CompanyId: newId,
    CompaniesName: name,
    Date: new Date().toISOString().split('T')[0]
  });

  this.newcompany = '';
  this.showInput = false;  
  this.load();
}
}
