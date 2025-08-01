// ARQUITECTURA: Capa de servicios para la lógica de negocio
import { GestorReservaciones } from "../patrones/singleton/GestorReservaciones";
import { Mesa } from "../modelos/Mesa";
import { Cliente } from "../modelos/Cliente";
import { Administrador } from "../modelos/Administrador";
import { Reservacion } from "../modelos/Reservacion";

export class ServicioRestaurante {
    private gestorReservaciones: GestorReservaciones;
    private mesas: Mesa[] = [];
    private clientes: Cliente[] = [];
    private administradores: Administrador[] = [];

    constructor() {
        this.gestorReservaciones = GestorReservaciones.obtenerInstancia();
        this.inicializarMesas();
        this.inicializarUsuarios();
    }

    private inicializarMesas(): void {
        this.mesas = [
            new Mesa(1, 1, 2, true, "Ventana"),
            new Mesa(2, 2, 4, true, "Centro"),
            new Mesa(3, 3, 6, true, "Terraza"),
            new Mesa(4, 4, 8, true, "Salón VIP"),
            new Mesa(5, 5, 4, true, "Principal")
        ];
    }

    private inicializarUsuarios(): void {
        this.clientes = [
            new Cliente(1, "Eivy Romero", "eivyromero.26@gmail.com", "1351864254"),
            new Cliente(2, "Evelin Quijije", "evelin04@gmail.com", "1315552081"),
            new Cliente(3, "Marquitos Campozano", "marquitos@example.com", "1308345671")
        ];

        this.administradores = [
            new Administrador(1, "Admin Principal", "admin@restaurant.com", "admin123"),
            new Administrador(2, "Supervisor", "supervisor@restaurant.com", "super456", ['ver_reportes', 'gestionar_mesas'])
        ];
    }

    public mostrarMesasDisponibles(): Mesa[] {
        const mesasDisponibles = this.mesas.filter(mesa => mesa.estaDisponible);
        console.log("\n🪑 MESAS DISPONIBLES:");
        mesasDisponibles.forEach(mesa => mesa.mostrarInformacion());
        return mesasDisponibles;
    }

    public buscarMesa(numero: number): Mesa | undefined {
        return this.mesas.find(mesa => mesa.numero === numero);
    }

    public buscarCliente(id: number): Cliente | undefined {
        return this.clientes.find(cliente => cliente.id === id);
    }

    public buscarAdministrador(id: number): Administrador | undefined {
        return this.administradores.find(admin => admin.id === id);
    }

    public crearReservacion(idCliente: number, numeroMesa: number, fecha: Date, hora: string): Reservacion | null {
        const cliente = this.buscarCliente(idCliente);
        const mesa = this.buscarMesa(numeroMesa);

        if (!cliente) {
            console.log("❌ Cliente no encontrado.");
            return null;
        }

        if (!mesa) {
            console.log("❌ Mesa no encontrada.");
            return null;
        }

        try {
            const reservacion = this.gestorReservaciones.crearReservacion(idCliente, mesa, fecha, hora);
            cliente.incrementarReservaciones();
            return reservacion;
        } catch (error: any) {
            console.log(`❌ Error al crear reservación: ${error.message}`);
            return null;
        }
    }

    public mostrarReservacionesCliente(idCliente: number): void {
        const reservaciones = this.gestorReservaciones.obtenerReservacionesPorUsuario(idCliente);
        const cliente = this.buscarCliente(idCliente);
        
        if (cliente) {
            console.log(`\n📋 RESERVACIONES DE ${cliente.nombre.toUpperCase()}:`);
            if (reservaciones.length === 0) {
                console.log("No tiene reservaciones.");
            } else {
                reservaciones.forEach(r => r.mostrarDetalles());
            }
        }
    }

    public mostrarEstadisticas(): void {
        const admin = this.administradores[0]; // Usar el admin principal
        admin.verEstadisticas();
    }
}