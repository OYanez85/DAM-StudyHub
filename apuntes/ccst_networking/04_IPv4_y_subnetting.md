# IPv4, máscaras y subnetting

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

IPv4 tiene 32 bits. Una máscara separa prefijo de red y parte de host. Ejemplo: 192.168.10.34/27 tiene máscara 255.255.255.224, red 192.168.10.32, broadcast 192.168.10.63 y hosts ordinarios .33–.62. Un /27 proporciona 32 direcciones, 30 asignables en una subred convencional. /31 y /32 son casos especiales.

Rangos privados RFC 1918: 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16. 169.254.0.0/16 corresponde a link-local IPv4.

```bash
ip -4 addr
ip route
```
Para calcular una subred con Python: `python3 -c "import ipaddress; print(ipaddress.ip_interface('192.168.10.34/27').network)"`.

**Ejercicio:** determina red, broadcast y hosts de 192.168.1.130/26. Solución: .128, .191, .129–.190.

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 17.1.3 — Packet Tracer: Usar el comando ipconfig

**Objetivos de la guía:**

- Usar el comando ipconfig para identificar configuraciones incorrectas en una PC.

Fuente: `17.1.3 Packet Tracer - Use the ipconfig Command.docx`.

### 37.4.9 — Práctica de laboratorio: Verificar una dirección con una calculadora de subred

**Objetivos de la guía:**

- Las calculadoras de subredes pueden ser útiles para proporcionar información sobre una red o subred específica. Por lo general, una calculadora de subred solicitará una dirección IPv4 o IPv6 específica junto con su máscara de subred o la longitud del prefijo. Luego calculará los rangos de direcciones para el rango completo de subredes especificadas.
- En esta actividad, determinará la dirección IPv4 y la máscara de subred de su dispositivo y utilizará una calculadora de subred en línea para determinar la dirección de red IPv4.

**Preguntas de la práctica:**

- ¿Cuál es su dirección de red?
- ¿Cuál es el rango de direcciones de host?
- ¿Cuál es la dirección de broadcast?
- ¿Cuál es el número de hosts utilizables?

Fuente: `37.4.9 Lab - Verify Address with a Subnet Calculator.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
