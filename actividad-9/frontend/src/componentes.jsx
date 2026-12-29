import React,{useState} from 'react';
const estados=['Rescatado','En Tratamiento','En Adopción','Adoptado'];
export function Navegacion({ir,vista,salir}){
  return <header><div className="wrap fila"><strong>Huella<span>✳</span></strong>
    <nav>{['Panel','Registrar','Casos'].map(v=><button key={v} aria-pressed={v===vista} onClick={()=>ir(v)}>{v}</button>)}</nav>
    <button className="suave" onClick={salir}>Salir</button>
  </div></header>
}
export function Acceso({entrar}){
  return <form className="caja acceso" onSubmit={e=>{
    e.preventDefault();
    entrar(Object.fromEntries(new FormData(e.currentTarget)),e.nativeEvent.submitter?.value==='alta');
  }}>
    <small>HUELLA / REFUGIO ANIMAL</small><h1>Acceso al refugio</h1>
    <label>Usuario<input name="usuario" autoComplete="username" required minLength={3} maxLength={32}/></label>
    <label>Contraseña<input type="password" name="clave" autoComplete="current-password" required minLength={8} maxLength={128}/></label>
    <p>Primera visita: escribe un usuario sin espacios y una clave de al menos 8 caracteres.</p>
    <div className="fila"><button>Entrar</button><button className="suave" value="alta">Crear cuenta</button></div>
  </form>
}
export function Dashboard({datos,ir,editar}){
  const urgentes=datos.filter(d=>d.urgencia==='Alta'&&d.estado!=='Adoptado');
  return <>
    <section className="hero fila"><div><small>REFUGIO HUELLA</small><h1>Panel de rescates</h1>
    <p>{datos.length} expedientes · {urgentes.length} con urgencia alta sin adoptar</p></div>
    <button onClick={()=>ir('Registrar')}>+ Registrar rescate</button></section>
    <div className="stats">{estados.map(s=><div key={s} className="caja"><b>{datos.filter(d=>d.estado===s).length}</b>{s}</div>)}</div>
    <div className="fila"><h2>Ingresos recientes</h2><button className="suave" onClick={()=>ir('Casos')}>Ver todos →</button></div>
    <Tarjetas datos={datos.slice(0,3)} editar={editar}/>
  </>
}
export function Registro({actual,guardar,cancelar}){
  function selector(nombre,key,items){
    return <label>{nombre}<select name={key} defaultValue={actual?.[key]}>{items.map(x=><option key={x}>{x}</option>)}</select></label>
  }
  return <form className="caja registro" onSubmit={e=>{
    e.preventDefault();
    guardar(Object.fromEntries(new FormData(e.currentTarget)));
  }}>
    <small>EXPEDIENTE</small><h1>{actual?'Editar rescate':'Registrar rescate'}</h1>
    <label>Título<input required name="titulo" maxLength={90} defaultValue={actual?.titulo}/></label>
    <label>Descripción<textarea required rows="3" name="descripcion" maxLength={1000} defaultValue={actual?.descripcion}/></label>
    <div className="tres">{selector('Categoría','categoria',['Perro','Gato','Silvestre'])}
    {selector('Urgencia','urgencia',['Alta','Media','Baja'])}{selector('Estado','estado',estados)}</div>
    <div className="fila"><button>Guardar</button><button type="button" className="suave" onClick={cancelar}>Cancelar</button></div>
  </form>
}
function Tarjetas({datos,editar,borrar}){
  if(!datos.length)return <p className="caja">No hay casos para mostrar.</p>;
  // React escapa los valores de texto. No se interpreta el contenido como HTML.
  return <div className="tres">{datos.map(d=><article key={d.id} className="caja">
    <div className="fila"><small>#{d.id} · {d.categoria}</small><span data-nivel={d.urgencia}>{d.urgencia}</span></div>
    <h2>{d.titulo}</h2><b>{d.estado}</b><p>{d.descripcion}</p>
    <div className="fila"><button className="suave" onClick={()=>editar(d.id)}>Editar</button>
    {borrar&&<button className="rojo" onClick={()=>borrar(d.id)}>Eliminar</button>}</div>
  </article>)}</div>
}
export function Listado(props){
  const [q,buscar]=useState('');
  const lista=props.datos.filter(d=>[d.titulo,d.categoria,d.estado].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
  return <><h1>Casos del refugio</h1><label>Buscar por nombre, categoría o estado
    <input type="search" value={q} onChange={e=>buscar(e.target.value)}/></label>
    <Tarjetas {...props} datos={lista}/></>
}
