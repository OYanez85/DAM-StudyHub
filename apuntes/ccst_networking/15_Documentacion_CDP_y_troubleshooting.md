# Documentación, topología y resolución de incidencias

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

Documenta topología física y lógica, interfaces, cableado, IP/prefijos, gateway y estado. CDP es un protocolo Cisco de descubrimiento de vecinos directamente conectados; LLDP es una alternativa interoperable.

```text
show cdp neighbors
show cdp neighbors detail
show ip interface brief
show interfaces status
show ip route
```
Procedimiento: identifica síntoma, recopila evidencias, formula hipótesis, prueba, corrige, verifica y documenta.

| Equipo | Interfaz | IP/prefijo | Vecino/puerto | Estado |
|---|---|---|---|---|
| R1 | G0/0 | 192.168.10.1/24 | S1 | Por comprobar |

No confundas conectividad local con conectividad extremo a extremo.

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 37.2.7 — Packet Tracer: Conecte una red según un diagrama de red

**Objetivos de la guía:**

- En esta actividad, completará una topología física según un diagrama de red proporcionado.

**Preguntas de la práctica:**

- ¿De qué color son los cables directos de Ethernet en Packet Tracer?

Fuente: `37.2.7 Packet Tracer - Connect a Network Based on a Network Diagram.docx`.

### 37.2.12 — Packet Tracer - Use CDP para mapear una red

**Objetivos de la guía:**

- Trace una red usando CDP y acceso remoto SSH.

**Preguntas de la práctica:**

- ¿Existe un dispositivo de red vecino? ¿Qué tipo de dispositivo es? ¿Cuál es su nombre? ¿En qué interfaz está conectado? ¿Figura la dirección IP del dispositivo? Registre la información en la tabla de direcciones.
- ¿Cuál es la dirección IP del dispositivo vecino?
- ¿Qué tipos de dispositivos de red son los vecinos de este dispositivo? Registre los dispositivos recién detectados en la tabla de direcciones. Incluya el nombre de host, las interfaces y las direcciones IP.
- ¿Cuál es el nombre del switch que no tiene dirección IP en la red?

Fuente: `37.2.12 Packet Tracer - Use CDP to Map a Network.docx`.

### 37.2.13 — Packet Tracer - Desafío de solución de problemas: Documentar la Red

**Objetivos de la guía:**

- En este laboratorio, documentará una red desconocida para usted.
- Probar la conectividad de red.
- Compilar la información de direccionamiento del host.
- Acceda de forma remota a los dispositivos de puerta de enlace predeterminados.
- Documentar las configuraciones de dispositivos de puerta de enlace predeterminadas.
- Descubra dispositivos en la red.
- Dibuje la topología de la red.

**Preguntas de la práctica:**

- ¿Qué herramientas o comandos encontró más útiles para documentar la red?

Fuente: `37.2.13 Packet Tracer - Troubleshooting Challenge - Document the Network.docx`.

### 37.5.6 — Packet Tracer - Desafío de resolución de problemas - Uso de la documentación para resolver problemas

**Objetivos de la guía:**

- En este laboratorio, utiliza documentación de red para identificar y solucionar problemas de comunicaciones de red.
- Usar varias técnicas y herramientas para identificar los problemas de conectividad.
- Usar la documentación para guiar las iniciativas de solución de problemas.
- Identificar problemas de red específicos.
- Implementar soluciones al los problemas de la red de comunicación.
- Verificar el funcionamiento.

Fuente: `37.5.6 Packet Tracer - Troubleshooting Challenge - Use Documentation to Solve Issues.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
