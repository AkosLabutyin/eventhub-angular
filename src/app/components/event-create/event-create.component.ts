import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService } from '../../core/services/event.service';

@Component({
  selector: 'app-event-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-create.component.html',
  styleUrls: ['./event-create.component.css']
})
export class EventCreateComponent {

  model = {
    name: '',
    location: '',
    startTime: '',
    endTime: ''
  };

  saving = false;
  error?: string;

  constructor(private eventService: EventService, private router: Router) {}

  save(): void {
    this.error = undefined;

    if (!this.model.name || !this.model.location || !this.model.startTime || !this.model.endTime) {
      this.error = 'All fields are required.';
      return;
    }

    this.saving = true;

    this.eventService.createEvent(this.model).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => {
        this.error = 'Failed to create event.';
        this.saving = false;
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
