import { ServicioRestaurante } from "./servicios/ServicioRestaurante";
import { GestorReservaciones } from "./patrones/singleton/GestorReservaciones";

class AplicacionRestaurante {
    private servicioRestaurante: ServicioRestaurante;

    constructor() {
        this.servicioRestaurante = new ServicioRestaurante();
    }

    public ejecutarDemostracion(): void {
        console.log("🍽️  SISTEMA DE GESTIÓN DE RESERVAS DE RESTAURANTE");
        console.log("=".repeat(60));
        
        // Mostrar mesas disponibles
        this.servicioRestaurante.mostrarMesasDisponibles();
        
        // Crear algunas reservaciones
        console.log("\n📝 CREANDO RESERVACIONES...");
        const reservacion1 = this.servicioRestaurante.crearReservacion(1, 2, new Date("2025-07-30"), "19:00");
        const reservacion2 = this.servicioRestaurante.crearReservacion(2, 1, new Date("2025-07-30"), "20:00");
        const reservacion3 = this.servicioRestaurante.crearReservacion(3, 3, new Date("2025-07-31"), "18:30");
        
        // Mostrar estado después de crear reservaciones
        console.log("\n🪑 ESTADO DE MESAS DESPUÉS DE RESERVACIONES:");
        this.servicioRestaurante.mostrarMesasDisponibles();
        
        // Trabajar con estados de reservaciones
        if (reservacion1) {
            console.log("\n🔄 GESTIONANDO ESTADOS DE RESERVACIONES:");
            reservacion1.mostrarDetalles();
            reservacion1.confirmar();
            reservacion1.mostrarDetalles();
            reservacion1.completar();
            reservacion1.mostrarDetalles();
        }
        
        if (reservacion2) {
            console.log("\n❌ CANCELANDO RESERVACIÓN:");
            reservacion2.mostrarDetalles();
            reservacion2.cancelar();
            reservacion2.mostrarDetalles();
        }
        
        // Mostrar reservaciones de un cliente
        this.servicioRestaurante.mostrarReservacionesCliente(1);
        this.servicioRestaurante.mostrarReservacionesCliente(2);
        
        // Mostrar estadísticas finales
        console.log("\n" + "=".repeat(60));
        this.servicioRestaurante.mostrarEstadisticas();
        
        // Demonstrar que Singleton funciona
        console.log("\n🔧 VERIFICANDO PATRÓN SINGLETON:");
        const gestor1 = GestorReservaciones.obtenerInstancia();
        const gestor2 = GestorReservaciones.obtenerInstancia();
        console.log(`¿Son la misma instancia? ${gestor1 === gestor2 ? "✅ SÍ" : "❌ NO"}`);
        
        console.log("\n🎉 DEMOSTRACIÓN COMPLETADA - TODOS LOS PATRONES IMPLEMENTADOS:");
        console.log("✅ Patrón Singleton: GestorReservaciones");
        console.log("✅ Patrón State: Estados de reservación");
        console.log("✅ Herencia: Usuario -> Cliente/Administrador");
        console.log("✅ Polimorfismo: Métodos sobrescritos");
        console.log("✅ Arquitectura: Separación en capas");
    }
}

// Ejecutar la aplicación
const aplicacion = new AplicacionRestaurante();
aplicacion.ejecutarDemostracion();