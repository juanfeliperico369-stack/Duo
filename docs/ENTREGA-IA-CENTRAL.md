# Duo Blaster · entrega a la IA central
*29 de diciembre de 2026 · versión 1.2.0 · La IA de apoyo que hizo este trabajo para aquí y cierra.*

El autor pidió parar, entregar lo hecho y estabilizar. Este archivo dice qué se hizo, qué está comprobado y qué falta. **Nada de lo pendiente se empezó.** El juego hermano tiene su propia entrega en `juanfeliperico369-stack/Planet`, en este mismo archivo.

## 1. Qué debe hacer la IA central
1. Verificar esta entrega contra el código. Las sospechas están marcadas como sospechas.
2. Resolver o descartar los pendientes de la sección 4, en ese orden.
3. Pasar la auditoría de `docs/PROMPT-AUDITORIA.md`. **Nunca se ha hecho**, y la fase 10 (estabilización total) depende de ella.
4. No agregar funciones hasta cerrar eso.

## 2. Qué se hizo
| Versión | PR | Qué trajo |
|---|---|---|
| 1.0.0 | #1 | El juego completo: cien niveles, cuatro medios, ocho blasters, modo de a dos, red local sin servidor, Calma, nueve lenguas, página, app de Android y documentos |
| 1.0.1 | #2 | Dificultad medida y equilibrada; ninguna partida queda eterna |
| 1.1.0 | #3 | Motor de luz propio, con el dibujo clásico como respaldo |
| Programa de PC | #4 a #6 | Programa de PC con la versión de pago, revisión en equipos de GitHub y medida de la luz. La página dejó de publicar por error la versión de pago |
| 1.1.1 | #7 | Nubes del mundo de aire más livianas |
| 1.2.0 | #8 | Canciones de los duelos, torneo de una a ocho personas y Calma para dormir |

Todo entró por la rama `claude/happy-turing-9860l9`. Los PR los abrió y los unió esta misma IA cuando pasaba la prueba `comprobar`: **ninguna otra IA ni persona revisó el código antes de unirlo.** No quedan PR abiertos ni cambios sin subir en este repositorio.

- **Código:** `juego/src/`: `lucha.js` (reglas), `cielo.js` (dibujo), `relieve.js` (luz), `cancion.js`, `torneo.js`, `red.js`, `escenas.js`, `pantallas.js`. `juego/comun/` es el núcleo.
- **Documentos:** `RELEVO.md` (cómo seguir), `PLAN-VIVO.md` (cada pedido con su estado), `BIBLIA.md` (el juego), `BITACORA.md` (la historia).
- **Página:** https://juanfeliperico369-stack.github.io/Duo/

## 3. Qué está comprobado
| Qué | Resultado | Dónde se revisó |
|---|---|---|
| `npm run prueba` | En orden | 1.2.0 final |
| `npm run humo` | Limpio | 1.2.0, antes de los documentos y la APK |
| `npm run luz` | En orden | 1.2.0, por software |
| Programa de PC en Linux | En orden | 1.2.0 |
| Flujo «Equipos» en Windows y Mac | **No corrió con la 1.2.0.** Lo último en verde es la 1.1.1 | Máquinas virtuales |
| Página y APK pública | La página trae la 1.2.0; la APK es igual a la del repositorio | 29‑dic |

**Nunca se ha probado:** un celular real, iPhone, mandos reales, Windows ARM ni Mac con Intel. Nadie nativo ha revisado las ocho lenguas distintas del español. Ninguna persona ha dado su opinión de la dificultad.

## 4. Qué falta o hay que revisar
1. **Repetir «Equipos» con la 1.2.0** en Windows y Mac (se lanza a mano en Actions).
2. **El nivel 49** no lo terminó el piloto en 150 segundos. Los guardianes los gana entre 3 y 4 de cada 10 veces.
3. **Red local:** probada entre dos páginas del mismo equipo, nunca entre dos teléfonos.
4. **Canciones y torneo** se revisaron con pruebas automáticas y capturas. Nadie ha escuchado las canciones ni ha jugado un torneo completo con personas.
5. **Documentos atrasados:** en `RELEVO.md` faltan `cancion.js` y `torneo.js` en el mapa, y las medidas de fluidez son de la 1.1.0. `PLAN-VIVO.md` tiene fecha del 28 de diciembre.
6. **Sin hacer:** código QR para la red local y la expansión «Los otros faroles», que es solo una propuesta.

## 5. Lo que depende del autor
- Probarlo en un celular real y anotar lo que falle.
- Confirmar que guarda la llave de firma de Android, que se le entregó el 28 de diciembre. No está en el repositorio. Sin ella no se puede actualizar la app; quien compile debe pedírsela a él y **nunca** subirla.
- Cuentas de Google Play, Steam y Apple, red de anuncios y enlace de donación. El juego ya tiene el puente, pero hoy no cobra ni muestra anuncios de terceros.
- Registro en la DNDA y consulta de marca en la SIC.
- Decidir si el código se muda a un repositorio privado antes de vender la versión de PC (`ARCHIVO-PRIVADO.md`). Hoy el código es público, y con él cualquiera puede armar esa versión.
- Las demás preguntas están en `PREGUNTAS-PENDIENTES.md`.

## 6. Pendiente en otro repositorio
En `juanfeliperico369-stack/Todo`, el PR #7 (skills de los dos juegos) sigue abierto y sus copias ya están atrasadas: conviene traer las de aquí antes de unirlo. La página de `Todo` no se publica: la última ejecución falló porque la protección del entorno no permite `main`, y eso lo cambia el autor en los ajustes. Los PR #2 y #4 son de otras sesiones.

## 7. Reglas que no se pueden romper
- La partida vive en `duoblaster.v1`: se agregan campos, no se borran.
- `juego/comun/`, los `.cjs` de `pc/` y `construir`, `pc`, `pc-prueba` y `luz-tiempo` de `tools/` son iguales en los dos juegos. Hoy coinciden; un cambio va en ambos.
- Un solo HTML, sin librerías ni internet. El dibujo clásico no se borra: es el respaldo.
- Nadie sube directo a `main`, nunca `push --force`, nunca llaves ni datos personales.
- La versión de pago (`dist/pago`, `dist/pc`) no se publica ni se sube.

## 8. Cómo comprobarlo
```bash
npm run construir && npm run prueba   # menos de un minuto
npm run humo                          # recorre las pantallas en Chromium
npm run luz                           # escenas del motor de luz
```
Los cuadros por segundo de verdad se miden con `npm run luz-tiempo` en un equipo con tarjeta gráfica, o lanzando «Equipos» en Actions.
