import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tickets, CrearTicketRequest } from '../models/tickets';
@Injectable({
  providedIn: 'root',
})
export class TicketsService {
  // URL del backend
  private apiUrl = 'http://localhost:8081/tickets';

  constructor(private http: HttpClient) {}

  getTicketsUrgentes(): Observable<Tickets[]> {
    return this.http.get<Tickets[]>(`${this.apiUrl}/urgentes`);

  }

  crearTicket(ticket: CrearTicketRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}`, ticket);
  }
}
