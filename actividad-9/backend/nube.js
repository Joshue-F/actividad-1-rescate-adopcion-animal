import pg from 'pg';
import {readFile} from 'node:fs/promises';

export async function nube(){
  const connectionString=process.env.DATABASE_URL;
  if(!connectionString) throw Error('Configura DATABASE_URL en el servidor');
  const url=new URL(connectionString);
  url.searchParams.delete('sslmode');
  const pool=new pg.Pool({connectionString:url.href,ssl:{rejectUnauthorized:true},max:5});
  pool.on('error',()=>console.error('Conexión PostgreSQL interrumpida'));
  await pool.query(await readFile(new URL('../db/schema.sql',import.meta.url),'utf8'));
  return pool;
}
