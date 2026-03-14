import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModulesGridComponent } from './modules-grid.component';

describe('ModulesGridComponent', () => {
  let component: ModulesGridComponent;
  let fixture: ComponentFixture<ModulesGridComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModulesGridComponent]
    });
    fixture = TestBed.createComponent(ModulesGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
