
// ============================================================================
// 🎨 CLASE SATÉLITE RENDERMANGER (El Diseñador Exclusivo de Interfaz)
// ============================================================================
class RenderManager {
    
    // Esta función va a recibir la lista de MySQL y va a fabricar los dibujos
    public construirListado(devices: any[]): string {
        let htmlAcumulado: string = "";

        // 🔍 BUCLE FOR PRINCIPAL DE RENDERIZADO VISUAL (Mudado intacto)
        for (let s of devices) {
            // 🟢 DESVÍO DINÁMICO: Forzamos la lectura como 'any' para saltar los bloqueos estrictos de compilación
            let estadoActivo: number = (s as any).activo !== undefined ? (s as any).activo : 1;
            
            // 🟢 CAMBIADO: Reemplazamos 'pointer-events: none;' por 'cursor: pointer;' para liberar los clics
            let estiloBajaLogica: string = estadoActivo === 0 ? "background-color: #eeeeee; opacity: 0.65; cursor: pointer;" : "";
            
            // 🟢 MODIFICACIÓN 1: Declaramos la variable del candado dinámico al principio de cada vuelta del for
            let candadoControl: string = estadoActivo === 0 ? "disabled" : "";

            let item: string = `<li class="collection-item avatar" style="display: flex; align-items: center; position: relative; ${estiloBajaLogica}">`;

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
                // 🟢 MODIFICACIÓN 2: Se inyectó ${candadoControl} al final del input range de la WiZ
                item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #1565c0; position: absolute; left: 15px; overflow: hidden;">
                            <img src="./static/images/lightbulb.png" alt="" style="width: 75%; height: 75%; object-fit: contain; filter: hue-rotate(195deg) saturate(200%);">
                         </div>
                         <div style="margin-left: 60px; width: 55%;">
                            <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name} (WiZ)</span>
                            <p style="margin: 0; color: #616161;">${s.description}</p>
                            <div class="range-field" style="margin-top: 5px; padding: 0;">
                                <input type="range" id="range_${s.id}" data-mac="${s.mac}" data-type="${s.type}" min="0" max="100" value="${s.state}" ${candadoControl}>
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
                // 🟢 MODIFICACIÓN 3: Se inyectó ${candadoControl} al final del input range de la Persiana
                // 🟢 SE REMOVIÓ EL FILTRO DE INVERSIÓN PARA LIBERAR TUS LÍNEAS ORIGINALES:
                item += `<div class="circle" style="width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; background-color: #7e57c2; position: absolute; left: 15px; overflow: hidden;">
                            <img src="./static/images/persiana.png" alt="Persiana" style="width: 75%; height: 75%; object-fit: contain;">
                         </div>
                         <div style="margin-left: 60px; width: 55%;">
                            <span class="titulo" style="font-weight: bold; display: block; font-size: 1.1rem;">${s.name} (Persiana)</span>
                            <p style="margin: 0; color: #616161;">${s.description}</p>
                            <div class="range-field" style="margin-top: 5px; padding: 0;">
                                <input type="range" id="range_${s.id}" data-mac="${s.mac}" data-type="${s.type}" min="0" max="100" value="${s.state}" ${candadoControl}>
                            </div>
                         </div>`;
            }

            // 🎛️ 2. INYECCIÓN DE CONTROLES LATERALES DERECHOS REPARADO
            if (s.type == 4) {
                // Botones pulsadores compactos exclusivos para el portón
                // 🟢 SINCRO DE MAC REAL (CORREGIDO): Se inyectó data-mac="${s.mac}" en ambos pulsadores
                item += `
                    <div class="secondary-content" style="position: absolute; right: 15px; top: 20px; display: flex; gap: 8px;">
                        <button id="btn_abrir_${s.id}" data-mac="${s.mac}" ${candadoControl} class="btn-small waves-effect waves-light green" style="font-weight: bold; padding: 0 12px;">ABRIR</button>
                        <button id="btn_cerrar_${s.id}" data-mac="${s.mac}" ${candadoControl} class="btn-small waves-effect waves-light red" style="font-weight: bold; padding: 0 12px;">CERRAR</button>
                    </div>`;
            } else {
                // El interruptor On/Off vuelve a estar disponible para tus lámparas, ventiladores y la WiZ (Tipo 3)
                // 🟢 MODIFICACIÓN 5: Se inyectó ${candadoControl} al final del input checkbox del switch universal
                item += `
                    <a href="#!" class="secondary-content" style="position: absolute; right: 15px; top: 25px;">
                        <div class="switch">
                            <label>
                                Off
                                <input id="cb_${s.id}" type="checkbox" ${s.state === 1 ? 'checked' : ''} ${candadoControl}>
                                <span class="lever"></span>
                                On
                            </label>
                        </div>
                    </a>`;
            }

            // Cerramos el ítem de la colección y lo volcamos al acumulado
            item += `</li>`;
            htmlAcumulado += item; 
        }

        return htmlAcumulado; // Le devolvemos el dibujo terminado al Main
    }
}
