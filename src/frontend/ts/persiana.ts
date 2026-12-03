// 🧱 CLASE HIJA PERSIANA: Molde dinámico por posición analógica 🪟🚀
class Persiana extends Device {
    
    private posicion: number = 0; // Porcentaje de apertura (0 a 100)

    constructor(macDeLaPersiana: string) {
        super(); // Invoca el constructor del padre de forma obligatoria en TypeScript
        this.mac = macDeLaPersiana; // Guarda la MAC en la variable heredada del padre Device
    }

    // 🟢 SINCRO: El nombre del método debe ser idéntico al que gatilla tu main.ts
    public cambiarPosicion(nuevaPosicion: number): void {
        this.posicion = nuevaPosicion;

        console.log(`[POO] Enviando orden a persiana por MAC: ${this.mac}. Posición elegida: ${this.posicion}%`);

        const consultaPersiana: XMLHttpRequest = new XMLHttpRequest();
        
        consultaPersiana.onreadystatechange = () => {
            if (consultaPersiana.readyState === 4) {
                if (consultaPersiana.status === 200) {
                    let respuestaServidor = JSON.parse(consultaPersiana.responseText);
                    
                    // Guardamos la IP que nos calculó el servidor en la variable heredada
                    this.ip = respuestaServidor.ip; 

                    console.log(`¡Backend recibió la actualización para MAC ${this.mac} con éxito! IP resuelta: ${this.ip}`);
                } else {
                    console.error("Falló la comunicación con el servidor: " + consultaPersiana.status);
                }
            }
        };

        // 3. Abrir el canal apuntando al nuevo endpoint de la persiana en Express
        consultaPersiana.open("POST", "/devices/control-persiana", true);
        
        consultaPersiana.setRequestHeader("Content-Type", "application/json");
        
        // 🟢 UNIFICADO: Enviamos la MAC física y el porcentaje para actualizar tu MySQL de forma rígida
        consultaPersiana.send(JSON.stringify({
            mac: this.mac,
            posicion: this.posicion
        }));
    }
}
