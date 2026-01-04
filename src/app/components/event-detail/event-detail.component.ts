import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../../core/services/event.service';
import { Event } from '../../core/model/event.model';
import { Router } from '@angular/router';
import { Attendee } from '../../core/model/attendee.model';
import { AttendeeService } from '../../core/services/attendee.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css']

})
export class EventDetailComponent implements OnInit {
  attendees: Attendee[] = [];
  attendeesLoading = true;
  event?: Event;
  error?: string;
  loading = true;
  allAttendees: Attendee[] = [];
  selectedAttendeeId: number | null = null;
  adding = false;
  editMode = false;
  updating = false;

  editModel = {
    name: '',
    location: '',
    startTime: '',
    endTime: ''
  };

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    private attendeeService: AttendeeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.eventId = id;

    this.eventService.getEventById(id).subscribe({
      next: (data) => {
        this.event = data;
        this.loading = false;
        this.editModel = {
          name: data.name,
          location: data.location,
          startTime: data.startTime.substring(0, 16),
          endTime: data.endTime.substring(0, 16)
        };

        this.loadAttendees(id);
      },
      error: () => {
        this.error = 'Event not found';
        this.loading = false;
      }
    });
    this.attendeeService.getAttendees().subscribe({
      next: data => this.allAttendees = data,
      error: () => {}
    });
  }
  addAttendee(): void {
    if (!this.eventId || !this.selectedAttendeeId) return;

    this.adding = true;

    this.eventService.addAttendeeToEvent(this.eventId, this.selectedAttendeeId).subscribe({
      next: () => {
        // frissítsük a cast listát biztosra:
        this.attendeesLoading = true;
        this.loadAttendees(this.eventId);
        this.adding = false;
        this.selectedAttendeeId = null;
      },
      error: () => {
        this.error = 'Failed to add attendee (maybe already added).';
        this.adding = false;
      }
    });
  }

  loadAttendees(eventId: number): void {
    this.eventService.getAttendeesByEvent(eventId).subscribe({
      next: (data) => {
        this.attendees = data;
        this.attendeesLoading = false;
      },
      error: () => {
        this.attendeesLoading = false;
      }
    });
  }
  goBack(): void {
    this.router.navigate(['/']);
  }
  deleteEvent(): void {
    if (!this.event) {
      return;
    }

    const confirmed = confirm('Are you sure you want to delete this event?');
    if (!confirmed) {
      return;
    }

    this.eventService.deleteEvent(this.event.id).subscribe({
      next: () => {
        this.router.navigate(['/']);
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
  eventId!: number;

  removeAttendee(attendeeId: number): void {
    if (!this.eventId) return;

    const ok = confirm('Remove this attendee from the event?');
    if (!ok) return;

    this.eventService.removeAttendeeFromEvent(this.eventId, attendeeId).subscribe({
      next: () => {
        this.attendees = this.attendees.filter(a => a.id !== attendeeId);
      },
      error: () => {
        this.error = 'Failed to remove attendee from event';
      }
    });
  }
  startEdit(): void {
    if (!this.event) return;
    this.editMode = true;
  }

  cancelEdit(): void {
    if (!this.event) return;

    this.editModel = {
      name: this.event.name,
      location: this.event.location,
      startTime: this.event.startTime.substring(0, 16),
      endTime: this.event.endTime.substring(0, 16)
    };

    this.editMode = false;
  }

  updateEvent(): void {
    if (!this.event) return;

    this.updating = true;
    this.error = undefined;

    const payload = {
      name: this.editModel.name,
      location: this.editModel.location,
      startTime: this.editModel.startTime + ':00',
      endTime: this.editModel.endTime + ':00'
    };

    this.eventService.updateEvent(this.event.id, payload).subscribe({
      next: () => {
        this.eventService.getEventById(this.event!.id).subscribe({
          next: (fresh) => {
            this.event = fresh;
            this.editMode = false;
            this.updating = false;
          },
          error: () => {
            this.error = 'Updated, but failed to reload event';
            this.updating = false;
          }
        });
      },
      error: () => {
        this.error = 'Failed to update event';
        this.updating = false;
      }
    });
  }
}

