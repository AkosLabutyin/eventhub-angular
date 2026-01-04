import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendeeCreateComponent } from './attendee-create.component';

describe('AttendeeCreateComponent', () => {
  let component: AttendeeCreateComponent;
  let fixture: ComponentFixture<AttendeeCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttendeeCreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttendeeCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
