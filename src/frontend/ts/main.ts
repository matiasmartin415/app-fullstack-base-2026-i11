// ============================================================================
// 📑 PRIMERAS FUNCIONES (SayHello, ClearText y Validaciones de texto iniciales)
// ============================================================================
function SayHello() {
    let cajaTexto = document.getElementById("textarea_1") as HTMLInputElement;
    let contenedorMensaje = document.getElementById("mensaje_ayuda") as HTMLElement; 
    
    if (!contenedorMensaje) {
        console.error("El elemento 'mensaje_ayuda' no existe en el HTML.");
        return; 
    }

    let texto: string = cajaTexto.value.trim();

    if (texto === "") {
        contenedorMensaje.innerText = "❌ Error: ¡No puedes enviar un texto vacío!";
        contenedorMensaje.style.color = "red";
    } 
    else if (texto.length < 5) {
        contenedorMensaje.innerText = "⚠️ Alerta: El texto debe tener al menos 5 letras.";
        contenedorMensaje.style.color = "orange";
    } 
    else {
        contenedorMensaje.innerText = "✅ ¡Texto válido y procesado correctamente!";
        contenedorMensaje.style.color = "green";
        cajaTexto.value = `Procesado: ${texto.toUpperCase()}`;
    }
}

function ClearText() {
    let cajaTexto = document.getElementById("textarea_1") as HTMLInputElement;
    let contenedorMensaje = document.getElementById("mensaje_ayuda") as HTMLElement; 
    
    if (cajaTexto) cajaTexto.value = "";
    if (contenedorMensaje) contenedorMensaje.innerText = ""; 
}

// ============================================================================
// 🏫 CLASE CONTROLADORA CENTRAL (Estructura formal exigida por el profesor)
// ============================================================================
class Main implements EventListenerObject {
    private panelFormulario: HTMLDivElement;
    private formulario: HTMLFormElement;
    private selectTipo: HTMLSelectElement;
    private txtNombre: HTMLInputElement;
    private txtDescripcion: HTMLInputElement;
    private txtMac: HTMLInputElement; 
    private lblMensaje: HTMLParagraphElement;

    constructor() {
        this.panelFormulario = document.getElementById("contenedor-formulario-alta") as HTMLDivElement;
        this.formulario = document.getElementById("formulario-dispositivo") as HTMLFormElement;
        this.selectTipo = document.getElementById("form-tipo") as HTMLSelectElement;
        this.txtNombre = document.getElementById("form-nombre") as HTMLInputElement;
        this.txtDescripcion = document.getElementById("form-descripcion") as HTMLInputElement;
        this.txtMac = document.getElementById("form-mac") as HTMLInputElement;
        this.lblMensaje = document.getElementById("form-mensaje") as HTMLParagraphElement;
    }

    // 🎛️ EMBUDO CENTRALIZADOR DE CLICS (Mundo 1 - Fijos)
    public handleEvent(object: Event): void {
        const elementoClickeado = object.target as HTMLElement;

        if (elementoClickeado.id === "btn-mostrar-formulario") {
            if (this.panelFormulario) this.panelFormulario.hidden = false;
        } 
        else if (elementoClickeado.id === "btn-cancelar-alta") {
            if (this.panelFormulario) this.panelFormulario.hidden = true;
            if (this.lblMensaje) this.lblMensaje.innerText = ""; 
        }
    }

    // 📡 MÉTODO POST: ENVIAR NUEVO DISPOSITIVO AL SERVIDOR (XMLHttpRequest de la cátedra)
    public guardarNuevoDispositivo(evento: Event): void {
        evento.preventDefault(); 

        // 🛡️ CONDICIÓN SOLICITADA: Para lámparas WiZ (Tipo 3): Nombre, Descripción y MAC obligatorios
        if (this.selectTipo.value === "3") {
            if (this.txtNombre.value.trim() === "" || 
                this.txtDescripcion.value.trim() === "" || 
                this.txtMac.value.trim() === "") {
                
                this.lblMensaje.innerText = "⚠️ Para una lámpara WiZ, el Nombre, la Descripción y la MAC son obligatorios.";
                this.lblMensaje.style.color = "orange";
                return; 
            }
        }

        // Armamos el paquete de datos. Mandamos la IP vacía "" para resolver por ARP en el backend
        const nuevoDispositivo = {
            name: this.txtNombre.value,
            description: this.txtDescripcion.value,
            type: parseInt(this.selectTipo.value),
            state: 0,
            ip: "", // 🚀 Viaja vacío: Express se encargará de completarlo en la siguiente etapa usando la MAC
            mac: this.txtMac.value.trim()
        };

        let consultaPost: XMLHttpRequest = new XMLHttpRequest();

        consultaPost.onreadystatechange = () => {
            if (consultaPost.readyState == 4) {
                if (consultaPost.status == 201 || consultaPost.status == 200) {
                    this.lblMensaje.innerText = `✅ ¡${nuevoDispositivo.name} guardado con éxito!`;
                    this.lblMensaje.style.color = "green";
                    
                    this.formulario.reset(); 
                    if (this.panelFormulario) this.panelFormulario.hidden = true; 

                    this.buscarDevices(); // Refresca el listado automáticamente
                } else {
                    this.lblMensaje.innerText = "❌ Error en el servidor al guardar.";
                    this.lblMensaje.style.color = "red";
                }                
            }
        };

        //consultaPost.open("POST", "http://localhost:8000/devices/add", true);
        // 🛠️ Cambiá la línea del open eliminando la IP y el puerto:
        consultaPost.open("POST", "/devices/add", true);

        consultaPost.setRequestHeader("Content-Type", "application/json");
        consultaPost.send(JSON.stringify(nuevoDispositivo));
    }

