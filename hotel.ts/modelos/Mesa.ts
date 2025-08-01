export class Mesa {
    constructor(
        public id: number,
        public numero: number,
        public capacidad: number,
        public estaDisponible: boolean = true,
        public ubicacion: string = "Principal"
    ) {}

    actualizarDisponibilidad(estado: boolean): void {
        this.estaDisponible = estado;
        const estadoTexto = estado ? "disponible" : "ocupada";
        console.log(`Mesa ${this.numero} ahora está ${estadoTexto}.`);
    }

    mostrarInformacion(): void {
        const estado = this.estaDisponible ? "Disponible" : "Ocupada";
        console.log(`Mesa ${this.numero} - Capacidad: ${this.capacidad} personas - Estado: ${estado} - Ubicación: ${this.ubicacion}`);
    }
}