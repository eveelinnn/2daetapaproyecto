// PATRÓN SINGLETON: Gestiona todas las reservaciones del sistema
import { Reservacion } from "../../modelos/Reservacion";
import { Mesa } from "../../modelos/Mesa";

export class GestorReservaciones {
    private static instancia: GestorReservaciones;
    private reservaciones: Reservacion[] = [];
    private siguienteId: number = 1;

    private constructor() {}

    public static obtenerInstancia(): GestorReservaciones {
        if (!GestorReservaciones.instancia) {
            GestorReservaciones.instancia = new GestorReservaciones();
        }
        return GestorReservaciones.instancia;
    }

    public crearReservacion(idUsuario: number, mesa: Mesa, fecha: Date, hora: string): Reservacion {
        const reservacion = new Reservacion(this.siguienteId++, idUsuario, mesa, fecha, hora);
        this.reservaciones.push(reservacion);
        console.log(`✅ Reservación ${reservacion.id} creada exitosamente.`);
        return reservacion;
    }

    public obtenerReservacion(id: number): Reservacion | undefined {
        return this.reservaciones.find(r => r.id === id);
    }

    public obtenerReservacionesPorUsuario(idUsuario: number): Reservacion[] {
        return this.reservaciones.filter(r => r.idUsuario === idUsuario);
    }

    public obtenerTodasLasReservaciones(): Reservacion[] {
        return [...this.reservaciones];
    }

    public eliminarReservacion(id: number): boolean {
        const indice = this.reservaciones.findIndex(r => r.id === id);
        if (indice !== -1) {
            this.reservaciones.splice(indice, 1);
            return true;
        }
        return false;
    }

    public obtenerEstadisticas(): { total: number; pendientes: number; confirmadas: number; completadas: number; canceladas: number } {
        const total = this.reservaciones.length;
        const pendientes = this.reservaciones.filter(r => r.obtenerEstado() === "pendiente").length;
        const confirmadas = this.reservaciones.filter(r => r.obtenerEstado() === "confirmada").length;
        const completadas = this.reservaciones.filter(r => r.obtenerEstado() === "completada").length;
        const canceladas = this.reservaciones.filter(r => r.obtenerEstado() === "cancelada").length;
        
        return { total, pendientes, confirmadas, completadas, canceladas };
    }
}