    // 🎨 MÉTODO GET: RECUPERAR EL LISTADO (INYECCIÓN DE BOTONES SÓLO PARA LÁMPARAS SIMPLES)
    public buscarDevices(): void {
        let consultaGet: XMLHttpRequest = new XMLHttpRequest();
        
        consultaGet.onreadystatechange = () => {
            if (consultaGet.readyState == 4) {
                if (consultaGet.status == 200) {
                    let ul: HTMLElement = document.getElementById("dFormulario") as HTMLElement; 
                    
                    if (ul) {
                        ul.innerHTML = ""; // 🧹 Limpieza de panel para evitar duplicados

                        // Usamos el molde oficial de la cátedra
                        let devices: Array<Device> = JSON.parse(consultaGet.responseText);
                         
                        for (let s of devices) {
                            // 🔌 OPCIÓN SELECTIVA: Si es Lámpara Común/Simple (Tipo 1), fabricamos etiquetas HTML reales con botones
                            if (s.type === 1) {
                                ul.innerHTML += `
                                    <li class="collection-item avatar" style="display: flex; align-items: center; justify-content: space-between; padding: 10px 20px; border-bottom: 1px solid #e0e0e0;">
                                        <div style="display: flex; align-items: center;">
                                            <i class="material-icons circle yellow darken-2" style="font-size: 24px; background-color: #fbc02d; color: white; padding: 8px; border-radius: 50%; margin-right: 15px;">wb_incandescent</i>
                                            <div>
                                                <span class="title" style="font-weight: bold; display: block;">${s.name}</span>
                                                <span class="grey-text" style="font-size: 0.9rem;">${s.description}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <button class="btn-small waves-effect waves-light blue" style="border-radius: 4px;">Encender</button>
                                            <button class="btn-small waves-effect waves-light red" style="border-radius: 4px; margin-left: 5px;">Apagar</button>
                                        </div>
                                    </li>`;
                            } 
                            // 🛸 VENTILADORES (2), WIZ (3) Y PORTONES (4): Se quedan en el formato rústico plano exigido por el profesor
                            else {
                                ul.innerHTML += `<li class="collection-item">${s.name} - ${s.description}</li>`;
                            }
                        }
                    }
                } else {
                    console.log("Algo salio mal en el GET: " + consultaGet.status);
                }                
            }
        };

        //consultaGet.open("GET", "http://localhost:8000/devices", true);
        // 🛠️ Cambiá la línea del open eliminando la IP y el puerto:
        consultaGet.open("GET", "/devices", true);

        consultaGet.send();
    }

}

// ============================================================================
// 🔌 CARGADOR DE ENTRADA (Mundo 1 - Registro de escuchas fijos del panel)
// ============================================================================
window.addEventListener("load", () => {
    console.log("¡El módulo de control se ha cargado correctamente!");

    // 1. Instanciamos el Cerebro Controlador único de la pantalla
    let miClase: Main = new Main();

    // 2. Traemos la lista inicial de forma automática apenas abre el dashboard
    miClase.buscarDevices();

    // 3. Vinculamos los botones estáticos del formulario (Mundo 1)
    let btnMostrar = document.getElementById("btn-mostrar-formulario") as HTMLInputElement;
    if (btnMostrar) btnMostrar.addEventListener("click", miClase);

    let btnCancelar = document.getElementById("btn-cancelar-alta") as HTMLInputElement;
    if (btnCancelar) btnCancelar.addEventListener("click", miClase);

    let formularioHtml = document.getElementById("formulario-dispositivo") as HTMLFormElement;
    if (formularioHtml) {
        formularioHtml.addEventListener("submit", (e) => miClase.guardarNuevoDispositivo(e));
    }
    
    // 🧹 ¡COMPLETAMENTE LIMPIO DE IPS FIJAS Hardcodeadas! 
    // Ahora todo el sistema depende exclusivamente del formulario.
});
