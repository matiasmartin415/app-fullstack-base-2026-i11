class LamparaWiz {
    private ip: string;
    private brillo: number = 100;
    private temperatura: number = 4000;

    constructor(ipDeLaLampara: string) {
        this.ip = ipDeLaLampara; 
    }

    public cambiarAjustes(nuevoBrillo: number, nuevaTemp: number): void {
        this.brillo = nuevoBrillo;
        this.temperatura = nuevaTemp;

        console.log(`[POO] Enviando orden a lámpara WiZ en ${this.ip}. Brillo: ${this.brillo}%, Temp: ${this.temperatura}K`);

        // 1. Cambiado Fetch por XMLHttpRequest nativo (Exigencia de la cátedra)
        const consultaWiz: XMLHttpRequest = new XMLHttpRequest();
        
        // 2. Configurar el callback para escuchar la respuesta asíncrona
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
        consultaWiz.open("POST", "http://localhost:8000/control-wiz/", true);
        
        // Encabezado de red obligatorio para avisar que viaja un JSON
        consultaWiz.open("POST", "http://localhost:8000/control-wiz/", true);
        consultaWiz.setRequestHeader("Content-Type", "application/json");

        // 4. Enviar el cartero con los parámetros empaquetados en un String
        consultaWiz.send(JSON.stringify({
            ip: this.ip,
            brillo: this.brillo,
            temperatura: this.temperatura
        }));
    }
}
