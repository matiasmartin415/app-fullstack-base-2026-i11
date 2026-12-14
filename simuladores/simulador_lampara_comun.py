
//En un inicio creí necesarios simuladores para los distintos dispositivos.
//La idea original era usar simuladores para emular lamparas dimmerizables pero finalmente no utilicé nada de ésto.

mport urllib.request
import json
import time
import os

# Configuración: Apuntamos al backend local de Express
API_URL = "http://localhost:8000/devices/"
# Pon el ID de la lámpara común que quieres monitorear (por defecto la 1)
LAMPARA_ID = 1 

print("==================================================")
print("💡 SIMULADOR DE LÁMPARA COMÚN (ON/OFF) ACTIVO 💡")
print(f"📡 Monitoreando estado del dispositivo ID {LAMPARA_ID}...")
print("==================================================")

ultimo_estado = None

try:
    while True:
        try:
            # Hacemos la consulta GET al servidor Express en Docker
            with urllib.request.urlopen(API_URL, timeout=2) as response:
                if response.status == 200:
                    data = response.read().decode('utf-8')
                    devices = json.loads(data)
                    
                    # Buscamos nuestra lámpara dentro del listado por su ID
                    lampara = next((d for d in devices if d.get('id') == LAMPARA_ID), None)
                    
                    if lampara:
                        estado_actual = lampara.get('state', 0)
                        nombre = lampara.get('name', 'Lámpara')
                        
                        # Si el estado cambió en el backend, el simulador reacciona en vivo 🚀
                        if estado_actual != ultimo_estado:
                            ultimo_estado = estado_actual
                            
                            if estado_actual == 1:
                                print(f"\n[🟢 EVENTO] ¡{nombre} se ha ENCENDIDO! (state: 1)")
                                print("   [⚡ CONFIG] Circuito cerrado. Pasando corriente al foco.")
                            else:
                                print(f"\n[🔴 EVENTO] ¡{nombre} se ha APAGADO! (state: 0)")
                                print("   [🔌 CONFIG] Circuito abierto. Corte de energía.")
                    else:
                        print(f"⚠️ Alerta: No se encontró ningún dispositivo con ID {LAMPARA_ID} en el servidor.")
                        
        except urllib.error.URLError as e:
            print(f"❌ Error de red: No se pudo conectar al backend en el puerto 3000. Reintentando... ({e.reason})")
        except Exception as e:
            print(f"❌ Error inesperado: {e}")
            
        # Duerme 2 segundos antes de volver a interrogar al servidor para no saturar la red
        time.sleep(2)

except KeyboardInterrupt:
    print("\n🛑 Simulador de lámpara común apagado correctamente. ¡Buenas noches!")
