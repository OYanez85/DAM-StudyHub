# TCP, UDP y puertos

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

TCP ofrece un flujo de bytes fiable y ordenado, con establecimiento mediante SYN, SYN-ACK y ACK, retransmisión y control de flujo/congestión. UDP ofrece datagramas sin garantizar entrega ni orden por sí mismo. La aplicación puede añadir mecanismos propios de fiabilidad.

Los puertos identifican extremos de transporte; una conexión TCP se distingue mediante IP y puerto de origen y destino.

```bash
ss -tuln
ss -tn
```
En Wireshark: `tcp`, `udp`, `tcp.flags.syn == 1`.

**Autoevaluación:** ¿Por qué DNS puede utilizar UDP y TCP?

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 26.8.1 — Packet Tracer: Comunicaciones de TCP y UDP

**Objetivos de la guía:**

- Parte 1: Generar tráfico de red en el modo de simulación
- Parte 2: Examinar la funcionalidad de los protocolos TCP y UDP

**Secuencia de trabajo indicada:**

- Parte 1: Generar tráfico de red en el modo de simulación
- Parte 2: Examinar la funcionalidad de los protocolos TCP y UDP

**Preguntas de la práctica:**

- ¿Cómo se llama esto?
- ¿Por qué tardó tanto en aparecer la PDU HTTP?
- ¿Cómo se rotula la sección?
- ¿Se consideran confiables estas comunicaciones?
- ¿Qué indicadores TCP se establecen en esta PDU?

Fuente: `26.8.1 Packet Tracer - TCP and UDP Communications.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
