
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
    // 🎛️ EMBUDO CENTRALIZADOR DE CLICS Y CAMBIOS (Captura Switches y Deslizadores en Vivo)
    public handleEvent(object: Event): void {
        const elementoClickeado = object.target as HTMLElement;


        // 🚨 1. ADUANA DE SWITCHES ESTRICTA (Solo para Lámparas comunes, WiZ y Ventiladores) - INTACTA
        if (elementoClickeado.id.startsWith("cb_")) {
            // ============================================================================
            // 🛡️ AISLANTE INTEGRAL DE RED (AGREGADO QUIRÚRGICO):
            // Frena el rebote nativo de Materialize. Le prohíbe al navegador procesar dos
            // veces el mismo clic, cortando la duplicación tanto del envío como de la recepción.
            // ============================================================================
            //object.preventDefault();
            object.stopPropagation();
            // ============================================================================           
           
            let cbSwitch = elementoClickeado as HTMLInputElement;
            let idDispositivo: number = parseInt(cbSwitch.id.substring(3)); 
            let nuevoEstado: number = cbSwitch.checked ? 1 : 0; 

            console.log(`[Switch Dinámico] ID ${idDispositivo} cambiado a estado: ${nuevoEstado}`);

            let disp: Device = new Device();
            disp.id = idDispositivo;
            disp.state = nuevoEstado;

            this.cambiarEstadoBackend(disp);
        } 

        // 🚨 2. ADUANA DE BARRAS DESLIZANTES (Estructura Escalable por Tipo) - INTACTA
        else if (elementoClickeado.id.startsWith("range_")) {

            // ============================================================================
            // 🛡️ AISLANTE DE EVENTOS EN SLIDERS (AGREGADO QUIRÚRGICO):
            // Frena la duplicación nativa del navegador al arrastrar y soltar la barra.
            // Garantiza un único Toast gris de envío y un único Toast verde de recepción.
            // ============================================================================
            object.stopPropagation();
            // ============================================================================

            let slider = elementoClickeado as HTMLInputElement;
            let idDispositivo: number = parseInt(slider.id.substring(6)); 
            let valorIntensidad: number = parseInt(slider.value); 
            
            let macReal: string = slider.getAttribute("data-mac") || "00:00:00:00:00:00";
            let tipoReal: number = 0;
            let tarjetaContenedora = slider.closest('.collection-item');
            
            if (tarjetaContenedora) {
                if (tarjetaContenedora.innerHTML.includes("(Persiana)")) {
                    tipoReal = 5;
                } else if (tarjetaContenedora.innerHTML.includes("(WiZ)")) {
                    tipoReal = 3;
                }
            }

            if (tipoReal === 5) {
                console.log(`[Slider Persiana] 🪟 ID: ${idDispositivo} | MAC: ${macReal} | Posición: ${valorIntensidad}%`);
                let miPersiana: Persiana = new Persiana(macReal);
                miPersiana.id = idDispositivo;
                miPersiana.cambiarPosicion(valorIntensidad);
            } 
            else if (tipoReal === 3) {
                console.log(`[Slider WiZ] 💡 ID: ${idDispositivo} | MAC: ${macReal} | Brillo: ${valorIntensidad}%`);
                let luzWiz: LamparaWiz = new LamparaWiz(macReal);
                luzWiz.id = idDispositivo;
                luzWiz.cambiarAjustes(valorIntensidad, 4000);
            }
            else {
                console.warn(`⚠️ [Aduana Sliders] Se detectó un range_ con ID ${idDispositivo} pero no coincide con ningún tipo conocido.`);
            }
        }

        // ============================================================================
        // 🚗🚀 LAS ADUANAS DEL PORTÓN (MÉTODO SIMÉTRICO POO DE ESTEBAN)
        // Reemplaza tus dos bloques viejos de abrir/cerrar por estos dos en espejo.
        // ============================================================================
        // 🚨 3. PULSADOR ABRIR PORTÓN (Tipo 4) 🚗🟢
        else if (elementoClickeado.id.startsWith("btn_abrir_")) {
            object.stopPropagation(); // 🛡️ Frena ráfagas o dobles Toasts en la RAM

            let idDispositivo: number = parseInt(elementoClickeado.id.substring(10)); 
            let tarjetaContenedora = elementoClickeado.closest('.collection-item');
            
            // Buscamos el elemento range de esa tarjeta que es donde viaja guardada tu MAC
            let controlConMac = tarjetaContenedora?.querySelector("input[type='range']");
            let macReal: string = controlConMac?.getAttribute("data-mac") || "00:00:00:00:00:00";

            // 🚀 INVOCACIÓN ORIENTADA A OBJETOS: Despertamos tu clase porton.ts
            let miPorton: Porton = new Porton(macReal);
            miPorton.id = idDispositivo;
            miPorton.enviarComando(1); // 📦 Ejecuta tu método con el 1 (Orden de Abrir)
        }
        
        // 🚨 4. PULSADOR CERRAR PORTÓN (Tipo 4) 🚗🔴
        else if (elementoClickeado.id.startsWith("btn_cerrar_")) {
            object.stopPropagation(); // 🛡️ Frena ráfagas o dobles Toasts en la RAM

            let idDispositivo: number = parseInt(elementoClickeado.id.substring(11)); 
            let tarjetaContenedora = elementoClickeado.closest('.collection-item');
            
            // Buscamos el elemento range de esa tarjeta que es donde viaja guardada tu MAC
            let controlConMac = tarjetaContenedora?.querySelector("input[type='range']");
            let macReal: string = controlConMac?.getAttribute("data-mac") || "00:00:00:00:00:00";

            // 🚀 INVOCACIÓN ORIENTADA A OBJETOS: Despertamos tu clase porton.ts
            let miPorton: Porton = new Porton(macReal);
            miPorton.id = idDispositivo;
            miPorton.enviarComando(0); // 📦 Ejecuta tu método con el 0 (Orden de Cerrar)
        }

        // ============================================================================
        // 🟢 ADUANA 4.5 (SELECCIÓN DE TARJETA): Captura clics en el fondo blanco
        // ============================================================================
        // ============================================================================
        // 🟢 ADUANA 4.5 (SELECCIÓN DE TARJETA): Captura clics en el fondo blanco
        // ============================================================================
        else if (elementoClickeado.closest('.collection-item')) {
            // ============================================================================
            // 🛑 EL FRENO DE MANO PERFECTO (REEMPLAZÁ EL IF ANTERIOR POR ESTE):
            // Protege sliders, botones de portón y CUALQUIER elemento interno de un switch
            // (como el span o la palanca) para que nunca pinchen ni pinten de azul la tarjeta.
            // ============================================================================
            if (elementoClickeado.id.startsWith("cb_") || 
                elementoClickeado.id.startsWith("range_") ||
                elementoClickeado.id.startsWith("btn_abrir_") ||
                elementoClickeado.id.startsWith("btn_cerrar_") ||
                elementoClickeado.localName === "span" || // 👈 Atrapa clics en el texto/círculo del switch
                elementoClickeado.classList.contains("lever")) { // 👈 Atrapa clics en la palanca física del switch
                return; // 🚀 Corta la aduana acá y deja operar al switch/slider en paz
            }
            // ============================================================================


            let tarjeta = elementoClickeado.closest('.collection-item') as HTMLElement;
            let controlInterno = tarjeta.querySelector('input, button');
            
            if (controlInterno) {
                let idExtraido = parseInt(controlInterno.id.replace("range_", "").replace("cb_", "").replace("btn_abrir_", "").replace("btn_cerrar_", ""));
                this.idSeleccionadoParaToggle = idExtraido;

                let estaInactivo = tarjeta.style.opacity === "0.65" || tarjeta.getAttribute("style")?.includes("opacity: 0.65") || false;
                this.estadoActivoSeleccionado = estaInactivo ? 0 : 1;

                console.log(`[Selección] ID ${idExtraido} marcado.`);

                document.querySelectorAll('.collection-item').forEach(li => (li as HTMLElement).style.border = "none");
                tarjeta.style.border = "2px solid #124580";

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

                // ============================================================================
                // 🟢 1. LÍNEA AGREGADA: El candado de opacidad abre acá. 
                // Todo el bloque de abajo solo se ejecuta si el equipo está DESACTIVADO (=== 0)
                // ============================================================================
                if (this.estadoActivoSeleccionado === 0) {

                    // 🌟 INYECCIÓN EDITAR: Extrae los datos viejos de la RAM y los manda al formulario de alta
                    let listaGlobal = (window as any).devicesGlobalList || [];
                    let equipo = listaGlobal.find((d: any) => d.id === idExtraido);

                    if (equipo) {
                        let txtNombre = document.getElementById("form-nombre") as HTMLInputElement;
                        let txtDesc = document.getElementById("form-descripcion") as HTMLInputElement;
                        let selTipo = document.getElementById("form-tipo") as HTMLSelectElement;
                        let txtMac = document.getElementById("form-mac") as HTMLInputElement;

                        if (txtNombre) txtNombre.value = equipo.name;
                        if (txtDesc) txtDesc.value = equipo.description;
                        if (selTipo) selTipo.value = String(equipo.type);
                        if (txtMac) txtMac.value = equipo.mac || "";

                        // Modificamos textos a Modo Edición
                        let panelTitulo = document.querySelector("#contenedor-formulario-alta .card-title");
                        if (panelTitulo) (panelTitulo as HTMLElement).innerText = "✏️ Modificar Datos del Dispositivo";

                        let btnGuardarForm = document.querySelector("#formulario-dispositivo button[type='submit']") as HTMLButtonElement;
                        if (btnGuardarForm) btnGuardarForm.innerText = "Guardar Cambios";

                        // 🟢 DESPIERTA EL BOTÓN ROJO: Lo hace visible quitándole el display:none
                        let btnBorrarForm = document.getElementById("btn-borrar-dispositivo") as HTMLButtonElement;
                        if (btnBorrarForm) btnBorrarForm.style.display = "inline-block";

                        let contenedorAlta = document.getElementById("contenedor-formulario-alta");
                        if (contenedorAlta) contenedorAlta.hidden = false;

                        // 🟢 INYECTÁ ESTA SOLA LÍNEA EXACTAMENTE ACÁ:
                        // Activamos el interruptor lógico inalterable de la memoria RAM del Front.
                        // ============================================================================
                        (this as any).modoEdicionActivo = true;
                        // ============================================================================
                    }

                // ============================================================================
                // 🟢 2. LÍNEA AGREGADA: Cierre del candado de opacidad
                // ============================================================================
                }
            }
        }


        // 🟢 5. FILTROS ESTÁTICOS: Al tocar el botón verde "Nuevo Dispositivo"
        else if (elementoClickeado.id === "btn-mostrar-formulario") {
            let contenedorAlta = document.getElementById("contenedor-formulario-alta");
            if (contenedorAlta) contenedorAlta.hidden = false;
            
            let panelTitulo = document.querySelector("#contenedor-formulario-alta .card-title");
            if (panelTitulo) (panelTitulo as HTMLElement).innerText = "➕ Registrar Nuevo Dispositivo";
            
            let btnGuardarForm = document.querySelector("#formulario-dispositivo button[type='submit']") as HTMLButtonElement;
            if (btnGuardarForm) btnGuardarForm.innerText = "Guardar Dispositivo";
            
            // Volvemos a ocultar el botón rojo si van a cargar uno de cero
            let btnBorrarForm = document.getElementById("btn-borrar-dispositivo") as HTMLButtonElement;
            if (btnBorrarForm) btnBorrarForm.style.display = "none";
            
            let formElement = document.getElementById("formulario-dispositivo") as HTMLFormElement;
            if (formElement) formElement.reset();
 
            // ⚪ INYECTÁ ESTA SOLA LÍNEA EXACTAMENTE ACÁ:
            // Apagamos el interruptor de edición para que el cartero vuelva a mandar Altas.
            // ============================================================================
            (this as any).modoEdicionActivo = false;
            // ============================================================================

        } 

        // ============================================================================
        // 🚨 7. CABLE DEL BOTÓN ROJO DE BORRAR (Con ventana de confirmación nativa)
        // Seleccioná tu bloque actual completo y pegá este encima.
        // ============================================================================
        else if (elementoClickeado.id === "btn-borrar-dispositivo") {
            if (this.idSeleccionadoParaToggle === null) return;

            // ============================================================================
            // 🛡️ CANDADO CONFIRM (AGREGADO): 
            // Abre la ventana rígida del navegador bloqueando la pantalla. 
            // Si el usuario presiona "Cancelar", la función muere acá y protege MySQL.
            // ============================================================================
            let confirmarBaja: boolean = confirm("⚠️ ¿Está completamente seguro de que desea eliminar este dispositivo de forma permanente? Esta acción no se puede deshacer.");
            if (confirmarBaja === false) {
                console.log("[Borrado Abortado] El usuario canceló la eliminación.");
                return; // 🚀 Corta la ejecución de forma segura
            }
            // ============================================================================

            M.toast({ html: '🗑️ Solicitando eliminación del equipo...', displayLength: 1500, classes: 'rounded grey darken-3' });

            let consultaDelete: XMLHttpRequest = new XMLHttpRequest();
            consultaDelete.onreadystatechange = () => {
                if (consultaDelete.readyState === 4) {
                    if (consultaDelete.status === 200) {
                        let respuestaNode = JSON.parse(consultaDelete.responseText);
                        M.toast({ html: `❌ ${respuestaNode.mensaje}`, displayLength: 3500, classes: 'rounded red darken-3' });

                        let contenedorAlta = document.getElementById("contenedor-formulario-alta");
                        if (contenedorAlta) contenedorAlta.hidden = true;
                        this.idSeleccionadoParaToggle = null;

                        this.buscarDevices(); 
                    } else {
                        M.toast({ html: '❌ Error al intentar borrar el dispositivo', displayLength: 2000, classes: 'rounded red' });
                    }
                }
            };

            consultaDelete.open("POST", "/devices/borrar", true);
            consultaDelete.setRequestHeader("Content-Type", "application/json");
            consultaDelete.send(JSON.stringify({ id: this.idSeleccionadoParaToggle }));
        }

        // ============================================================================

        else if (elementoClickeado.id === "btn-toggle-dispositivo") {
            return;
        }

        else {
            this.buscarDevices();
        }
    } // 👈 Este cierra definitivamente tu método handleEvent completo


    private cambiarEstadoBackend(disp: Device): void {
        let consolaVisual = document.getElementById("textarea_1") as HTMLTextAreaElement;

        if (consolaVisual) {
            consolaVisual.value += `\n[OUT] 📤 Enviando orden de cambio de estado hacia el servidor...`;
            consolaVisual.scrollTop = consolaVisual.scrollHeight;
        }

        // 📤 TOAST DE SALIDA: Globo gris inmediato de telemetría
        M.toast({
            html: '📤 Enviando orden hacia el servidor...',
            displayLength: 2000,
            classes: 'rounded grey darken-3'
        });

        let consulta: XMLHttpRequest = new XMLHttpRequest();

        consulta.onreadystatechange = () => {
            if (consulta.readyState === 4) {
                // 🟢 CASO A (ÉXITO TOTAL): El servidor de Express nos devolvió el 200 OK
                if (consulta.status === 200) {
                    let respuestaNode = JSON.parse(consulta.responseText);
                    
                    if (consolaVisual) {
                        consolaVisual.value += `\nnode-backend-1  | ${respuestaNode.mensaje}`;
                        consolaVisual.scrollTop = consolaVisual.scrollHeight;
                    }

                    // 🟢 AUTÓNOMO: Brota el globo verde sí o sí de forma independiente
                    M.toast({
                        html: `✅ Respuesta: ${respuestaNode.mensaje}`,
                        displayLength: 3500,
                        classes: 'rounded green darken-2'
                    });
                } 
                // ============================================================================
                // 🛑 CASO B (SISTEMA DE EMERGENCIAS AUTOMÁTICO CONTRA CAÍDAS):
                // Atrapa cualquier status que no sea 200 (incluyendo el status 0 de Docker apagado).
                // Funciona de forma 100% independiente a la caja de texto.
                // ============================================================================
                else {
                    console.error("❌ Falló la comunicación con el servidor. Status recibido: " + consulta.status);
                    
                    if (consolaVisual) {
                        consolaVisual.value += `\n[ERR] ❌ Servidor inalcanzable. Código de falla: ${consulta.status}`;
                        consolaVisual.scrollTop = consolaVisual.scrollHeight;
                    }

                    // 🔴 AUTÓNOMO: Fuerza el brote del globo rojo brillante en tu celular o monitor
                    M.toast({
                        html: `❌ Error de Red: Servidor fuera de servicio o inalcanzable.`,
                        displayLength: 3500,
                        classes: 'rounded red darken-2'
                    });
                }
                // ============================================================================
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

        const nuevoDispositivo: any = {
            name: this.txtNombre.value,
            description: this.txtDescripcion.value,
            type: parseInt(this.selectTipo.value),
            state: 0,
            ip: "", 
            mac: this.txtMac.value.trim()
        };

        let urlDestino: string = "/devices/add";

        // ============================================================================
        // 🟢 DESVÍO INMUNE Y DEFINITIVO (REEMPLAZO DE TU CONDICIÓN VIEJA):
        // Ya no miramos qué letras tiene el botón HTML. Leemos el interruptor de memoria.
        // Si está en 'true', la cañería se desvía sí o sí hacia el UPDATE de MySQL.
        // ============================================================================
        if ((this as any).modoEdicionActivo === true) {
            urlDestino = "/devices/editar";
            nuevoDispositivo.id = this.idSeleccionadoParaToggle;
            nuevoDispositivo.state = this.idSeleccionadoParaToggle;
            nuevoDispositivo.idDispositivo = this.idSeleccionadoParaToggle; // Dejamos el triple seguro de variables por las dudas
        }
        // ============================================================================

        M.toast({
            html: '📤 Sincronizando datos con el servidor...',
            displayLength: 1500,
            classes: 'rounded grey darken-3'
        });

        let consultaPost: XMLHttpRequest = new XMLHttpRequest();

        consultaPost.onreadystatechange = () => {
            if (consultaPost.readyState == 4) {
                if (consultaPost.status == 201 || consultaPost.status == 200) {
                    let respuestaNode = JSON.parse(consultaPost.responseText);
                    
                    this.lblMensaje.innerText = `✅ ¡${nuevoDispositivo.name} guardado con éxito!`;
                    this.lblMensaje.style.color = "green";
                    
                    M.toast({
                        html: `✅ ${respuestaNode.mensaje || "Datos procesados con éxito"}`,
                        displayLength: 3500,
                        classes: 'rounded green darken-2'
                    });

                    this.formulario.reset(); 
                    if (this.panelFormulario) this.panelFormulario.hidden = true; 
                    
                    this.buscarDevices(); 
                } else {
                    this.lblMensaje.innerText = "❌ Error en el servidor al guardar.";
                    this.lblMensaje.style.color = "red";
                    
                    M.toast({
                        html: '❌ Error al intentar procesar los cambios',
                        displayLength: 2500,
                        classes: 'rounded red darken-2'
                    });
                }                
            }
        };

        consultaPost.open("POST", urlDestino, true);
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
                    
                    // ============================================================================
                    // 🟢 PEGA ÚNICAMENTE ESTA LÍNEA EXACTAMENTE ACÁ:
                    // Guarda la lista en la RAM global del navegador para destrabar el rellenado
                    // ============================================================================
                    (window as any).devicesGlobalList = devices;
                    // ============================================================================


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
                            if (slider) slider.addEventListener("click", this);
                        }

                        if (s.type === 4) {
                            let btnAbrir = document.getElementById(`btn_abrir_${s.id}`) as HTMLButtonElement;
                            if (btnAbrir) btnAbrir.addEventListener("click", this);

                            let btnCerrar = document.getElementById(`btn_cerrar_${s.id}`) as HTMLButtonElement;
                            if (btnCerrar) btnCerrar.addEventListener("click", this);
                        }

                        if (s.type === 5) {
                            let slider: HTMLInputElement = document.getElementById("range_" + s.id) as HTMLInputElement;
                            if (slider) slider.addEventListener("click", this);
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
   // document.addEventListener("change", miClase);  // 🔌 Captura interruptores cb_
    //document.addEventListener("input", miClase);   // 🔌 Captura sliders range_

    // 🎛️ Conectamos el botón único dinámico superior
    let btnToggle = document.getElementById("btn-toggle-dispositivo") as HTMLButtonElement;
    if (btnToggle) {
        btnToggle.addEventListener("click", () => miClase.ejecutarToggleEstado());
    }

});
