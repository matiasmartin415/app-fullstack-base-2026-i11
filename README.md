<a href="https://www.gotoiot.com/">
    <img src="doc/gotoiot-logo.png" alt="logo" title="Goto IoT" align="right" width="60" height="60" />
</a>

Web App Full Stack Base
=======================

*Ayudaría mucho si apoyaras este proyecto con una ⭐ en Github!*

Este proyecto es una aplicación web fullstack que se ejecuta sobre el ecosistema `Docker`. Está compuesta por un compilador de `TypeScript` que te permite utilizar este superset de JavaScript para poder programar un `cliente web`. También tiene un servicio en `NodeJS` que te permite ejecutar código en backend y al mismo tiempo disponibilizar el código del cliente web para interactar con el servicio. Además tiene una `base de datos` MySQL que puede interactuar con el backend para guardar y consultar datos, y de manera adicional trae un `administrador` de base de datos para poder administrar la base en caso que lo necesites.

La aplicación IoT de base que viene con este proyecto se encarga de crear una tabla llamada `Devices` en la base de datos, y la idea es que vos puedas desarrollar el código de backend y frontend que te permita controlar desde el navegador el estado de los devices de un hogar inteligente - *como pueden ser luces, TVs, ventiladores, persianas, enchufes y otros* - y almacenar los estados de cada uno en la base de datos. 

Realizando estas tareas vas a a tener una aplicación fullstack IoT del mundo real que utiliza tecnologías actuales en la que un backend es capaz de interactuar con una DB para cumplir con las peticiones de control que se le mandan desde el cliente web.

En esta imagen podés ver una posible implementación del cliente web que controla los artefactos del hogar.

![architecture](doc/webapp-example-1.png)

## Comenzando 🚀

Esta sección es una guía con los pasos escenciales para que puedas poner en marcha la aplicación.

<details><summary><b>Mira los pasos necesarios</b></summary><br>

### Instalar las dependencias

Para correr este proyecto es necesario que instales `Docker` y `Docker Compose`. 

