import { PGlite } from '@electric-sql/pglite';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

export async function conectar(ruta=fileURLToPath(new URL('../../db/datos',import.meta.url))) {
  const db = new PGlite(ruta);
  await db.exec(await readFile(new URL('../../db/schema.sql',import.meta.url),'utf8'));
  return db;
}

// Solo se interpolan identificadores constantes. Los datos viajan por parámetros.
export function modelo(db, tabla) {
  const campos = tabla === 'rescates'
    ? ['titulo','descripcion','categoria','urgencia','estado'] : ['nombre','stock'];
  const cols = campos.join(', ');
  const salida = 'id, ' + cols;
  const valores = datos => campos.map(k => datos[k]);
  const lista = async (sql,args) => (await db.query(sql,args)).rows;
  const uno = async (sql,args) => (await lista(sql,args))[0];
  const fuente = 'SELECT '+salida+' FROM '+tabla+' WHERE autor=$1';
  return {
    listar: u => lista(fuente+' ORDER BY id DESC',[u]),
    buscar: (u,id) => uno(fuente+' AND id=$2',[u,id]),
    crear: (u,d) => uno('INSERT INTO '+tabla+' (autor,'+cols+') VALUES ($1,'+
      campos.map((_,i)=>'$'+(i+2)).join(',')+') RETURNING '+salida,[u,...valores(d)]),
    editar: (u,id,d) => uno('UPDATE '+tabla+' SET '+
      campos.map((k,i)=>k+'=$'+(i+3)).join(',')+
      ' WHERE autor=$1 AND id=$2 RETURNING '+salida,[u,id,...valores(d)]),
    borrar: (u,id) => uno('DELETE FROM '+tabla+
      ' WHERE autor=$1 AND id=$2 RETURNING id',[u,id])
  };
}
