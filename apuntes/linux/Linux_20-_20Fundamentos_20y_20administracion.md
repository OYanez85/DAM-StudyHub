---
title: "Linux — Fundamentos y administración"
asignatura: "Entornos de Desarrollo"
tema: 1
tags:
  - DAM
  - Linux
  - Ubuntu
  - entornos-de-desarrollo
aliases:
  - Linux
  - GNU/Linux
  - Comandos Linux
---

# Linux — Fundamentos y administración

> [!abstract] Objetivos
> Comprender la arquitectura de GNU/Linux, utilizar Bash, gestionar archivos, permisos, procesos, paquetes, redes y registros, y preparar un entorno de desarrollo Java. Los ejemplos se orientan a Ubuntu 24.04 LTS.

## 1. Conceptos fundamentales

Linux es un núcleo (kernel) de sistema operativo. Una distribución GNU/Linux integra el núcleo, herramientas de espacio de usuario, bibliotecas, un gestor de paquetes y, opcionalmente, un entorno gráfico.

| Concepto | Definición |
|---|---|
| Kernel | Gestiona CPU, memoria, dispositivos y llamadas al sistema. |
| Shell | Intérprete de órdenes, por ejemplo Bash. |
| Terminal | Interfaz que permite interactuar con la shell. |
| Distribución | Sistema integrado, como Ubuntu, Debian o Fedora. |
| Root | Superusuario con privilegios administrativos. |
| Daemon | Proceso de servicio que normalmente opera en segundo plano. |
| LTS | Versión con soporte prolongado. |

```mermaid
graph TD
    A[Usuario] --> B[Aplicaciones y shell]
    B --> C[Bibliotecas y llamadas al sistema]
    C --> D[Kernel Linux]
    D --> E[Hardware]
```

Ubuntu utiliza paquetes DEB y APT; Fedora utiliza RPM y DNF. Linux distingue mayúsculas de minúsculas en los nombres de archivos en los sistemas de archivos habituales.

## 2. Identificación del sistema

```bash
cat /etc/os-release
uname -r
uname -m
hostnamectl
whoami
id
uptime
```

- `uname -r`: versión del kernel, no de la distribución.
- `uname -m`: arquitectura de la máquina; `x86_64` indica arquitectura x86 de 64 bits.
- `id`: UID, GID y grupos del usuario.
- `man ls`: manual de una orden; `ls --help`: ayuda breve.

## 3. Jerarquía del sistema de archivos

| Ruta | Función |
|---|---|
| `/` | Raíz de la jerarquía. |
| `/home` | Directorios personales. |
| `/root` | Directorio personal de root. |
| `/etc` | Configuración del sistema. |
| `/usr` | Programas, bibliotecas y recursos compartidos. |
| `/var/log` | Registros persistentes de muchos servicios. |
| `/tmp` | Archivos temporales. |
| `/dev` | Archivos de dispositivo. |
| `/proc` | Información virtual sobre procesos y kernel. |
| `/sys` | Información e interfaces del kernel y dispositivos. |
| `/mnt`, `/media` | Puntos de montaje. |
| `/opt` | Software adicional. |

En Ubuntu moderno, `/bin` y `/sbin` pueden ser enlaces a directorios bajo `/usr`.

Una ruta absoluta comienza en `/`; una relativa depende del directorio actual. `.` representa el directorio actual, `..` el superior y `~` el directorio personal en Bash.

## 4. Navegación y gestión de archivos

```bash
pwd
ls -lah
mkdir -p ~/dam/linux/practica
cd ~/dam/linux/practica
touch notas.txt
cp notas.txt copia.txt
mv copia.txt respaldo.txt
ls -l
rm -i respaldo.txt
```

| Comando | Función |
|---|---|
| `ls -a` | Incluye archivos ocultos. |
| `ls -l` | Listado detallado. |
| `cp -r origen destino` | Copia directorios recursivamente. |
| `mv origen destino` | Mueve o renombra. |
| `rmdir directorio` | Elimina un directorio vacío. |
| `file notas.txt` | Identifica el tipo de archivo. |
| `stat notas.txt` | Muestra metadatos. |
| `find . -name '*.txt'` | Busca archivos por nombre. |

