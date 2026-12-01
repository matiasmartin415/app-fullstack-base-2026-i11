// 🧱 CLASE HIJA PORTÓN: Hereda del molde base Device de la cátedra 🚗🚀
class Porton extends Device {
    // 🧠 Nota: "this.mac" e "this.ip" se heredan del padre Device automáticamente sin duplicar variables.
    private comando_estado: number = 0;   // 1 = Orden de Abrir, 0 = Orden de Cerrar
    private sensorReedSwitch: number = 0; // Atributo del sensor: 1 = ABIERTO, 0 = CERRADO

    constructor(macDeLaCochera: string) {
        super(); // Invoca el constructor del padre de forma obligatoria en TypeScript
        this.mac = macDeLaCochera; // Le asignamos el valor directamente a la variable heredada
    }

    public setSensorEstado(estadoSensor: number): void {
        this.sensorReedSwitch = estadoSensor;
    }

    public enviarComando(nuevoEstado: number): void {
        this.comando_estado = nuevoEstado;

        console.log(`[POO Portón] Despachando orden asíncrona por MAC: ${this.mac}...`);

        const consultaPorton: XMLHttpRequest = new XMLHttpRequest();
        
        consultaPorton.onreadystatechange = () => {
            if (consultaPorton.readyState === 4) {
                if (consultaPorton.status === 200) {
                    // 🧠 El servidor procesó el escaneo y nos devolvió la estructura con la IP resuelta (igual que la WiZ)
                    let respuestaServidor = JSON.parse(consultaPorton.responseText);
                    
                    // Guardamos la IP que nos devolvió el servidor en la variable heredada
                    this.ip = respuestaServidor.ip; 

                    // 💬 Lo vas a ver cantar con orgullo en tu pestaña Consola de inmediato
                    console.log(`¡¡ÉXITO!! Backend resolvió el Portón ${this.mac} en la IP: ${this.ip}. Estado del comando: ${this.comando_estado === 1 ? 'ABRIR' : 'CERRAR'}`);
                
                                    // 🟢 ¡NUEVO! LLAMADO DE REDIBUJADO ACÁ:
                    // Le avisa a la interfaz central que pida la lista fresca y actualice los colores en la pantalla
                    if (window && (window as any).main) {
                        (window as any).main.buscarDevices();
                    }

                } else {
                    console.error("Falló la comunicación del portón con el servidor: " + consultaPorton.status);
                }
            }
        };

        // Canal exclusivo para separar responsabilidades y no ensuciar a las lámparas
        // 🛠️ ANTERIOR (Ruta absoluta fija comentada para control de profesor Matias):
         //consultaPorton.open("POST", "http://localhost:8000/devices/control-porton", true);
        consultaPorton.open("POST", "/devices/control-porton", true);

        // 🟢 NUEVO (Ruta relativa automática portátil):
        //consultaPorton.open("POST", "/control-porton", true);
        
        consultaPorton.setRequestHeader("Content-Type", "application/json");
        
        // Enviamos la MAC física para que el Backend resuelva el hardware
        consultaPorton.send(JSON.stringify({
            mac: this.mac,
            state: this.comando_estado
        }));
    }
}
