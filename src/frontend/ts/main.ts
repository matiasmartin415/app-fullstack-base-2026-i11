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

        // 🚨 2. ADUANA DE BARRAS DESLIZANTES (Estructura Escalable y Explícita por Tipo)
        else if (elementoClickeado.id.startsWith("range_")) {
            let slider = elementoClickeado as HTMLInputElement;
            let idDispositivo: number = parseInt(slider.id.substring(6)); // Corta "range_"
            let valorIntensidad: number = parseInt(slider.value); 
            
            // 🟢 EXTRACTOR DINÁMICO: Recupera la MAC de la base de datos
            let macReal: string = slider.getAttribute("data-mac") || "00:00:00:00:00:00";
            
            // 🔍 DETECTOR BLINDADO: Leemos el tipo real mirando el código HTML de su tarjeta contenedora
            let tipoReal: number = 0;
            let tarjetaContenedora = slider.closest('.collection-item');
            
            if (tarjetaContenedora) {
                if (tarjetaContenedora.innerHTML.includes("(Persiana)")) {
                    tipoReal = 5;
                } else if (tarjetaContenedora.innerHTML.includes("(WiZ)")) {
                    tipoReal = 3;
                }
                // 💡 El día de mañana sumás otro acá de forma limpísima:
                // else if (tarjetaContenedora.innerHTML.includes("(Dimmer)")) { tipoReal = 6; }
            }

            // ============================================================================
            // 🔀 BIFURCACIÓN ESTRICTA POR HARDWARE
            // ============================================================================
            
            // 🪟 CONDICIONAL EXPLICITO 1: PERSIANA (Tipo 5)
            if (tipoReal === 5) {
                console.log(`[Slider Persiana] 🪟 ID: ${idDispositivo} | MAC: ${macReal} | Posición: ${valorIntensidad}%`);
                
                // Instanciación formal POO usando tu persiana.ts
                let miPersiana: Persiana = new Persiana(macReal);
                miPersiana.id = idDispositivo;
                
                // Gatilla su cartero asincrónico exclusivo hacia /devices/control-persiana
                miPersiana.cambiarPosicion(valorIntensidad);
            } 
            
            // 💡 CONDICIONAL EXPLICITO 2: LÁMPARA WIZ (Tipo 3)
            else if (tipoReal === 3) {
                console.log(`[Slider WiZ] 💡 ID: ${idDispositivo} | MAC: ${macReal} | Brillo: ${valorIntensidad}%`);

                // Instanciación formal POO usando tu lamparaWiz.ts
                let luzWiz: LamparaWiz = new LamparaWiz(macReal);
                luzWiz.id = idDispositivo;
                
                // Gatilla su cartero asincrónico original hacia /devices/control-wiz
                luzWiz.cambiarAjustes(valorIntensidad, 4000);
            }
            
            // 🚫 CONTROL DE SEGURIDAD: Evita cuelgues si hay un slider extraño en el HTML
            else {
                console.warn(`⚠️ [Aduana Sliders] Se detectó un range_ con ID ${idDispositivo} pero no coincide con ningún tipo conocido.`);
            }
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
                     
                       // 🔍 BUCLE FOR PRINCIPAL DE RENDERIZADO VISUAL (Restaurado y Conectado)
                    for (let s of devices) {
                        let item: string = `<li class="collection-item avatar" style="display: flex; align-items: center;">`;
                            
                        if (s.type == 1) {
                            // Lámpara Común (Amarilla) - Intacto
                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #fbc02d; position: absolute; left: 15px; overflow: hidden;">
                                        <img src="./static/images/lightbulb.png" alt="" style="width: 75%; height: 75%; object-fit: contain;">
                                     </div>
                                     <div style="margin-left: 60px;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name}</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                     </div>`;
                        } 
                        else if (s.type === 3) {
                            // 🔮 Lámpara WiZ: Con su Slider e IP/MAC intactos
                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #1565c0; position: absolute; left: 15px; overflow: hidden;">
                                        <img src="./static/images/lightbulb.png" alt="" style="width: 75%; height: 75%; object-fit: contain; filter: hue-rotate(195deg) saturate(200%);">
                                     </div>
                                     <div style="margin-left: 60px; width: 55%;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name} (WiZ)</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                        <div class="range-field" style="margin-top: 5px; padding: 0;">
                                            <input type="range" id="range_${s.id}" data-mac="${s.mac}" data-type="${s.type}" min="0" max="100" value="${s.state}">
                                        </div>
                                     </div>`;
                        } 
                        else if (s.type == 2) {
                            // Ventilador de Aspas (Gris) - Intacto
                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #e0e0e0; position: absolute; left: 15px; overflow: hidden;">
                                        <img src="./static/images/fan.png" alt="" style="width: 80%; height: 80%; object-fit: contain;">
                                     </div>
                                     <div style="margin-left: 60px;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name}</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                     </div>`;
                        } 
                        else if (s.type == 4) {
                            // 🚗 Portón Automatizado / Cochera - Intacto
                            let textoEstado: string = "";
                            let colorEstado: string = "";

                            if (s.state === 1) {
                                textoEstado = "🟢 ABIERTO (Sensor Reed Switch)";
                                colorEstado = "#2e7d32"; 
                            } else {
                                textoEstado = "🔴 CERRADO (Sensor Reed Switch)";
                                colorEstado = "#c62828"; 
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
                        else if (s.type == 5) {
                            // 🪟 Persiana Analógica: Agregada limpiamente en la hilera del dibujo principal
                            item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #7e57c2; position: absolute; left: 15px; overflow: hidden;">
                                        <i class="material-icons" style="color: white;">blinds</i>
                                     </div>
                                     <div style="margin-left: 60px; width: 55%;">
                                        <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name} (Persiana)</span>
                                        <p style="margin: 0; color: #616161;">${s.description}</p>
                                        <div class="range-field" style="margin-top: 5px; padding: 0;">
                                            <input type="range" id="range_${s.id}" data-mac="${s.mac}" data-type="${s.type}" min="0" max="100" value="${s.state}">
                                        </div>
                                     </div>`;
                        }

                        // 🎛️ 2. INYECCIÓN DE CONTROLES LATERALES DERECHOS REPARADO
                        if (s.type == 4) {
                            // Botones pulsadores compactos exclusivos para el portón
                            item += `
                                <div class="secondary-content" style="position: absolute; right: 15px; top: 20px; display: flex; gap: 8px;">
                                    <button id="btn_abrir_${s.id}" class="btn-small waves-effect waves-light green" style="font-weight: bold; padding: 0 12px;">ABRIR</button>
                                    <button id="btn_cerrar_${s.id}" class="btn-small waves-effect waves-light red" style="font-weight: bold; padding: 0 12px;">CERRAR</button>
                                </div>`;
                        } else {
                            // 🟢 RESTAURADO CON ÉXITO: El interruptor On/Off vuelve a estar disponible para tus lámparas, ventiladores y la WiZ (Tipo 3)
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

                        // Cerramos el ítem de la colección y lo volcamos a la pantalla
                        item += `</li>`;
                        ul.innerHTML += item; 
                    }


                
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

                        if (s.type === 5) {
                            let slider: HTMLInputElement = document.getElementById("range_" + s.id) as HTMLInputElement;
                            // Usamos "input" para que transmita en vivo mientras arrastrás (o "change" si preferís al soltar)
                            if (slider) slider.addEventListener("change", this);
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
