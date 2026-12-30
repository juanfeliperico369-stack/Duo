# Duo Blaster · relevo
*Al día: 30 de diciembre de 2026 · versión 1.4.0*

> **Empieza por `docs/ENTREGA-IA-CENTRAL.md`:** la IA de apoyo cerró el 29 de diciembre. Ahí está lo hecho, lo comprobado y lo que falta.

## 0. Prompt para la IA que sigue
Copia esto:

> Continúas **Duo Blaster**, de Juan Felipe Rico Vieira (Infinite Tree / OneZero), en `juanfeliperico369-stack/Duo`. Lee `docs/RELEVO.md`, `docs/PLAN-VIVO.md` y la skill `duo-blaster-desarrollo`. Su juego hermano es Planets At War (`juanfeliperico369-stack/Planet`) y comparten `juego/comun/`.
> El autor quiere tres cosas siempre: (1) versiones completas, nunca demos; (2) diseño original: se investiga, no se copia, y no entra material ajeno; (3) que sea divertido, atractivo, intuitivo y profundo.
> Trabaja con poco chat y casi sin capturas. Comprueba con `npm run construir && npm run prueba`; las pruebas largas, solo cuando él las pida. Anota cada pedido con su estado en el plan vivo.
> Nadie sube directo a `main`, nunca `push --force`, nunca llaves ni datos personales. No finjas anuncios, ventas ni pruebas que no se hicieron.
> Empieza por: `docs/PREGUNTAS-PENDIENTES.md` y la primera tarea sin terminar de `docs/PLAN-VIVO.md`.

## 1. Estado
| Parte | Estado |
|---|---|
| Juego: cien niveles, historia y modo sin fin | Completo |
| Nueve lenguas | Escritas y completas. Falta revisión nativa |
| Página oficial en español e inglés | Lista. Sale sola con cada cambio en `main` |
| Android | APK y AAB firmadas. **Sin probar en un teléfono real** |
| PC (ZIP para Windows, macOS y Linux) | Lista. **Sin probar en esos sistemas** |
| Programa de PC de pago | Listo con `npm run pc`. Abierto y revisado por máquina en Windows, Mac (Apple) y Linux. Sin abrir: Windows ARM y Mac Intel |
| iPhone | Sin empaquetar (`PUBLICAR.md`) |
| Anuncios y compras | El puente existe. Faltan las cuentas del autor |

## 2. Lo comprobado
- `npm run prueba`: todo en orden. Juega los cien niveles con un piloto de habilidad 0,6. Victorias: duelo 23 de 30, cosecha 6 de 10, campal 11 de 20, cuidar 10 de 10, faroles 5 de 10 y guardián 3 de 10. En el nivel 49 el piloto no terminó en 150 segundos.
- `npm run humo`: sin errores. Dos páginas se conectaron por red local y la invitada movió y disparó.
- `npm run luz`: veintidós escenas de los diez mundos, sin fallas, y el juego se recupera si el equipo suelta la tarjeta gráfica. Se corre por software.
- `npm run luz-tiempo`: En una tarjeta de Apple virtual, la 1.1.0 iba entre 51 y 60 cuadros por segundo; la peor era el mundo de aire en 1920 × 1080 con el nivel 3: 37. La 1.1.1 aligeró esas nubes (23 % menos de costo por software). **Falta un celular real.**
- **No comprobado:** dos teléfonos reales en el mismo wifi (algunos routers aíslan los equipos), mandos reales e iPhone.

## 3. Comandos
| Comando | Qué hace | Tarda |
|---|---|---|
| `npm run construir` | Arma `dist/` | 1 s |
| `npm run prueba` | Textos, guardado, equilibrio y niveles | 30 s |
| `npm run humo` | Abre el juego en Chromium y recorre las pantallas | Menos de 1 min |
| `npm run luz` | Dibuja escenas reales con el motor de luz y revisa que no falle | Menos de 1 min |
| `npm run pc` | Arma los programas de PC de pago en `dist/pc/` | 15 s por sistema |
| `npm run pc-prueba` | Abre el de Linux y lo revisa | 20 s |
| `npm run luz-tiempo` | Mide cada nivel de luz en este equipo | 1 min |
| `npm run documentos` | Ganancias y todo el proyecto en `dist/todo-el-proyecto.html` | 1 s |
| `node tools/iconos.mjs` | Iconos y láminas de la página | 20 s |

## 4. El mapa
| Ruta | Qué hay |
|---|---|
| `juego/comun/` | Núcleo, audio, control, ajustes y estilo. **Es igual en los dos juegos**: si cambia aquí, se copia allá |
| `juego/src/datos.js` | Mundos, blasters, dones, niveles, cartas y guardado |
| `juego/src/lucha.js` | Las reglas del duelo, sin dibujo |
| `juego/src/cielo.js` | Todo el dibujo |
| `juego/comun/luz.js` | Motor de luz. Igual en los dos juegos |
| `juego/src/relieve.js` | Ilumina el dibujo del campo como papel recortado |
| `juego/src/escenas.js` | Duelo, cuidar y calma |
| `juego/src/estela.js` | Estela y Bandada: reglas arriba, dibujo abajo de la marca «Dibujo» |
| `juego/src/red.js` | Red local sin servidor |
| `juego/src/pantallas.js` | Menús, camino, mesa, taller y cartas |
| `juego/textos/` | `claves.txt` y un archivo por lengua, alineados por posición |
| `web/` | La página, el arte y la APK |
| `pc/` | El programa de PC. Igual en los dos juegos |
| `android/` | La app |

## 5. Cuidados
- `juego/comun/qr.js` hace el código QR sin librerías. En la app de Android no se pide permiso de cámara: se lee con la cámara del teléfono y se pega el texto. El botón «Leer con la cámara» solo sale en navegadores con `BarcodeDetector`.
- El flujo «Equipos» de GitHub (`equipos.yml`) abre el programa en Windows, Mac y Linux y mide la luz. Corre solo cuando cambia `pc/`, sus herramientas o `luz.js`, y no deja archivos para descargar.
- `dist/pago`, `dist/tienda`, `dist/pc` y el compendio no van en la página: `pruebas.yml` los quita antes de publicar.
- El dibujo clásico no se borra: es el respaldo cuando no hay WebGL2, cuando la tarjeta falla o cuando la persona elige calidad baja. Lo que informa se dibuja en los dos.
- La partida vive en `duoblaster.v1`. No cambies la llave ni borres campos: se agregan con valor por defecto.
- Una línea de texto nueva va en `claves.txt` y en las nueve lenguas; la prueba falla si falta una.
- La política de contenido bloquea toda conexión. Es a propósito.
- Lo que entra de afuera (partidas importadas y mensajes de red) se valida antes de usarse.
