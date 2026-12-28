# Duo Blaster · simulación de ganancias

> La arma `node tools/ganancias.mjs` con los supuestos de `tools/ganancias.json`. El detalle mes a mes está en `docs/ganancias.csv` y se abre en Excel. Es una simulación, no una promesa: el juego todavía no tiene ventas ni descargas medidas.

## La conclusión
- Una descarga de Android deja entre **US$ 0,020** y **US$ 0,087**. Con un anuncio por nivel y un solo pago de US$ 5, el dinero depende del **volumen** de descargas.
- En tres años queda, después de costos: **Prudente US$ 4 · Medio US$ 6.081 · Bueno US$ 85.374**.
- Los duelos cortos se comparten más que se pagan. Duo Blaster sirve sobre todo para **traer gente** a Planets At War: es más liviano, se entiende en diez segundos y se juega de a dos.

## Tres escenarios a 36 meses (en dólares)
|  | Prudente | Medio | Bueno |
|---|---:|---:|---:|
| Descargas de móvil | 8.698 | 77.319 | 676.540 |
| Copias de PC | 206 | 1.716 | 12.354 |
| Anuncios | 43 | 1.256 | 28.415 |
| Desbloqueo de US$ 5 | 130 | 1.735 | 30.363 |
| Donaciones | 29 | 363 | 3.271 |
| PC (Steam y otras) | 399 | 3.323 | 23.923 |
| Costos | -597 | -597 | -597 |
| **Queda** | **4** | **6.081** | **85.374** |
| Año 1 / 2 / 3 | 42 / -8 / -30 | 3.746 / 1.282 / 1.053 | 54.512 / 16.742 / 14.120 |
| Mes en que se recupera lo gastado | 10 | 1 | 1 |

## Los supuestos
|  | Prudente | Medio | Bueno | De dónde sale |
|---|---:|---:|---:|---|
| Descargas de móvil en el mes 1 | 900 | 8.000 | 70.000 | Supuesto. No hay audiencia previa |
| Niveles que supera una persona, en promedio | 6 | 10 | 14 | Supuesto. Se mide en la prueba cerrada |
| Anuncios que sí llegan | 55,0 % | 65,0 % | 75,0 % | Supuesto: sin internet no hay anuncio |
| US$ por cada mil anuncios | 1,5 | 2,5 | 4,0 | Supuesto prudente para Latinoamérica. En EE. UU. un intersticial de iPhone llega a US$ 23 [1] |
| Personas que pagan el desbloqueo | 0,4 % | 0,6 % | 1,2 % | Supuesto. Muy por debajo de los promedios de AppsFlyer [2], que miden juegos con tienda agresiva |
| Visitas a la web en el mes 1 | 800 | 5.000 | 30.000 | Supuesto |
| Visitas que donan | 0,1 % | 0,2 % | 0,3 % | Supuesto |
| Copias de PC en su primer mes | 30 | 250 | 1.800 | Supuesto. El juego de pago mediano de 2026 en Steam vendió cerca de US$ 1.728 en total [3] |

Comunes: precio de PC US$ 4.99; 70 % de ese precio en promedio por las rebajas; 10 % de devoluciones; 12 % de impuestos a la venta; comisión de 15 % en móvil y 30 % en PC; las descargas caen 12 % cada mes hasta un piso de 12 %. Costos: US$ 45 al empezar, US$ 120 al entrar a PC (mes 7) y US$ 12 al mes. **No incluye** el sueldo del autor, la publicidad ni el impuesto de renta.

## Qué mueve la aguja
1. **Llegar a más gente.** Duplicar las descargas duplica todo lo del móvil. Subir el precio del desbloqueo casi no se nota.
2. **Que la gente llegue al nivel 10.** Es un anuncio más por nivel y es cuando alguien decide pagar.
3. **PC.** Una sola copia deja lo mismo que 50 descargas de móvil del escenario Medio.

## Fuentes
1. [Playio, eCPM de juegos 2026](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026).
2. [AppsFlyer 2026, resumido por GameDev Reports](https://gamedevreports.substack.com/p/appsflyer-app-monetization-in-2026).
3. [Mezha, estadísticas de Steam 2026](https://mezha.ua/en/news/steam-games-statistics-315726/). Es una estimación hecha a partir de las reseñas.
