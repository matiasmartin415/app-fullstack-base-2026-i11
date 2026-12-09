// ============================================================================
// 🛠️ INFRAESTRUCTURA DE COMPILACIÓN DE TYPESCRIPT (ENTORNO GLOBAL)
// Le indicamos al compilador estricto de TypeScript que el objeto global 'M' 
// ya fue inyectado de forma nativa en el navegador por medio del script del 
// HTML de Materialize CSS. Evitamos que tire el error falso "Cannot find name 'M'".
// ============================================================================
declare var M: any; 
// ============================================================================

///////////////////////////////////////////////////////////////////////
// 🧱 CLASE HIJA: Hereda del molde base Device🚀
class LamparaWiz extends Device {
    
    private brillo: number = 100;
    private temperatura: number = 4000;

    // 🟢 CORREGIDO: Ahora recibe la MAC del formulario (igual que el portón)
    constructor(macDeLaLampara: string) {
        super(); // Invoca el constructor del padre en TypeScript
        this.mac = macDeLaLampara; // Asigna el valor al atributo "mac" heredado del padre Device
    }

    public cambiarAjustes(nuevoBrillo: number, nuevaTemp: number): void {
        this.brillo = nuevoBrillo;
        this.temperatura = nuevaTemp;

        console.log(`[POO] Enviando orden a lámpara WiZ por MAC: ${this.mac}. Brillo: ${this.brillo}%, Temp: ${this.temperatura}K`);

        // ============================================================================
        // 🛠️ MODIFICACIÓN AGREGADA (LOG DE SALIDA / TELEMETRÍA FRONTEND):
        // penas el usuario suelta el slider en la interfaz web, disparamos un Toast 
        // flotante inmediato de color gris oscuro para avisar que la orden asíncrona 
        // salió despedida hacia los cables del servidor Express en el Backend.
        // ============================================================================
        M.toast({
            html: '📤 Enviando ajustes de la Lámpara WiZ...',
            displayLength: 1500, // Duración corta para que no se amontone si el usuario arrastra rápido el slider
            classes: 'rounded grey darken-3' // Estilo estético redondeado y color gris oscuro industrial
        });
        // ============================================================================

        const consultaWiz: XMLHttpRequest = new XMLHttpRequest();
        
        consultaWiz.onreadystatechange = () => {
            if (consultaWiz.readyState === 4) {
                if (consultaWiz.status === 200) {
                    let respuestaServidor = JSON.parse(consultaWiz.responseText);
                    
                    // Guardamos la IP simulada que nos devolvió Express en la variable heredada
                    this.ip = respuestaServidor.ip; 

                    console.log(`¡Backend recibió la actualización para MAC ${this.mac} con éxito! IP resuelta: ${this.ip}`);

                    // ============================================================================
                    // 🛠️ MODIFICACIÓN AGREGADA (LOG DE ENTRADA / RESPUESTA DEL SERVIDOR):
                    // Cuando el canal asíncrono completa el ciclo de red (readyState 4) y el servidor 
                    // Express responde con éxito legítimo (status 200), extraemos la propiedad cruda 
                    // '.mensaje' del JSON que calculó Node.js con la MAC, Brillo y Temp reales, y la 
                    // estampamos frente a los ojos del usuario en un cartel flotante verde brillante.
                    // ============================================================================
                    M.toast({
                        html: `✅ Respuesta Servidor: ${respuestaServidor.mensaje}`,
                        displayLength: 4000, // Más tiempo en pantalla debido a la extensión de los datos de telemetría
                        classes: 'rounded green darken-2' // Globo verde de éxito total domótico
                    });
                    // ============================================================================
                } else {
                    console.error("Falló la comunicación con el servidor: " + consultaWiz.status);
                    
                    // ============================================================================
                    // 🛠️ MODIFICACIÓN AGREGADA (SISTEMA DE SEGURIDAD Y ALERTAS AL USUARIO):
                    // Si la llamada HTTP asíncrona falla (por ejemplo, si apagaste el contenedor de 
                    // Node en Docker con Ctrl+C, o rebotó la red), el código salta al bloque else. 
                    // Gstamos un Toast rojo preventivo para alertar al usuario que la casa inteligente 
                    // perdió total conectividad con la base de datos de MySQL y con el servidor.
                    // ============================================================================
                    M.toast({
                        html: `❌ Error de Red: Servidor fuera de servicio o inalcanzable.`,
                        displayLength: 3500,
                        classes: 'rounded red darken-2' // Globo rojo estricto de error crítico
                    });
                    // ============================================================================
                }
            }
        };

        // 3. Abrir el canal apuntando al endpoint de control del backend Express
        consultaWiz.open("POST", "/devices/control-wiz", true);
        
        consultaWiz.setRequestHeader("Content-Type", "application/json");
        
        // 🟢 UNIFICADO: Enviamos la MAC física para que el Backend resuelva el hardware en RAM/MySQL
        consultaWiz.send(JSON.stringify({
            mac: this.mac,
            brillo: this.brillo,
            temperatura: this.temperatura
        }));
    }
}
