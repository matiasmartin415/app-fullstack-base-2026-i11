//=======[ Settings, Imports & Data ]==========================================

var PORT    = 3000;

var express = require('express');
var app     = express();
var utils   = require('./mysql-connector');

var mysqlManager = require('./mysql-manager');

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
app.get('/devices/', mysqlManager.listarTodos);

// 👇 3. NUEVA RUTA DE ALTA BLINDADA: Valida Nombre y MAC únicos en MySQL
// 👇 3. NUEVA RUTA DE ALTA BLINDADA DEL MANAGER (Lógica movida al satélite)
app.post('/devices/add', mysqlManager.agregarDispositivo);

// 👇 4. RUTA UNIVERSAL DE INTERRUPTORES DELEGADA AL MANAGER
app.post('/devices/update-state', mysqlManager.actualizarEstado);

// ============================================================================
// 💡 5. ENDPOINT CONTROL LÁMPARA WIZ POR MAC (Persistencia en MySQL + UDP) 📡
// ============================================================================
// 👇 5. ENDPOINT CONTROL LÁMPARA WIZ DELEGADO AL MANAGER (Persistencia + UDP)
app.post('/devices/control-wiz', mysqlManager.controlWiz);


// ============================================================================
// 🚗 6. ENDPOINT CONTROL PORTÓN POR MAC (Persistencia del Reed Switch en MySQL) 🚀
// ============================================================================
app.post('/devices/control-porton', mysqlManager.controlPorton);


///////////////
// ============================================================================
// 🪟 7. ENDPOINT CONTROL PERSIANA POR MAC (Persistencia del Slider en MySQL) 🚀
// ============================================================================
// 👇 7. ENDPOINT CONTROL PERSIANA DELEGADO AL MANAGER (Porcentaje analógico)
app.post('/devices/control-persiana', mysqlManager.controlPersiana);

// ============================================================================
// 🎛️ 8. ENDPOINT TOGGLE DE ESTADO (Baja/Alta Lógica por Estado en MySQL) 🔌
// ============================================================================

// 👇 8. ENDPOINT DE TOGGLE LOGICO: Bautizado con el nombre real de la acción visual
app.post('/devices/activar-desactivar', mysqlManager.toggleActivo);

// 🟢 9. RUTA DE EDICIÓN: Conecta el formulario para modificar textos en MySQL
app.post('/devices/editar', mysqlManager.editarDispositivo);

// 🔴 10. RUTA DE ELIMINACIÓN: Conecta el botón rojo para borrar un equipo de MySQL
app.post('/devices/borrar', mysqlManager.borrarDispositivo);

///////////////
app.listen(PORT, function(req, res) {
    console.log("NodeJS API running correctly with MySQL Toggle Core");
});

//=======[ End of file ]=======================================================


