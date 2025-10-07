import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaDeTarefa } from './lista-de-tarefa';

describe('ListaDeTarefa', () => {
  let component: ListaDeTarefa;
  let fixture: ComponentFixture<ListaDeTarefa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListaDeTarefa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaDeTarefa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
