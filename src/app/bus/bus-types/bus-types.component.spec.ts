import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusTypesComponent } from './bus-types.component';

describe('BusTypesComponent', () => {
  let component: BusTypesComponent;
  let fixture: ComponentFixture<BusTypesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BusTypesComponent]
    });
    fixture = TestBed.createComponent(BusTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
