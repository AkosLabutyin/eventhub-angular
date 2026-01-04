import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AttendeeService } from '../../core/services/attendee.service';

@Component({
  selector: 'app-attendee-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendee-detail.component.html',
  styleUrls: ['./attendee-detail.component.css']
})
export class AttendeeDetailComponent implements OnInit {

  attendee: any;
  loading = true;
  error?: string;

  editMode = false;
  updating = false;

  editModel = {
    fullName: '',
    email: '',
    preferredType: ''
  };

  constructor(
    private route: ActivatedRoute,
    private attendeeService: AttendeeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.attendeeService.getAttendeeById(id).subscribe({
      next: (data) => {
        this.attendee = data;
        this.editModel = { ...data };
        this.loading = false;
      },
      error: () => {
        this.error = 'Attendee not found';
        this.loading = false;
      }
    });
  }

  startEdit(): void {
    this.editMode = true;
  }

  cancelEdit(): void {
    this.editModel = { ...this.attendee };
    this.editMode = false;
  }

  update(): void {
    this.updating = true;

    this.attendeeService.updateAttendee(this.attendee.id, this.editModel).subscribe({
      next: () => {
        this.attendee = { ...this.editModel, id: this.attendee.id };
        this.editMode = false;
        this.updating = false;
      },
      error: () => {
        this.error = 'Failed to update attendee';
        this.updating = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/attendees']);
  }
}
