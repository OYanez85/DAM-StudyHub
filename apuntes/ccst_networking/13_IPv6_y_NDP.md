# IPv6 y descubrimiento de vecinos

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

IPv6 tiene 128 bits. Se eliminan ceros iniciales de cada hexteto y se puede usar `::` una única vez. Ejemplo: `2001:0db8:0000:0000:0000:0000:0000:0001` → `2001:db8::1`.

Tipos: global unicast (habitualmente 2000::/3), link-local fe80::/10, multicast ff00::/8, loopback ::1. IPv6 no usa broadcast. NDP utiliza ICMPv6 (NS, NA, RS, RA y Redirect) para descubrimiento de vecinos y routers. SLAAC usa anuncios de router.

```text
ipv6 unicast-routing
interface gigabitEthernet 0/0
 ipv6 address 2001:db8:10::1/64
 no shutdown
```
Verificación IOS: `show ipv6 interface brief`, `show ipv6 neighbors`. Linux: `ip -6 addr`, `ip -6 route`, `ip -6 neigh`.

**Autoevaluación:** ¿qué sustituye a ARP en IPv6?

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 33.4.6 — Packet Tracer - Configuración de direccionamiento IPv6

**Objetivos de la guía:**

- Parte 1: Configurar el direccionamiento IPv6 en el router
- Parte 2: Configurar el direccionamiento IPv6 en los servidores
- Parte 3: Configurar el direccionamiento IPv6 en los clientes
- Parte 4: Probar y verificar la conectividad de red

**Secuencia de trabajo indicada:**

- Parte 1: Configurar el direccionamiento IPv6 en el router
- Parte 2: Configurar el direccionamiento IPv6 en los servidores
- Parte 3: Configurar el direccionamiento IPv6 en los clientes
- Parte 4: Probar y verificar la conectividad de red
- Paso 1: Habilitar el router para reenviar paquetes IPv6.
- Paso 2: Configurar el direccionamiento IPv6 en GigabitEthernet 0/0.
- Paso 3: Configurar el direccionamiento IPv6 en GigabitEthernet 1/0.
- Paso 4: Configurar el direccionamiento IPv6 en Serial 0/0/0.
- Paso 5: Verifique el direccionamiento IPv6 en R1.
- Paso 1: Configurar el direccionamiento IPv6 en el servidor de contabilidad.
- Paso 2: Configurar el direccionamiento IPv6 en el servidor CAD.
- Paso 1: Configurar el direccionamiento IPv6 en los clientes de ventas y facturación.

Fuente: `33.4.6 Packet Tracer - Configure IPv6 Addressing.docx`.

### 33.5.4 — Laboratorio - Identificar direcciones IPv6

**Objetivos de la guía:**

- Parte 1: Practicar con diferentes tipos de direcciones IPv6
- Parte 2: Examinar una interfaz y una dirección IPv6 de red de host

**Secuencia de trabajo indicada:**

- Parte 1: Practicar con diferentes tipos de direcciones IPv6
- Parte 2: Examinar una interfaz y una dirección IPv6 de red de host
- Parte 1: Práctica con diferentes tipos de direcciones IPv6
- Paso 1: Una la dirección IPv6 con su tipo.
- Paso 2: Practique la compresión y descompresión de direcciones IPv6.
- Parte 2: Examine una interfaz y una dirección de red de host IPv6
- Paso 1: Revise la configuración de la dirección de red IPv6 de la PC.
- Paso 2: Verifique la configuración de la dirección IPv6 con el símbolo del sistema.

**Preguntas de la práctica:**

- ¿Qué indica sobre la red con respecto a la dirección de unidifusión global IPv6, la dirección local única de IPv6 o la dirección de puerta de enlace IPv6?
- ¿Qué tipo de direcciones IPv6 encontró al utilizar ipconfig /all?

Fuente: `33.5.4 Lab - Identify IPv6 Addresses -.docx`.

### 34.1.4 — Packet Tracer - Detección de vecinos IPv6

**Objetivos de la guía:**

- Parte 1: Red local de detección de vecinos IPv6
- Parte 2: Red remota de detección de vecinos IPv6

**Secuencia de trabajo indicada:**

- Parte 1: Red local de detección de vecinos IPv6
- Parte 2: Red remota de detección de vecinos IPv6
- Parte 1: Red local de descubrimiento de vecinos IPv6
- Paso 1: Revise el router para ver si hay algún vecino que haya descubierto.
- Paso 2: Cambie al modo de simulación para capturar eventos.
- Parte 2: Detección de Vecinos IPv6 de una Red remota
- Paso 1: Capturar eventos para comunicación remota.
- Paso 2: Examine las salidas del router.

**Preguntas de la práctica:**

- ¿Por qué están presentes PDU ND?
- ¿Qué cambió en el direccionamiento de Capa 3?
- ¿Qué direcciones de capa 2 se muestran?
- ¿Hay alguna diferencia entre las capas de entrada y salida para la capa 2?
- ¿Qué direcciones se muestran para lo siguiente?

Fuente: `34.1.4 Packet Tracer - IPv6 Neighbor Discovery.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
