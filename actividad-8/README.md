# Huella · API REST del refugio
Joshue Ramón Flores Avellan · UTM · Unidad 4 · Actividad 8

## Ejecutar en Windows
Instalar Node.js 24 con npm. Desde la carpeta actividad-8, en PowerShell:

```powershell
node -v
npm.cmd ci
npm.cmd test
npm.cmd start
```

La primera instalación necesita Internet. El motor puede tardar unos segundos en iniciar. Esperar el mensaje de Huella y abrir http://127.0.0.1:3000 en el navegador. Dejar abierta la terminal. Para detener el servidor, pulsar Ctrl+C. No abrir index.html directamente.

## Configuración
- Node.js, Express 5 y PostgreSQL integrado mediante @electric-sql/pglite. Las versiones se fijan en package-lock.json. No hace falta instalar PostgreSQL ni crear roles externos.
- PORT tiene valor 3000 por defecto. Si hace falta, copiar .env.example como .env y editar PORT. Actualizar también la variable base de la colección. El aviso de ausencia del archivo opcional .env se puede ignorar.
- El esquema db/schema.sql se aplica al iniciar y se conserva en db/datos/. Usar una sola instancia por directorio. Los registros sobreviven a los reinicios. Las pruebas usan una base temporal.
- No hay claves predeterminadas. Escoger un usuario de 3 a 32 letras latinas sin tildes, números, guion o guion bajo y una clave exclusiva de prueba de 8 a 128 caracteres. Pulsar Crear cuenta. En visitas posteriores pulsar Entrar.
- El servidor escucha únicamente en 127.0.0.1. Las sesiones Bearer duran una hora o hasta cerrar sesión o reiniciar. Cada usuario administra sus propios datos. Las claves se derivan con scrypt y sal aleatoria. El límite local compartido es de 30 solicitudes de acceso o registro por minuto. No publicar .env, tokens o datos del motor.
- Diseño académico de un solo proceso. Para varios servidores harían falta almacenamiento de sesiones compartido, TLS y PostgreSQL externo con un adaptador de conexión.

## Organización
frontend/ contiene la interfaz HTML, CSS y JavaScript. backend/server.js configura el servidor y las rutas. backend/controllers/ procesa HTTP. backend/models/db.js encapsula las consultas parametrizadas. backend/validar.js comprueba textos, cantidades y valores permitidos. db/ contiene el esquema. docs/ incluye capturas, la colección y resultados de prueba.

## Rutas
GET /salud comprueba la conexión con SELECT 1. POST /auth/registro y POST /auth/login reciben usuario y clave en JSON. El login devuelve token. Enviar Authorization: Bearer <token> en el resto de rutas. POST /auth/logout revoca la sesión.

|Método|Rescates|Inventario|Resultado|
|---|---|---|---|
|POST|/rescates|/productos|201 y registro creado|
|GET|/rescates|/productos|200 y lista del usuario|
|GET|/rescates/:id|/productos/:id|200 y objeto|
|PUT|/rescates/:id|/productos/:id|200 y objeto actualizado|
|DELETE|/rescates/:id|/productos/:id|200 e id eliminado|

POST y PUT usan Content-Type: application/json. PUT requiere todos los campos editables. Ejemplos:

```json
{"titulo":"Mora","descripcion":"Control de ingreso","categoria":"Gato","urgencia":"Alta","estado":"Rescatado"}
```
```json
{"nombre":"Gasas","stock":14}
```

Categorías Perro, Gato y Silvestre. Urgencia Alta, Media o Baja. Estados Rescatado, En Tratamiento, En Adopción y Adoptado. El stock es entero no negativo. Errores 400 por datos inválidos, 401 por acceso, 404 por recurso ausente o ajeno, 409 por usuario ocupado y 429 por exceso de intentos.

## Pruebas en Postman Desktop
Importar docs/Huella.postman_collection.json. Abrir la colección y ejecutar en orden con Send. No crear un entorno ni especificar credenciales. Usar los scripts incluidos. 01 comprueba la base, 02 genera credenciales temporales y registra una cuenta, 03 guarda el token, 04–08 prueban rescates, 09–13 prueban productos, 14 cierra la sesión. Los identificadores se guardan automáticamente. Si se repite la serie completa, 02 genera otra cuenta. No compartir la colección una vez completada con credenciales reales. Si el token caduca, repetir 03 con la misma cuenta.

Cada envío contiene pruebas de estado HTTP y JSON. docs/resultados-curl.txt conserva los resultados de una ejecución local con datos ficticios. npm.cmd test comprueba ambas entidades, errores, aislamiento de cuentas y cierre de sesión.

## Interfaz
Elegir Rescates o Productos. Guardar crea un registro. Editar carga la ficha en el formulario. Guardar confirma los cambios, Cancelar descarta la edición y Eliminar pide confirmación.

![Inicio](docs/login.png)
![Casos](docs/rescates.png)
![Productos en móvil](docs/productos.png)
