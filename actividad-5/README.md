# Huella · Biblioteca de componentes
Actividad 5 · Unidad 3 · Joshue Ramón Flores Avellan

Abre index.html en el navegador. No requiere servidor, frameworks, fuentes remotas ni JavaScript. Los dibujos SVG están integrados en las fichas. La demostración no almacena datos.

## Uso en otra página
Copia style.css y enlázalo desde el head con la ruta relativa correcta.

```html
<link rel="stylesheet" href="style.css">
```

Combina la clase base con una variante. Conserva los atributos nativos de cada control.

```html
<form>
  <label for="animal">Nombre</label>
  <input class="campo" id="animal" required>
  <label for="tipo">Categoría</label>
  <select class="campo" id="tipo"><option>Gatos</option></select>
  <button class="btn primario" type="submit">Validar</button>
  <a href="#casos" class="btn secundario">Ver fichas</a>
  <button class="btn peligro" type="reset">Limpiar</button>
</form>
<div class="rejilla" id="casos">
  <article class="card">
    <h3>Mora</h3>
    <span class="badge alta">Alta</span>
    <details><summary>En tratamiento</summary>Control pendiente.</details>
  </article>
</div>
```

Para otras prioridades usa badge media o badge baja y actualiza el texto. Duplica el article para agregar fichas. Adapta el nivel del encabezado a la página. Cambia los valores en :root para personalizar la paleta y actualiza los códigos impresos en la sección de muestras del HTML.

## Pruebas manuales
1. Usa Tab para recorrer controles y comprobar el contorno. Pasa el puntero por los tres botones.
2. Intenta validar sin datos. Escribe Mora, elige Gatos y valida. El enlace de retorno lleva a los controles.
3. Escribe otra vez y pulsa Limpiar. Comprueba que ambos campos recuperan su valor inicial.
4. Pulsa Ver fichas. Abre los estados con Enter sobre cada resumen.
5. Reduce el ancho a 390 px. Las tarjetas deben quedar en una columna.

## Versiones
Carpeta actividad-5 del repositorio de rescate. Rama feature/ui-kit con integración en develop.
