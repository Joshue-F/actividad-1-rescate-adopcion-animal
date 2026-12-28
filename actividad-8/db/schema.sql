CREATE TABLE IF NOT EXISTS usuarios (
 id serial PRIMARY KEY, usuario varchar(32) UNIQUE NOT NULL,
 sal text NOT NULL, clave_hash text NOT NULL
);
CREATE TABLE IF NOT EXISTS rescates (
 id serial PRIMARY KEY,
 titulo varchar(90) NOT NULL, descripcion varchar(1000) NOT NULL,
 categoria text NOT NULL CHECK (categoria IN ('Perro','Gato','Silvestre')),
 urgencia text NOT NULL CHECK (urgencia IN ('Alta','Media','Baja')),
 estado text NOT NULL DEFAULT 'Rescatado'
 CHECK (estado IN ('Rescatado','En Tratamiento','En Adopción','Adoptado')),
 autor integer NOT NULL REFERENCES usuarios(id)
);
CREATE TABLE IF NOT EXISTS productos (
 id serial PRIMARY KEY, nombre varchar(90) NOT NULL,
 stock integer NOT NULL CHECK (stock >= 0),
 autor integer NOT NULL REFERENCES usuarios(id)
);
