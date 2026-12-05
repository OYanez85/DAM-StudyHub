# Fundamentos de redes y modelos

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

Una LAN conecta equipos en un ámbito local; una WAN conecta redes distantes. Un switch reenvía tramas según direcciones MAC; un router reenvía paquetes entre redes IP. Un punto de acceso conecta clientes inalámbricos a una red.

| Capa TCP/IP | Función | Ejemplos |
|---|---|---|
| Aplicación | Servicios | HTTP, DNS, FTP |
| Transporte | Comunicación entre procesos | TCP, UDP |
| Internet | Direccionamiento y encaminamiento | IPv4, IPv6, ICMP |
| Acceso a red | Tramas y medio físico | Ethernet, Wi-Fi |

El modelo OSI distingue física, enlace, red, transporte, sesión, presentación y aplicación. La encapsulación añade cabeceras a los datos. En cada salto enrutado cambian normalmente las MAC de enlace, no las IP de origen y destino, salvo mecanismos como NAT.

**Autoevaluación:** ¿Qué diferencia hay entre una trama y un paquete? ¿Qué dispositivo separa redes IP?

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 13.1.3 — Packet Tracer: Identificación de direcciones MAC y direcciones IP

**Objetivos de la guía:**

- Parte 1: Recopilar información de PDU para la comunicación de red local
- Parte 2: Recopilar información de PDU para la comunicación de red remota

**Secuencia de trabajo indicada:**

- Parte 1: Recopilar información de PDU para la comunicación de red local
- Parte 2: Recopilar información de PDU para la comunicación de red remota

**Preguntas de la práctica:**

- ¿Qué dispositivo tiene la MAC de destino que se muestra?
- ¿Se utilizaron diferentes tipos de cables / medios para conectar dispositivos?
- ¿Los cables cambiaron el manejo de la PDU de alguna manera?
- ¿El punto de acceso inalámbrico hizo algo con las PDU que recibió?
- ¿El punto de acceso cambió el direccionamiento de la PDU?

Fuente: `13.1.3 Packet Tracer - Identify MAC and IP Addresses.docx`.

### 14.3.3 — Packet Tracer: observe el flujo de tráfico en una red enrutada

**Objetivos de la guía:**

- Parte 1: Observar el flujo de tráfico en una LAN no enrutada
- Parte 2: Reconfigurar la red para enrutar entre las LAN
- Parte 3: Observar el flujo de tráfico en la red enrutada

**Secuencia de trabajo indicada:**

- Parte 1: Observar el flujo de tráfico en una LAN no enrutada
- Parte 2: Reconfigurar la red para enrutar entre las LAN
- Parte 3: Observar el flujo de tráfico en la red enrutada

**Preguntas de la práctica:**

- ¿Cuáles son las direcciones IP y MAC de origen y destino para la trama y el paquete?
- ¿Por qué la dirección MAC de destino es la dirección de difusión?
- ¿Qué hosts y otros tipos de dispositivos necesitaban procesar los paquetes de solicitud de ARP?
- ¿Cuál es el impacto de esto en el funcionamiento eficiente de la red como está configurada actualmente?
- ¿Qué tipo de PDU es esta?

Fuente: `14.3.3 Packet Tracer - Observe Traffic Flow in a Routed Network.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