> [!warning] Seguridad
> `rm` no envía normalmente los archivos a la papelera. Comprueba la ruta antes de borrar, especialmente con opciones recursivas. No practiques borrados sobre archivos del sistema.

### Enlaces

```bash
ln notas.txt enlace_duro.txt
ln -s notas.txt enlace_simbolico.txt
ls -li
```

Un enlace duro comparte el inodo del archivo original. Un enlace simbólico referencia una ruta y puede quedar roto si desaparece su destino.

## 5. Texto, filtros y tuberías

```bash
printf 'Java\nLinux\nJava\nSQL\n' > materias.txt
cat materias.txt
head -n 2 materias.txt
tail -n 2 materias.txt
grep -in 'java' materias.txt
sort materias.txt | uniq -c
wc -l materias.txt
```

| Operador | Significado |
|---|---|
| `>` | Redirige stdout y sobrescribe el destino. |
| `>>` | Añade stdout al final del archivo. |
| `2>` | Redirige stderr. |
| `2>&1` | Hace que stderr apunte al destino actual de stdout. |
| `<` | Redirige la entrada estándar. |
| `\|` | Conecta stdout de una orden con stdin de la siguiente. |

```bash
ls /etc > listado.txt
ls /ruta_inexistente 2> errores.txt
ls /etc | grep -i network
```

Los descriptores estándar son 0 (stdin), 1 (stdout) y 2 (stderr). El orden de las redirecciones importa: `orden > salida.log 2>&1` guarda ambos flujos en el mismo archivo.

## 6. Usuarios, grupos y permisos

Cada archivo tiene propietario, grupo y permisos para propietario (u), grupo (g) y otros (o).

```text
-rwxr-xr--
 |||--- grupo: r-x
 |||     otros: r--
 propietario: rwx
```

El primer carácter indica el tipo (`-` archivo regular, `d` directorio, `l` enlace simbólico); los nueve siguientes son tres tríadas.

| Permiso | Valor | Archivo | Directorio |
|---|---:|---|---|
| r | 4 | Leer contenido | Listar nombres |
| w | 2 | Modificar contenido | Crear o eliminar entradas, junto con x |
| x | 1 | Ejecutar | Atravesar o acceder a entradas |

```bash
chmod 640 notas.txt
chmod u+x script.sh  # si script.sh existe
ls -l notas.txt
id
getent group sudo
```

`640` = `rw-r-----`; `755` = `rwxr-xr-x`; `700` = `rwx------`.

`sudo` ejecuta órdenes con privilegios autorizados. `chown` cambia propietario y grupo; `chgrp` cambia grupo. Evita usar `chmod 777` como solución genérica a problemas de permisos.

## 7. Procesos y servicios

```bash
ps aux
ps -ef
top
pgrep -a bash
sleep 120 &
jobs
kill %1  # solo si el trabajo 1 corresponde al sleep anterior
```

PID identifica un proceso; PPID identifica su padre. `kill` envía señales, por defecto SIGTERM (15). SIGKILL (9) no permite al proceso realizar limpieza y debe ser el último recurso.

```bash
systemctl status systemd-journald
systemctl list-units --type=service --state=running
systemctl --failed
```

`systemctl start` inicia un servicio ahora; `enable` configura su inicio automático cuando proceda; `enable --now` combina ambos. No detengas servicios esenciales en un equipo de uso habitual.

## 8. Gestión de paquetes con APT

```bash
sudo apt update
apt list --upgradable
apt search openjdk-21
apt show openjdk-21-jdk
sudo apt install openjdk-21-jdk
java -version
javac -version
```

