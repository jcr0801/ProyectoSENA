import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecibirAutomovil } from './recibir-automovil';

describe('RecibirAutomovil', () => {
  let component: RecibirAutomovil;
  let fixture: ComponentFixture<RecibirAutomovil>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecibirAutomovil]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecibirAutomovil);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
