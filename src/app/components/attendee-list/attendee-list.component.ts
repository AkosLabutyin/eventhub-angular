import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendeeService } from '../../core/services/attendee.service';
import { Attendee } from '../../core/model/attendee.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-attendee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './attendee-list.component.html',
  styleUrls: ['./attendee-list.component.css']
})
export class AttendeeListComponent implements OnInit {

  attendees: Attendee[] = [];
  loading = true;
  error?: string;

  constructor(private attendeeService: AttendeeService) {}

  ngOnInit(): void {
    this.attendeeService.getAttendees().subscribe({
      next: (data) => {
        this.attendees = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load attendees';
        this.loading = false;
      }
    });
  }
  deleteAttendee(id: number): void {
    const ok = confirm('Are you sure you want to delete this attendee?');
    if (!ok) return;

    this.attendeeService.deleteAttendee(id).subscribe({
      next: () => {
        this.attendees = this.attendees.filter(a => a.id !== id);
      },
      error: (err) => {
        if (err.status === 409) {
          this.error = err.error?.error ?? 'Cannot delete due to registrations.';
        } else {
          this.error = 'Failed to delete';
        }
      }
    });
  }
}
