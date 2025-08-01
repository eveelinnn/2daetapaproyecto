// HERENCIA: Clase base para todos los usuarios
export abstract class Usuario {
    constructor(
        public id: number,
        public nombre: string,
        public correo: string,
        protected contrasena: string
    ) {}

    abstract obtenerTipoUsuario(): string;

    cambiarContrasena(nuevaContrasena: string): void {
        this.contrasena = nuevaContrasena;
        console.log(`Contraseña actualizada para ${this.nombre}`);
    }

    // POLIMORFISMO: Método que puede ser sobrescrito
    mostrarInformacion(): void {
        console.log(`Usuario: ${this.nombre} (${this.correo})`);
    }
}