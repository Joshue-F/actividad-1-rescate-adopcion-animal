import cors from 'cors';
import {nube} from './nube.js';
const demo=process.argv.includes('--demo');
import express from 'express';
import {fileURLToPath} from 'node:url';
import {conectar,modelo} from './models/db.js';
import {autenticacion} from './controllers/auth.js';
import {crud} from './controllers/crud.js';
import {rescate,producto} from './validar.js';

export function crearApp(db){
  const app=express();
  app.disable('x-powered-by');
  app.use((req,res,next)=>{
    res.set('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'");
    res.set('Cache-Control','no-store');
    next();
  });
  if(demo) app.use(express.static(fileURLToPath(new URL('../frontend/dist',import.meta.url))));
  else if(process.env.FRONTEND_URL){
    app.use(cors({origin:new URL(process.env.FRONTEND_URL).origin}));
  }
  app.use(express.json({limit:'20kb'}));
  app.get('/salud',async(req,res)=>{
    await db.query('SELECT 1');
    res.json({api:'Huella',base:db.end?'PostgreSQL remoto':'PostgreSQL local',conexion:'OK'});
  });
  autenticacion(app,db);
  app.use('/rescates',crud(modelo(db,'rescates'),rescate));
  app.use('/productos',crud(modelo(db,'productos'),producto));
  app.use((req,res)=>res.status(404).json({error:'Ruta no encontrada'}));
  app.use((e,req,res,next)=>{
    const s=e.status||500;
    res.status(s).json({error:e.type?'Revisa el formato y tamaño del JSON':s===400?e.message:'Error interno'});
  });
  return app;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const db=demo ? await conectar() : await nube();
  const port=Number(process.env.PORT||3000);
  const server=crearApp(db).listen(port,demo?'127.0.0.1':'0.0.0.0',()=>console.log(demo?'Huella en http://127.0.0.1:'+port:'API activa en puerto '+port));
  for(const signal of ['SIGINT','SIGTERM']) process.once(signal,()=>server.close(()=>demo?db.close():db.end()));
}
