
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

        const consultaWiz: XMLHttpRequest = new XMLHttpRequest();
        
        consultaWiz.onreadystatechange = () => {
            if (consultaWiz.readyState === 4) {
                if (consultaWiz.status === 200) {
                    let respuestaServidor = JSON.parse(consultaWiz.responseText);
                    
                    // Guardamos la IP simulada que nos devolvió Express en la variable heredada
                    this.ip = respuestaServidor.ip; 

                    console.log(`¡Backend recibió la actualización para MAC ${this.mac} con éxito! IP resuelta: ${this.ip}`);
                } else {
                    console.error("Falló la comunicación con el servidor: " + consultaWiz.status);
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
