# DHCP, NAT y puerta de enlace

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

DHCP asigna parámetros de red. Secuencia inicial habitual DORA: Discover, Offer, Request, ACK. Usa UDP 67/68. Un cliente necesita IP, prefijo y, para redes remotas, una ruta; DNS permite resolver nombres.

NAT traduce direcciones; PAT permite compartir una dirección mediante puertos. NAT no equivale a un firewall. El gateway predeterminado es el siguiente salto para destinos sin ruta más específica.

```bash
ip addr
ip route
ip route get 1.1.1.1
```

**Diagnóstico:** si un host alcanza vecinos pero no destinos remotos, revisa su gateway, el encaminamiento y las políticas de filtrado.

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 11.2.3 — Packet Tracer: Configurar DHCP en un enrutador inalámbrico

**Objetivos de la guía:**

- Conectar 3 PC a un enrutador inalámbrico
- Cambiar la configuración del DHCP a un rango de red específico
- Configurar los clientes para obtener su dirección mediante DHCP

Fuente: `11.2.3 Packet Tracer - Configure DHCP on a Wireless Router.docx`.

### 12.2.2 — Packet Tracer: Examinar NAT en un enrutador inalámbrico

**Objetivos de la guía:**

- Examinar la configuración NAT en un router inalámbrico
- Configurar 4 PC para que se conecten a un router inalámbrico mediante DHCP
- Examinar el tráfico que atraviesa la red mediante NAT

**Preguntas de la práctica:**

- ¿Es una dirección privada o una pública?
- ¿Son direcciones privadas o públicas?

Fuente: `12.2.2 Packet Tracer - Examine NAT on a Wireless Router.docx`.

### 28.4.5 — Packet Tracer: Solución de problemas del gateway predeterminado

**Objetivos de la guía:**

- Parte 1: Verificar el registro de la red y descartar problemas
- Parte 2: Implementar, verificar y registrar las soluciones

**Secuencia de trabajo indicada:**

- Parte 1: Verificar el registro de la red y descartar problemas
- Parte 2: Implementar, verificar y registrar las soluciones

**Preguntas de la práctica:**

- ¿Se realizó correctamente?

Fuente: `28.4.5 Packet Tracer - Troubleshoot Default Gateway Issues.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
