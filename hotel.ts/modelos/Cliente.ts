import { Usuario } from "./Usuario";

export class Cliente extends Usuario {
    private reservacionesRealizadas: number = 0;

    constructor(id: number, nombre: string, correo: string, contrasena: string) {
        super(id, nombre, correo, contrasena);
    }

    obtenerTipoUsuario(): string {
        return "Cliente";
    }

    // POLIMORFISMO: Sobrescribe el método de la clase padre
    mostrarInformacion(): void {
        super.mostrarInformacion();
        console.log(`Tipo: ${this.obtenerTipoUsuario()}, Reservaciones: ${this.reservacionesRealizadas}`);
    }

    incrementarReservaciones(): void {
        this.reservacionesRealizadas++;
    }

    obtenerReservacionesRealizadas(): number {
        return this.reservacionesRealizadas;
    }
}
