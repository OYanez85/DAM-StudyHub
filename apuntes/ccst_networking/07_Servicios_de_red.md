# Servicios de red: web, DNS, FTP y acceso remoto

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

| Servicio | Puerto habitual | Función |
|---|---|---|
| HTTP | TCP 80 | Web |
| HTTPS | TCP 443 | Web cifrada (HTTP/3 usa QUIC sobre UDP) |
| DNS | UDP/TCP 53 | Resolución de nombres |
| FTP | TCP 21 | Control de transferencia (datos por conexión separada) |
| SSH | TCP 22 | Acceso remoto cifrado |
| Telnet | TCP 23 | Acceso remoto sin cifrado |

DNS: A para IPv4, AAAA para IPv6, MX para correo, CNAME para alias. FTP y Telnet tradicionales no protegen las credenciales; usa alternativas cifradas cuando proceda.

```bash
nslookup example.org
dig example.org AAAA
curl -I https://example.org
ssh usuario@192.168.1.10
```
**Autoevaluación:** si funciona ping a una IP pero no a un nombre, ¿qué servicio investigarías?

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 8.1.3 — Packet Tracer: Conectarse a un servidor web

**Objetivos de la guía:**

- Observar cómo se envían los paquetes a través de Internet usando direcciones IP.

**Preguntas de la práctica:**

- ¿Qué mensajes se ven después de que la página web se terminó de cargar?

Fuente: `8.1.3 Packet Tracer - Connect to a Web Server.docx`.

### 16.1.5 — Packet Tracer: La interacción con los clientes

**Objetivos de la guía:**

- Observar la interacción de los clientes entre el servidor y la PC.

Fuente: `16.1.5 Packet Tracer - The Client Interaction.docx`.

### 16.4.3 — Packet Tracer: Observar las solicitudes web

**Objetivos de la guía:**

- Ver el tráfico cliente y servidor enviado desde una PC a un servidor Web al solicitar servicios Web

Fuente: `16.4.3 Packet Tracer - Observe Web Request.docx`.

### 16.5.3 — Packet Tracer: Utilizar Servicios FTP

**Objetivos de la guía:**

- Cargar un archivo al servidor FTP
- Descargar un archivo desde el servidor FTP

**Preguntas de la práctica:**

- ¿Qué comando utilizó para eliminar el archivo del servidor FTP?

Fuente: `16.5.3 Packet Tracer - Use FTP Services.docx`.

### 16.6.4 — Packet Tracer: uso de Telnet y SSH

**Objetivos de la guía:**

- En esta actividad, establecerá una conexión remota a un enrutador utilizando Telnet y SSH.
- Verifique la conectividad
- Acceder a un dispositivo remoto

**Preguntas de la práctica:**

- ¿Qué comando utilizó para verificar la dirección IP de DHCP?
- ¿Tuvo éxito? ¿Cuál fue la salida?
- ¿Qué aparece después de acceder al enrutador con éxito a través de SSH?

Fuente: `16.6.4 Packet Tracer - Use Telnet and SSH.docx`.

### 25.1.8 — Laboratorio: Observe la resolución de nombres DNS

**Objetivos de la guía:**

- Parte 1: Observar la conversión de un URL en una dirección IP mediante DNS
- Parte 2: Observar la búsqueda DNS mediante el comando nslookup en un sitio web
- Parte 3: Observar la búsqueda DNS mediante el comando nslookup en servidores de correo

**Secuencia de trabajo indicada:**

- Parte 1: Observar la conversión de un URL en una dirección IP mediante DNS
- Parte 2: Observar la búsqueda DNS mediante el comando nslookup en un sitio web
- Parte 3: Observar la búsqueda DNS mediante el comando nslookup en servidores de correo

**Preguntas de la práctica:**

- ¿Cuál es el servidor DNS predeterminado que se utiliza?
- ¿Cuál es la dirección IPv4 traducida?
- ¿Es la misma dirección IP que aparece con el comando ping?
- ¿Cuál es el propósito fundamental del DNS?

Fuente: `25.1.8 Lab - Observe DNS Resolution.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
