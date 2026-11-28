# INGEBAM Muebles360 V4.0 — Inspector paramétrico y vista de armado

Basado en la V3.8 del repositorio `man-nuel-b/construccion/muebles360`.

## Novedades verificables

- **Inspector contextual:** al pulsar una pieza del visor local o del visor Three.js, muestra identificación, tipo, módulo, material y dimensiones. Los ajustes de ancho del módulo, repisas, cajones, bisagras y profundidad de repisas regeneran el mismo motor `furnitureCore.js` que alimenta el despiece y los costos.
- **Vista explotada:** separa visualmente frentes, traseras, costados y tableros para inspección; no cambia parámetros, presupuestos ni lista de cortes. Disponible en visor 2D sin conexión y en Three.js si WebGL/CDN está disponible.
- **Profundidad de repisas por módulo:** recorte configurable de 0 a 150 mm respecto a la profundidad útil, almacenado en JSON, con actualización de la dimensión física y BOM de la repisa. Atención: no se generan perforaciones ni mecanizados.
- **Selección conservada:** al actualizar el modelo se intenta conservar la pieza seleccionada si el identificador sigue existiendo. Cambios de estructura pueden cambiar el ID; re-selecciona en ese caso.
- **Materiales:** conserva visualización Three.js con texturas procedurales aproximadas; NO son texturas de proveedor ni certificación PBR.

## Uso

1. Abre `index.html` o la versión publicada `v40.html`.
2. En el visor, selecciona una puerta, cajón, repisa o pieza del casco.
3. Ajusta los valores del **Inspector de componentes** y pulsa **Aplicar ajustes al módulo**.
4. Revisa `Despiece preliminar`, alertas, costos y control técnico.
5. Pulsa **Vista explotada** para inspeccionar el modelo. Repite para volver al montaje normal.

## Limitaciones

El sistema NO exporta rutas CNC, taladros de bisagras, dimensionamiento de fijaciones certificado ni planos listos para fabricar. La vista explotada es solo un recurso visual. Los costos son de demostración; todos los planos requieren revisión de un maestro mueblista. Gemini no funciona en GitHub Pages sin un backend privado configurado.

## Pruebas

Ejecuta `node tests.js`, `node tests-v38.js` y `node tests-v40.js` en la carpeta del proyecto. Los archivos heredados de otras versiones también se mantienen para compatibilidad.
