# Cisco IOS: CLI y comandos show

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

| Prompt | Modo |
|---|---|
| `Router>` | EXEC usuario |
| `Router#` | EXEC privilegiado |
| `Router(config)#` | Configuración global |
| `Router(config-if)#` | Configuración de interfaz |

```text
enable
configure terminal
hostname R1
end
show running-config
show startup-config
show ip interface brief
show interfaces
show version
copy running-config startup-config
```
`?` muestra ayuda contextual, Tab completa comandos, `exit` retrocede un nivel y `end` vuelve a EXEC privilegiado. Los comandos disponibles dependen del equipo y versión.

**Autoevaluación:** ¿qué ocurre tras reiniciar si solo cambiaste running-config?

## Prácticas del material Cisco Networking Essentials 3.0

Los objetivos y preguntas siguientes proceden de las guías del ZIP del proyecto. Los apuntes anteriores son explicaciones complementarias, no transcripciones oficiales.

### 27.2.6 — Packet Tracer - Navega por el IOS

**Objetivos de la guía:**

- Parte 1: Establecer conexiones básicas, acceder a la CLI y explorar la Ayuda
- Parte 2: Explorar los modos EXEC
- Parte 3: Configurar el reloj (tiempo)
- Antecedentes/Escenario
- En esta actividad, practicará las habilidades necesarias para navegar dentro de Cisco IOS, tales como los distintos modos de acceso de usuario, diversos modos de configuración y comandos comunes que se utilizan habitualmente. También practicará el acceso a la ayuda contextual mediante la configuración del comando clock.

**Secuencia de trabajo indicada:**

- Parte 1: Establecer conexiones básicas, acceder a la CLI y explorar la Ayuda
- Parte 2: Explorar los modos EXEC
- Parte 3: Configurar el reloj (tiempo)
- Paso 2: Establecer una sesión de terminal con el S1.
- Paso 3: Examinar la ayuda de IOS.

**Preguntas de la práctica:**

- ¿Cuál es el parámetro de bits por segundo?
- ¿Cuál es la petición de entrada que aparece en la pantalla?
- ¿Qué comando comienza con la letra “C”?
- ¿Qué comandos se muestran?
- ¿Qué información se muestra para el comando enable?

Fuente: `27.2.6 Packet Tracer - Navigate the IOS.docx`.

### 27.3.3 — Packet Tracer: Utilizar los comandos show de Cisco IOS

**Objetivos de la guía:**

- Utilizar los comandos show de Cisco IOS

**Preguntas de la práctica:**

- ¿Cuántas rutas aparecen en la tabla?
- ¿Qué interfaz se encuentra activa y en funcionamiento?
- ¿Qué paquete de tecnología está habilitado en este momento en el router?
- ¿Qué protocolos están habilitados actualmente en el enrutador?
- ¿Cuál es la salida?

Fuente: `27.3.3 Packet Tracer - Use Cisco IOS Show Commands.docx`.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
