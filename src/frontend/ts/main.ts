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
// 🏫 CLASE CONTROLADORA CENTRAL (Estructura formal 100% Dinámica y Conectada)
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

    // 🎛️ EMBUDO CENTRALIZADOR DE CLICS Y CAMBIOS (Captura Switches y Deslizadores en Vivo)
    public handleEvent(object: Event): void {
        const elementoClickeado = object.target as HTMLElement;

        // 🚨 1. ADUANA DE SWITCHES ESTRICTA (Solo para Lámparas comunes, WiZ y Ventiladores)
        if (elementoClickeado.id.startsWith("cb_")) {
            let cbSwitch = elementoClickeado as HTMLInputElement;
            let idDispositivo: number = parseInt(cbSwitch.id.substring(3)); // Corta "cb_"
            let nuevoEstado: number = cbSwitch.checked ? 1 : 0; 

            console.log(`[Switch Dinámico] ID ${idDispositivo} cambiado a estado: ${nuevoEstado}`);

            let disp: Device = new Device();
            disp.id = idDispositivo;
            disp.state = nuevoEstado;

            this.cambiarEstadoBackend(disp);
        } 

        // 🚨 2. ADUANA DE BARRAS DESLIZANTES (Intensidad WiZ Tipo 3 - 100% Dinámica)
        else if (elementoClickeado.id.startsWith("range_")) {
            let slider = elementoClickeado as HTMLInputElement;
            let idDispositivo: number = parseInt(slider.id.substring(6)); 
            let valorIntensidad: number = parseInt(slider.value); 
            
            // 🟢 EXTRACTOR DINÁMICO: Lee la MAC que inyectamos en el HTML
            let macReal: string = slider.getAttribute("data-mac") || "00:00:00:00:00:00";

            console.log(`[Slider WiZ] ID ${idDispositivo} | MAC Real: ${macReal} | Intensidad: ${valorIntensidad}%`);

            // 🚀 INSTANCIACIÓN POO REAL: Nace el objeto con los datos genuinos de tu base de datos
            let luzWiz: LamparaWiz = new LamparaWiz(macReal);
            luzWiz.id = idDispositivo;
            
            // 📡 Se dispara el método especializado de tu clase hija
            luzWiz.cambiarAjustes(valorIntensidad, 4000);
        }

        // 🚨 3. ¡REINCORPORADO ACÁ! PULSADOR ABRIR PORTÓN (Tipo 4) 🚗🟢
        else if (elementoClickeado.id.startsWith("btn_abrir_")) {
            let idDispositivo: number = parseInt(elementoClickeado.id.substring(10)); // Corta "btn_abrir_"
            console.log(`[Pulsador Cochera] 🟢 Comando enviado: ABRIR PORTÓN ID ${idDispositivo}`);
            
            let disp: Device = new Device();
            disp.id = idDispositivo;
            disp.state = 1; // 1 = Orden de abrir
            this.cambiarEstadoBackend(disp); 
        }
        // 🚨 4. ¡REINCORPORADO ACÁ! PULSADOR CERRAR PORTÓN (Tipo 4) 🚗🔴
        else if (elementoClickeado.id.startsWith("btn_cerrar_")) {
            let idDispositivo: number = parseInt(elementoClickeado.id.substring(11)); // Corta "btn_cerrar_"
            console.log(`[Pulsador Cochera] 🔴 Comando enviado: CERRAR PORTÓN ID ${idDispositivo}`);
            
            let disp: Device = new Device();
            disp.id = idDispositivo;
            disp.state = 0; // 0 = Orden de cerrar
            this.cambiarEstadoBackend(disp);
        }
        // 🟢 5. FILTROS ESTÁTICOS: Controles del panel del formulario alta (Funcionando impecable)
        else if (elementoClickeado.id === "btn-mostrar-formulario") {
            if (this.panelFormulario) this.panelFormulario.hidden = false;
        } 
        else if (elementoClickeado.id === "btn-cancelar-alta") {
            if (this.panelFormulario) this.panelFormulario.hidden = true;
            if (this.lblMensaje) this.lblMensaje.innerText = ""; 
        }
        else {
            this.buscarDevices();
        }
    }




    private cambiarEstadoBackend(disp: Device): void {
        let consulta: XMLHttpRequest = new XMLHttpRequest();
        consulta.open("POST", "/devices/update-state", true); 
        consulta.setRequestHeader("Content-Type", "application/json");
        consulta.send(JSON.stringify(disp));
    }

    public guardarNuevoDispositivo(evento: Event): void {
        evento.preventDefault(); 

        if (this.selectTipo.value === "3" || this.selectTipo.value === "4") {
            if (this.txtNombre.value.trim() === "" || 
                this.txtDescripcion.value.trim() === "" || 
                this.txtMac.value.trim() === "") {
                
                this.lblMensaje.innerText = "⚠️ Para este dispositivo inteligente, el Nombre, la Descripción y la MAC son obligatorios.";
                this.lblMensaje.style.color = "orange";
                return; 
            }
        }

        const nuevoDispositivo = {
            name: this.txtNombre.value,
            description: this.txtDescripcion.value,
            type: parseInt(this.selectTipo.value),
            state: 0,
            ip: "", 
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
                    this.buscarDevices(); 
                } else {
                    this.lblMensaje.innerText = "❌ Error en el servidor al guardar.";
                    this.lblMensaje.style.color = "red";
                }                
            }
        };

        consultaPost.open("POST", "/devices/add", true);
        consultaPost.setRequestHeader("Content-Type", "application/json");
        consultaPost.send(JSON.stringify(nuevoDispositivo));
    }

        public buscarDevices(): void {
        let consultaGet: XMLHttpRequest = new XMLHttpRequest();
        
        consultaGet.onreadystatechange = () => {
            if (consultaGet.readyState == 4 && consultaGet.status == 200) {
                let ul: HTMLElement = document.getElementById("dFormulario") as HTMLElement; 
                
                if (ul) {
                    ul.innerHTML = ""; 
                    // 📥 Pescamos el listado real (Lampara 1 y Ventilador 1) del index.ts 🚀
                    let devices: Array<Device> = JSON.parse(consultaGet.responseText);
                     
                    // 🔍 BUCLE FOR PRINCIPAL DE RENDERIZADO VISUAL
                    for (let s of devices) {
                        let item: string = `<li class="collection-item avatar" style="display: flex; align-items: center;">`;
                            
                        if (s.type == 1) {
                            // Lámpara Común (Amarilla)
                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #fbc02d; position: absolute; left: 15px; overflow: hidden;">
                                        <img src="./static/images/lightbulb.png" alt="" style="width: 75%; height: 75%; object-fit: contain;">
                                     </div>
                                     <div style="margin-left: 60px;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name}</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                     </div>`;
                        } 
                        else if (s.type === 3) {
                            // 🔮 Lámpara WiZ: Barra deslizante HTML5 Range oficial dentro de un DIV limpio
                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #1565c0; position: absolute; left: 15px; overflow: hidden;">
                                        <img src="./static/images/lightbulb.png" alt="" style="width: 75%; height: 75%; object-fit: contain; filter: hue-rotate(195deg) saturate(200%);">
                                     </div>
                                     <div style="margin-left: 60px; width: 55%;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name} (WiZ)</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                        <div class="range-field" style="margin-top: 5px; padding: 0;">
                                            <!-- 🟢 NUEVO: data-mac inyectado dinámicamente y value sincronizado con s.state -->
                                            <input type="range" id="range_${s.id}" data-mac="${s.mac}" min="0" max="100" value="${s.state}">
                                  
                                        </div>
                                     </div>`;
                        } 
                        else if (s.type == 2) {
                            // Ventilador de Aspas (Gris)
                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #e0e0e0; position: absolute; left: 15px; overflow: hidden;">
                                        <img src="./static/images/fan.png" alt="" style="width: 80%; height: 80%; object-fit: contain;">
                                     </div>
                                     <div style="margin-left: 60px;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name}</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                     </div>`;
                        } 
                        else if (s.type == 4) {
                            // 🚗 Portón Automatizado / Cochera (Verde con Pulsadores e Indicador)
                            let textoEstado: string = "";
                            let colorEstado: string = "";

                            // Evaluación numérica estricta para evitar errores de tipo TS2367
                            if (s.state === 1) {
                                textoEstado = "🟢 ABIERTO (Sensor Reed Switch)";
                                colorEstado = "#2e7d32"; // Verde
                            } else {
                                textoEstado = "🔴 CERRADO (Sensor Reed Switch)";
                                colorEstado = "#c62828"; // Rojo
                            }

                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #2e7d32; position: absolute; left: 15px; overflow: hidden;">
                                        <img src="./static/images/cochera.png" alt="" style="width: 75%; height: 75%; object-fit: contain;">
                                     </div>
                                     <div style="margin-left: 60px;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name}</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                        <span style="font-weight: bold; font-size: 0.85rem; color: ${colorEstado}; display: block; margin-top: 4px;">${textoEstado}</span>
                                     </div>`;
                        }

                        // 🎛️ 2. INYECCIÓN DE CONTROLES LATERALES DERECHOS SEGÚN CORRESPONDA
                        if (s.type == 4) {
                            // Dos botones pulsadores compactos para el portón
                            item += `
                                <div class="secondary-content" style="position: absolute; right: 15px; top: 20px; display: flex; gap: 8px;">
                                    <button id="btn_abrir_${s.id}" class="btn-small waves-effect waves-light green" style="font-weight: bold; padding: 0 12px;">ABRIR</button>
                                    <button id="btn_cerrar_${s.id}" class="btn-small waves-effect waves-light red" style="font-weight: bold; padding: 0 12px;">CERRAR</button>
                                </div>`;
                        } else {
                            // Interruptor universal On/Off para lámparas comunes, WiZ y ventiladores
                            item += `
                                <a href="#!" class="secondary-content" style="position: absolute; right: 15px; top: 25px;">
                                    <div class="switch">
                                        <label>
                                            Off
                                            <input id="cb_${s.id}" type="checkbox" ${s.state === 1 ? 'checked' : ''}>
                                            <span class="lever"></span>
                                            On
                                        </label>
                                    </div>
                                </a>`;
                        }

                        item += `</li>`;
                        ul.innerHTML += item;
                    } // 🔒 Cierre del bucle principal for

                
                    // 🎧 EL SEGUNDO BUCLE OBLIGATORIO: Conecta las escuchas a todos los controles dinámicos
                     // ====================================================================
                    // 🎧 EL SEGUNDO BUCLE OBLIGATORIO: ¡REEMPLAZÁ ÚNICAMENTE ESTE BLOQUE!
                    // ====================================================================
                    for (let s of devices) {
                        if (s.type === 1 || s.type === 2) {
                            let cbSwitch: HTMLInputElement = document.getElementById("cb_" + s.id) as HTMLInputElement;
                            if (cbSwitch) cbSwitch.addEventListener("click", this);
                        }

                        if (s.type === 3) {
                            let cbSwitch: HTMLInputElement = document.getElementById("cb_" + s.id) as HTMLInputElement;
                            if (cbSwitch) cbSwitch.addEventListener("click", this);

                            let slider: HTMLInputElement = document.getElementById("range_" + s.id) as HTMLInputElement;
                            if (slider) slider.addEventListener("change", this);
                        }

                        if (s.type === 4) {
                            let btnAbrir = document.getElementById(`btn_abrir_${s.id}`) as HTMLButtonElement;
                            if (btnAbrir) btnAbrir.addEventListener("click", this);

                            let btnCerrar = document.getElementById(`btn_cerrar_${s.id}`) as HTMLButtonElement;
                            if (btnCerrar) btnCerrar.addEventListener("click", this);
                        }
                    }
                    // ====================================================================


                }
            }
        };

        consultaGet.open("GET", "/devices", true);
        consultaGet.send();
    }
}

// ============================================================================
// 🔌 CARGADOR DE ENTRADA (Mundo 1 - Registro de escuchas fijos del panel)
// ============================================================================
window.addEventListener("load", () => {
    console.log("¡El módulo de control se ha cargado correctamente!");

    let miClase: Main = new Main();
    miClase.buscarDevices();

    let btnMostrar = document.getElementById("btn-mostrar-formulario") as HTMLInputElement;
    if (btnMostrar) btnMostrar.addEventListener("click", miClase);

    let btnCancelar = document.getElementById("btn-cancelar-alta") as HTMLInputElement;
    if (btnCancelar) btnCancelar.addEventListener("click", miClase);

    let formularioHtml = document.getElementById("formulario-dispositivo") as HTMLFormElement;
    if (formularioHtml) {
        formularioHtml.addEventListener("submit", (e) => miClase.guardarNuevoDispositivo(e));
    }
    
    let btnConsultar = document.getElementById("btn") as HTMLButtonElement;
    if (btnConsultar) btnConsultar.addEventListener("click", miClase);
});
