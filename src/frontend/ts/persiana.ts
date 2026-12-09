// 🧱 CLASE HIJA PERSIANA: Molde dinámico por posición analógica 🪟🚀
// ============================================================================
// 🛠️ INFRAESTRUCTURA DE COMPILACIÓN DE TYPESCRIPT (ENTORNO GLOBAL)
// ============================================================================
declare var M: any; 
// ============================================================================

///////////////////////////////////////////////////////////////////////
// 🧱 CLASE HIJA: Hereda del molde base Device🚀
class Persiana extends Device {
    
    private posicion: number = 0;

    // 🟢 CORREGIDO: Ahora recibe la MAC del formulario (Exactamente igual que la WiZ)
    constructor(macDeLaPersiana: string) {
        super(); // Invoca el constructor del padre en TypeScript
        this.mac = macDeLaPersiana; // Asigna el valor al atributo "mac" heredado de Device
    }

    public cambiarPosicion(nuevaPosicion: number): void {
        this.posicion = nuevaPosicion;

        console.log(`[POO] Enviando orden a Persiana MAC: ${this.mac}. Posición: ${this.posicion}%`);

        // 📤 1. TOAST DE SALIDA: Globo gris flotante inmediato de telemetría
        M.toast({
            html: '📤 Enviando ajustes de la Persiana Analógica...',
            displayLength: 1500,
            classes: 'rounded grey darken-3'
        });

        const consultaPersiana: XMLHttpRequest = new XMLHttpRequest();
        
        consultaPersiana.onreadystatechange = () => {
            if (consultaPersiana.readyState === 4) {
                if (consultaPersiana.status === 200) {
                    // 🟢 PARSEAMOS LA RESPUESTA LEGÍTIMA DE NODE:
                    let respuestaServidor = JSON.parse(consultaPersiana.responseText);

                    console.log(`¡Backend recibió la actualización para Persiana MAC ${this.mac} con éxito!`);

                    // 📥 2. TOAST DE ENTRADA CORREGIDO: Lee el mensaje dinámico real que cocinó Express
                    M.toast({
                        html: `✅ Respuesta Servidor: ${respuestaServidor.mensaje}`,
                        displayLength: 3500, 
                        classes: 'rounded green darken-2' // Globo verde de éxito total domótico
                    });
                } else {
                    console.error("Falló la comunicación con el servidor: " + consultaPersiana.status);
                    M.toast({
                        html: `❌ Error de Red: Servidor fuera de servicio o inalcanzable.`,
                        displayLength: 3500,
                        classes: 'rounded red darken-2'
                    });
                }
            }
        };

        // Abrir el canal apuntando al endpoint de control de persianas en tu backend Express
        consultaPersiana.open("POST", "/devices/control-persiana", true);
        consultaPersiana.setRequestHeader("Content-Type", "application/json");
        
        // 🟢 CABLEADO CORREGIDO: Enviamos la MAC (en lugar del id numérico) para que coincida 
        // a la perfección con lo que tu 'controlPersiana' del Backend espera recibir en el req.body
        consultaPersiana.send(JSON.stringify({
            mac: this.mac,
            posicion: this.posicion
        }));
    }
}
