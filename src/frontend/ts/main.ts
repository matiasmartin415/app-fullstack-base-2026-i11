
declare var M: any; // 🟢 Va en la línea 1 de tu main.ts para habilitar el objeto global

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

        // ============================================================================
    // 🟢 PEGÁ LAS DOS VARIABLES EXACTAMENTE ACÁ ABAJO:
    // ============================================================================
    private idSeleccionadoParaToggle: number | null = null;
    private estadoActivoSeleccionado: number | null = null;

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

        // ============================================================================
        // 🟢 PEGÁ LA NUEVA ADUANA 4.5 EXACTAMENTE ACÁ ADENTRO:
        // ============================================================================
        else if (elementoClickeado.closest('.collection-item')) {
            let tarjeta = elementoClickeado.closest('.collection-item') as HTMLElement;
            let inputInterno = tarjeta.querySelector('input');
            
            if (inputInterno) {
                let idExtraido = parseInt(inputInterno.id.replace("range_", "").replace("cb_", ""));
                this.idSeleccionadoParaToggle = idExtraido;

                // Detectamos el estado visual por la opacidad del style inyectado en el for
                let estaInactivo = tarjeta.style.opacity === "0.65" || tarjeta.getAttribute("style")?.includes("opacity: 0.65") || false;
                this.estadoActivoSeleccionado = estaInactivo ? 0 : 1;

                console.log(`[Selección] ID ${idExtraido} marcado. Estado actual: ${this.estadoActivoSeleccionado === 1 ? 'ACTIVO' : 'INACTIVO'}`);

                // Foco visual: despintamos marcos anteriores y asignamos marco azul de foco al actual
                document.querySelectorAll('.collection-item').forEach(li => (li as HTMLElement).style.border = "none");
                tarjeta.style.border = "2px solid #124580";

                // Mutamos el botón superior dinámico al instante
                let btnToggle = document.getElementById("btn-toggle-dispositivo") as HTMLButtonElement;
                if (btnToggle) {
                    btnToggle.disabled = false;
                    if (this.estadoActivoSeleccionado === 1) {
                        btnToggle.innerText = "Desactivar Equipo";
                        btnToggle.className = "btn waves-effect waves-light orange";
                    } else {
                        btnToggle.innerText = "Activar Equipo";
                        btnToggle.className = "btn waves-effect waves-light green";
                    }
                }
            }
        }

        // 🟢 5. FILTROS ESTÁTICOS: Controles del panel del formulario alta (Funcionando impecable)
        else if (elementoClickeado.id === "btn-mostrar-formulario") {
            if (this.panelFormulario) this.panelFormulario.hidden = false;
        } 
        else if (elementoClickeado.id === "btn-cancelar-alta") {
            if (this.panelFormulario) this.panelFormulario.hidden = true;
            if (this.lblMensaje) this.lblMensaje.innerText = ""; 
        }

        // ============================================================================
        // 🟢 EL FRENO DE MANO QUE FALTABA: Si clickea el botón toggle, frena el refresco
        // ============================================================================
        else if (elementoClickeado.id === "btn-toggle-dispositivo") {
            // Retornamos vacío para que no ejecute el else de abajo y deje trabajar al botón libre
            return;
        }

        else {
            this.buscarDevices();
        }
    }

    private cambiarEstadoBackend(disp: Device): void {
        let consolaVisual = document.getElementById("textarea_1") as HTMLTextAreaElement;

        if (consolaVisual) {
            // 🟢 Tu log original en la caja de siempre
            consolaVisual.value += `\n[OUT] 📤 Enviando orden de cambio de estado hacia el servidor...`;
            consolaVisual.scrollTop = consolaVisual.scrollHeight;
        }

        // 📤 TOAST DE SALIDA: Sumamos el globo gris flotante en paralelo
        M.toast({
            html: '📤 Enviando orden hacia el servidor...',
            displayLength: 2000,
            classes: 'rounded grey darken-3'
        });

        let consulta: XMLHttpRequest = new XMLHttpRequest();

        consulta.onreadystatechange = () => {
            if (consulta.readyState === 4 && consulta.status === 200) {
                if (consolaVisual) {
                    // 🟢 PARSEAMOS LA RESPUESTA REAL DE NODE:
                    let respuestaNode = JSON.parse(consulta.responseText);
                    
                    // Tu inyección original en la caja de siempre
                    consolaVisual.value += `\nnode-backend-1  | ${respuestaNode.mensaje}`;
                    consolaVisual.scrollTop = consolaVisual.scrollHeight;

                    // 📥 TOAST DE ENTRADA: Sumamos el globo verde flotante con la respuesta legítima
                    M.toast({
                        html: `✅ Respuesta: ${respuestaNode.mensaje}`,
                        displayLength: 3500,
                        classes: 'rounded green darken-2'
                    });
                }
            }
        };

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

    // 📡 DESPACHADOR ASINCRÓNICO TOGGLE: Cambia el bit activo (1 o 0) de forma rígida en MySQL
    public ejecutarToggleEstado(): void {
        if (this.idSeleccionadoParaToggle === null || this.estadoActivoSeleccionado === null) return;

        // 🟢 CABLE 1 (SALIDA): Captura el cuadro de la pantalla e imprime si se va a Activar o Desactivar
        let consolaVisual = document.getElementById("textarea_1") as HTMLTextAreaElement;
        if (consolaVisual) {
            let accionTexto: string = this.estadoActivoSeleccionado === 1 ? 'DESACTIVAR' : 'ACTIVAR';
            consolaVisual.value += `\n[OUT] 🔘 Solicitando ${accionTexto} para el Equipo ID: ${this.idSeleccionadoParaToggle}...`;
            consolaVisual.scrollTop = consolaVisual.scrollHeight;
        }

        console.log(`[POO Toggle] Cambiando estado para ID: ${this.idSeleccionadoParaToggle}...`);

        let nuevoEstadoLogico = this.estadoActivoSeleccionado === 1 ? 0 : 1;
        let consultaToggle: XMLHttpRequest = new XMLHttpRequest();
        
        consultaToggle.onreadystatechange = () => {
            if (consultaToggle.readyState === 4 && consultaToggle.status === 200) {
                console.log("¡Estado modificado con éxito en MySQL!");
                
                // 🟢 CABLE 2 (ENTRADA): Al recibir el 200 OK del backend, estampamos la confirmación en el cuadro
                if (consolaVisual) {
                    let resultadoTexto: string = nuevoEstadoLogico === 0 ? 'DESACTIVADO (Tarjeta Gris)' : 'ACTIVADO (Tarjeta Blanca)';
                    consolaVisual.value += `\n[IN]  ✅ ¡MySQL OK! El Equipo ID ${this.idSeleccionadoParaToggle} quedó ${resultadoTexto}.`;
                    consolaVisual.scrollTop = consolaVisual.scrollHeight;
                }
                
                this.idSeleccionadoParaToggle = null;
                this.estadoActivoSeleccionado = null;
                
                let btnToggle = document.getElementById("btn-toggle-dispositivo") as HTMLButtonElement;
                if (btnToggle) {
                    btnToggle.innerText = "Seleccione un Equipo";
                    btnToggle.className = "btn waves-effect waves-light grey";
                    btnToggle.disabled = true;
                }
                this.buscarDevices(); 
            }
        };

        consultaToggle.open("POST", "/devices/activar-desactivar", true);
        consultaToggle.setRequestHeader("Content-Type", "application/json");
        consultaToggle.send(JSON.stringify({ 
            id: this.idSeleccionadoParaToggle,
            nuevoEstado: nuevoEstadoLogico 
        }));
    }


    public buscarDevices(): void {
        let consultaGet: XMLHttpRequest = new XMLHttpRequest();
        
        consultaGet.onreadystatechange = () => {
            if (consultaGet.readyState == 4 && consultaGet.status == 200) {
                let ul: HTMLElement = document.getElementById("dFormulario") as HTMLElement; 
                
                if (ul) {
                    ul.innerHTML = ""; 
                    let devices: Array<Device> = JSON.parse(consultaGet.responseText);
                    
                    // 🎨 INSTANCIACIÓN POO: Creamos al dibujante en memoria
                    let dibujante: RenderManager = new RenderManager();

                    // 🟢 EL ACHIQUE HISTÓRICO: Le delegamos todo el laberinto visual al render.ts
                    // Le pasamos la lista fresca de MySQL y él nos devuelve el HTML idéntico armado
                    ul.innerHTML = dibujante.construirListado(devices);

                
                    // 🎧 EL SEGUNDO BUCLE OBLIGATORIOR DE ESCUCHAS (Se queda exactamente igual acá abajo):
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
                            if (slider) slider.addEventListener("change", this);
                        }
                    }
                }
            }
        };
        
        consultaGet.open("GET", "/devices/", true);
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

    // ============================================================================
    // 🟢 CENTRALIZADORES UNIVERSALES: Conectan toda tu pantalla a las aduanas
    // ============================================================================
    document.addEventListener("click", miClase);   // 🔌 Captura clics en las tarjetas
    //document.addEventListener("change", miClase);  // 🔌 Captura interruptores cb_
    //document.addEventListener("input", miClase);   // 🔌 Captura sliders range_

    // 🎛️ Conectamos el botón único dinámico superior
    let btnToggle = document.getElementById("btn-toggle-dispositivo") as HTMLButtonElement;
    if (btnToggle) {
        btnToggle.addEventListener("click", () => miClase.ejecutarToggleEstado());
    }

});
