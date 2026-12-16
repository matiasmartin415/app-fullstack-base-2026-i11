#Acá escribo lo que voy haciendo:
#05/11/2026

Asistido por IA implementé controlar lámpara WIZ de comedor casa:
- 1-Modifique primero frontend (index.html)
- 2-Modifiqué luego frontend (main.ts)
- 3-Modifiqué backend index.js

Nota: en la Terminal, en Visual Studio Code, puedo ver los eventos con: docker logs -f app-fullstack-base-2026-i11-node-backend-1 (veo los seteos para la luz que envia desde navegador) 

- 1-Frontend html, define las barras deslizantes para controlar lamp.
- 2-Frontend Typescript, cerebro crea clase lamparaWiz, listeners y fetch
- 3-Backend, se genera endpoint app.post para lampara Wiz

Funciona pero no apaga del todo la lámpara.

#06/11/2026
- Funciona pero se cambian los IPasignados por router.(DHCP creo)(Para solucionar me sugiere asociar MAC de lampara y para hacerlo mas correcto, qu esos datos se guarden en SQL)
Además, encontré que las lámparas usan protocolo UDP (el backend envía datos udp y listo. no espera respuesta)(Si la lampara esta apagada el sistema no se entera)

#11/11/2026
Modifiqué lo hecho de lamparas Wiz de acuerdo a lo qu dice profesor:
- Clase lampara wiz creada en carpeta afuera
- declaré script en html
- En main.ts saqué repeticion de codigo para crear nueva lampara wiz (inicializar lampara)
- Creé formulario para cargar nuevo dispositivo lampara Wiz pidiendo ip ó MAC (probé funcionamiento desde navegador con inspector F12)

#12/11/2026
- Desde main.ts habilito fetch para petición asíncrona post con destino a servidor backend a express
- En index.js saco afuera get los dispositivos que ya estaban precargadso (lampara y ventilador) y se coloca app.post para devices/add (agregar lamparas WIz)
- Los dispositivos nuevos cargados desde navegador y disposit. precargados quedan en RAM. No toco nada Mysql.
- Pruebo, desde navegador con localhost:8000/devices/ .Funciona (devuelve los precargados y los que agregué por formulario)

#14/11/2026
- ambio fetch por funcion XMLHttpRequest según lo que dijo profesor 
- en Index.js coloco endpoint para GET y POST para obtener dispositivos ó sumar nuevo dispositivo

#28/11/2026
- COmo sugiere profesor, imagenes de tipos de dispositivos en carpeta static/images.
- Implemento barra "range" para utilizar en lamparas Wiz (dimmerizables). Todavia no implemento pero podria usar algo similar para cortinas y/o ventilador.
- Para disposit. nuevo sea lampara comun, ventilador y lampara Wiz, que cree switch on-off con indicador de estado (como ejemplo de profesor).
- Para el caso lampara WIz además, cree barra de 0 a 100 (potencia, intensidad).
- Para el caso porton, cree pulsadores de abrir y cerrar y también un indicador de estado de sreed switch del porton (indica on cuando el porton está completamente cerrado)
- Compruebo desde inspector y consola del navegador funcionen todos correctamente. Desde celular también funciona.
- Las lamparas wiz y el porton exigen sí o sí cargar MAC

#01/12/2026
- Creo archivos .ts para:porton, lamparawiz, lampara comun y persinana. Dentro de back, index.ts simulo condiciones y estados de los dispositivos para ver envio de front y respuestas back

#02/12/2026
En main.ts: 
- 1-Configure inyeccion etiqueta html con mac.
- 2-Detecto click o slider para disparar pedido a lamparaWiz.ts. EN back, index.js ajuste para que endpoint reciba mac y no ip. Devuelve mac, ip, brillo, intensidad

#03/12/2026
- Sume archivo persiana.ts (con control posicion) y luego de renegar bastante logré el slider funcione (front enviaba pero no respondia servidor) faltaba agregar persiana.ts en encabezado html (faltaba poner script de la clase persiana. 
- Tampoco tenia script de porton pero por alguna razon que desconozco funcionaba igual el porton).
- Implementé usar Mysql y puse condicion para no - permita repetir nombre y que campo nombre no venga vacio y Mac dispositivo nuevo no se repita.

