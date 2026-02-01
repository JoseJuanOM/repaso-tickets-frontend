import { Component, OnInit, OnDestroy } from '@angular/core'; // 1. Agrega OnDestroy
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketsService } from '../../services/tickets.service';
import { Tickets, CrearTicketRequest } from '../../models/tickets';

// Importaciones de RxJS para el "Polling"
import { interval, Subscription } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-ticket-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-manager.html', // Asegúrate que coincida con tu nombre de archivo
  styleUrl: './ticket-manager.css'
})
// 2. Implementamos OnDestroy
export class TicketManager implements OnInit, OnDestroy { 
  
  tickets: Tickets[] = [];
  nuevoTicket: CrearTicketRequest = { descripcion: '', prioridad: 'ALTA' };
  
  // Guardamos la suscripción para poder cancelarla luego
  private pollingSubscription: Subscription | undefined;

  constructor(private ticketService: TicketsService) {}

  ngOnInit(): void {
    // ESTA ES LA MAGIA:
    // 1. interval(2000): Cada 2000ms (2 segundos) lanza un evento.
    // 2. startWith(0): No esperes 2s al inicio, hazlo ya.
    // 3. switchMap: Cancela la petición anterior si tarda mucho y lanza la nueva (evita duplicados).
    
    this.pollingSubscription = interval(2000)
      .pipe(
        startWith(0), 
        switchMap(() => this.ticketService.getTicketsUrgentes())
      )
      .subscribe({
        next: (data) => {
          this.tickets = data;
          // Opcional: Console log para que veas en la consola cómo "refresca"
          // console.log('🔄 Lista actualizada...', new Date().toLocaleTimeString());
        },
        error: (e) => console.error('Error polling:', e)
      });
  }

  // 3. Limpieza de memoria (Vital en entrevistas)
  ngOnDestroy(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
      console.log('🛑 Polling detenido');
    }
  }

  guardarTicket() {
    this.ticketService.crearTicket(this.nuevoTicket).subscribe({
      next: () => {
        // Ya no necesitamos llamar a cargarTickets() manualmente,
        // porque el intervalo lo hará solito en menos de 2 segundos.
        this.nuevoTicket.descripcion = '';
        alert('Ticket enviado (aparecerá en breve)');
      },
      error: (e) => alert('Error: ' + e.message)
    });
  }
}