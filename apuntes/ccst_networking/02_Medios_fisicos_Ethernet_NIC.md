# Medios físicos, Ethernet y tarjetas de red

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

El cableado de cobre Ethernet utiliza pares trenzados; la fibra transporta luz y permite distancias mayores según el estándar. Cat 6A admite 10GBASE-T hasta 100 m en un canal conforme a la norma. Un conector RJ45 (8P8C) no garantiza por sí solo la categoría del enlace.

T568B, pines 1–8: blanco/naranja, naranja, blanco/verde, azul, blanco/azul, verde, blanco/marrón, marrón. T568A intercambia los pares verde y naranja. Para cable directo se usa el mismo esquema en ambos extremos. Comprueba continuidad y, si necesitas certificar 10 GbE, utiliza certificación de canal adecuada.

Una NIC tiene una dirección MAC y negocia velocidad y dúplex. Ethernet II incluye MAC destino, MAC origen, EtherType, carga útil y FCS (este último puede no aparecer en una captura).

```bash
ip -br link
ip -s link
ethtool enp3s0
```
Sustituye `enp3s0` por la interfaz real. En Windows: `getmac /v` y `Get-NetAdapter` (PowerShell).

**Autoevaluación:** ¿Por qué un enlace puede negociar 1 Gb/s aunque el cable sea Cat 6A?

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 18.2.3 — Laboratorio: Ver la información de una NIC inalámbrica y cableada

**Objetivos de la guía:**

- Parte 1: Identificar y trabajar con NIC de PC
- Parte 2: Identifcar y utilizar los iconos de red de la bandeja del sistema

**Secuencia de trabajo indicada:**

- Parte 1: Identificar y trabajar con NIC de PC
- Parte 2: Identifcar y utilizar los iconos de red de la bandeja del sistema

**Preguntas de la práctica:**

- ¿Cuál es el Identificador de conjunto de servicios (SSID) para el enrutador inalámbrico de la conexión?
- ¿Cuál es la velocidad de la conexión inalámbrica?
- ¿Cuál es la dirección MAC de la NIC inalámbrica?
- ¿Por qué activaría más de una NIC en una PC?

Fuente: `18.2.3 Lab - View Wireless and Wired NIC Information.docx`.

### 21.1.4 — Laboratorio - Determinar la dirección MAC de un host

**Objetivos de la guía:**

- Determinar la dirección MAC de una computadora con Windows conectada a una red Ethernet a través del comando ipconfig /all.
- Analizar una dirección MAC para determinar cuál es el fabricante.

**Preguntas de la práctica:**

- ¿Cuántas direcciones MAC detectó en su PC?
- ¿Cuántos proveedores diferentes detectó?
- ¿Por qué una computadora puede tener más de una dirección MAC?
- ¿Con qué otro nombre se conoce la dirección MAC?

Fuente: `21.1.4 Lab - Determine the MAC Address of a Host.docx`.

### 21.2.7 — Laboratorio: utilice Wireshark para examinar tramas de Ethernet

**Objetivos de la guía:**

- Parte 1: Examinar los campos de encabezado de una trama de Ethernet II
- Parte 2: Utilizar Wireshark para capturar y analizar tramas de Ethernet

**Secuencia de trabajo indicada:**

- Parte 1: Examinar los campos de encabezado de una trama de Ethernet II
- Parte 2: Utilizar Wireshark para capturar y analizar tramas de Ethernet

**Preguntas de la práctica:**

- ¿Qué característica significativa tiene el contenido del campo de dirección de destino?
- ¿Por qué envía la PC un ARP de difusión antes de enviar la primera solicitud de ping?
- ¿Cuál es la dirección MAC del origen en la primera trama?
- ¿Cuál es el ID de proveedor (OUI) de la NIC de origen en la respuesta ARP?
- ¿Qué porción de la dirección MAC corresponde al OUI?

Fuente: `21.2.7 Lab - Use Wireshark to Examine Ethernet Frames.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
