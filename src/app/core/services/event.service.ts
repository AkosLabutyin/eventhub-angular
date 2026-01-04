import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Event } from '../model/event.model';
import { Attendee } from '../model/attendee.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  constructor(private http: HttpClient) {}

  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>('/api/events');
  }
  getEventById(id: number): Observable<Event> {
    return this.http.get<Event>(`/api/events/${id}`);
  }
  deleteEvent(id: number) {
    return this.http.delete(`/api/events/${id}`);
  }
  getAttendeesByEvent(eventId: number) {
    return this.http.get<any[]>(`/api/events/${eventId}/attendees`);
  }
  createEvent(dto: { name: string; location: string; startTime: string; endTime: string; }) {
    return this.http.post('/api/events', dto);
  }
  removeAttendeeFromEvent(eventId: number, attendeeId: number) {
    return this.http.delete(`/api/events/${eventId}/attendees/${attendeeId}`);
  }
  addAttendeeToEvent(eventId: number, attendeeId: number) {
    return this.http.post(`/api/events/${eventId}/attendees`, { attendeeId });
  }
  updateEvent(
    id: number,
    dto: { name: string; location: string; startTime: string; endTime: string }
  ) {
    return this.http.put(`/api/events/${id}`, dto);
  }
}
