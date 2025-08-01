// PATRÓN STATE: Define los diferentes estados de una reservación
export abstract class EstadoReservacion {
    abstract obtenerNombre(): string;
    abstract puedeCancelar(): boolean;
    abstract puedeConfirmar(): boolean;
    abstract puedeCompletar(): boolean;
    abstract manejar(reservacion: any): void;
}

// Estados concretos para las reservaciones
export class EstadoPendiente extends EstadoReservacion {
    obtenerNombre(): string {
        return "pendiente";
    }
    
    puedeCancelar(): boolean { return true; }
    puedeConfirmar(): boolean { return true; }
    puedeCompletar(): boolean { return false; }
    
    manejar(reservacion: any): void {
        console.log(`Reservación ${reservacion.id} está pendiente de confirmación.`);
    }
}

export class EstadoConfirmado extends EstadoReservacion {
    obtenerNombre(): string {
        return "confirmada";
    }
    
    puedeCancelar(): boolean { return true; }
    puedeConfirmar(): boolean { return false; }
    puedeCompletar(): boolean { return true; }
    
    manejar(reservacion: any): void {
        console.log(`Reservación ${reservacion.id} está confirmada.`);
    }
}

export class EstadoCompletado extends EstadoReservacion {
    obtenerNombre(): string {
        return "completada";
    }
    
    puedeCancelar(): boolean { return false; }
    puedeConfirmar(): boolean { return false; }
    puedeCompletar(): boolean { return false; }
    
    manejar(reservacion: any): void {
        console.log(`Reservación ${reservacion.id} ha sido completada.`);
    }
}

export class EstadoCancelado extends EstadoReservacion {
    obtenerNombre(): string {
        return "cancelada";
    }
    
    puedeCancelar(): boolean { return false; }
    puedeConfirmar(): boolean { return false; }
    puedeCompletar(): boolean { return false; }
    
    manejar(reservacion: any): void {
        console.log(`Reservación ${reservacion.id} ha sido cancelada.`);
    }
}