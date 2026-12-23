Sistema de control de rescate y adopción animal

1. Análisis del problema

Un aviso ciudadano puede llegar antes de que el animal ingrese al refugio. Si ambos hechos se confunden, el personal podría abrir expedientes duplicados o dar por atendido un rescate pendiente. Se propone distinguir el reporte del caso confirmado y conservar un historial desde el ingreso hasta el cierre.

1.1 Actores y requisitos funcionales

RF01 · El ciudadano reporta la ubicación, la fecha y una descripción. El sistema asigna un número de reporte.

RF02 · El voluntario confirma el ingreso, selecciona perro, gato o fauna silvestre y abre un único caso por reporte. El expediente comienza en Rescatado.

RF03 · Tras guardar el caso, el sistema avisa automáticamente a los voluntarios suscritos. El administrador asigna un voluntario o veterinario disponible y registra las reasignaciones.

RF04 · El veterinario registra controles, indica el paso a En tratamiento y determina si corresponde emitir el alta.

RF05 · El solicitante consulta animales disponibles y solicita adoptar. El administrador evalúa la petición y formaliza la entrega mediante un acta.

RF06 · El administrador consulta el historial del caso y documenta el cierre por adopción o por derivación.

1.2 Requisitos no funcionales

Escalabilidad. La consulta de casos se pagina y los avisos pueden procesarse en segundo plano. El ingreso no debe esperar a que todos los destinatarios reciban el mensaje.

Mantenibilidad. Una nueva categoría debe poder incorporarse añadiendo su creador y ficha sin cambiar el flujo de notificaciones.

Trazabilidad. Cada transición conserva autor, fecha y motivo. Las versiones del diseño se identifican mediante commits y ramas de Git, independientes del historial clínico.