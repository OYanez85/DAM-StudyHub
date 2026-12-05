# Linux, virtualización y administración de red

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

Una máquina virtual permite practicar sin modificar directamente el sistema anfitrión. NAT suele facilitar salida a Internet; puente conecta la VM a la LAN; host-only crea una red privada con el anfitrión (según hipervisor). Realiza snapshots antes de cambios importantes.

```bash
ip -br addr
ip link
ip route
resolvectl status
nmcli connection show
ping -c 4 192.168.1.1
ss -tuln
```
En Ubuntu, Netplan puede delegar la configuración en NetworkManager o systemd-networkd. Consulta `ls /etc/netplan/` antes de modificar archivos; utiliza `sudo netplan try` cuando proceda y conserva acceso local.

**Práctica:** instala una VM, registra IP, MAC, gateway y DNS y compara el modo NAT con puente.

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 19.2.3 — Práctica de laboratorio - instalación de Linux en una máquina virtual y exploración de la GUI

**Objetivos de la guía:**

- Parte 1: Preparar una computadora para la virtualización
- Parte 2: Instalar un sistema operativo Linux en la máquina virtual
- Parte 3: Explorar la interfaz gráfica de usuario

**Secuencia de trabajo indicada:**

- Parte 1: Preparar una computadora para la virtualización
- Parte 2: Instalar un sistema operativo Linux en la máquina virtual
- Parte 3: Explorar la interfaz gráfica de usuario

**Preguntas de la práctica:**

- ¿Cuáles son las ventajas y desventajas de usar una máquina virtual?

Fuente: `19.2.3 Lab - Install Linux in a Virtual Machine and Explore the GUI.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
