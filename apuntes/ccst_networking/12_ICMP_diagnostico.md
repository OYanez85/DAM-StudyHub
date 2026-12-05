# ICMP, ping, traceroute y diagnóstico

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

ICMP transporta mensajes de control y error. Ping usa Echo Request/Reply. Traceroute explora saltos mediante TTL/Hop Limit y respuestas de tiempo excedido. La ausencia de respuesta no prueba que un dispositivo esté apagado.

Método ascendente: enlace físico → IP/prefijo → gateway → ruta remota → DNS → aplicación.

| Linux | Windows |
|---|---|
| `ip addr` | `ipconfig /all` |
| `ip route` | `route print` |
| `ping -c 4 HOST` | `ping HOST` |
| `traceroute HOST` | `tracert HOST` |
| `ip neigh` | `arp -a` |

Registra resultados antes y después de cambiar un parámetro. Evita cambiar varios elementos simultáneamente.

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 17.1.6 — Packet Tracer: Usar el comando ping

**Objetivos de la guía:**

- Usar el comando ping para identificar configuraciones incorrectas en una PC.

**Preguntas de la práctica:**

- ¿Cuáles PC tienen problemas para conectarse al servidor Web?
- ¿Obtuvo una respuesta al ping? ¿Qué dirección IP se muestra en la respuesta, en caso de existir alguna?
- ¿El ping produjo una respuesta? ¿Qué dirección IP se devolvió, si la hay?
- ¿El ping produjo una respuesta? De ser así, entonces la PC puede comunicarse con el servidor Web a través de la dirección IP, pero no a través del nombre de dominio. Esto puede indicar un problema en la configuración del servidor DNS en la PC.

Fuente: `17.1.6 Packet Tracer - Use the ping Command.docx`.

### 29.2.6 — Packet Tracer: Identificación del direccionamiento IPv4 e IPv6

**Objetivos de la guía:**

- Parte 1: Completar la documentación de la tabla de direccionamiento
- Parte 2: Probar la conectividad mediante el comando ping
- Parte 3: Descubrir la ruta mediante su rastreo

**Secuencia de trabajo indicada:**

- Parte 1: Completar la documentación de la tabla de direccionamiento
- Parte 2: Probar la conectividad mediante el comando ping
- Parte 3: Descubrir la ruta mediante su rastreo

**Preguntas de la práctica:**

- ¿El resultado fue correcto?
- ¿Qué direcciones se encontraron en el camino?
- ¿A qué interfaces se asocian las cuatro direcciones?

Fuente: `29.2.6 Packet Tracer - Verify IPv4 and IPv6 Addressing.docx`.

### 29.2.7 — Packet Tracer - Use Ping y Traceroute para probar la conectividad de red

**Objetivos de la guía:**

- Parte 1: Probar y restaurar la conectividad IPv4
- Parte 2: Probar y restaurar la conectividad IPv6
- Escenario
- En esta actividad, hay problemas de conectividad. Además de reunir y registrar información acerca de la red, localizará los problemas e implementará soluciones razonables para restaurar la conectividad.

**Secuencia de trabajo indicada:**

- Parte 1: Probar y restaurar la conectividad IPv4
- Parte 2: Probar y restaurar la conectividad IPv6

**Preguntas de la práctica:**

- ¿Cuál es la última dirección IPv4 a la que se llegó correctamente?
- ¿Cuál es la otra?
- ¿Cuáles son?
- ¿Cuál es el error?
- ¿Qué solución propondría para corregir el problema?

Fuente: `29.2.7 Packet Tracer - Use Ping and Traceroute to Test Network Connectivity.docx`.

### 29.3.1 — Packet Tracer - Utilice ICMP para probar y corregir la conectividad de red

**Objetivos de la guía:**

- En esta actividad de Packet Tracer, utilizará ICMP para probar la conectividad de la red y localizar problemas de red. También corregirá problemas de configuración simples y restaurará la conectividad a la red.
- Use ICMP para localizar problemas de conectividad.
- Configure los dispositivos de red para corregir problemas de conectividad.

Fuente: `29.3.1 Packet Tracer - Use ICMP to Test and Correct Network Connectivity.docx`.

### 36.4.10 — Laboratorio - Solucionar problemas utilizando utilidades de red

**Objetivos de la guía:**

- =   Interpretar el resultado de las utilidades de la línea de comandos de la red que se usan con frecuencia.
- =   Determinar qué utilidad de red puede proporcionar la información necesaria para realizar las actividades de solución de problemas en una estrategia ascendente de solución de problemas.

**Secuencia de trabajo indicada:**

- Parte 1: Conexiones de red
- Paso 1: Conectarse a una red inalámbrica.
- Paso 2: Verificar que el adaptador de red esté funcionando.
- Paso 3: Confirmar la configuración de red correcta.
- Parte 2: Conectividad externa
- Paso 1: Probar la conectividad externa.
- Paso 2: Pruebe la conectividad de la capa de aplicaciones.

**Preguntas de la práctica:**

- ¿Cuál es el nombre de una conexión inalámbrica disponible?
- ¿Está habilitado DHCP en la PC?
- ¿Cuándo finaliza el arrendamiento DHCP?
- ¿Fue el comando ping exitoso?
- ¿Qué problemas pueden hacer que una computadora reciba una dirección APIPA?

Fuente: `36.4.10 Lab - Troubleshoot Using Network Utilities.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
