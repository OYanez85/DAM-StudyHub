# Switching, LAN y ARP

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

El switch aprende la MAC de origen y el puerto de entrada. Si desconoce la MAC destino, inunda la trama dentro de la VLAN correspondiente (excepto el puerto de entrada). ARP resuelve una IPv4 local a una MAC; una petición suele ser broadcast y la respuesta habitualmente unicast. Para un destino remoto, el host resuelve la MAC del siguiente salto, no la del destino final.

```bash
ip neigh
```
Cisco IOS: `show mac address-table`, `show ip arp`. No confundas tabla MAC (MAC a puerto) con caché ARP (IPv4 a MAC).

**Autoevaluación:** ¿Qué MAC utiliza un PC para enviar un paquete a una red remota?

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 14.3.4 — Packet Tracer: Crear una LAN

**Objetivos de la guía:**

- Conectar dispositivos de red y hosts
- Configurar dispositivos con direccionamiento IPv4
- Verificar la configuración y la conectividad del dispositivo final
- Utilizar los comandos de red para ver la información del host

**Preguntas de la práctica:**

- ¿Por qué cree que las direcciones IPv4 son diferentes, pero las máscaras de subred y los gateways predeterminados son los mismos?
- ¿Cuántos enrutadores se pasan en el camino hacia el destino? ¿Cómo se identifican esos routers?
- ¿Dónde se encuentra el segundo router?

Fuente: `14.3.4 Packet Tracer - Create a LAN.docx`.

### 24.1.9 — Packet Tracer: Revisión de la tabla ARP

**Objetivos de la guía:**

- Parte 1: Examinar una solicitud de ARP
- Parte 2: Examinar una tabla de direcciones MAC del switch
- Parte 3: Examinar el proceso ARP en comunicaciones remotas

**Secuencia de trabajo indicada:**

- Parte 1: Examinar una solicitud de ARP
- Parte 2: Examinar una tabla de direcciones MAC del switch
- Parte 3: Examinar el proceso ARP en comunicaciones remotas
- Paso 2: Examinar la tabla ARP en el Router1.

**Preguntas de la práctica:**

- ¿Esta dirección se indica en la tabla anterior?
- ¿Cuántas copias de la PDU realizó el Switch1?
- ¿Cuál es la dirección IP del dispositivo que aceptó la PDU?
- ¿Qué sucedió con las direcciones MAC de origen y destino?
- ¿Cuántas copias de la PDU realizó el switch durante la respuesta de ARP?

Fuente: `24.1.9 Packet Tracer - Examine the ARP Table.docx`.

### 24.1.10 — Práctica de Laboratorio - Ver Tráfico ARP en Wireshark

**Objetivos de la guía:**

- Parte 1 : Capturar y analizar datos de ARP en Wireshark
- Inicie y detenga la captura de datos del tráfico de ping a los hosts remotos.
- Localice la información de las direcciones IPv4 y MAC en las PDU capturadas.
- Analice el contenido de los mensajes ARP intercambiados entre los dispositivos en la LAN.
- Parte 2: Ver las entradas de caché ARP en la PC
- Acceder a la línea de comandos de Windows.
- Use el comando arp de Windows para ver la caché de la tabla ARP local en la PC.

**Secuencia de trabajo indicada:**

- Parte 1 : Capturar y analizar datos de ARP en Wireshark
- Parte 2: Ver las entradas de caché ARP en la PC

**Preguntas de la práctica:**

- ¿La dirección MAC de origen coincide con la interfaz de su PC?
- ¿Cuál es la dirección IPv4 del dispositivo de destino de su solicitud ARP?
- ¿La trama de respuesta ARP es una trama de difusión?
- ¿Cuál es la dirección MAC de destino de la trama?
- ¿Es la dirección MAC de su PC?

Fuente: `24.1.10 Lab - View ARP Traffic in Wireshark.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
