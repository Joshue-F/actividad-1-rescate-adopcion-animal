import {randomBytes,scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
const derivar=promisify(scrypt);
export function autenticacion(app,db) {
  const sesiones=new Map();
  let intentos=0;
  setInterval(()=>{
    intentos=0;
    for(const [k,v] of sesiones) if(v.fin<=Date.now()) sesiones.delete(k);
  },60000).unref();
  app.post(['/auth/registro','/auth/login'],async(req,res)=>{
    if(++intentos>30) return res.status(429).json({error:'Espera un minuto'});
    const {usuario,clave}=req.body||{};
    if(typeof usuario!=='string'||!/^[a-zA-Z0-9_-]{3,32}$/.test(usuario)||
      typeof clave!=='string'||clave.length<8||clave.length>128)
      return res.status(400).json({error:'Usuario de 3 a 32 caracteres sin espacios y clave de 8 a 128'});
    const nombre=usuario.toLowerCase();
    if(req.path==='/auth/registro'){
      const sal=randomBytes(16).toString('hex');
      const hash=await derivar(clave,sal,64);
      const r=await db.query('INSERT INTO usuarios(usuario,sal,clave_hash) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING RETURNING id,usuario',[nombre,sal,hash.toString('hex')]);
      if(!r.rows.length) return res.status(409).json({error:'Usuario ocupado. Inicia sesión o cambia el nombre.'});
      return res.status(201).json(r.rows[0]);
    }
    const u=(await db.query('SELECT * FROM usuarios WHERE usuario=$1',[nombre])).rows[0];
    const hash=await derivar(clave,u?.sal||'ausente',64);
    if(!u||!timingSafeEqual(hash,Buffer.from(u.clave_hash,'hex')))
      return res.status(401).json({error:'Usuario o clave incorrectos'});
    const token=randomBytes(32).toString('hex');
    sesiones.set(token,{id:u.id,fin:Date.now()+3600000});
    res.json({usuario:nombre,token});
  });
  app.use((req,res,next)=>{
    const token=req.get('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
    const sesion=sesiones.get(token);
    if(!sesion||sesion.fin<=Date.now()) return res.status(401).json({error:'Inicia sesión'});
    req.usuario=sesion.id;
    if(req.method==='POST'&&req.path==='/auth/logout'){
      sesiones.delete(token);return res.json({mensaje:'Sesión cerrada'});
    }
    next();
  });
}
