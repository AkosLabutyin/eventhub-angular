import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AttendeeService } from '../../core/services/attendee.service';

@Component({
  selector: 'app-attendee-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendee-create.component.html',
  styleUrls: ['./attendee-create.component.css']
})
export class AttendeeCreateComponent {
  model = { fullName: '', email: '', preferredType: '' };
  saving = false;
  error?: string;

  constructor(private attendeeService: AttendeeService, private router: Router) {}

  save(): void {
    this.error = undefined;

    if (!this.model.fullName || !this.model.email || !this.model.preferredType) {
      this.error = 'All fields are required.';
      return;
    }

    this.saving = true;
    this.attendeeService.createAttendee(this.model).subscribe({
      next: () => this.router.navigate(['/attendees']),
      error: () => {
        this.error = 'Failed to create attendee';
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/attendees']);
  }
}
