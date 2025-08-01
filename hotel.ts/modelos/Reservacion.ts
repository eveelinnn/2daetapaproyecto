import { Mesa } from "./Mesa";
import { EstadoReservacion, EstadoPendiente, EstadoConfirmado, EstadoCompletado, EstadoCancelado } from "../patrones/estado/EstadoReservacion";

export class Reservacion {
    private estado: EstadoReservacion;

    constructor(
        public id: number,
        public idUsuario: number,
        public numeroMesa: Mesa,
        public fecha: Date,
        public hora: string
    ) {
        if (!numeroMesa.estaDisponible) {
            throw new Error(`❌ La mesa ${numeroMesa.numero} no está disponible.`);
        }
        
        this.estado = new EstadoPendiente();
        numeroMesa.actualizarDisponibilidad(false);
        console.log(`📅 Reservación creada para la mesa ${numeroMesa.numero} el ${fecha.toDateString()} a las ${hora}.`);
    }

    // PATRÓN STATE: Cambia el estado de la reservación
    public establecerEstado(estado: EstadoReservacion): void {
        this.estado = estado;
        this.estado.manejar(this);
    }

    public obtenerEstado(): string {
        return this.estado.obtenerNombre();
    }

    public confirmar(): boolean {
        if (this.estado.puedeConfirmar()) {
            this.establecerEstado(new EstadoConfirmado());
            console.log(`✅ Reservación ${this.id} confirmada.`);
            return true;
        } else {
            console.log(`❌ No se puede confirmar la reservación ${this.id} en estado ${this.obtenerEstado()}.`);
            return false;
        }
    }

    public completar(): boolean {
        if (this.estado.puedeCompletar()) {
            this.establecerEstado(new EstadoCompletado());
            this.numeroMesa.actualizarDisponibilidad(true);
            console.log(`✅ Reservación ${this.id} completada. Mesa ${this.numeroMesa.numero} liberada.`);
            return true;
        } else {
            console.log(`❌ No se puede completar la reservación ${this.id} en estado ${this.obtenerEstado()}.`);
            return false;
        }
    }

    public cancelar(): boolean {
        if (this.estado.puedeCancelar()) {
            this.establecerEstado(new EstadoCancelado());
            this.numeroMesa.actualizarDisponibilidad(true);
            console.log(`❌ Reservación ${this.id} cancelada. Mesa ${this.numeroMesa.numero} liberada.`);
            return true;
        } else {
            console.log(`❌ No se puede cancelar la reservación ${this.id} en estado ${this.obtenerEstado()}.`);
            return false;
        }
    }

    public mostrarDetalles(): void {
        console.log(`\n🎫 RESERVACIÓN ${this.id}`);
        console.log(`👤 Usuario ID: ${this.idUsuario}`);
        console.log(`🪑 Mesa: ${this.numeroMesa.numero} (Capacidad: ${this.numeroMesa.capacidad})`);
        console.log(`📅 Fecha: ${this.fecha.toDateString()}`);
        console.log(`🕐 Hora: ${this.hora}`);
        console.log(`📊 Estado: ${this.obtenerEstado().toUpperCase()}`);
        console.log(`-----------------------------------`);
    }
}