#04/12/2026
- Ahora quiero agregar mas condiciones para guardar nuevo dispositivo (que el id sea correlativo, evitar manupilacion frontend)(falta)
- Además quiero agregar condicion de que campo tipo no venga vacio (lo tengo implementado pero en frontend creo).(falta)
- Además, quiero proceso borrar dispositivo desde navegador solo sea permitido con el ingreso password o clave (falta)
- Pensándolo mejor, prefiero hacer primero un proceso para desactivar dispositivo en vez de borrar.
Implementé botón fijo que permite desctivar dispositivo que se seleccione de la lista. Encontré que se puede configurar listener global que escuche todo, switchs, sliders, pulsadores.(agregué columna a Mysql Devices, campo: Activo). Para activarlo lo hago manualmente desde Mysql.

#06/12/2026
- Limpié index.js delegando a mysql-manager.js
- Limpié main.js delegando a render.ts
- Reutilizo area texto, para mostrar mensaje envio front y respuesta back (implementé para switchs y para activado/desactivado) Desde el punto de vista usuario no corresponde ya q estoy mostrando informacion (seguridad). Desde el punto de vista del desarrollador podría ser útil.

#09/12/2026
- Ajusté para utilizar toast de materilice para mensajes de envio hacia servidor y respuesta de éste (paralelo a text-area)(solo controles a la derecha de etiquetas, switchs y pulsadores): Me falta mensajes para controles sliders.
- Ajusté para boton para Dasactivar dispositivo tambien cumpla funcion de Activar dispositivo (tuve q ajustar desbloqueo de cliks de dispositivos desactivados y además bloquear click de controles sobre dispositivos desactivados)
- Listo, ya modifiqué mysql-manager para slider lamparaWiz y persiana con toast.

#10/12/2026
- Luego de mucho renegar, logré reutilizar el formulario de nuevo dispositivo para editar y borrar dispositivos existentes.
- La logica para q usuario no pueda duplicar nombre del dispositivo se la pasé a la Mysql.
Me llamó la atencio, al editar dispositivo, la interfaz php me mostraba el campo modificado con info sin modificar. Solo luego de refrescar actualizó. Entiendo el campo se actualizó correctamente en Mysql y solo la php no se actualizó.

#11/12/2026
- Ajustes varios de duplicacion de toast, confirmacion para borrado de dispositivo.Ajuste clase porton (que por un error no estaba utilizando y llamaba directamente a devices).

#15/12/2026
Verifiqué mi Tp funcione en otra maquina descargando repositorio github.
- Funciona a medias (solo aparecen persianas).
- El problema es que tenía que exportar base de datos (la otra maquina no conocía mis cambios en mi maquina).

#16/12/2026
Para finalizar y como autocrítica para la mejora:
- El archivo main.ts quedó demasiado extenso (mejorar delegando tareas).
- En interfaz, en dispositivos tipo Porton, el indicador de estado de Red-switch no actualiza hasta no refrescar navegador.
- A los dispositivos tipo ventilador se le puede agregar slider para controlar velocidad.



# DAW Base App - Changes Log
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/) and this project adheres to [Semantic Versioning](http://semver.org/).


## 2.2.0

* Project modification
    * Adds TypeScript compiler service to Docker Compose
    * Reestructures frontend folder for TypeScript
    * Adds new info to README accordingly
    * Changes project architecture image

## 2.1.0

* Project modification
    * Enhaces README accordingly to Goto IoT
    * Adds example of finished application
    * Removes unnecessary frontend images
    * Changes src code folders names

## 2.0.0

* Project modification
    * Changes project and organization names
    * Removes Typescript container
    * Removes Typescript Code
    * Executes Javascript code directly
    * Changes licence to MIT
    * Modifies README accordingly

## 1.0.0

* Project creation
    * Docker Compose implementation for whole project.
    * Typescript compilation into docker-compose.
    * MySQL 5.7 DB Server.
    * PHPMyAdmin.
    * NodeJS backend application.
    * Materialize CSS framework.
