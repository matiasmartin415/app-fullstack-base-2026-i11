const utils = require('./mysql-connector'); // 🟢 Requerimos el conector de base de datos acá adentro
const dgram = require('dgram'); 

module.exports = {
    // 📋 MUDADO 1: Lógica de lectura física de las filas de MySQL
    listarTodos: function(req, res) {
        const query = "SELECT * FROM Devices";
        
        utils.query(query, function(err, rows) {
            if (err) {
                console.error("❌ Error al leer de MySQL:", err);
                return res.status(500).send("Error en la base de datos");
            }
            res.status(200).send(JSON.stringify(rows));
        });
    }, // 👈 La coma que separa las funciones del objeto

    // 📋 MUDADO 2: Tu código original intacto, sin agregar ni quitar nada
    agregarDispositivo: function(req, res) {
        const { name, description, type, state, ip, mac } = req.body;
        
        // 🚨 CONTROL 1: Validamos que el nombre no venga vacío
        if (!name || name.trim() === "") {
            return res.status(400).json({ mensaje: "Error: El nombre del dispositivo es obligatorio." });
        }

        // 🚨 CONTROL 2: Ir a MySQL a verificar si el Nombre o la MAC ya existen
        // Usamos OR para chequear ambos campos en una sola consulta eficiente
        const queryVerificar = "SELECT name, mac FROM Devices WHERE name = ? OR (mac = ? AND mac IS NOT NULL AND mac != '')";
        
        utils.query(queryVerificar, [name.trim(), mac ? mac.trim() : ''], function(errCheck, rows) {
            if (errCheck) {
                console.error("❌ Error al verificar duplicados en MySQL:", errCheck);
                return res.status(500).send("Error interno del servidor");
            }

            // Si el SELECT trajo filas, significa que hay un conflicto de duplicados
            if (rows && rows.length > 0) {
                const duplicado = rows[0];
                
                if (duplicado.name === name.trim()) {
                    console.warn(`⚠️ [Express] Registro rechazado: El nombre "${name}" ya existe.`);
                    return res.status(409).json({ mensaje: "Error: Ya existe un dispositivo registrado con ese mismo nombre." });
                } 
                else {
                    console.warn(`⚠️ [Express] Registro rechazado: La MAC "${mac}" ya está asignada.`);
                    return res.status(409).json({ mensaje: "Error: Ya existe un dispositivo registrado con esa dirección MAC." });
                }
            }

            // 🟢 ÉXITO: Si pasó los controles, guardamos de forma persistente en MySQL
            const queryInsertar = "INSERT INTO Devices (name, description, type, state, ip, mac) VALUES (?, ?, ?, ?, ?, ?)";
            
            utils.query(queryInsertar, [name.trim(), description, type, state, ip, mac ? mac.trim() : null], function(errInsert, result) {
                if (errInsert) {
                    console.error("❌ Error al insertar en MySQL:", errInsert);
                    return res.status(500).send("Error al guardar dispositivo");
                }
                
                console.log(`➕ [MySQL] Dispositivo único guardado con éxito -> ID: ${result.insertId} | Nombre: ${name}`);
                res.status(201).json({ mensaje: "Registrado con éxito", id: result.insertId });
            });
        });
    }     , // 🟢 1. METE ESTA COMA ACÁ OBLIGATORIAMENTE PARA SEPARARLAS

    // 📋 MUDADO 3: Tu código exacto sin cambiar una sola letra
     // 📋 MODIFICADO EN EL MANAGER: Busca el nombre en MySQL y se lo envía al Frontend
    actualizarEstado: function(req, res) {
        const idDispositivo = req.body.id;
        const nuevoEstado = req.body.state;

        // 🔍 Primero vamos a buscar el nombre real del dispositivo usando su ID
        const queryBuscarNombre = "SELECT name FROM Devices WHERE id = ?";
        
        utils.query(queryBuscarNombre, [idDispositivo], function(errName, rows) {
            // Si la consulta falla o no encuentra el ID, dejamos un nombre de respaldo
            const nombreDispositivoReal = (rows && rows.length > 0) ? rows[0].name : `ID ${idDispositivo}`;

            // 🎛️ Ahora que tenemos el nombre, hacemos el UPDATE original de siempre
            const queryUpdate = "UPDATE Devices SET state = ? WHERE id = ?";

            utils.query(queryUpdate, [nuevoEstado, idDispositivo], function(err, result) {
                if (err) {
                    console.error("❌ Error al actualizar estado en MySQL:", err);
                    return res.status(500).send("Error al actualizar estado");
                }

                // 🟢 ARMAMOS EL MENSAJE REAL DEL SERVIDOR CON EL NOMBRE ENCONTRADO:
                const textoLogReal = `🎛️ [MySQL] Switch modificado -> ${nombreDispositivoReal} cambiado a: ${nuevoEstado === 1 ? 'ENCENDIDO' : 'APAGADO'}`;

                // 1. Lo imprime en tu terminal negra de Docker como siempre:
                console.log(textoLogReal);

                // 2. 🚀 SE LO DESPACHA ADENTRO DEL JSON AL FRONTEND:
                res.status(200).json({ mensaje: textoLogReal });
            });
        });
    }   , // 🟢 1. METE ESTA COMA ACÁ OBLIGATORIAMENTE PARA SEPARARLAS

    // 📋 MUDADO 4: Tu código original intacto, sin cambiar una sola letra
    // 🔮 ADMINISTRADOR EXCLUSIVO HARDWARE WIZ: Sincroniza MySQL y despacha el paquete UDP al foco real
    controlWiz: function(req, res) {
        const mac = req.body.mac;
        const nivelBrillo = req.body.brillo;       
        const nivelTemp = req.body.temperatura;    

        const queryBuscar = "SELECT id, name FROM Devices WHERE mac = ?";
        
        utils.query(queryBuscar, [mac], function(errId, rows) {
            const idDispositivo = (rows && rows.length > 0) ? rows[0].id : 1;
            const ipResueltaWiz = `192.168.1.${150 + idDispositivo}`;

            const queryUpdate = "UPDATE Devices SET state = ?, ip = ? WHERE mac = ?";

            utils.query(queryUpdate, [nivelBrillo, ipResueltaWiz, mac], function(err, result) {
                if (err) { console.error("❌ Error al persistir WiZ en MySQL:", err); }

                console.log(`[MySQL Backend] 💡 Ajuste WiZ -> MAC: ${mac} | Brillo: ${nivelBrillo}% | Temp: ${nivelTemp}K`);
                console.log(`[MySQL Backend] 📡 Red WiZ resuelta automáticamente en la IP: ${ipResueltaWiz}`);

                const mensajeWiz = JSON.stringify({
                    method: "setPilot",
                    params: {
                        state: true,          
                        dimming: nivelBrillo, 
                        temp: nivelTemp       
                    }
                });

                const clienteUdp = dgram.createSocket('udp4');
                
                clienteUdp.send(mensajeWiz, 38899, ipResueltaWiz, function(udpErr) {
                    clienteUdp.close(); 
                    
                    // 🔍 Buscamos en las hileras leídas de MySQL el nombre amigable de la lámpara
                    const nombreDispositivoReal = (rows && rows.length > 0) ? rows[0].name : "Lámpara WiZ";

                    // ============================================================================
                    // 🟢 ULTRA COMPACTO: Nombre del dispositivo y su brillo, nada más.
                    // ============================================================================
                    const textoParaFrontend = `${nombreDispositivoReal}: Brillo al ${nivelBrillo}%`;
                    
                    res.status(200).json({
                        mensaje: textoParaFrontend,
                        mac: mac,
                        ip: ipResueltaWiz, 
                        brillo: nivelBrillo,
                        temperatura: nivelTemp
                    });  
                });
            });
        });
    } // 👈 Mantené la coma intacta al final si tenés más funciones abajo en el objeto
     , // 🟢 1. METE ESTA COMA ACÁ OBLIGATORIAMENTE PARA SEPARARLAS

    // 📋 MUDADO 5: Tu código original del portón exacto, sin cambiar una sola letra
    controlPorton: function(req, res) {
        const mac = req.body.mac;
        const state = req.body.state; 

        const queryBuscar = "SELECT id FROM Devices WHERE mac = ?";

        utils.query(queryBuscar, [mac], function(errId, rows) {
            const idDispositivo = (rows && rows.length > 0) ? rows[0].id : 1;
            const ipResueltaPorton = `192.168.1.${160 + idDispositivo}`;
            const estadoReedSwitchSimulado = state; 

            const queryUpdate = "UPDATE Devices SET state = ?, ip = ? WHERE mac = ?";

            utils.query(queryUpdate, [state, ipResueltaPorton, mac], function(err, result) {
                if (err) {
                    console.error("❌ Error al actualizar portón en MySQL:", err);
                    return res.status(500).send("Error en el controlador del portón");
                }

                console.log(`[Express Backend] 🚗 Comando Portón -> MAC: ${mac} | Orden: ${state === 1 ? 'ABRIR' : 'CERRAR'}`);
                console.log(`[Express Backend] 📡 Red Portón resuelta en IP SIMULADA: ${ipResueltaPorton} | Reed Switch persistido: ${estadoReedSwitchSimulado}`);

                res.status(200).json({
                    mensaje: "Comando del portón procesado con éxito",
                    mac: mac,
                    ip: ipResueltaPorton,
                    state: estadoReedSwitchSimulado 
                });
            });
        });
    }     , // 🟢 1. METE ESTA COMA ACÁ OBLIGATORIAMENTE PARA SEPARARLAS

    // 📋 MUDADO 6: Tu código original de la persiana exacto, sin cambiar una sola letra
    // 🪟 ADMINISTRADOR EXCLUSIVO HARDWARE PERSIANA: Sincroniza MySQL y simula la red analógica
    // 🪟 ADMINISTRADOR EXCLUSIVO HARDWARE PERSIANA: Sincroniza MySQL y simula la red analógica
    controlPersiana: function(req, res) {
        // 🟢 CAPTURA ROBUSTA: Leemos tanto 'id' como 'mac' por si tu persiana.ts manda cualquiera de los dos
        const idDispositivo = req.body.id; 
        const macRecibida = req.body.mac;
        const nuevaPosicion = req.body.posicion; 

        // 🔍 Buscamos en MySQL usando el ID o la MAC de forma inteligente para que nunca de undefined
        const queryBuscarNombre = "SELECT id, name, mac FROM Devices WHERE id = ? OR mac = ?";

        utils.query(queryBuscarNombre, [idDispositivo, macRecibida], function(errId, rows) {
            if (errId) {
                console.error("❌ Error al buscar persiana en MySQL:", errId);
                return res.status(500).send("Error interno del servidor");
            }

            // Si MySQL encontró la fila, extrae los datos reales, sino aplica un texto de auxilio técnico
            const tieneDatos = (rows && rows.length > 0);
            const nombrePersianaReal = tieneDatos ? rows[0].name : "Persiana Domótica";
            const idReal = tieneDatos ? rows[0].id : (idDispositivo || 1);
            const macReal = tieneDatos ? rows[0].mac : (macRecibida || '00:00:00:00:00:00');
            
            const ipResueltaPersiana = `192.168.1.${170 + idReal}`; 

            // 🎛️ Hacemos el UPDATE usando el ID verificado de la base de datos
            const queryUpdate = "UPDATE Devices SET state = ?, ip = ? WHERE id = ?";

            utils.query(queryUpdate, [nuevaPosicion, ipResueltaPersiana, idReal], function(err, result) {
                if (err) {
                    console.error("❌ Error al actualizar persiana en MySQL:", err);
                    return res.status(500).send("Error al guardar en la base de datos");
                }

                // 🟢 LA RESPUESTA ADENTRO DEL TOAST VERDE: Nombre real de la BD y posición analógica limpia
                const textoParaFrontend = `${nombrePersianaReal}: Posición al ${nuevaPosicion}%`;

                // Log técnico original intacto para tu terminal negra de Docker:
                console.log(`[MySQL Backend] 🪟 Ajuste Persiana -> MAC: ${macReal} | Posición: ${nuevaPosicion}% | IP: ${ipResueltaPersiana}`);
                
                res.status(200).json({
                    mensaje: textoParaFrontend,
                    mac: macReal,
                    ip: ipResueltaPersiana,
                    posicion: nuevaPosicion,
                    state: nuevaPosicion
                });
            });
        });
    } // 👈 Mantené la coma intacta al final si tenés más funciones abajo en el objeto

     , // 🟢 1. METE ESTA COMA ACÁ OBLIGATORIAMENTE PARA SEPARARLAS

    // 📋 MUDADO 7: Tu código original de toggle intacto, sin cambiar una sola letra
    toggleActivo: function(req, res) {
        const idDispositivo = req.body.id;
        const bitActivo = req.body.nuevoEstado; // 🟢 Captura el 1 o el 0 enviado por tu main.ts

        if (idDispositivo === undefined || bitActivo === undefined) {
            return res.status(400).json({ mensaje: "Error: El ID and el nuevo estado son obligatorios." });
        }

        // 🟢 MUTACIÓN RÍGIDA: Le clava el estado dinámico (1 o 0) en la columna activo de tu MySQL
        const queryToggle = "UPDATE Devices SET activo = ? WHERE id = ?";

        utils.query(queryToggle, [bitActivo, idDispositivo], function(err, result) {
            if (err) {
                console.error("❌ Error al cambiar estado activo en MySQL:", err);
                return res.status(500).send("Error al procesar el cambio de estado del dispositivo");
            }

            console.log(`🔌 [MySQL] Switch de red impactado -> ID: ${idDispositivo} fijado en activo = ${bitActivo}`);
            res.status(200).json({ mensaje: "Estado del dispositivo actualizado correctamente en la base de datos" });
        });
    }

};
