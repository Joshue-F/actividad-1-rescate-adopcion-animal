const $ = id => document.getElementById(id);
let token='', ruta='rescates', editando=null;
const mensaje = texto => $('msg').textContent=texto;

function salir(){
  token='';
  $('panel').hidden=$('salir').hidden=true;
  $('user').textContent='Refugio animal';
  $('login').hidden=false;
  $('items').replaceChildren();
  $('editor').reset();
}
async function api(path,method='GET',body){
  const r=await fetch(path,{method,headers:{
    'Content-Type':'application/json',Authorization:'Bearer '+token
  },body:JSON.stringify(body)});
  const data=await r.json();
  if(r.status===401) salir();
  if(!r.ok) throw Error(data.error);
  return data;
}
function intentar(fn){
  return async e=>{
    e?.preventDefault();
    mensaje('');
    try{await fn(e);}catch(err){mensaje(err.message);}
  };
}
$('login').onsubmit=intentar(async e=>{
  const datos=Object.fromEntries(new FormData($('login')));
  if(e.submitter?.value==='registro') await api('/auth/registro','POST',datos);
  const r=await api('/auth/login','POST',datos);
  token=r.token;
  $('login').reset();
  $('user').textContent=r.usuario;
  $('login').hidden=true;
  $('panel').hidden=$('salir').hidden=false;
  await abrir('rescates');
});
$('salir').onclick=intentar(async()=>{
  try{await api('/auth/logout','POST');}finally{salir();}
});
function preparar(d){
  editando=d?.id;
  $('editor').reset();
  $('accion').textContent=(d?'Editar ':'Nuevo ')+(ruta==='rescates'?'rescate':'producto');
  if(d){
    for(const [k,v] of Object.entries(d)) {
      const campo=$('editor').elements.namedItem(k);
      if(campo) campo.value=v;
    }
    $('editor').querySelector('fieldset:not([disabled]) input').focus();
  }
}
$('cancelar').onclick=()=>preparar();
$('editor').onsubmit=intentar(async()=>{
  const datos=Object.fromEntries(new FormData($('editor')));
  if(ruta==='productos') datos.stock=Number(datos.stock);
  await api('/'+ruta+(editando?'/'+editando:''),editando?'PUT':'POST',datos);
  preparar();await listar();mensaje('Registro guardado.');
});
// Los datos escritos por el usuario se muestran como texto.
function elemento(tag,texto){
  const el=document.createElement(tag);
  el.textContent=texto;
  return el;
}
async function listar(){
  const recurso=ruta;
  const rows=await api('/'+ruta);
  if(recurso!==ruta||!token)return;
  $('total').textContent=rows.length===1?'1 registro':rows.length+' registros';
  $('items').replaceChildren();
  if(!rows.length)$('items').append(elemento('p','Todavía no hay registros. Completa el formulario para empezar.'));
  for(const d of rows){
    const card=document.createElement('article');
    card.append(elemento('h3','#'+d.id+' · '+(d.titulo??d.nombre)));
    if(d.titulo){
      const badge=elemento('span','Urgencia '+d.urgencia);
      badge.dataset.nivel=d.urgencia;
      card.append(elemento('p',d.categoria+' · '+d.estado),elemento('p',d.descripcion),badge);
    }else card.append(elemento('p','Existencias: '+d.stock));
    const acciones=document.createElement('div');
    const editar=elemento('button','Editar'),borrar=elemento('button','Eliminar');
    editar.className='alt';borrar.className='danger';
    editar.onclick=()=>preparar(d);
    borrar.onclick=intentar(async()=>{
      if(!confirm('¿Eliminar el registro #'+d.id+'?'))return;
      await api('/'+recurso+'/'+d.id,'DELETE');
      if(editando===d.id)preparar();
      await listar();mensaje('Registro eliminado.');
    });
    acciones.append(editar,borrar);card.append(acciones);$('items').append(card);
  }
}
async function abrir(r){
  ruta=r;
  const rescates=r==='rescates';
  $('animal').hidden=$('animal').disabled=!rescates;
  $('insumo').hidden=$('insumo').disabled=rescates;
  $('titulo').textContent=rescates?'Casos de rescate':'Inventario de productos';
  $('lista').textContent=rescates?'Expedientes':'Productos';
  for(const k of ['rescates','productos'])$(k).setAttribute('aria-pressed',String(k===r));
  preparar();$('items').replaceChildren();await listar();
}
for(const r of ['rescates','productos'])$(r).onclick=intentar(()=>abrir(r));
