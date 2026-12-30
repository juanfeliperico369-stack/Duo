# Duo Blaster · plan vivo
*Al día: 30 de diciembre de 2026. Una línea por pedido, con su estado. El plan cambia: se vuelve atrás cuando haga falta.*

## Las diez fases
| # | Fase | Estado | Qué dejó |
|---|---|---|---|
| 1 | Investigación | Completado | `INVESTIGACION.md`, `REPORTE-DE-ACTUALIDAD.md` |
| 2 | Plan | Completado | Este documento, `PROPUESTAS.md`, `BIBLIA.md` |
| 3 | Desarrollo principal | Completado | El juego entero |
| 4 | Accesibilidad | Completado | Un dedo, teclado, mando, paletas de visión, texto y botones grandes, velocidad, movimiento reducido |
| 5 | Segundo desarrollo: estabilizar | Completado | Guardado, importación con validación, calidad que se acomoda al equipo |
| 6 | Errores | Completado | Pruebas propias en orden y recorrido sin errores |
| 7 | Tercer desarrollo: detalles | Completado | Música que nace de los choques, cartas de cada rival y modo Calma |
| 8 | Optimización | En proceso | Liviano y fluido en simulación. Falta medir en un celular modesto real |
| 9 | Reimaginar | En proceso | Las ideas están en `PROPUESTAS.md`. Se eligen después de ver jugar a la gente |
| 10 | Estabilización total | No completado | Necesita la auditoría externa (`PROMPT-AUDITORIA.md`) y pruebas en teléfonos |

## Los pedidos del autor
| Pedido | Estado |
|---|---|
| Un juego de batallas rápidas conectado con Planets At War | Completado |
| Pacífico, en la tierra, el agua, el aire y el espacio | Completado: cada medio cambia las reglas |
| 2D minimalista y panorámico | Completado: vertical en celular y horizontal en PC |
| Terapéutico y tranquilo, con sonido ambiental | Completado: modo Calma con respiración y cardumen |
| Estilo campal con dinámicas que cambian | Completado: campal por grupos y el mundo Relevo, que cambia de medio cada 16 segundos |
| Naves que se envían blasters | Completado: ocho blasters |
| Red local | Completado y probado entre dos páginas. Sin probar entre dos teléfonos |
| Historia por funciones procedurales | Completado: niveles sin fin y cartas combinadas |
| Todo se gana jugando | Completado |
| Documentos: negocio, comunidad, ganancias, llaves, biblia, patentes, derechos, investigación, relevo, actualidad, preguntas, archivo privado, arte | Completado |
| Todo el proyecto en un solo HTML | Completado: `npm run documentos` |
| Prompt maestro de auditoría | Completado |
| Nueve lenguas | Completado; falta revisión nativa |
| Página oficial | Completado; se publica desde `main` |
| APK de Android | Completado: firmada. Sin probar en un teléfono real |
| Descarga para Windows, macOS y Linux | Completado: la gratis es un ZIP que abre en el navegador; la de pago, un programa propio |
| iPhone | En proceso: se instala desde Safari. App Store, no completado (pide Mac y cuenta) |
| Steam, Epic, Microsoft, Amazon y GOG | En proceso: el programa de PC está hecho (`npm run pc`) y abierto en Windows, Mac (Apple) y Linux. Faltan las cuentas y los logros |
| Un anuncio por nivel y desbloqueo de US$ 5 | En proceso: el juego ya los llama; faltan las cuentas del autor |
| Donación | En proceso: falta el enlace |
| Compartir la skill con los otros repositorios | Completado en `motorcity` y `Todo` |
| Expansiones grandes | No completado: hay propuestas |

## Seguir mejorando (29‑dic)
Pedido: «sigue mejorando y desarrollando más el juego». Estado: **Completado** en la 1.2.0: canciones, torneo y Calma para dormir. El código QR para la red local quedó en la 1.4.0.

## Más dinamismo (30‑dic)
Pedido: aprender de *Missiles!* y *1945 Air Force* y añadir lo que sirva. Estado: **Completado** en la 1.3.0 con dos juegos nuevos, **Estela** y **Bandada**, en el camino, sin final y para dos en la misma pantalla. No se pudieron ver videos: se leyeron fichas y reseñas (`INVESTIGACION.md`). Falta que una persona los juegue en un celular.

## La luz (pedido del 29‑dic)
Pedido: aplicar los recursos de renderizado sin perder la propuesta de arte. Estado: **Completado** en el código. **En proceso:** medir la fluidez en un celular real. En una tarjeta de Apple virtual, la 1.1.0 iba entre 51 y 60 cuadros por segundo; la peor era el mundo de aire en 1920 × 1080 con el nivel 3: 37. La 1.1.1 aligeró esas nubes (23 % menos de costo por software). **Falta un celular real.**

| Recurso | Cómo quedó aquí |
|---|---|
| Ruido procedural | Relieve, agua, nubes y grano |
| Mapa de normales, de rugosidad y texturas PBR | Papel en las piezas y un material por medio |
| Oclusión ambiental | Alrededor de cada pieza |
| Cielo y paisaje HDRI panorámico de alto contraste | No aplica: el campo se ve desde arriba |
| Sombras direccionales suaves | Completado |
| Reflejo planar | No aplica: no hay espejo a la vista |
| Dispersión subsuperficial | Aproximada en los bordes de las piezas |
| Partículas | Las chispas brillan |
| Luz y niebla volumétrica | Haces de luz; la niebla no, porque taparía disparos |
| Ciclo de día y noche | La luz da la vuelta al campo |
| Desenfoque de movimiento | No: haría difícil leer los disparos |
| Etalonaje y mapeo de tonos ACES | Uno por mundo |
| Geometría procedural | No aplica: formas planas |
| Dispersión atmosférica | No aplica |
| Nubes volumétricas | Mundos de aire |
| Cáustica | Mundos de agua |
| Luz de borde fría | Completado |
| Resplandor emisivo | Completado |

## Lo que sigue
| Paso | Qué | Quién | Se cierra cuando |
|---|---|---|---|
| 1 | Unir a `main` y publicar la página. **Completado el 28‑dic** | IA | La página abre y se puede jugar y descargar |
| 2 | Jugar en un celular real, y entre dos en el mismo wifi. Mirar el nivel 49 y los guardianes | Autor | Hay una lista corta |
| 3 | Corregir esa lista (fases 6 y 8). **En proceso:** la dificultad y la fluidez ya se midieron con un piloto y un celular lento simulado | IA | Versión 1.1 sin nada que impida jugar |
| 4 | Registro en la DNDA y consulta de marca en la SIC | Autor | Hay radicado |
| 5 | Treinta personas jugando y Discord | Autor, con los textos de la IA | Se sabe dónde se aburren |
| 6 | Auditoría de otra IA y arreglo de lo que encuentre (fase 9) | Otra IA e IA | `docs/auditorias/PENDIENTES.md` sin graves |
| 7 | Prueba cerrada en Google Play, con 12 personas durante 14 días | Autor | Google aprueba la producción |
| 8 | Ejecutable de PC (**completado el 29‑dic**) y página de Steam | IA y autor | La página está abierta dos meses antes de salir |
| 9 | Estabilización total (fase 10) y lanzamiento | Los dos | Sale a la venta |
| 10 | Expansión «Los otros faroles» | IA | Solo si la gente vuelve a jugar |

## Puente entre las historias (29‑dic)
Pedido del autor: conectar los universos sin que ninguna historia dependa de otra. Estado: **Completado** aquí; el eco de Duo Blaster ya estaba en la historia (la cuarta luz). Reglas y mapa: `PUENTE.md`.
