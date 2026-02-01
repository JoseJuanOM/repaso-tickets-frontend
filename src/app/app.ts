import { Component, signal } from '@angular/core';
import { TicketManager } from './components/ticket-manager/ticket-manager';

@Component({
  selector: 'app-root',
  imports: [TicketManager],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend-tickets');
}
