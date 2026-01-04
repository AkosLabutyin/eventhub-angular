import { Routes } from '@angular/router';
import { EventListComponent } from './components/event-list/event-list.component';
import {EventDetailComponent} from './components/event-detail/event-detail.component';
import {AttendeeListComponent} from './components/attendee-list/attendee-list.component';
import {EventCreateComponent} from './components/event-create/event-create.component';
import {AttendeeCreateComponent} from './components/attendee-create/attendee-create.component';
import {AttendeeDetailComponent} from './components/attendee-detail/attendee-detail.component';

export const routes: Routes = [
  { path: '', component: EventListComponent },
  { path: 'events/new', component: EventCreateComponent },
  { path: 'events/:id', component: EventDetailComponent },
  { path: 'attendees/new', component: AttendeeCreateComponent },
  { path: 'attendees/:id', component: AttendeeDetailComponent },
  { path: 'attendees', component: AttendeeListComponent }

];
