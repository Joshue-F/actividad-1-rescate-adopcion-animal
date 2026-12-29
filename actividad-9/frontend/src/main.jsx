import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Navegacion,Acceso,Dashboard,Registro,Listado} from './componentes.jsx';
import {api} from './api.js';
import './style.css';

function App(){
  const [token,sesion]=useState(''),[datos,lista]=useState([]);
  const [vista,pagina]=useState('Panel'),[actual,seleccion]=useState(null);
  const [mensaje,avisar]=useState(''),[ocupado,esperar]=useState(false);
  function ir(v){seleccion(null);pagina(v);avisar('');window.scrollTo(0,0);}
  function cerrar(){sesion('');lista([]);ir('Panel');}
  // Serializa las operaciones mientras la API responde.
  const ejecutar=fn=>async(...args)=>{
    if(ocupado)return;
    esperar(true);avisar('');
    try{await fn(...args);}
    catch(e){if(e.status===401)cerrar();avisar(e.message);}
    finally{esperar(false);}
  };
  const entrar=ejecutar(async(d,alta)=>{
    if(alta)await api('/auth/registro','POST',d);
    const r=await api('/auth/login','POST',d);
    lista(await api('/rescates','GET',undefined,r.token));sesion(r.token);
  });
  const salir=ejecutar(async()=>{try{await api('/auth/logout','POST',{},token);}finally{cerrar();}});
  const editar=ejecutar(async id=>{
    const r=await api('/rescates/'+id,'GET',undefined,token);
    ir('Registrar');seleccion(r);
  });
  const guardar=ejecutar(async d=>{
    const r=await api(actual?'/rescates/'+actual.id:'/rescates',actual?'PUT':'POST',d,token);
    lista(actual?datos.map(x=>x.id===r.id?r:x):[r,...datos]);
    ir('Casos');avisar('Expediente guardado.');
  });
  const borrar=ejecutar(async id=>{
    if(!confirm('¿Eliminar el caso #'+id+'?'))return;
    await api('/rescates/'+id,'DELETE',undefined,token);
    lista(datos.filter(d=>d.id!==id));avisar('Expediente eliminado.');
  });
  return <><div inert={ocupado}>
    {token&&<Navegacion {...{ir,vista,salir}}/>}
    <main className="wrap">
      {mensaje&&<p role="status">{mensaje}</p>}
      {!token?<Acceso entrar={entrar}/>:
       vista==='Panel'?<Dashboard {...{datos,editar,ir}}/>:
       vista==='Registrar'?<Registro key={actual?.id||0} {...{actual,guardar}} cancelar={()=>ir('Casos')}/>:
       <Listado {...{datos,editar,borrar}}/>}
    </main></div>{ocupado&&<p className="espera" role="status">Consultando el servidor…</p>}</>
}
createRoot(document.getElementById('root')).render(<App/>);
