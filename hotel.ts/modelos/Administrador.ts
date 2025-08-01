import { Usuario } from "./Usuario";
import { Reservacion } from "./Reservacion";
import { GestorReservaciones } from "../patrones/singleton/GestorReservaciones";

export class Administrador extends Usuario {
    private permisos: string[];

    constructor(id: number, nombre: string, correo: string, contrasena: string, permisos: string[] = []) {
        super(id, nombre, correo, contrasena);
        this.permisos = permisos || ['cancelar_reservaciones', 'ver_reportes', 'gestionar_mesas'];
    }

    obtenerTipoUsuario(): string {
        return "Administrador";
    }

    // POLIMORFISMO: Sobrescribe el método de la clase padre
    mostrarInformacion(): void {
        super.mostrarInformacion();
        console.log(`Tipo: ${this.obtenerTipoUsuario()}, Permisos: ${this.permisos.join(', ')}`);
    }

    cancelarReservacion(reservacion: Reservacion): boolean {
        if (this.permisos.includes('cancelar_reservaciones')) {
            return reservacion.cancelar();
        } else {
            console.log("❌ No tienes permisos para cancelar reservaciones.");
            return false;
        }
    }

    verEstadisticas(): void {
        if (this.permisos.includes('ver_reportes')) {
            const gestor = GestorReservaciones.obtenerInstancia();
            const estadisticas = gestor.obtenerEstadisticas();
            console.log("📊 Estadísticas del Sistema:");
            console.log(`Total de reservaciones: ${estadisticas.total}`);
            console.log(`Pendientes: ${estadisticas.pendientes}`);
            console.log(`Confirmadas: ${estadisticas.confirmadas}`);
            console.log(`Completadas: ${estadisticas.completadas}`);
            console.log(`Canceladas: ${estadisticas.canceladas}`);
        } else {
            console.log("❌ No tienes permisos para ver reportes.");
        }
    }
}
