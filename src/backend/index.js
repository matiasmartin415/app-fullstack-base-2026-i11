//=======[ Settings, Imports & Data ]==========================================

var PORT    = 3000;

var express = require('express');
var app     = express();
var utils   = require('./mysql-connector');

// to parse application/json
app.use(express.json()); 

// 🔓 MIDDLEWARE NATIVO AGREGADO: Abre las compuertas de red para que tu celular lea y guarde datos
app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    
    // Si el navegador del celular manda una consulta de pre-vuelo (OPTIONS), le respondemos OK al instante
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// to serve static files
app.use(express.static('/home/node/app/static/'));

//=======[ Main module code ]==================================================

/* 🔌 ❌ RESPALDO DE CÓDIGO RAM COMENTADO (Mantenido intacto sin tocar)
let devices = [
    { 
        'id': 1, 
        'name': 'Lampara 1', 
        'description': 'Luz living', 
        'state': 0, 
        'type': 1, 
    },
    { 
        'id': 2, 
        'name': 'Ventilador 1', 
        'description': 'Ventilador Habitacion', 
        'state': 1, 
        'type': 2, 
    },
];

app.get('/devices/', function(req, res, next) {
    res.status(200).send(JSON.stringify(devices));
});

app.post('/devices/add', function(req, res) {
    const nuevo = req.body;
    nuevo.id = devices.length > 0 ? devices[devices.length - 1].id + 1 : 1;
    devices.push(nuevo);
    console.log(`➕ [Express] Dispositivo sumado: ${nuevo.name} | IP: ${nuevo.ip || 'N/A'} | MAC: ${nuevo.mac || 'N/A'}`);
    res.status(201).json({ mensaje: "Registrado con éxito", dispositivo: nuevo });
});

app.post('/devices/update-state', function(req, res) {
    const idDispositivo = req.body.id;
    const nuevoEstado = req.body.state;
    let encontrado = devices.find(d => d.id === idDispositivo);
    if (encontrado) { encontrado.state = nuevoEstado; }
    console.log(`🎛️ [Express] Switch modificado -> ID: ${idDispositivo} cambiado a: ${nuevoEstado}`);
    res.status(200).json({ mensaje: "Estado modificado con éxito" });
});
*/

// ============================================================================
// 🗄️ 🟢 CONEXIÓN ACTIVA A MYSQL (Lee y escribe sobre los datos reales de la BD)
// ============================================================================

// 👇 2. RUTA DE LECTURA: Trae todas las filas que ya existen en tu tabla de MySQL
app.get('/devices/', function(req, res, next) {
    const query = "SELECT * FROM Devices";
    
    utils.query(query, function(err, rows) {
        if (err) {
            console.error("❌ Error al leer de MySQL:", err);
            return res.status(500).send("Error en la base de datos");
        }
        res.status(200).send(JSON.stringify(rows));
    });
});

// 👇 3. NUEVA RUTA DE ALTA BLINDADA: Valida Nombre y MAC únicos en MySQL
app.post('/devices/add', function(req, res) {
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
});


// 🟢 4. RUTA UNIVERSAL DE INTERRUPTORES ON/OFF (Actualiza el estado real en MySQL)
app.post('/devices/update-state', function(req, res) {
    const idDispositivo = req.body.id;
    const nuevoEstado = req.body.state;

    const query = "UPDATE Devices SET state = ? WHERE id = ?";

    utils.query(query, [nuevoEstado, idDispositivo], function(err, result) {
        if (err) {
            console.error("❌ Error al actualizar estado en MySQL:", err);
            return res.status(500).send("Error al actualizar estado");
        }

        console.log(`🎛️ [MySQL] Switch modificado -> ID: ${idDispositivo} cambiado a: ${nuevoEstado}`);
        res.status(200).json({ mensaje: "Estado modificado con éxito" });
    });
});

// ============================================================================
// 💡 5. ENDPOINT CONTROL LÁMPARA WIZ POR MAC (Persistencia en MySQL + UDP) 📡
// ============================================================================
const dgram = require('dgram'); 

app.post('/devices/control-wiz', function(req, res) {
    const mac = req.body.mac;
    const nivelBrillo = req.body.brillo;       
    const nivelTemp = req.body.temperatura;    

    const queryBuscar = "SELECT id FROM Devices WHERE mac = ?";
    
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
                
                res.status(200).json({
                    mensaje: "Ajustes de lámpara WiZ actualizados con éxito",
                    mac: mac,
                    ip: ipResueltaWiz, 
                    brillo: nivelBrillo,
                    temperatura: nivelTemp
                });  
            });
        });
    });
});

// ============================================================================
// 🚗 6. ENDPOINT CONTROL PORTÓN POR MAC (Persistencia del Reed Switch en MySQL) 🚀
// ============================================================================
app.post('/devices/control-porton', function(req, res) {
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
});

///////////////
// ============================================================================
// 🪟 7. ENDPOINT CONTROL PERSIANA POR MAC (Persistencia del Slider en MySQL) 🚀
// ============================================================================
app.post('/devices/control-persiana', function(req, res) {
    const mac = req.body.mac;
    const nuevaPosicion = req.body.posicion; // Captura el porcentaje analógico enviado por persiana.ts

    const queryBuscar = "SELECT id FROM Devices WHERE mac = ?";

    utils.query(queryBuscar, [mac], function(errId, rows) {
        if (errId) {
            console.error("❌ Error al buscar persiana en MySQL:", errId);
            return res.status(500).send("Error interno del servidor");
        }

        const idDispositivo = (rows && rows.length > 0) ? rows[0].id : 1;
        const ipResueltaPersiana = `192.168.1.${170 + idDispositivo}`; // IP incremental (.171, .172...)

        // Guardamos la posición en la columna 'state' y fijamos la IP en la BD de MySQL
        const queryUpdate = "UPDATE Devices SET state = ?, ip = ? WHERE mac = ?";

        utils.query(queryUpdate, [nuevaPosicion, ipResueltaPersiana, mac], function(err, result) {
            if (err) {
                console.error("❌ Error al actualizar persiana en MySQL:", err);
                return res.status(500).send("Error al guardar en la base de datos");
            }

            console.log(`[MySQL Backend] 🪟 Ajuste Persiana -> MAC: ${mac} | Posición: ${nuevaPosicion}% | IP: ${ipResueltaPersiana}`);
            
            // 🟢 COMPLETAMENTE SIMÉTRICO A LA WIZ: Devuelve la estructura JSON idéntica
            res.status(200).json({
                mensaje: "Ajustes de persiana actualizados con éxito",
                mac: mac,
                ip: ipResueltaPersiana,
                posicion: nuevaPosicion,
                state: nuevaPosicion
            });
        });
    });
});

///////////////
app.listen(PORT, function(req, res) {
    console.log("NodeJS API running correctly with MySQL Core");
});

//=======[ End of file ]=======================================================