| Orden | Efecto |
|---|---|
| `apt update` | Actualiza los índices de paquetes. |
| `apt upgrade` | Instala actualizaciones disponibles según dependencias. |
| `apt install paquete` | Instala un paquete y sus dependencias. |
| `apt remove paquete` | Desinstala, conservando normalmente su configuración. |
| `apt purge paquete` | Elimina también la configuración gestionada por el paquete. |
| `dpkg -l` | Consulta paquetes registrados localmente. |

Revisa los cambios propuestos antes de confirmarlos. Para scripts automatizados suele preferirse `apt-get`.

## 9. Compresión y archivado

`tar` agrupa archivos; `gzip` comprime un flujo o archivo. Son operaciones distintas.

```bash
printf 'Apuntes de Linux\n' > ejemplo.txt
gzip -k ejemplo.txt
gzip -l ejemplo.txt.gz
gzip -dc ejemplo.txt.gz
tar -czf practica.tar.gz ejemplo.txt materias.txt
tar -tzf practica.tar.gz
mkdir -p recuperado
tar -xzf practica.tar.gz -C recuperado
```

| Opción tar | Significado |
|---|---|
| c | Crear archivo. |
| t | Listar contenido. |
| x | Extraer. |
| z | Utilizar gzip. |
| f | Indicar nombre del archivo. |

`gzip -k` conserva el original. `gunzip` descomprime y normalmente sustituye el archivo comprimido. Inspecciona archivos de procedencia desconocida antes de extraerlos.

## 10. Registros del sistema (logs)

Los logs permiten diagnosticar errores, eventos de autenticación, fallos de servicios y problemas de aplicaciones. Pueden almacenarse como texto plano o en formatos estructurados/binarios, como el journal de systemd.

```bash
ls -lah /var/log
journalctl -b -n 50
journalctl -p err -b
journalctl -u systemd-journald --since today
journalctl -f
```

`Ctrl+C` termina el seguimiento interactivo. Algunos registros requieren privilegios o pertenencia a grupos autorizados.

```bash
printf 'INFO Inicio\nERROR Fallo de prueba\n' > app.log
grep -in 'ERROR' app.log
tail -n 10 app.log
```

`logrotate` permite rotar y comprimir archivos de registro. No todos los logs están en `/var/log` ni todas las instalaciones conservan el journal entre reinicios.

## 11. Redes y diagnóstico

```mermaid
graph LR
    A[Aplicación] --> B[TCP o UDP]
    B --> C[IP]
    C --> D[Ethernet o Wi-Fi]
    D --> E[Red]
```

```bash
ip -br link
ip -br addr
ip route
resolvectl status
ss -tuln
ping -c 4 127.0.0.1
getent hosts ubuntu.com
```

| Concepto | Función |
|---|---|
| IP | Dirección lógica de una interfaz. |
| MAC | Dirección de enlace de una interfaz Ethernet o Wi-Fi. |
| DHCP | Asignación automática de parámetros de red. |
| DNS | Resolución de nombres y otros registros. |
| Gateway | Siguiente salto para destinos fuera de la red local. |
| CIDR | Notación del prefijo de red, por ejemplo `/24`. |

`ip` es la herramienta moderna para direcciones, interfaces y rutas; `ss` permite inspeccionar sockets. `ifconfig` y `netstat` son herramientas tradicionales que pueden no estar instaladas.

Para verificar la negociación Ethernet, si tienes `ethtool` instalado:

```bash
ip -br link
# Sustituye enp3s0 por el nombre real de la interfaz Ethernet.
ethtool enp3s0
```

La velocidad negociada, por ejemplo 10000 Mb/s, no equivale al rendimiento real de una transferencia. Un fallo de ping tampoco demuestra por sí solo que un host esté caído.

## 12. Netplan y configuración de red en Ubuntu

Ubuntu adoptó Netplan como mecanismo de configuración de red durante la transición a Ubuntu 18.04 LTS. Netplan genera configuración para un backend, como NetworkManager o systemd-networkd. En Ubuntu Desktop es habitual NetworkManager.

```bash
ls /etc/netplan/
nmcli device status
ip route
```

