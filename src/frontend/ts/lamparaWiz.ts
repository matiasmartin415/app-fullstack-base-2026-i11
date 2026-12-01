// 🧱 CLASE HIJA: Hereda del molde base Device🚀
class LamparaWiz extends Device {
    
    private brillo: number = 100;
    private temperatura: number = 4000;

    constructor(ipDeLaLampara: string) {
        super(); // Invoca el constructor del padre en TypeScript
        this.ip = ipDeLaLampara; // Asigna el valor al atributo "ip" heredado del padre Device
    }

    public cambiarAjustes(nuevoBrillo: number, nuevaTemp: number): void {
        this.brillo = nuevoBrillo;
        this.temperatura = nuevaTemp;

        console.log(`[POO] Enviando orden a lámpara WiZ en ${this.ip}. Brillo: ${this.brillo}%, Temp: ${this.temperatura}K`);

        const consultaWiz: XMLHttpRequest = new XMLHttpRequest();
        
        consultaWiz.onreadystatechange = () => {
            if (consultaWiz.readyState === 4) {
                if (consultaWiz.status === 200) {
                    console.log(`¡Backend recibió la actualización para ${this.ip} con éxito!`);
                } else {
                    console.error("Falló la comunicación con el servidor: " + consultaWiz.status);
                }
            }
        };

        // 3. Abrir el canal apuntando al endpoint de control del backend Express
        // 🛠️ ANTERIOR (Ruta absoluta fija):
         //consultaWiz.open("POST", "http://localhost:8000/devices/control-wiz", true);
        consultaWiz.open("POST", "/devices/control-wiz", true);

        // 🟢 NUEVO (Ruta relativa automática para red local, celular y Docker sin romper enlaces):
        //consultaWiz.open("POST", "/control-wiz", true);
        
        consultaWiz.setRequestHeader("Content-Type", "application/json");
        consultaWiz.send(JSON.stringify({
            ip: this.ip,
            brillo: this.brillo,
            temperatura: this.temperatura
        }));
    }
}
