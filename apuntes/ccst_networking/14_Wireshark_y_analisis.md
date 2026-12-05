# Wireshark y análisis de tráfico

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

Wireshark captura y decodifica protocolos. Selecciona la interfaz correcta, inicia captura, genera tráfico de laboratorio y detén la captura. Distingue filtro de captura (antes de capturar) y filtro de visualización (después).

| Filtro de visualización | Uso |
|---|---|
| `arp` | Resolución IPv4/MAC |
| `icmp or icmpv6` | Control y diagnóstico |
| `dns` | Consultas y respuestas |
| `tcp` | Transporte TCP |
| `ip.addr == 192.168.1.10` | Tráfico de una IPv4 |
| `eth.addr == 00:11:22:33:44:55` | Tráfico de una MAC |

Nmap puede inventariar hosts de una red propia o autorizada; por ejemplo `nmap -sn 192.168.1.0/24`. No captures ni explores redes ajenas sin autorización. Las capturas pueden contener datos sensibles.

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 21.2.6 — Laboratorio: Ver tráfico capturado en Wireshark

**Objetivos de la guía:**

- Parte 1: Descargar e instalar Wireshark
- Parte 2: Capturar y analizar datos de ARP en Wireshark
- Inicie y detenga la captura de datos del tráfico de ping a los hosts remotos.
- Localice la información de las direcciones IPv4 y MAC en las PDU capturadas.
- Analice el contenido de los mensajes ARP intercambiados entre los dispositivos en la LAN.
- Parte 3: Ver las entradas de caché ARP en la PC
- Acceder a la línea de comandos de Windows.
- Use el comando arp de Windows para ver la caché de la tabla ARP local en la PC.

**Secuencia de trabajo indicada:**

- Parte 1: Descargar e instalar Wireshark
- Parte 2: Capturar y analizar datos de ARP en Wireshark
- Parte 3: Ver las entradas de caché ARP en la PC

**Preguntas de la práctica:**

- ¿La dirección MAC de origen coincide con la interfaz de su PC?
- ¿Cuál es la dirección IPv4 del dispositivo de destino de su solicitud ARP?
- ¿La trama de respuesta ARP es una trama de difusión?
- ¿Cuál es la dirección MAC de destino de la trama?
- ¿Es la dirección MAC de su PC?

Fuente: `21.2.6 Lab - View Captured Traffic in Wireshark.docx`.

### 37.5.3 — Práctica de Laboratorio: Instalación de Wireshark

**Objetivos de la guía:**

- Descargar e instalar Wireshark

Fuente: `37.5.3 Lab - Install Wireshark.docx`.

### 37.5.4 — Práctica de laboratorio: Usar herramientas de red para obtener información sobre una red

**Objetivos de la guía:**

- Parte 1: Usar Nmap (opcional)
- Parte 2: Capturar y analizar datos ICMP locales en Wireshark
- Parte 3: Capturar y analizar datos ICMP remotos en Wireshark

**Secuencia de trabajo indicada:**

- Parte 1: Usar Nmap (opcional)
- Parte 2: Capturar y analizar datos ICMP locales en Wireshark
- Parte 3: Capturar y analizar datos ICMP remotos en Wireshark

**Preguntas de la práctica:**

- ¿Cuál es el sistema operativo identificado para el servidor scanme.nmap.org?
- ¿Cuál es la dirección IP de scanme.nmap.org?
- ¿Cuál es el sistema operativo? ¿El sistema operativo enumerado coincide con el sistema operativo en uso en el host local?
- ¿Cuántos hosts se descubrieron? ¿Te sorprendió este número?
- ¿La dirección MAC de origen coincide con la interfaz de su PC?

Fuente: `37.5.4 Lab - Use Network Tools to Learn About a Network.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
