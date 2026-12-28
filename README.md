# Mi Rutina — seguimiento de pesos para iPhone

App web de un solo archivo (`index.html`) para seguir una rutina de gimnasio (empuje / tirón / pierna):

- Marca cada día como hecho y sigue la rutina por orden (los descansos cuentan) o por días fijos.
- Apunta peso y repeticiones por serie; ve el progreso semana a semana.
- Referencia de la última vez y peso sugerido (progresión doble).
- Alternativas por ejercicio, temporizador de descanso y calculadora de discos.

Se instala en el iPhone desde Safari: Compartir → Añadir a pantalla de inicio.

## Pruebas

Scripts de Playwright en `pruebas/` (`node pruebas/t12.js`). Algunos dependen de la fecha
en que se escribieron, y t5/t7/t8/t9 usan las variantes antiguas de equipo, ya sustituidas.
