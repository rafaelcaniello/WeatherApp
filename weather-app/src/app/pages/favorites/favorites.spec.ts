import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FavoritesModule } from './favorites';

describe('Favorites', () => {
  let component: FavoritesModule;
  let fixture: ComponentFixture<FavoritesModule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavoritesModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FavoritesModule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