Ejemplo didáctico de YAML para Ethernet mediante DHCP:

```yaml
network:
  version: 2
  renderer: NetworkManager
  ethernets:
    enp3s0:
      dhcp4: true
```

> [!warning] No aplicar directamente
> El nombre de interfaz y el renderer deben corresponder al equipo real. Antes de cambiar la configuración, guarda una copia de los archivos existentes y verifica que tienes acceso local. `sudo netplan generate` valida/genera la configuración; `sudo netplan try` intenta aplicarla con confirmación y reversión automática, aunque no sustituye una copia de seguridad. No modifiques tu conexión remota sin un plan de recuperación.

## 13. Discos, memoria y recursos

```bash
lsblk -f
df -h
du -sh ~/dam
free -h
lscpu
uptime
```

`df` informa del espacio de sistemas de archivos montados; `du` estima el espacio ocupado por archivos y directorios. `free` muestra memoria, incluyendo la columna `available`, más útil que `free` para estimar la memoria disponible en muchos casos.

Un sistema de archivos organiza los datos de una partición o volumen. Montar significa incorporarlo a la jerarquía de rutas. `/etc/fstab` contiene definiciones de montaje persistente.

## 14. Bash y automatización básica

Crea `saludo.sh`:

```bash
#!/usr/bin/env bash
nombre="${1:-DAM}"
printf 'Hola, %s\n' "$nombre"
if command -v java >/dev/null 2>&1; then
    java -version
else
    echo 'Java no está instalado o no está en PATH'
fi
```

```bash
chmod u+x saludo.sh
./saludo.sh Alumno
bash saludo.sh
```

| Expresión | Significado |
|---|---|
| `$1` | Primer argumento. |
| `$?` | Estado de salida de la última orden. |
| `$HOME` | Directorio personal. |
| `$PATH` | Directorios donde se buscan ejecutables. |
| `&&` | Ejecuta la segunda orden si la primera termina correctamente. |
| `\|\|` | Ejecuta la segunda orden si la primera falla. |

En Unix, código de salida 0 significa éxito; un valor distinto de 0 indica normalmente error u otra condición definida por el programa. Usa comillas dobles alrededor de expansiones para preservar espacios.

```bash
for materia in Java SQL Linux; do
    printf '%s\n' "$materia"
done
```

## 15. Desarrollo Java y packaging

JDK incluye herramientas de desarrollo como `javac`; `java` ejecuta aplicaciones sobre la JVM. El bytecode es portable entre implementaciones compatibles de la JVM, aunque las dependencias nativas y las versiones pueden limitar la portabilidad.

```bash
mkdir -p ~/dam/java-linux
cd ~/dam/java-linux
```

Crea `Hola.java`:

```java
public class Hola {
    public static void main(String[] args) {
        System.out.println("Hola desde Linux");
    }
}
```

```bash
javac Hola.java
java Hola
jar --create --file hola.jar --main-class Hola Hola.class
java -jar hola.jar
jar --list --file hola.jar
```

```mermaid
graph LR
    A[Hola.java] -->|javac| B[Hola.class]
    B -->|jar| C[hola.jar]
    C -->|java -jar| D[JVM]
    D --> E[Salida del programa]
```

Para proyectos con `package`, el nombre cualificado y el classpath deben coincidir. Por ejemplo, para `package dam;` y una clase `Hola`, compila con `javac -d out Hola.java` y ejecuta con `java -cp out dam.Hola`.

```bash
command -v java
command -v javac
readlink -f "$(command -v java)"
printenv JAVA_HOME
```

`JAVA_HOME` puede no estar definido aunque Java funcione. Un IDE puede emplear un JDK distinto al de la terminal. Si existen varias versiones, `update-alternatives --display java` permite inspeccionar la selección del sistema.

## 16. Control de versiones: RCS y Git

RCS (Revision Control System) es un sistema histórico centrado en revisiones de archivos individuales. Guarda revisiones, comentarios y metadatos en archivos de control, típicamente con sufijo `,v`. Las revisiones suelen seguir una numeración como 1.1, 1.2 y 1.3.

