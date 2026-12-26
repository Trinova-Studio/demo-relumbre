# Relumbre, tienda de lámparas (demo ficticia de Trinova)

- Páginas: `index.html` (sala interactiva, colección, cálculo de lúmenes), `tienda.html`, `lampara.html?id=`, `cesta.html`.
- Sin librerías ni peticiones externas. Letras: Italiana y Hanken Grotesk (licencia OFL, en `assets/fuentes`). Cesta y modo día/noche en el navegador (`localStorage`).
- `assets/js/luz.js` suma en directo las luces, renderizadas por separado. Necesita abrirse desde un servidor (`http://`); con doble clic en el archivo se ven las fotos, sin regulación.
- Lámparas, precios y medidas: `assets/js/datos.js`. Textos y cabecera: `scripts/paginas.py`.
- 3D: `scripts/lamparas_blender.py` (comprueba choques, apoyos y equilibrio; con 0 muestras solo comprueba) y después `scripts/revelar.py`.
- Para publicarla: subir todo menos `scripts/` y este archivo. Lleva `noindex`.

## Derechos
© 2026 Trinova Studio. Todos los derechos reservados. Prohibido copiar o reutilizar el diseño, el código o las imágenes sin permiso. Ver `LICENSE`.
