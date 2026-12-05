# Configuración de routers, switches y SSH

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

Ejemplo didáctico de router (ajusta nombres de interfaz y direcciones a la topología):

```text
enable
configure terminal
hostname R1
enable secret CLAVE_DE_LABORATORIO
interface gigabitEthernet 0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
exit
ip domain-name lab.example
username admin privilege 15 secret CLAVE_UNICA_DE_LABORATORIO
crypto key generate rsa modulus 2048
ip ssh version 2
line vty 0 4
 login local
 transport input ssh
end
copy running-config startup-config
```
En switches de capa 2, una SVI permite gestión IP y `ip default-gateway` configura su salida a otras redes. La SVI requiere condiciones operativas de VLAN. La sintaxis RSA y los rangos VTY varían según IOS.

Verifica con `show ip interface brief`, `show ip ssh` y una sesión SSH. No uses las claves de ejemplo en producción.

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 28.1.4 — Packet Tracer: Implementación de conectividad básica

**Objetivos de la guía:**

- Parte 1: Realizar una configuración básica en S1 y S2
- Parte 2: Configurar las PC
- Parte 3: Configurar la interfaz de administración de switches

**Secuencia de trabajo indicada:**

- Parte 1: Realizar una configuración básica en S1 y S2
- Parte 2: Configurar las PC
- Parte 3: Configurar la interfaz de administración de switches

**Preguntas de la práctica:**

- ¿Por qué necesita un switch una dirección IP?
- ¿Qué hace el comando no shutdown?
- ¿Tuvo éxito? Explique.

Fuente: `28.1.4 Packet Tracer - Implement Basic Connectivity.docx`.

### 28.2.4 — Packet Tracer: Configuración inicial del enrutador

**Objetivos de la guía:**

- Parte 1: Verificar la configuración predeterminada del enrutador
- Parte 2: Configurar y verificar la configuración inicial del enrutador
- Parte 3: Guardar el archivo de configuración en ejecución

**Secuencia de trabajo indicada:**

- Parte 1: Verificar la configuración predeterminada del enrutador
- Parte 2: Configurar y verificar la configuración inicial del enrutador
- Parte 3: Guardar el archivo de configuración en ejecución

**Preguntas de la práctica:**

- ¿Cuál es el nombre de host del enrutador?
- ¿Cuántas interfaces Fast Ethernet tiene el enrutador?
- ¿Cuántas interfaces Gigabit Ethernet tiene el enrutador?
- ¿Cuántas interfaces seriales tiene el enrutador?
- ¿Cuál es el rango de valores que se muestra para las líneas vty?

Fuente: `28.2.4 Packet Tracer - Configure Initial Router Settings.docx`.

### 28.3.6 — Packet Tracer - Configure SSH

**Objetivos de la guía:**

- Parte 1: Proteger las contraseñas
- Parte 2: Cifrar las comunicaciones
- Parte 3: Verificar la implementación de SSH

**Secuencia de trabajo indicada:**

- Parte 1: Proteger las contraseñas
- Parte 2: Cifrar las comunicaciones
- Parte 3: Verificar la implementación de SSH

Fuente: `28.3.6 Packet Tracer - Configure SSH.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
