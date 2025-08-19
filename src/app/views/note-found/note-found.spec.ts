import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteFound } from './note-found';

describe('NoteFound', () => {
  let component: NoteFound;
  let fixture: ComponentFixture<NoteFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteFound]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoteFound);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
