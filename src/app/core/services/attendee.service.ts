import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Attendee } from '../model/attendee.model';

@Injectable({ providedIn: 'root' })
export class AttendeeService {

  constructor(private http: HttpClient) {}

  getAttendees(): Observable<Attendee[]> {
    return this.http.get<Attendee[]>('/api/attendees');
  }
  createAttendee(dto: { fullName: string; email: string; preferredType: string; }) {
    return this.http.post('/api/attendees', dto);
  }
  deleteAttendee(id: number) {
    return this.http.delete(`/api/attendees/${id}`);
  }
  getAttendeeById(id: number) {
    return this.http.get<any>(`/api/attendees/${id}`);
  }

  updateAttendee(
    id: number,
    dto: { fullName: string; email: string; preferredType: string }
  ) {
    return this.http.put(`/api/attendees/${id}`, dto);
  }
}