En un directorio de prueba independiente:

```bash
sudo apt install rcs
mkdir -p ~/dam/rcs-demo
cd ~/dam/rcs-demo
mkdir -p RCS
printf 'Primera versión\n' > notas.txt
ci -u -m'Versión inicial' notas.txt
co -l notas.txt
printf 'Segunda versión\n' >> notas.txt
ci -u -m'Añadida segunda línea' notas.txt
rlog notas.txt
rcsdiff -r1.1 -r1.2 notas.txt
```

`ci` registra una revisión; `co` recupera una revisión y `co -l` solicita bloqueo para editar; `rlog` muestra el historial de revisiones. RCS puede almacenar diferencias entre revisiones en vez de copias completas independientes. `rlog` no es un comando para consultar los logs generales de Linux.

Git gestiona instantáneas de un proyecto completo, ramas y repositorios distribuidos.

```bash
mkdir -p ~/dam/git-demo
cd ~/dam/git-demo
git init
printf 'Proyecto DAM\n' > README.md
git add README.md
git commit -m 'Versión inicial'
git log --oneline
```

Git requiere estar instalado y tener configurada la identidad del autor para hacer commits.

## 17. Seguridad y buenas prácticas

- Utiliza una cuenta normal para el trabajo cotidiano y eleva privilegios solo cuando sea necesario.
- Instala paquetes desde repositorios confiables y revisa actualizaciones.
- Comprueba permisos antes de compartir archivos y evita almacenar contraseñas en scripts o repositorios.
- Haz copias de seguridad y verifica su restauración.
- Comprueba el origen de cualquier script antes de ejecutarlo.
- No expongas servicios de desarrollo a Internet sin autenticación y configuración adecuada.

```bash
sudo ufw status verbose
ss -tuln
```

Estos comandos permiten inspeccionar el estado del firewall y los sockets locales. No cambian las reglas de acceso. Antes de activar o modificar un firewall, comprueba los servicios que deben seguir accesibles.

## 18. Ejercicios prácticos con soluciones

Realiza los ejercicios en una carpeta de laboratorio, no sobre archivos importantes.

### Ejercicio 1 — Identificación

Obtén distribución, kernel, arquitectura y usuario.

```bash
cat /etc/os-release
uname -r
uname -m
whoami
```

### Ejercicio 2 — Directorios y archivos

Crea un directorio de práctica y una copia de un archivo.

```bash
mkdir -p ~/dam/linux-ejercicios
cd ~/dam/linux-ejercicios
printf 'Linux DAM\n' > original.txt
cp original.txt copia.txt
ls -l
```

### Ejercicio 3 — Permisos

Permite lectura y escritura al propietario, lectura al grupo y ningún permiso a otros.

```bash
chmod 640 original.txt
ls -l original.txt
```

Resultado esperado: `-rw-r-----` en un archivo regular (pueden aparecer indicadores adicionales de ACL).

### Ejercicio 4 — Tuberías

Cuenta las líneas que contienen ERROR sin distinguir mayúsculas.

```bash
printf 'INFO inicio\nERROR fallo\nerror prueba\n' > prueba.log
grep -ic 'error' prueba.log
```

Resultado esperado: `2`.

### Ejercicio 5 — Compresión

Crea e inspecciona un archivo tar.gz.

```bash
tar -czf practica.tar.gz original.txt copia.txt
tar -tzf practica.tar.gz
```

### Ejercicio 6 — Procesos

Inicia un proceso de prueba y finalízalo mediante SIGTERM.

```bash
sleep 300 &
pid=$!
ps -p "$pid"
kill "$pid"
```

### Ejercicio 7 — Red

Identifica las interfaces, IP y ruta por defecto.

```bash
ip -br addr
ip route show default
```

### Ejercicio 8 — Logs

Consulta errores registrados por systemd durante el arranque actual.

```bash
journalctl -b -p err --no-pager
```

