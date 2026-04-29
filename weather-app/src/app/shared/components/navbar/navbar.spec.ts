import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarModule } from './navbar';

describe('NavbarModule', () => {
  let component: NavbarModule;
  let fixture: ComponentFixture<NavbarModule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarModule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
