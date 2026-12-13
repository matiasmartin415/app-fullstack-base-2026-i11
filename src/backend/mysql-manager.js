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
    // ➕ 1. GESTOR DE ALTA DE COMPONENTES: Inserta hileras nuevas controlando el nombre preventivo
    agregarDispositivo: function(req, res) {
        const nombre = req.body.name;
        const descripcion = req.body.description;
        const tipo = req.body.type;
        const mac = req.body.mac;

        if (!nombre || !descripcion || !tipo) {
            return res.status(400).json({ mensaje: "Faltan campos obligatorios para dar de alta" });
        }

        // Tu control original intacto que frena nombres duplicados al registrar de cero
        const queryBuscar = "SELECT id FROM Devices WHERE name = ?";
        utils.query(queryBuscar, [nombre], function(errId, rows) {
            if (errId) {
                console.error("❌ Error en MySQL Alta:", errId);
                return res.status(500).send("Error interno");
            }

            if (rows && rows.length > 0) {
                console.log(`⚠️ [Express] Registro rechazado: El nombre "${nombre}" ya existe.`);
                return res.status(400).json({ mensaje: `Registro rechazado: El nombre "${nombre}" ya existe.` });
            }

            const queryInsert = "INSERT INTO Devices (name, description, type, state, ip, mac) VALUES (?, ?, ?, 0, '', ?)";
            utils.query(queryInsert, [nombre, descripcion, tipo, mac], function(errInsert, result) {
                if (errInsert) {
                    // Si viola el UNIQUE de la MAC introducido desde PHPMyAdmin, MySQL frena la hilera nativamente
                    if (errInsert.code === 'ER_DUP_ENTRY') {
                        return res.status(400).json({ mensaje: "Rechazado: La dirección MAC física ya está registrada en el hogar." });
                    }
                    return res.status(500).send("Error al guardar en la base de datos");
                }

                console.log(`➕ [MySQL Backend] Dispositivo creado con éxito -> ID: ${result.insertId}`);
                res.status(201).json({ mensaje: "Dispositivo registrado correctamente en el servidor", id: result.insertId });
            });
        });
    },

    // ✏️ 2. GESTOR DE EDICIÓN CONFIGURADO (UPDATE) — ¡AGRUPADO PROLIJO ABAJO DEL ALTA!
    // Delega el control de duplicados de Nombre y MAC nativamente al núcleo relacional de MySQL
    editarDispositivo: function(req, res) {
        // 🟢 DOBLE VÍA: Atrapa el ID de forma elástica por si viene como id o como state
        const id = req.body.id || req.body.state; 
        const nuevoNombre = req.body.name;
        const nuevaDescripcion = req.body.description;
        const nuevoTipo = req.body.type;
        const nuevaMac = req.body.mac; 

        // Control preventivo básico de datos vacíos en la entrada de red
        if (!id || !nuevoNombre || !nuevaDescripcion || !nuevoTipo) {
            return res.status(400).json({ mensaje: "Faltan campos obligatorios para guardar los cambios" });
        }

        // Ejecutamos el UPDATE directo usando el ID único en el WHERE
        const queryUpdate = "UPDATE Devices SET name = ?, description = ?, type = ?, mac = ? WHERE id = ?";

        utils.query(queryUpdate, [nuevoNombre, nuevaDescripcion, nuevoTipo, nuevaMac, id], function(err, result) {
            if (err) {
                // 🛑 REBOTE AUTOMÁTICO: MySQL frena la transacción si violan el UNIQUE de name o de mac de otra hilera
                if (err.code === 'ER_DUP_ENTRY' || err.message.includes('Duplicate entry')) {
                    console.log(`⚠️ [MySQL Backend] Edición rechazada: Se intentó duplicar el Nombre o la MAC.`);
                    return res.status(400).json({ 
                        mensaje: "Registro rechazado: El Nombre o la dirección MAC ya pertenecen a otro equipo." 
                    });
                }
                console.error("❌ Error crítico en MySQL UPDATE:", err);
                return res.status(500).send("Error interno de base de datos");
            }

            console.log(`🎛️ [MySQL Backend] ÉXITO: Dispositivo ID ${id} reconfigurado en las tablas.`);
            
            // Retorna el JSON limpio que va a estampar tu Toast verde del Frontend
            res.status(200).json({ 
                mensaje: `${nuevoNombre}: Datos actualizados con éxito` 
            });
        });
    },

    // 🗑️ 3. GESTOR DE ELIMINACIÓN ASÍNCRONO (DELETE) — ¡AGRUPADO PROLIJO ABAJO DE EDICIÓN!
    // Borra físicamente el registro limpiando la hilera de la tabla Devices
    borrarDispositivo: function(req, res) {
        const id = req.body.id;

        if (!id) {
            return res.status(400).json({ mensaje: "Se requiere el ID para eliminar el equipo" });
        }

        // Primero leemos el nombre antes de borrarlo de MySQL para que el Toast se entere del nombre amigable
        const queryBuscar = "SELECT name FROM Devices WHERE id = ?";
        
        utils.query(queryBuscar, [id], function(errBuscar, rows) {
            const nombreEquipo = (rows && rows.length > 0) ? rows[0].name : "Dispositivo";

            const queryDelete = "DELETE FROM Devices WHERE id = ?";

            utils.query(queryDelete, [id], function(errDelete, result) {
                if (errDelete) {
                    console.error("❌ Error al eliminar en MySQL:", errDelete);
                    return res.status(500).send("Error al borrar en la base de datos");
                }

                console.log(`🗑️ [MySQL Backend] Registro ID ${id} eliminado por completo del sistema.`);
                
                // Despacha la confirmación de la baja hacia el Frontend para el Toast rojo
                res.status(200).json({ mensaje: `${nombreEquipo}: Eliminado de forma permanente` });
            });
        });
    }, 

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
        // 🟢 CAPTURA ROBUSTA DUAL: Igual que tu controlPersiana
        const idDispositivo = req.body.id; 
        const macRecibida = req.body.mac;
        const estadoComando = req.body.state; // 1 = Abrir, 0 = Cerrar

        // 🔍 Buscamos en MySQL usando el ID o la MAC de forma inteligente
        const queryBuscarNombre = "SELECT id, name, mac FROM Devices WHERE id = ? OR mac = ?";

        utils.query(queryBuscarNombre, [idDispositivo, macRecibida], function(errId, rows) {
            if (errId) {
                console.error("❌ Error al buscar portón en MySQL:", errId);
                return res.status(500).send("Error interno del servidor");
            }

            // Si MySQL encontró la fila, extrae los datos reales, sino aplica auxilio técnico
            const tieneDatos = (rows && rows.length > 0);
            const nombrePortonReal = tieneDatos ? rows[0].name : "Portón Automatizado";
            const idReal = tieneDatos ? rows[0].id : (idDispositivo || 1);
            const macReal = tieneDatos ? rows[0].mac : (macRecibida || '00:00:00:00:00:00');
            
            // ============================================================================
            // 📡 METODOLOGÍA PURA EN ESPEJO (IDÉNTICA A TUS PERSIANAS):
            // Como los IDs son únicos de fábrica en tus tablas, la matemática es exacta.
            // Sumamos el idReal a la base 180, generando IPs consecutivas reales e inmunes.
            // ============================================================================
            const ipResueltaPorton = `192.168.1.${180 + idReal}`; 
            // ============================================================================

            // 🎛️ Hacemos el UPDATE usando el ID verificado de la base de datos
            const queryUpdate = "UPDATE Devices SET state = ?, ip = ? WHERE id = ?";

            utils.query(queryUpdate, [estadoComando, ipResueltaPorton, idReal], function(err, result) {
                if (err) {
                    console.error("❌ Error al actualizar portón en MySQL:", err);
                    return res.status(500).send("Error al guardar en la base de datos");
                }

                const accionTexto = parseInt(estadoComando) === 1 ? "Abierto" : "Cerrado";

                // 🟢 LA RESPUESTA ADENTRO DEL TOAST VERDE SIMÉTRICA
                const textoParaFrontend = `${nombrePortonReal}: ${accionTexto} con éxito.`;

                // Log técnico original intacto para tu terminal de Docker:
                console.log(`[MySQL Backend] 🚗 Ajuste Portón -> MAC: ${macReal} | Estado: ${accionTexto} | IP Consecutiva Pura: ${ipResueltaPorton}`);
                
                res.status(200).json({
                    mensaje: textoParaFrontend,
                    mac: macReal,
                    ip: ipResueltaPorton,
                    state: estadoComando
                });
            });
        });
    }
   , // 🟢 1. METE ESTA COMA ACÁ OBLIGATORIAMENTE PARA SEPARARLAS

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