Puede no haber errores o el usuario puede carecer de acceso a algunos registros.

### Ejercicio 9 — Java

Compila `Hola.java`, del apartado 15, y crea un JAR ejecutable.

```bash
javac Hola.java
jar --create --file hola.jar --main-class Hola Hola.class
java -jar hola.jar
```

Resultado esperado: `Hola desde Linux`.

### Ejercicio 10 — Script

Crea `comprobar.sh` para verificar si `javac` está disponible.

```bash
#!/usr/bin/env bash
if command -v javac >/dev/null 2>&1; then
    javac -version
else
    echo 'No se encuentra javac' >&2
    exit 1
fi
```

Ejecuta `bash comprobar.sh`. Si Java no está instalado, devuelve código 1.

## 19. Preguntas de examen

| Pregunta | Respuesta |
|---|---|
| ¿Linux es una distribución? | No; es el kernel. Ubuntu es una distribución. |
| ¿Qué diferencia hay entre shell y terminal? | La shell interpreta órdenes; la terminal proporciona una interfaz para interactuar. |
| ¿Qué representa `/`? | La raíz de la jerarquía de archivos. |
| ¿Qué significa `chmod 754`? | Propietario rwx, grupo r-x, otros r--. |
| ¿Qué diferencia hay entre `>` y `>>`? | Sobrescribir frente a añadir. |
| ¿Qué hace una tubería? | Conecta stdout con stdin. |
| ¿APT update actualiza programas? | No; actualiza índices. |
| ¿Qué diferencia hay entre tar y gzip? | Archivado frente a compresión. |
| ¿Qué hace SIGTERM? | Solicita la terminación de un proceso. |
| ¿Qué herramienta consulta el journal? | journalctl. |
| ¿Qué hace Netplan? | Traduce configuración YAML de red a configuración de un backend. |
| ¿Qué diferencia hay entre `javac` y `java`? | Compilador frente a lanzador de aplicaciones Java. |
| ¿Qué contiene un JAR? | Un archivo ZIP estructurado con clases y otros recursos; puede incluir un manifiesto. |
| ¿Para qué sirve `rlog`? | Mostrar el historial de revisiones RCS. |
| ¿Qué diferencia hay entre `df` y `du`? | Espacio del sistema de archivos frente a uso de archivos y directorios. |

## 20. Lista de comprobación

- [ ] Distingo kernel, distribución, shell y terminal.
- [ ] Navego por rutas absolutas y relativas.
- [ ] Gestiono archivos, permisos y enlaces.
- [ ] Comprendo redirecciones y tuberías.
- [ ] Gestiono procesos y consulto servicios.
- [ ] Distingo apt update de apt upgrade.
- [ ] Creo y extraigo archivos tar.gz.
- [ ] Consulto logs con journalctl y grep.
- [ ] Identifico interfaces, IP, rutas y DNS.
- [ ] Comprendo Netplan y su relación con NetworkManager.
- [ ] Escribo scripts básicos en Bash.
- [ ] Compilo Java y creo un JAR en Linux.
- [ ] Distingo RCS de Git y sé para qué sirve rlog.

## 21. Recursos de referencia

- [Documentación de Ubuntu](https://documentation.ubuntu.com/)
- [Manual de GNU Bash](https://www.gnu.org/software/bash/manual/)
- [GNU Coreutils](https://www.gnu.org/software/coreutils/manual/)
- [Netplan](https://netplan.readthedocs.io/)
- [Manuales de Ubuntu](https://manpages.ubuntu.com/)
- [GNU RCS](https://www.gnu.org/software/rcs/)
- [Documentación de Git](https://git-scm.com/doc)

**Notas relacionadas:** SQL, Java, packaging, JVM, compresión, registros del sistema, control de versiones y redes.

---

*Material complementario de estudio DAM. No constituye una transcripción ni una reproducción del temario oficial. Los ejemplos requieren adaptar nombres de interfaces, paquetes y rutas a cada instalación.*
