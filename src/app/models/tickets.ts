export interface Tickets {
    id: string;
    descripcion: string;
    prioridad: string;
    fecha: string;
}

export interface CrearTicketRequest {
    descripcion: string;
    prioridad: string;
}
