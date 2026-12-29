import test from 'node:test';
import assert from 'node:assert/strict';
import {conectar} from './models/db.js';
import {crearApp} from './server.js';
import {once} from 'node:events';
import {randomUUID} from 'node:crypto';

test('Acceso, aislamiento y operaciones CRUD',async t=>{
  const db=await conectar('memory://');
  const s=crearApp(db).listen(0,'127.0.0.1');
  await once(s,'listening');
  t.after(async()=>{s.close();await db.close();});
  let token='';
  async function pedir(method,path,status,body){
    const r=await fetch('http://127.0.0.1:'+s.address().port+path,
      {method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},
      body:JSON.stringify(body)});
    const data=await r.json();
    assert.equal(r.status,status,JSON.stringify(data));
    return data;
  }
  await pedir('GET','/salud',200);
  await pedir('GET','/rescates',401);
  const a={usuario:'prueba',clave:randomUUID()}, b={usuario:'otra',clave:randomUUID()};
  await pedir('POST','/auth/registro',201,a);
  await pedir('POST','/auth/registro',409,a);
  await pedir('POST','/auth/registro',201,b);
  await pedir('POST','/auth/login',401,{...a,clave:b.clave});
  const primero=(await pedir('POST','/auth/login',200,a)).token;
  const segundo=(await pedir('POST','/auth/login',200,b)).token;
  for(const [path,d,cambio] of [
    ['/rescates',{titulo:'Mora',descripcion:'Control inicial',categoria:'Gato',urgencia:'Alta',estado:'Rescatado'},{estado:'En Tratamiento'}],
    ['/productos',{nombre:'Gasas',stock:10},{stock:5}]
  ]){
    token=primero;
    await pedir('POST',path,400,{...d,stock:-1,categoria:'Otro'});
    const {id}=await pedir('POST',path,201,d);
    const url=path+'/'+id;
    assert.deepEqual(await pedir('GET',path,200),[{id,...d}]);
    assert.deepEqual(await pedir('GET',url,200),{id,...d});
    token=segundo;
    await pedir('GET',url,404);
    await pedir('PUT',url,404,d);
    await pedir('DELETE',url,404);
    token=primero;
    assert.deepEqual(await pedir('PUT',url,200,{...d,...cambio}),{id,...d,...cambio});
    await pedir('DELETE',url,200);
    await pedir('GET',url,404);
  }
  await pedir('POST','/auth/logout',200);
  await pedir('GET','/rescates',401);
});
