# Huella · Actividad 9
Joshue Ramón Flores Avellan · Universidad Técnica de Manabí

SPA en React y Vite. Se integra el servidor Express de la actividad 8 y se conserva su contrato REST. La interfaz se concentra en rescates. Las rutas de productos siguen disponibles en la API.

![Panel con datos de prueba](docs/panel9.png)

## Prueba local opcional
Desde actividad-9, con Node.js 24 y npm, ejecutar npm ci, npm test y npm run demo. En PowerShell usar npm.cmd. Abrir http://127.0.0.1:3000 solo cuando la terminal indique que el servidor está listo. El modo demo compila React y utiliza PGlite en db/datos. No ejecutar el HTML directamente. Ctrl+C detiene el servicio. La base local es independiente de la nube y las cuentas no se copian.

## Producción
Usar un repositorio unificado. Ambas aplicaciones parten de develop con directorio raíz actividad-9. Elegir Node 24. Las variables se configuran en Render, no en el repositorio.

1. En Neon crear un proyecto de PostgreSQL. Copiar desde Connect la cadena de conexión del rol propietario, para que pueda crear las tablas. Mantener la cadena privada. No usar una captura donde aparezca.
2. En Render conectar GitHub y crear un Web Service con npm ci como compilación y npm start como inicio. Configurar DATABASE_URL con la cadena de Neon y NODE_VERSION con 24. Usar /salud para Health Check. La primera conexión crea las tablas de db/schema.sql. PORT lo inyecta la plataforma. Revisar la URL HTTPS de la API con /salud.
3. En Render crear un Static Site del mismo repositorio. Compilación npm ci && npm run build. Directorio de publicación frontend/dist. Variables NODE_VERSION=24, SKIP_INSTALL_DEPS=true y VITE_API_URL con la URL HTTPS del servicio anterior sin /salud. Vite lee la URL al compilar. Si cambia, volver a desplegar.
4. Configurar FRONTEND_URL en el Web Service con el origen HTTPS exacto del sitio estático. Guardar y esperar el nuevo despliegue antes de iniciar sesión. No compartir DATABASE_URL con Vite. Usar una sola instancia de API. Las sesiones viven en memoria y caducan tras una hora o al reiniciar. Los registros permanecen en Neon.
5. Probar el sitio en una ventana privada. Crear una cuenta de demostración con nombre único de 3 a 32 caracteres (letras sin tildes, números, guion o guion bajo) y contraseña exclusiva de 8 a 128 caracteres. Crear dos casos ficticios. Editar uno y eliminar el otro. Volver a entrar. Verificar el expediente restante en Neon con docs/comprobar.sql. El listado de la SPA solo devuelve casos propios.

## Código
- frontend/src/main.jsx coordina la vista, la sesión y las operaciones asíncronas.
- frontend/src/componentes.jsx separa navegación, acceso, panel, registro, listado y tarjetas.
- frontend/src/api.js envía JSON con fetch. La sesión Bearer se mantiene solo en memoria. Al recargar se debe volver a ingresar.
- backend/server.js registra rutas, CORS y comprobación de salud. backend/nube.js conecta mediante pg y TLS.
- backend/controllers contiene autorización y CRUD. backend/models limita las consultas con el identificador del usuario. backend/validar.js comprueba campos.
- GET /salud, POST /auth/registro, POST /auth/login y POST /auth/logout. GET y POST /rescates. GET, PUT y DELETE /rescates/:id. PUT recibe el expediente completo. No se permite ejecutar HTML ingresado por el usuario.
- npm test ejecuta las pruebas en memoria. No requiere datos de Neon. El modo de producción necesita DATABASE_URL y no recurre a PGlite en caso de fallo.

## Diagnóstico
Si el acceso falla, comprobar /salud y el origen FRONTEND_URL. Si el navegador recibe HTML en lugar de JSON, comprobar VITE_API_URL y recompilar el sitio. Un 401 requiere ingresar de nuevo. Un 409 indica usuario ocupado. Para más de una réplica se necesitaría almacenamiento compartido para las sesiones y límites de solicitudes.

Referencias de instalación: https://render.com/docs/web-services · https://render.com/docs/static-sites · https://neon.com/docs/connect/connect-from-any-app
