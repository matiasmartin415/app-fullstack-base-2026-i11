// ============================================================================
// 🧱 CLASE HIJA VENTILADOR: Molde básico On/Off 🌀
// Hereda del molde base Device (id, name, description, state, type, mac, ip)
// ============================================================================
class Ventilador extends Device {
    
    constructor() {
        super(); // Invoca el constructor del padre en TypeScript
    }

    public cambiarEstado(nuevoEstado: number): void {
        this.state = nuevoEstado;
        console.log(`[POO Ventilador] Estado local actualizado a: ${this.state === 1 ? 'Encendido' : 'Apagado'}`);
    }
}
