4. Arquitectura y patrones de diseño

Figura 3. Clases que intervienen en el ingreso. La línea discontinua con triángulo representa la realización de una interfaz.

4.1 Modelo–Vista–Controlador (MVC)

La vista recoge los datos y presenta el código. ControladorIngreso valida el formulario y solicita al modelo abrir el caso. GestorCasos coordina la creación y persistencia. Así, cambiar el formulario no modifica la decisión de admitir un caso. El controlador delega las reglas para evitar duplicarlas en distintas pantallas.

4.2 Factory Method y Observer

Factory Method · Creación de expedientes

Creador define abrir y delega la construcción a crearExpediente. Cada subclase redefine este método para devolver FichaPerro, FichaGato o FichaSilvestre. El gestor recibe el creador según la categoría elegida. Puede trabajar con Expediente sin conocer los campos específicos de cada ficha.

Por ejemplo, la ficha silvestre registra el destino de derivación. Se propone que estos casos queden fuera del catálogo doméstico y se cierren al documentar la derivación. El costo de separar los creadores es mantener una clase adicional por categoría.

Observer · Notificación automática

Tras confirmar el registro, Publicador distribuye CasoCreado a los observadores suscritos. AvisoVoluntario recibe el código y la especie. Un aviso informa de la necesidad de atención, mientras que la asignación sigue a cargo del administrador.

Si falla un envío, se conserva el caso y se reintenta solo el aviso pendiente. La combinación de evento y destinatario permite reconocer duplicados. El refugio puede agregar otro canal de comunicación sin cambiar GestorCasos.

4.3 Estados y reglas de transición

Un perro o gato pasa de Rescatado a En tratamiento si requiere atención. Con el alta puede pasar a Disponible para adopción. Una solicitud aprobada lo deja Reservado y el acta confirma Adoptado. Si la persona desiste, el administrador registra la causa y verifica el alta antes de devolverlo al catálogo.

Si el veterinario indica una recaída, el caso vuelve a En tratamiento y se suspende su publicación. El historial permite identificar quién autorizó el cambio y en qué momento.

5. Secuencia de registro de un rescate

Figura 4. Ingreso de un gato. Las líneas verticales representan participantes a lo largo del tiempo. Las flechas discontinuas indican retornos.

Lectura del escenario

La vista envía al controlador el reporte y la categoría. El gestor utiliza CreadorGato, cuyo método abrir invoca crearExpediente. La ficha resultante se guarda junto con el caso. Solo después de confirmar el registro se notifica a los observadores y se devuelve el código a la vista.

Comprobaciones propuestas

Ingreso válido. Para un reporte nuevo de gato se espera una FichaGato, un caso Rescatado y un aviso por suscriptor. Si falla el guardado, no debe emitirse CasoCreado.

Reintento. Al reenviar el mismo reporte se espera recuperar el código original. La restricción de unicidad sobre el reporte evita dos ingresos simultáneos.

Fauna silvestre. Se espera una FichaSilvestre y la ausencia del animal en el listado de adopción doméstica.