En [este artículo](https://www.gotoiot.com/pages/articles/docker_installation_linux/) publicado en nuestra web están los detalles para instalar Docker y Docker Compose en una máquina Linux. Si querés instalar ambas herramientas en una Raspberry Pi podés seguir [este artículo](https://www.gotoiot.com/pages/articles/rpi_docker_installation) de nuestra web que te muestra todos los pasos necesarios.

En caso que quieras instalar las herramientas en otra plataforma o tengas algún incoveniente, podes leer la documentación oficial de [Docker](https://docs.docker.com/get-docker/) y también la de [Docker Compose](https://docs.docker.com/compose/install/).

Continua con la descarga del código cuando tengas las dependencias instaladas y funcionando.

### Descargar el código

Para descargar el código, lo más conveniente es que realices un `fork` de este proyecto a tu cuenta personal haciendo click en [este link](https://github.com/gotoiot/app-fullstack-base/fork). Una vez que ya tengas el fork a tu cuenta, descargalo con este comando (acordate de poner tu usuario en el link):

```
git clone https://github.com/USER/app-fullstack-base.git
```

> En caso que no tengas una cuenta en Github podes clonar directamente este repo.

### Ejecutar la aplicación

Para ejecutar la aplicación tenes que correr el comando `docker-compose up` desde la raíz del proyecto. Este comando va a descargar las imágenes de Docker de node, de typescript, de la base datos y del admin de la DB, y luego ponerlas en funcionamiento. 

Para acceder al cliente web ingresa a a la URL [http://localhost:8000/](http://localhost:8000/) y para acceder al admin de la DB accedé a [localhost:8001/](http://localhost:8001/). 

Si pudiste acceder al cliente web y al administrador significa que la aplicación se encuentra corriendo bien. 

> Si te aparece un error la primera vez que corres la app, deteńe el proceso y volvé a iniciarla. Esto es debido a que el backend espera que la DB esté creada al iniciar, y en la primera ejecución puede no alcanzar a crearse. A partir de la segunda vez el problema queda solucionado.

</details>

Continuá explorando el proyecto una vez que lo tengas funcionando.

## Configuraciones de funcionamiento 🔩

Al crearse la aplicación se ejecutan los contenedores de Docker de cada servicio, se crea la base de datos y sus tablas. A continuación podés encontrar info si querés cambiar la estructura de la DB o bien sus configuraciones de acceso.

<details><summary><b>Lee cómo configurar la aplicación</b></summary><br>

### Configuración de la DB

Como ya comprobaste, para acceder PHPMyAdmin tenés que ingresar en la URL [localhost:8001/](http://localhost:8001/). En el login del administrador, el usuario para acceder a la db es `root` y contraseña es la variable `MYSQL_ROOT_PASSWORD` del archivo `docker-compose.yml`.

Para el caso del servicio de NodeJS que se comunica con la DB fijate que en el archivo `src/backend/mysql-connector.js` están los datos de acceso para ingresar a la base.

Si quisieras cambiar la contraseña, puertos, hostname u otras configuraciones de la DB deberías primero modificar el servicio de la DB en el archivo `docker-compose.yml` y luego actualizar las configuraciones para acceder desde PHPMyAdmin y el servicio de NodeJS.

### Estructura de la DB

Al iniciar el servicio de la base de datos, si esta no está creada toma el archivo que se encuentra en `db/dumps/smart_home.sql` para crear la base de datos automáticamente.

En ese archivo está la configuración de la tabla `Devices` y otras configuraciones más. Si quisieras cambiar algunas configuraciones deberías modificar este archivo y crear nuevamente la base de datos para que se tomen en cuenta los cambios.

Tené en cuenta que la base de datos se crea con permisos de superusuario por lo que no podrías borrar el directorio con tu usuario de sistema, para eso debés hacerlo con permisos de administrador. En ese caso podés ejecutar el comando `sudo rm -r db/data` para borrar el directorio completo.

</details>


## Detalles principales 🔍

En esta sección vas a encontrar las características más relevantes del proyecto.

<details><summary><b>Mira los detalles más importantes de la aplicación</b></summary><br>
<br>

### Arquitectura de la aplicación

Como ya pudiste ver, la aplicación se ejecuta sobre el ecosistema Docker, y en esta imagen podés ver el diagrama de arquitectura.

![architecture](doc/architecture.png)

### El cliente web

El cliente web es una Single Page Application que se comunica con el servicio en NodeJS mediante JSON a través de requests HTTP. Puede consultar el estado de dispositivos en la base de datos (por medio del servicio en NodeJS) y también cambiar el estado de los mismos. Los estilos del código están basados en **Material Design**.

### El servicio web

El servicio en **NodeJS** posee distintos endpoints para comunicarse con el cliente web mediante requests HTTP enviando **JSON** en cada transacción. Procesando estos requests es capaz de comunicarse con la base de datos para consultar y controlar el estado de los dispositivos, y devolverle una respuesta al cliente web también en formato JSON. Así mismo el servicio es capaz de servir el código del cliente web.

### La base de datos

La base de datos se comunica con el servicio de NodeJS y permite almacenar el estado de los dispositivos en la tabla **Devices**. Ejecuta un motor **MySQL versión 5.7** y permite que la comunicación con sus clientes pueda realizarse usando usuario y contraseña en texto plano. En versiones posteriores es necesario brindar claves de acceso, por este motivo la versión 5.7 es bastante utilizada para fases de desarrollo.

### El administrador de la DB

Para esta aplicación se usa **PHPMyAdmin**, que es un administrador de base de datos web muy utilizado y que podés utilizar en caso que quieras realizar operaciones con la base, como crear tablas, modificar columnas, hacer consultas y otras cosas más.

### El compilador de TypeScript

**TypeScript** es un lenguaje de programación libre y de código abierto desarrollado y mantenido por Microsoft. Es un superconjunto de JavaScript, que esencialmente añade tipos estáticos y objetos basados en clases. Para esta aplicación se usa un compilador de TypeScript basado en una imagen de [Harmish](https://hub.docker.com/r/harmish) en Dockerhub, y está configurado para monitorear en tiempo real los cambios que se realizan sobre el directorio **src/frontend/ts** y automáticamente generar código compilado a JavaScript en el directorio  **src/frontend/js**. Los mensajes del compilador aparecen automáticamente en la terminal al ejecutar el comando **docker-compose up**.

### Ejecución de servicios

Los servicios de la aplicación se ejecutan sobre **contenedores de Docker**, así se pueden desplegar de igual manera en diferentes plataformas. Los detalles sobre cómo funcionan los servicios los podés ver directamente en el archivo **docker-compose.yml**.

### Organización del proyecto

En la siguiente ilustración podés ver cómo está organizado el proyecto para que tengas en claro qué cosas hay en cada lugar.

```sh
├── db                          # directorio de la DB
│   ├── data                    # estructura y datos de la DB
│   └── dumps                   # directorio de estructuras de la DB
│       └── smart_home.sql      # estructura con la base de datos "smart_home"
├── doc                         # documentacion general del proyecto
└── src                         # directorio codigo fuente
│   ├── backend                 # directorio para el backend de la aplicacion
│   │   ├── index.js            # codigo principal del backend
│   │   ├── mysql-connector.js  # codigo de conexion a la base de datos
│   │   ├── package.json        # configuracion de proyecto NodeJS
│   │   └── package-lock.json   # configuracion de proyecto NodeJS
│   └── frontend                # directorio para el frontend de la aplicacion
│       ├── js                  # codigo javascript que se compila automáticamente
│       ├── static              # donde alojan archivos de estilos, imagenes, fuentes, etc.
│       ├── ts                  # donde se encuentra el codigo TypeScript a desarrollar
│       └── index.html          # archivo principal del cliente HTML
├── docker-compose.yml          # archivo donde se aloja la configuracion completa
├── README.md                   # este archivo
├── CHANGELOG.md                # archivo para guardar los cambios del proyecto
├── LICENSE.md                  # licencia del proyecto
```

> No olvides ir poniendo tus cambios en el archivo `CHANGELOG.md` a medida que avanzas en el proyecto.

En archivo CHANGELOG.md se encuentran mis anotaciones por fecha de las tareas que fuí realizando.

</details>

## Detalles de implementación 💻

En esta sección podés ver los detalles específicos de funcionamiento del código y que son los siguientes.

Acá explico el funcionamiento general de la interfaz usuario:
-Cada dispositivo nuevo se agregará al final de la lista desplegada.
-Los dispositivos pueden ser Activados o Desactivados (gris claro).
-Cualquier dispositivo, solo puede ser editado o borrado si se encuentra Desactivado.
-Cada solicitud de cambio de estado (aparato activo o desactivo), solicitud de usuario (cambio de switch on-off, posicion de slider, pulsadores, edicion de dispositivo) muestra toast con mensaje enviado por frontend y muestra mensaje toast recibido de backend.
-Para el borrado de un dispositivo, este debe estar antes Dasactivado. Luego de presionar boton rojo de borrado, el sistema pedirá confirmación mediante cartel bloqueante.   


<details><summary><b>Mira los detalles de implementación</b></summary><br>

### Agregar un dispositivo

Completá los pasos para agregar un dispositivo desde el cliente web:
-Presionar boton verde superior fijo "Nuevo dispositivo".
-Se despliega formulario para llenar.
-Obligatorios nombre y descripción para todos los tipos.
-Si dispositivo nuevo es lampara wiz (dimmerizable) ó Portón además, es obligatorio MAC.
-Finalmente guardar nuevo dispositivo con boton azul "Guardar dispositivo".
-Si se completa con éxito, aparecerá mensaje toast gris de solicitud y mensaje verde de respuesta servidor.
-Si falla carga nuevo dispositivo, aparecerá toast de solicitud y aparecerá mensaje toast en rojo de servidor.

### Frontend

Completá todos los detalles sobre cómo armaste el frontend, sus interacciones, etc.


💻 Resumen de Implementación: Frontend

El desarrollo de la interfaz de usuario se resolvió en TypeScript bajo el paradigma de Programación Orientada a Objetos (POO), utilizando Materialize CSS para el diseño visual y XMLHttpRequest para el manejo de red asíncrono.
• Arquitectura POO y Herencia: Se estructuró una clase base (Device) que transfiere por herencia los atributos (id, name, description, state, type) (Yo agregué atributos mac e ip) a las clases hijas autónomas (Persiana, LamparaWiz, Porton).
• Encapsulamiento de Red: Cada clase hija; asume la responsabilidad total de maquetar su JSON, despachar su propia petición HTTP hacia su endpoint específico y procesar sus respuestas lógicas.
• Embudo de Eventos Unificado (main.ts): La lógica de interacciones se centraliza mediante el método nativo handleEvent(object: Event), conectando la pantalla a centralizadores universales de tipo click y change. El flujo se clasifica a través de aduanas estrictas que identifican el componente (switch, slider o pulsador) e instancian el objeto correspondiente.
• Control de Rebotes: Se aplicó el comando object.stopPropagation(); para solucionar las ráfagas redundantes de mensajes. Brota un único Toast gris de envío al salir la orden y un único Toast verde de éxito con el mensaje real que devuelve el Backend cuando impacta en MySQL.
• Renderizado Dinámico y Sincronización de MACs (render.ts): La inyección gráfica está desacoplada de la lógica principal. Al construir el HTML dinámico, inyecta el atributo data-mac="${item.mac}" dentro de los controladores avanzados (sliders de WiZ/Persianas y botones del Portón). Esto permite que el controlador pesque de forma infalible las direcciones físicas reales de la base de datos con cualquier click.
• Iconografía Local e Independiente: Toda la galería visual (lightbulb.png, cochera.png, persiana.png) se aloja localmente en el directorio static/images/. Al no requerir tipografías de servidores externos (Material Icons), el panel es 100% portable e inmune a los cortes de internet, renderizando los logos mediante filtros nativos de CSS.
• Seguridad en el Ciclo CRUD (ABM Dual): El formulario de edición posee un candado lógico basado en el estado del equipo: si el dispositivo está Activo, el Frontend bloquea sus casilleros impidiendo modificaciones de datos en caliente. Únicamente al apagarlo (aplicando una opacidad visual gris sobre la tarjeta) los campos se destraban para permitir guardar cambios o ejecutar bajas permanentes bajo una confirmación rígida de interfaz (confirm).

### Backend

Completá todos los detalles de funcionamiento sobre el backend, sus interacciones con el cliente web, la base de datos, etc.


⚙️ Resumen de Implementación: Backend

El desarrollo de la arquitectura del servidor se resolvió en Node.js utilizando el framework Express, dando forma a una API REST robusta y modular. Su responsabilidad central es procesar las peticiones asíncronas del Frontend, persistir los estados en una base de datos MySQL distribuida en Docker y despachar comandos hacia hardware simulado.
• Declaración de Endpoints (index.js): El archivo principal inicializa Express, configura los middlewares para procesar JSON crudo y publica el catálogo estricto de Endpoints de red mediante métodos HTTP (GET y POST). Actúa como la compuerta que recibe el impacto asíncrono del cliente web (ej: /devices/control-porton) y delega inmediatamente la ejecución llamando a la función lógica mapeada dentro del manager.
• Funciones Controladoras y CRUD (mysql-manager.js): Concentra las funciones lógicas que extraen los datos de la petición (req.body), ejecutan las transacciones relacionales en la tabla Devices y devuelven respuestas HTTP estructuradas (res.status). Separa las operaciones CRUD genéricas (listar, add, editar, borrar) de los controladores de hardware especializados (controlWiz, controlPersiana, controlPorton).
• Captura Robustecida Dual: Las funciones lógicas especializadas ejecutan queries bajo una validación flexible WHERE id = ? OR mac = ?. Esto blinda el Backend contra punteros rotos o variables vacías, garantizando que el servidor identifique correctamente el registro en MySQL incluso si el formulario envía un campo en blanco.
• Direccionamiento IP Consecutivo Automático: Para emular redes de hardware real sin dispositivos físicos, el servidor implementa un algoritmo de cálculo correlativo automático. Utiliza fórmulas matemáticas basadas en el idReal autoincremental de la base de datos, segmentando los equipos avanzados en subredes aisladas para evitar colisiones:
	• Lámparas WiZ: Subred base 150 (192.168.1.${150 + id}).
	• Persianas Analógicas: Subred base 170 (192.168.1.${170 + id}).
	• Portones Automatizados: Subred base 180 (192.168.1.${180 + id}).
• Telemetría Dinámica Cocinada en Servidor: Para mantener la simetría y evitar textos fijos inventados en el cliente web, el Backend cocina la respuesta del Toast verde en tiempo real. Al recibir una orden, ejecuta un SELECT rápido para capturar el Nombre amigable real de la base de datos y responde con un JSON dinámico (res.status(200).json({ mensaje: "Nombre: Estado con éxito" })). Esto blinda el tablero contra datos desactualizados en la RAM del navegador.
////////////////////////////


La API (puente) REST (verbos) de este servidor está formada por el trabajo en equipo de index.js + mysql-manager.js, configurando una interfaz de comunicación estándar entre el Frontend y el Backend para intercambiar datos de manera asíncrona.
(Es una API porque actúa como un puente que expone servicios para que el cliente web los consuma, y es REST porque usa el estándar de verbos HTTP rígidos como GET y POST para transmitir datos puros en JSON sin guardar estados de sesión en el servidor).
Dentro de esta estructura basada en Node.js, el framework Express opera como el capataz de la obra que sostiene y maneja este puente, resolviendo el ruteo de red, la traducción automática de objetos (req.body) y el despacho de respuestas hacia el Frontend.
• index.js (La fachada pública): Declara los endpoints y las rutas HTTP (GET/POST) y delega inmediatamente la ejecución llamando a la función lógica dentro del manager.
• mysql-manager.js (El cerebro lógico): Aloja las funciones controladoras que interactúan con MySQL, separando el CRUD básico del hardware avanzado (controlWiz, controlPersiana, controlPorton).
• Captura Robustecida Dual: Ejecuta queries con la condición WHERE id = ? OR mac = ?, blindando al sistema contra casilleros vacíos enviados desde la pantalla.
• IPs Consecutivas Automáticas: Calcula IPs virtuales consecutivas sumando el ID de MySQL a tres subredes aisladas para evitar colisiones: Lámparas WiZ (base 150), Persianas (base 170) y Portones (base 180).
• Telemetría Dinámica desde el Servidor: Cocina el mensaje del Toast verde haciendo un SELECT previo del Nombre amigable real de la base de datos, garantizando que el cartel de la pantalla muestre la verdad de MySQL.

<details><summary><b>Ver los endpoints disponibles</b></summary><br>

Completá todos los endpoints del backend con los metodos disponibles, los headers y body que recibe, lo que devuelve, ejemplos, etc.

1) Devolver el estado de los dispositivos.

```json
{
    "method": "get",
    "request_headers": "application/json",
    "request_body": "",
    "response_code": 200,
    "request_body": {
        "devices": [
            {
                "id": 1,
                "status": true,
                "description": "Kitchen light"
            }
        ]
    },
}
``` 

</details>

</details>


## Tecnologías utilizadas 🛠️

En esta sección podés ver las tecnologías más importantes utilizadas.

<details><summary><b>Mira la lista completa de tecnologías</b></summary><br>

* [Docker](https://www.docker.com/) - Ecosistema que permite la ejecución de contenedores de software.
* [Docker Compose](https://docs.docker.com/compose/) - Herramienta que permite administrar múltiples contenedores de Docker.
* [Node JS](https://nodejs.org/es/) - Motor de ejecución de código JavaScript en backend.
* [MySQL](https://www.mysql.com/) - Base de datos para consultar y almacenar datos.
* [PHPMyAdmin](https://www.phpmyadmin.net/) - Administrador web de base de datos.
* [Material Design](https://material.io/design) - Bibliotecas de estilo responsive para aplicaciones web.
* [TypeScript](https://www.typescriptlang.org/) - Superset de JavaScript tipado y con clases.

</details>

## Contribuir 🖇️

Si estás interesado en el proyecto y te gustaría sumar fuerzas para que siga creciendo y mejorando, podés abrir un hilo de discusión para charlar tus propuestas en [este link](https://github.com/gotoiot/app-fullstack-base/issues/new). Así mismo podés leer el archivo [Contribuir.md](https://github.com/gotoiot/gotoiot-doc/wiki/Contribuir) de nuestra Wiki donde están bien explicados los pasos para que puedas enviarnos pull requests.

## Sobre Goto IoT 📖

Goto IoT es una plataforma que publica material y proyectos de código abierto bien documentados junto a una comunidad libre que colabora y promueve el conocimiento sobre IoT entre sus miembros. Acá podés ver los links más importantes:

* **[Sitio web](https://www.gotoiot.com/):** Donde se publican los artículos y proyectos sobre IoT. 
* **[Github de Goto IoT:](https://github.com/gotoiot)** Donde están alojados los proyectos para descargar y utilizar. 
* **[Comunidad de Goto IoT:](https://groups.google.com/g/gotoiot)** Donde los miembros de la comunidad intercambian información e ideas, realizan consultas, solucionan problemas y comparten novedades.
* **[Twitter de Goto IoT:](https://twitter.com/gotoiot)** Donde se publican las novedades del sitio y temas relacionados con IoT.
* **[Wiki de Goto IoT:](https://github.com/gotoiot/doc/wiki)** Donde hay información de desarrollo complementaria para ampliar el contexto.

## Muestas de agradecimiento 🎁

Si te gustó este proyecto y quisieras apoyarlo, cualquiera de estas acciones estaría más que bien para nosotros:

* Apoyar este proyecto con una ⭐ en Github para llegar a más personas.
* Sumarte a [nuestra comunidad](https://groups.google.com/g/gotoiot) abierta y dejar un feedback sobre qué te pareció el proyecto.
* [Seguirnos en twitter](https://github.com/gotoiot/doc/wiki) y dejar algún comentario o like.
* Compartir este proyecto con otras personas.

## Autores 👥

Las colaboraciones principales fueron realizadas por:

* **[Agustin Bassi](https://github.com/agustinBassi)**: Ideación, puesta en marcha y mantenimiento del proyecto.
* **[Ernesto Giggliotti](https://github.com/ernesto-g)**: Creación inicial del frontend, elección de Material Design.
* **[Brian Ducca](https://github.com/brianducca)**: Ayuda para conectar el backend a la base de datos, puesta a punto de imagen de Docker.

También podés mirar todas las personas que han participado en la [lista completa de contribuyentes](https://github.com/###/contributors).

## Licencia 📄

Este proyecto está bajo Licencia ([MIT](https://choosealicense.com/licenses/mit/)). Podés ver el archivo [LICENSE.md](LICENSE.md) para más detalles sobre el uso de este material.

---

**Copyright © Goto IoT 2021** ⌨️ [**Website**](https://www.gotoiot.com) ⌨️ [**Group**](https://groups.google.com/g/gotoiot) ⌨️ [**Github**](https://www.github.com/gotoiot) ⌨️ [**Twitter**](https://www.twitter.com/gotoiot) ⌨️ [**Wiki**](https://github.com/gotoiot/doc/wiki)
