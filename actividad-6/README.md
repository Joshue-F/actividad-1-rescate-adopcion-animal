# Huella · Actividad 6
Joshue Ramón Flores Avellan · Universidad Técnica de Manabí

Abrir index.html directamente en Chromium, Chrome o Edge. Se incluyen los recursos locales. No se necesita servidor.

## Archivos
- index.html muestra las fichas del refugio.
- reportar.html comprueba los campos con validación HTML. Usar datos ficticios porque GET incorpora valores a la URL. No guarda casos.
- rescates.html presenta los tres casos de ejemplo en una tabla que se reorganiza en móvil.
- style.css es el UI Kit de la actividad 5. layout.css incorpora la distribución y los puntos de ruptura.
- assets/img contiene el logotipo y tres ilustraciones SVG.

## Repetir las pruebas
1. Con F12 y Ctrl + Shift + M, elegir el modo adaptable y probar 1366 × 900, 820 × 1180 y 390 × 844. Recorrer las tres páginas.
2. Comparar el menú a 767 y 768 px. Confirmar que a 767 se apila. En la consola comprobar document.documentElement.scrollWidth <= innerWidth.
3. Enviar el formulario vacío, probar Limpiar y enviar un caso válido con nombre Sol, Perros, urgencia baja y descripción de al menos 10 caracteres.
4. Probar Ver seguimiento en el panel y verificar que abre el bloque de Mora.
5. Revisar validacion-local.txt. Con Nu Html Checker instalado, desde esta carpeta se puede repetir la comprobación con java -jar vnu.jar --also-check-css index.html reportar.html rescates.html style.css layout.css (ajustar la ruta al JAR). Cuando se restablezcan los servicios de W3C, revisar HTML y CSS en sus validadores web.

## Integración
Rama feature/responsive-layout desde develop. La carpeta actividad-6 conserva las versiones previas de las actividades 3 y 5 en sus rutas originales.
