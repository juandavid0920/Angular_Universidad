import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtherStudentsComponent } from './other-students.component';

describe('OtherStudentsComponent', () => {
  let component: OtherStudentsComponent;
  let fixture: ComponentFixture<OtherStudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OtherStudentsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtherStudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
