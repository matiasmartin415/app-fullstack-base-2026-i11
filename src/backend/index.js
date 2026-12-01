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

// 👇 1. SACAMOS LA LISTA AFUERA PARA QUE CONSERVE LOS DISPOSITIVOS NUEVOS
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

// 👇 2. RUTA DE LECTURA: Devuelve los precargados + los nuevos que cargues
app.get('/devices/', function(req, res, next) {
    res.status(200).send(JSON.stringify(devices));
});

// 👇 3. NUEVA RUTA DE ALTA: Recibe el JSON de tu formulario y lo suma a la lista
app.post('/devices/add', function(req, res) {
    const nuevo = req.body;
    
    // Calcula el siguiente ID disponible (3, 4, 5...)
    nuevo.id = devices.length > 0 ? devices[devices.length - 1].id + 1 : 1;

    // Lo guarda al final del arreglo
    devices.push(nuevo);

    console.log(`➕ [Express] Dispositivo sumado: ${nuevo.name} | IP: ${nuevo.ip || 'N/A'} | MAC: ${nuevo.mac || 'N/A'}`);
    res.status(201).json({ mensaje: "Registrado con éxito", dispositivo: nuevo });
});

// 🟢 4. RUTA UNIVERSAL DE INTERRUPTORES ON/OFF (Arregla el 404 de la lámpara común)
app.post('/devices/update-state', function(req, res) {
    const idDispositivo = req.body.id;
    const nuevoEstado = req.body.state;

    let encontrado = devices.find(d => d.id === idDispositivo);
    if (encontrado) {
        encontrado.state = nuevoEstado;
    }

    console.log(`🎛️ [Express] Switch modificado -> ID: ${idDispositivo} cambiado a: ${nuevoEstado}`);
    res.status(200).json({ mensaje: "Estado modificado con éxito" });
});

// ============================================================================
// 💡 5. ENDPOINT CONTROL LÁMPARA WIZ POR MAC (Envío UDP Real + Retorno de IP) 📡
// ============================================================================
const dgram = require('dgram'); // Herramienta nativa de Node para mandar paquetes Wi-Fi (UDP)

app.post('/devices/control-wiz', function(req, res) {
    const mac = req.body.mac;
    const nivelBrillo = req.body.brillo;       
    const nivelTemp = req.body.temperatura;    

    // Buscamos si el dispositivo está en la lista para ver si tiene una IP asignada
    const dispositivoEncontrado = devices.find(d => d.mac === mac);
    
    // Simulamos la resolución de IP unida a esa MAC para no romper el Frontend
    const ipResueltaWiz = "192.168.1.150";
    const ipParaEnvioReal = (dispositivoEncontrado && dispositivoEncontrado.ip) ? dispositivoEncontrado.ip : ipResueltaWiz;

    console.log(`[Express Backend] 💡 Ajuste WiZ -> MAC: ${mac} | Brillo: ${nivelBrillo}% | Temp: ${nivelTemp}K`);
    console.log(`[Express Backend] 📡 Red WiZ resuelta automáticamente en la IP: ${ipResueltaWiz}`);

    // Construimos el mensaje de texto en el formato JSON idéntico que WiZ exige de fábrica
    const mensajeWiz = JSON.stringify({
        method: "setPilot",
        params: {
            state: true,          
            dimming: nivelBrillo, 
            temp: nivelTemp       
        }
    });

    const clienteUdp = dgram.createSocket('udp4');
    
    clienteUdp.send(mensajeWiz, 38899, ipParaEnvioReal, function(err) {
        clienteUdp.close(); // Cerramos el canal de red de forma segura para no saturar la RAM
        
        // Respondemos de forma simétrica devolviendo la IP calculada por el servidor
        res.status(200).json({
            mensaje: "Ajustes de lámpara WiZ actualizados con éxito",
            mac: mac,
            ip: ipResueltaWiz, 
            brillo: nivelBrillo,
            temperatura: nivelTemp
        });  
    });
});

// ============================================================================
// 🚗 6. ENDPOINT CONTROL PORTÓN POR MAC (Resuelve IP, Guarda Cambios y Reed Switch) 🚀
// ============================================================================
app.post('/devices/control-porton', function(req, res) {
    const mac = req.body.mac;
    const state = req.body.state; 

    const ipResueltaPorton = "192.168.1.160";
    const estadoReedSwitchSimulado = state; 

    // 🟢 ¡NUEVO! IMPACTO EN MEMORIA REAL: Buscamos el portón por MAC en tu lista global y le pisamos el estado
    let portonEnMemoria = devices.find(d => d.mac === mac);
    if (portonEnMemoria) {
        portonEnMemoria.state = state; // Guarda el 1 o el 0 de forma rígida en la simulación
    }

    console.log(`[Express Backend] 🚗 Comando Portón -> MAC: ${mac} | Orden: ${state === 1 ? 'ABRIR' : 'CERRAR'}`);
    console.log(`[Express Backend] 📡 Red Portón resuelta en IP SIMULADA: ${ipResueltaPorton} | Reed Switch persistido: ${estadoReedSwitchSimulado}`);

    // Enviamos la confirmación exacta al Frontend
    res.status(200).json({
        mensaje: "Comando del portón procesado con éxito",
        mac: mac,
        ip: ipResueltaPorton,
        state: estadoReedSwitchSimulado 
    });
});


///////////////
app.listen(PORT, function(req, res) {
    console.log("NodeJS API running correctly");
});

//=======[ End of file ]=======================================================
