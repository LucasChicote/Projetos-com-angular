import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardMovies } from './card-movies';

describe('CardMovies', () => {
  let component: CardMovies;
  let fixture: ComponentFixture<CardMovies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardMovies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardMovies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
