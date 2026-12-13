// ============================================================================
// 🛠️ INFRAESTRUCTURA DE COMPILACIÓN DE TYPESCRIPT (ENTORNO GLOBAL)
// ============================================================================
declare var M: any; 

// ============================================================================
// 🧱 CLASE HIJA PORTÓN: Molde dinámico y autónomo de la Cochera 🚗🚀
// Hereda del molde base Device de la cátedra para reutilizar atributos (mac, ip, id)
// ============================================================================
class Porton extends Device {
    // 🧠 Atributos privados encapsulados de forma segura
    private comando_estado: number = 0;   // 1 = Orden de Abrir, 0 = Orden de Cerrar
    private sensorReedSwitch: number = 0; // Atributo del sensor: 1 = ABIERTO, 0 = CERRADO

    constructor(macDeLaCochera: string) {
        super(); // Invoca el constructor del padre de forma obligatoria en TypeScript
        this.mac = macDeLaCochera; // Asignamos el valor directamente a la variable heredada
    }

    public setSensorEstado(estadoSensor: number): void {
        this.sensorReedSwitch = estadoSensor;
    }

    public enviarComando(nuevoEstado: number): void {
        this.comando_estado = nuevoEstado;

        // 💬 1. LOG DE DESPACHO: Lo vas a ver cantar con orgullo en tu pestaña Consola de inmediato
        console.log(`[POO Portón] Despachando orden asíncrona por MAC: ${this.mac}...`);

        // 📤 TOAST DE SALIDA: Globo gris flotante inmediato de telemetría
        M.toast({
            html: '📤 Enviando orden de comando al Portón...',
            displayLength: 1500,
            classes: 'rounded grey darken-3'
        });

        const consultaPorton: XMLHttpRequest = new XMLHttpRequest();
        
        consultaPorton.onreadystatechange = () => {
            if (consultaPorton.readyState === 4) {
                if (consultaPorton.status === 200) {
                    // Parseamos la respuesta legítima de Node
                    let respuestaServidor = JSON.parse(consultaPorton.responseText);
                    
                    // Guardamos la IP que nos devolvió el servidor en la variable heredada
                    this.ip = respuestaServidor.ip; 

                    // 💬 2. LOG DE ÉXITO: Estalla en tu pestaña Consola cuando MySQL responde con éxito
                    console.log(`¡¡ÉXITO!! Backend resolvió el Portón ${this.mac} en la IP: ${this.ip}. Estado del comando: ${this.comando_estado === 1 ? 'ABRIR' : 'CERRAR'}`);
                
                    // 📥 TOAST DE ENTRADA: Lee el mensaje dinámico real que cocinó Express
                    M.toast({
                        html: `✅ Respuesta: ${respuestaServidor.mensaje}`,
                        displayLength: 3500,
                        classes: 'rounded green darken-2' // Globo verde de éxito total domótico
                    });

                    // Le avisa a la interfaz central que pida la lista fresca y actualice la pantalla
                    if (window && (window as any).mainApp) {
                        (window as any).mainApp.buscarDevices();
                    }

                } else {
                    console.error("Falló la comunicación del portón con el servidor: " + consultaPorton.status);
                    M.toast({
                        html: `❌ Error de Red: Servidor fuera de servicio o inalcanzable.`,
                        displayLength: 3500,
                        classes: 'rounded red darken-2'
                    });
                }
            }
        };

        // Canal exclusivo para separar responsabilidades y apuntar a tu endpoint en Node
        consultaPorton.open("POST", "/devices/control-porton", true);
        consultaPorton.setRequestHeader("Content-Type", "application/json");
        
        // Enviamos la MAC física y el estado para que el Backend resuelva el hardware
        consultaPorton.send(JSON.stringify({
            mac: this.mac,
            state: this.comando_estado
        }));
    }
}
