# Aplicación práctica: laboratorio doméstico FTTR y 10 GbE

> Sistemas Informáticos · CCST Networking · DAM StudyHub

## Apuntes de estudio complementarios

Este capítulo es una aplicación complementaria al proyecto doméstico, no una práctica oficial Cisco. Topología conceptual: ONT/router del operador → infraestructura FTTR → equipos de habitación → clientes; un switch 10 GbE puede conectar equipos locales compatibles. No presupone que los nodos FTTR tengan puertos de 10 GbE.

Verifica la velocidad de cada puerto, NIC, adaptador y enlace; el elemento más lento limita el rendimiento extremo a extremo. Distingue velocidad WAN, enlace físico y transferencia útil. 10 Gb/s equivalen teóricamente a 1,25 GB/s antes de sobrecargas.

Prueba local con dos equipos propios:
```bash
# Equipo servidor
iperf3 -s
# Equipo cliente
iperf3 -c 192.168.1.20 -P 4
```
Ajusta IP, permite el puerto de prueba únicamente en red confiable y detén el servidor al acabar. Registra velocidad negociada, rendimiento y errores. La red local puede ser rápida aunque la WAN sea más lenta. No modifiques la configuración del operador sin conocer sus consecuencias.

## Registro de aprendizaje

- [ ] Leer y comprender los conceptos.
- [ ] Realizar las prácticas disponibles.
- [ ] Registrar comandos, resultados y errores.
- [ ] Responder las preguntas sin consultar los apuntes.
